/* Tasteboard Spatial Canvas Runtime
   Inspired by ibelick/skills (extract-taste, MIT).
   Adds native Artifact Cafe review anchors (data-ac-part, ac:goto) and one-click CSS/Spec export. */
(() => {
  const setups = new Map();
  window.taste = { setup: (id, fn) => setups.set(id, fn) };

  const GAP = 40;
  const BAR = 28;
  const MIN_Z = 0.15;
  const MAX_Z = 3.0;
  const clamp = (v, a, b) => Math.max(a, Math.min(b, v));
  const num = (v, d) => (v != null && v !== "" && Number.isFinite(+v) ? +v : d);

  const CSS = `
html,body{margin:0;height:100%;overflow:hidden;overscroll-behavior:none}
body{background:var(--canvas,#e8e8ed);color:var(--canvas-ink,#6e6e73);font:13px/1.4 ui-sans-serif,system-ui,-apple-system,"Segoe UI",sans-serif}
.tc-viewport{position:fixed;inset:0;overflow:hidden;cursor:grab;touch-action:none;overscroll-behavior:none;outline:none;background-image:radial-gradient(rgba(0,0,0,.08) 1px,transparent 1px);background-size:20px 20px}
.tc-viewport.is-panning{cursor:grabbing}
.tc-world{position:absolute;left:0;top:0;transform-origin:0 0;--inv:1}
.tc-item{position:absolute;left:0;top:0}
.tc-item.is-targeted .tc-frame{box-shadow:0 0 0 3px #0071e3,0 16px 40px rgba(0,0,0,.18)}
.tc-bar{position:absolute;left:0;bottom:100%;display:flex;align-items:center;gap:6px;transform-origin:0 100%;transform:scale(var(--inv));white-space:nowrap;height:${BAR}px;max-width:calc(var(--w) / var(--inv))}
.tc-bar button{all:unset;cursor:pointer;border-radius:4px;color:inherit;font:inherit}
.tc-bar .tc-name{padding:2px 4px;margin-left:-4px;min-width:0;overflow:hidden;text-overflow:ellipsis;font-weight:500}
.tc-name:hover{color:var(--canvas-ink-strong,#1d1d1f)}
.tc-name[data-copied]::after{content:"  Copied";opacity:.75}
.tc-handle{width:18px;height:18px;display:grid;place-items:center;opacity:.55;cursor:grab}
.tc-handle:hover,.tc-handle:focus-visible{opacity:1}
.tc-frame{position:relative;display:flex;flex-direction:column;background:#fff;box-shadow:0 0 0 1px var(--canvas-line,rgba(0,0,0,.1)),0 12px 32px rgba(0,0,0,.08);overflow:hidden;container-type:inline-size;border-radius:2px}
.tc-preview{flex:1 0 auto;min-height:0}
.tc-controls{position:fixed;right:14px;bottom:14px;display:flex;align-items:center;gap:2px;padding:4px;border-radius:8px;background:var(--canvas-panel,rgba(255,255,255,.94));box-shadow:0 0 0 1px var(--canvas-line,rgba(0,0,0,.12)),0 6px 20px rgba(0,0,0,.08);z-index:20;backdrop-filter:blur(10px)}
.tc-controls button{all:unset;cursor:pointer;min-width:28px;height:26px;padding:0 8px;box-sizing:border-box;text-align:center;border-radius:5px;font:500 12px/26px ui-sans-serif,system-ui,sans-serif;color:var(--canvas-ink-strong,#1d1d1f);font-variant-numeric:tabular-nums}
.tc-controls button:hover{background:rgba(0,0,0,.07)}
.tc-sep{width:1px;height:16px;background:var(--canvas-line,rgba(0,0,0,.12));margin:0 3px}
.tc-badge{position:fixed;left:14px;bottom:14px;padding:6px 10px;border-radius:8px;background:var(--canvas-panel,rgba(255,255,255,.94));box-shadow:0 0 0 1px var(--canvas-line,rgba(0,0,0,.12));font:500 12px/1.2 ui-sans-serif,system-ui,sans-serif;color:var(--canvas-ink-strong,#1d1d1f);z-index:20;pointer-events:none}
.tc-badge span{color:var(--canvas-ink,#6e6e73);font-weight:400;margin-left:6px}
`;

  function mount(host, tpl) {
    const root = host.attachShadow({ mode: "open" });
    const frag = tpl.content.cloneNode(true);
    frag.querySelectorAll("script").forEach((s) => s.remove());
    root.append(frag);
    const fn = setups.get(tpl.id);
    if (fn) {
      try { return fn(root) || null; } catch (e) { console.error(e); }
    }
    return null;
  }

  document.addEventListener("DOMContentLoaded", () => {
    const style = document.createElement("style");
    style.textContent = CSS;
    document.head.append(style);

    const templates = [...document.querySelectorAll("template[data-name]")];
    const soloId = new URLSearchParams(location.search).get("solo");
    if (soloId) {
      const tpl = templates.find((t) => t.id === soloId);
      if (!tpl) return;
      document.documentElement.style.overflow = "auto";
      document.body.style.overflow = "auto";
      const frame = document.createElement("div");
      frame.className = "tc-frame";
      frame.style.width = num(tpl.dataset.w, 640) + "px";
      if (tpl.dataset.h) frame.style.height = num(tpl.dataset.h, 400) + "px";
      const host = document.createElement("div");
      host.className = "tc-preview";
      frame.append(host);
      document.body.append(frame);
      mount(host, tpl);
      return;
    }

    const viewport = document.createElement("div");
    viewport.className = "tc-viewport";
    viewport.tabIndex = 0;
    const world = document.createElement("div");
    world.className = "tc-world";
    viewport.append(world);
    document.body.append(viewport);

    const items = templates.map((tpl) => ({
      tpl,
      id: tpl.id,
      name: tpl.dataset.name,
      w: clamp(num(tpl.dataset.w, 640), 160, 2400),
      h: tpl.dataset.h ? clamp(num(tpl.dataset.h, 300), 80, 4000) : null,
      x: tpl.dataset.x != null ? +tpl.dataset.x : 0,
      y: tpl.dataset.y != null ? +tpl.dataset.y : 0,
      auto: tpl.dataset.x == null || tpl.dataset.y == null,
      el: null,
      frame: null,
      mh: 360
    }));

    const handleSvg = '<svg width="10" height="14" viewBox="0 0 10 14" aria-hidden="true"><g fill="currentColor"><circle cx="2.5" cy="2.5" r="1.3"/><circle cx="7.5" cy="2.5" r="1.3"/><circle cx="2.5" cy="7" r="1.3"/><circle cx="7.5" cy="7" r="1.3"/><circle cx="2.5" cy="11.5" r="1.3"/><circle cx="7.5" cy="11.5" r="1.3"/></g></svg>';

    for (const it of items) {
      const el = document.createElement("section");
      el.className = "tc-item";
      el.id = "piece-" + it.id;
      el.dataset.id = it.id;
      el.setAttribute("data-ac-part", it.id);
      el.setAttribute("data-ac-label", it.name);
      el.style.setProperty("--w", it.w + "px");

      const bar = document.createElement("div");
      bar.className = "tc-bar";
      const handle = document.createElement("button");
      handle.className = "tc-handle";
      handle.type = "button";
      handle.setAttribute("aria-label", "Drag " + it.name);
      handle.innerHTML = handleSvg;

      const nameBtn = document.createElement("button");
      nameBtn.className = "tc-name";
      nameBtn.type = "button";
      nameBtn.textContent = it.name;
      nameBtn.addEventListener("click", async () => {
        try { await navigator.clipboard.writeText(it.name); } catch {}
        nameBtn.dataset.copied = "1";
        setTimeout(() => delete nameBtn.dataset.copied, 1200);
      });

      bar.append(handle, nameBtn);

      const frame = document.createElement("div");
      frame.className = "tc-frame";
      frame.style.width = it.w + "px";
      if (it.h) frame.style.height = it.h + "px";

      const host = document.createElement("div");
      host.className = "tc-preview";
      frame.append(host);
      el.append(bar, frame);
      world.append(el);

      it.el = el;
      it.frame = frame;
      mount(host, it.tpl);

      handle.addEventListener("pointerdown", (e) => {
        e.stopPropagation();
        const sx = e.clientX, sy = e.clientY, ox = it.x, oy = it.y;
        const onMove = (ev) => {
          it.x = ox + (ev.clientX - sx) / cam.z;
          it.y = oy + (ev.clientY - sy) / cam.z;
          it.auto = false;
          el.style.transform = `translate(${it.x}px,${it.y}px)`;
        };
        const onUp = () => {
          window.removeEventListener("pointermove", onMove);
          window.removeEventListener("pointerup", onUp);
        };
        window.addEventListener("pointermove", onMove);
        window.addEventListener("pointerup", onUp);
      });
    }

    function pack() {
      const rowMax = 2200;
      let cx = 0, cy = 0, rh = 0;
      for (const it of items) {
        it.mh = it.frame.offsetHeight || 340;
        if (!it.auto) {
          it.el.style.transform = `translate(${it.x}px,${it.y}px)`;
          continue;
        }
        if (cx > 0 && cx + it.w > rowMax) {
          cx = 0;
          cy += rh + GAP + BAR + 12;
          rh = 0;
        }
        it.x = cx;
        it.y = cy;
        it.el.style.transform = `translate(${it.x}px,${it.y}px)`;
        cx += it.w + GAP;
        rh = Math.max(rh, it.mh);
      }
    }

    const cam = { x: 40, y: 60, z: 1 };
    let pctBtn = null;
    function applyCam() {
      world.style.transform = `translate(${cam.x}px,${cam.y}px) scale(${cam.z})`;
      world.style.setProperty("--inv", String(Math.max(1, 1 / cam.z)));
      if (pctBtn) pctBtn.textContent = Math.round(cam.z * 100) + "%";
    }

    function fit() {
      pack();
      if (!items.length) return;
      let minX = Infinity, minY = Infinity, maxX = -Infinity, maxY = -Infinity;
      for (const it of items) {
        minX = Math.min(minX, it.x);
        minY = Math.min(minY, it.y - BAR);
        maxX = Math.max(maxX, it.x + it.w);
        maxY = Math.max(maxY, it.y + it.mh);
      }
      const vw = viewport.clientWidth || window.innerWidth;
      const vh = viewport.clientHeight || window.innerHeight;
      const pad = 44;
      const z = clamp(Math.min((vw - pad * 2) / (maxX - minX), (vh - pad * 2 - 42) / (maxY - minY)), MIN_Z, 1);
      cam.z = z;
      cam.x = (vw - (maxX - minX) * z) / 2 - minX * z;
      cam.y = (vh - (maxY - minY) * z) / 2 - minY * z;
      applyCam();
    }

    function zoomAt(factor, cx, cy) {
      const nz = clamp(cam.z * factor, MIN_Z, MAX_Z);
      const r = nz / cam.z;
      cam.x = cx - (cx - cam.x) * r;
      cam.y = cy - (cy - cam.y) * r;
      cam.z = nz;
      applyCam();
    }

    viewport.addEventListener("pointerdown", (e) => {
      if (e.target.closest(".tc-frame") || e.target.closest(".tc-bar")) return;
      viewport.classList.add("is-panning");
      const sx = e.clientX, sy = e.clientY, ox = cam.x, oy = cam.y;
      const onMove = (ev) => {
        cam.x = ox + (ev.clientX - sx);
        cam.y = oy + (ev.clientY - sy);
        applyCam();
      };
      const onUp = () => {
        viewport.classList.remove("is-panning");
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
      };
      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
    });

    viewport.addEventListener("wheel", (e) => {
      e.preventDefault();
      if (e.ctrlKey || e.metaKey) {
        zoomAt(Math.exp(-e.deltaY * 0.008), e.clientX, e.clientY);
      } else {
        cam.x -= e.deltaX;
        cam.y -= e.deltaY;
        applyCam();
      }
    }, { passive: false });

    window.addEventListener("keydown", (e) => {
      if (e.target && /INPUT|TEXTAREA/.test(e.target.tagName)) return;
      if (e.key === "1") fit();
      else if (e.key === "0") { cam.z = 1; applyCam(); }
      else if (e.key === "=" || e.key === "+") zoomAt(1.25, window.innerWidth / 2, window.innerHeight / 2);
      else if (e.key === "-") zoomAt(0.8, window.innerWidth / 2, window.innerHeight / 2);
    });

    const extractCss = () => {
      const out = [];
      for (const s of document.head.querySelectorAll("style")) {
        const m = s.textContent.match(/:root\s*\{[^}]*--taste-[^}]*\}/g);
        if (m) out.push(...m);
      }
      return out.join("\n\n").trim();
    };
    const extractSpec = () => {
      for (const n of document.body.childNodes) {
        if (n.nodeType === 8 && /Feels:/i.test(n.nodeValue || "")) {
          return "# " + document.title + "\n\n" + n.nodeValue.trim() + "\n\n```css\n" + extractCss() + "\n```\n";
        }
      }
      return "# " + document.title + "\n\n```css\n" + extractCss() + "\n```\n";
    };

    const controls = document.createElement("div");
    controls.className = "tc-controls";
    const addBtn = (label, title, fn) => {
      const b = document.createElement("button");
      b.type = "button";
      b.textContent = label;
      b.title = title;
      b.addEventListener("click", fn);
      controls.append(b);
      return b;
    };
    addBtn("−", "Zoom out", () => zoomAt(0.8, window.innerWidth / 2, window.innerHeight / 2));
    pctBtn = addBtn("100%", "Reset zoom", () => { cam.z = 1; applyCam(); });
    addBtn("+", "Zoom in", () => zoomAt(1.25, window.innerWidth / 2, window.innerHeight / 2));
    addBtn("Fit", "Fit all (1)", fit);

    const sep = document.createElement("div");
    sep.className = "tc-sep";
    controls.append(sep);

    const addCopy = (label, title, getter) => {
      const b = addBtn(label, title, async () => {
        try { await navigator.clipboard.writeText(getter()); } catch {}
        b.textContent = "Copied";
        setTimeout(() => { b.textContent = label; }, 1400);
      });
      return b;
    };
    addCopy("CSS", "Copy :root CSS tokens", extractCss);
    addCopy("Spec", "Copy DESIGN.md", extractSpec);

    const badge = document.createElement("div");
    badge.className = "tc-badge";
    badge.innerHTML = `${document.title.replace(" — Tasteboard", "")}<span>Drag canvas · Scroll to pan · Ctrl+Scroll to zoom · 1 to fit</span>`;
    document.body.append(controls, badge);

    document.addEventListener("ac:goto", (e) => {
      const part = e && e.detail && e.detail.part;
      if (!part) return;
      const target = items.find((x) => x.id === String(part).split("/")[0]);
      if (!target) return;
      pack();
      const vw = viewport.clientWidth || window.innerWidth;
      const vh = viewport.clientHeight || window.innerHeight;
      const z = clamp(Math.min((vw - 120) / target.w, (vh - 140) / Math.max(target.mh, 220), 1), 0.25, 1.4);
      cam.z = z;
      cam.x = (vw - target.w * z) / 2 - target.x * z;
      cam.y = (vh - target.mh * z) / 2 - target.y * z;
      applyCam();
      target.el.classList.add("is-targeted");
      setTimeout(() => target.el.classList.remove("is-targeted"), 1800);
    });

    pack();
    fit();
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(() => { pack(); fit(); });
    }
    window.addEventListener("resize", () => fit());
  });
})();
