/* WAP project page. Reads window.WAP from data/site-data.js. No dependencies. */
(function () {
  "use strict";
  const D = window.WAP, P = D.paper;
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (v == null) continue;
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k === "html") n.innerHTML = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    kids.flat().forEach((c) => c != null && n.append(c));
    return n;
  };
  const NS = "http://www.w3.org/2000/svg";
  const s = (tag, a = {}, text) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); if (text != null) n.textContent = text; return n; };
  // Palette: one accent for "with WAP" (Google blue), a neutral for the raw policy (context, always paired with
  // position, a direct label or a hollow/filled contrast), a gold for alternative methods; validated with dataviz.
  const C = { wap: "#1a73e8", wapInk: "#1967d2", tint: "#c6dafc", wash: "#e8f0fe", raw: "#80868b", ref: "#9aa0a6", refLine: "#e3e5e8",
    alt: "#d4a017", base: "#b3b8bf", clean: "#3c4043", grid: "#f0f1f3", axis: "#dadce0", ink: "#202124", ink2: "#3c4043", ink3: "#5f6368", ink4: "#80868b" };
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
  const f1 = (v) => (+v).toFixed(1);

  /* ---------------- hero carousel ---------------- */
  function hero() {
    const media = $("#hero-media"), tabs = $("#hero-tabs");
    let idx = 0;
    const cards = D.hero.map((h, i) => {
      const v = el("video", { muted: "", loop: "", playsinline: "", preload: i === 0 ? "auto" : "none", poster: h.poster, "aria-label": h.title });
      v.muted = true; v.src = h.video;
      const c = el("div", { class: "hero-card", role: "button", tabindex: "-1", "aria-label": h.title, onclick: () => (i === idx ? (h.case && openCase(h.case)) : show(i)) }, v);
      media.append(c);
      tabs.append(el("button", { role: "tab", text: h.tab, onclick: () => show(i) }));
      return c;
    });
    function show(i) {
      idx = (i + cards.length) % cards.length;
      cards.forEach((c, j) => {
        const d = (j - idx + cards.length) % cards.length;
        c.dataset.position = d === 0 ? "active" : d === 1 ? "next" : "prev";
        const v = c.querySelector("video");
        if (d === 0) { v.preload = "auto"; if (!reduceMotion) v.play().catch(() => {}); } else v.pause();
      });
      [...tabs.children].forEach((b, j) => { b.classList.toggle("active", j === idx); b.setAttribute("aria-selected", j === idx); });
      $("#hero-label").textContent = D.hero[idx].title;
      $("#hero-description").textContent = D.hero[idx].desc;
    }
    $("#hero-prev").onclick = () => show(idx - 1);
    $("#hero-next").onclick = () => show(idx + 1);
    $("#carousel").addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") show(idx - 1); if (e.key === "ArrowRight") show(idx + 1); });
    let x0 = null;
    $("#carousel").addEventListener("pointerdown", (e) => (x0 = e.clientX));
    $("#carousel").addEventListener("pointerup", (e) => { if (x0 != null && Math.abs(e.clientX - x0) > 50) show(idx + (e.clientX < x0 ? 1 : -1)); x0 = null; });
    show(0);
  }

  /* ---------------- paper figures (click to enlarge) and figure switcher ---------------- */
  function figures() {
    const dlg = $("#figure-dialog");
    $$("figure[data-figure]").forEach((f) => {
      const img = el("img", { src: f.dataset.figure, alt: f.dataset.title, loading: "lazy" });
      f.prepend(el("button", { type: "button", "aria-label": "Enlarge figure: " + f.dataset.title, onclick: () => {
        $("#figure-title").textContent = f.dataset.title; $("#figure-full").src = f.dataset.figure; $("#figure-full").alt = f.dataset.title;
        dlg.showModal(); document.body.classList.add("modal-open");
      } }, img));
    });
    dlg.addEventListener("close", () => document.body.classList.remove("modal-open"));
    $(".figure-close").onclick = () => dlg.close();
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    $$(".figure-switcher").forEach((sw) => {
      const figs = $$(".switcher-figure", sw), bar = $(".tabs", sw);
      const pick = (i) => { figs.forEach((f, j) => f.classList.toggle("active", i === j)); [...bar.children].forEach((b, j) => { b.classList.toggle("active", i === j); b.setAttribute("aria-selected", i === j); }); };
      figs.forEach((f, i) => bar.append(el("button", { role: "tab", text: f.dataset.tab, onclick: () => pick(i) })));
      pick(0);
    });
  }

  /* ---------------- case cards, rows and dialog ---------------- */
  function badge(c) {
    if (c.stage_label) return el("span", { class: "case-badge", text: c.stage_label });
    if (c.success == null) return el("span", { class: "case-badge", text: "closed loop" });
    if (!c.success) return el("span", { class: "case-badge bad", text: "still fails ✗" });
    return el("span", { class: "case-badge ok", text: c.raw_success ? "kept ✓" : c.raw_success === false ? "rescued ✓" : "success ✓" });
  }
  function card(id) {
    const c = D.cases[id];
    const video = el("video", { muted: "", loop: "", playsinline: "", preload: "none" });
    video.muted = true;
    const b = el("button", { class: "case-card", "aria-label": `${c.policy} · ${c.title}: ${c.instruction}` },
      el("span", { class: "case-visual" }, el("span", { class: "case-policy", text: c.policy }), badge(c), el("img", { src: c.card_poster, alt: "", loading: "lazy" }), video),
      el("span", { class: "case-label", text: c.title }),
      el("span", { class: "case-instr", text: c.platform === "real" ? c.note : c.instruction }));
    b.addEventListener("mouseenter", () => { if (!video.src) video.src = c.card_video; video.play().then(() => b.classList.add("playing")).catch(() => {}); });
    b.addEventListener("mouseleave", () => { video.pause(); b.classList.remove("playing"); });
    b.addEventListener("click", () => { if (!b.dataset.dragged) openCase(id); });
    return b;
  }
  function row(title, sub, ids) {
    const track = el("div", { class: "marquee-track" }, ids.map(card));
    const marquee = el("div", { class: "marquee" }, track);
    const scrollBy = (dir) => marquee.scrollBy({ left: dir * 600, behavior: "smooth" });
    let start = null;
    marquee.addEventListener("pointerdown", (e) => { if (e.pointerType !== "mouse") return; start = { x: e.clientX, left: marquee.scrollLeft, moved: false }; });
    window.addEventListener("pointermove", (e) => {
      if (!start) return;
      const dx = e.clientX - start.x;
      if (Math.abs(dx) > 5) { start.moved = true; marquee.classList.add("dragging"); }
      marquee.scrollLeft = start.left - dx;
    });
    window.addEventListener("pointerup", () => {
      if (!start) return;
      const moved = start.moved; start = null; marquee.classList.remove("dragging");
      if (moved) { $$(".case-card", track).forEach((b) => (b.dataset.dragged = "1")); setTimeout(() => $$(".case-card", track).forEach((b) => delete b.dataset.dragged), 0); }
    });
    return el("div", { class: "case-row" },
      el("div", { class: "row-heading" }, el("h3", {}, title, el("span", { class: "row-sub", text: `${sub} · ${ids.length} episodes` })),
        el("div", { class: "row-controls" }, el("button", { "aria-label": "Scroll left", text: "←", onclick: () => scrollBy(-1) }), el("button", { "aria-label": "Scroll right", text: "→", onclick: () => scrollBy(1) }))),
      marquee);
  }
  function rows() {
    D.rows.forEach((r) => $("#case-rows").append(row(r.title, r.sub, r.cases)));
    if (D.failures.length) $("#failure-row").append(row("Where it still fails", "RoboTwin2.0 · π0.5 failed with and without WAP", D.failures));
  }
  const order = () => [...D.rows.flatMap((r) => r.cases), ...D.failures];
  let current = null;
  function openCase(id) {
    const c = D.cases[id], dlg = $("#case-dialog");
    current = id;
    const plat = { real: "Real robot · Piper cloth folding", robotwin: "RoboTwin2.0 · randomized scene", libero: "LIBERO-Plus · " + c.factor }[c.platform];
    $("#dlg-eyebrow").textContent = `${plat} · ${c.policy}`;
    $("#dialog-title").textContent = c.title;
    $("#dlg-instr").textContent = "“" + c.instruction + "”";
    const res = (ok) => ok == null ? el("span", { class: "na", text: "not recorded" }) : el("span", { class: ok ? "ok" : "bad", text: ok ? "success" : "failure" });
    $("#dlg-outcome").replaceChildren(...(c.platform === "real" ? [] : [
      el("div", {}, el("span", { text: `${c.policy} alone, same seed` }), res(c.raw_success)),
      el("div", {}, el("span", { text: `${c.policy} + WAP` }), res(c.success))]));
    $("#dlg-note").textContent = c.platform === "real" ? c.note : "";
    $("#dlg-ref-box").hidden = !c.reference;
    if (c.reference) $("#dlg-ref").src = c.reference;
    $("#dlg-meta").textContent = c.meta;
    $("#dlg-view-title").textContent = c.camera_replay ? "Robot cameras · top and both wrists" : "Policy queries";
    const tri = $("#dlg-triptych"), roll = $("#dlg-rollout");
    tri.src = c.triptych; tri.muted = true; tri.play().catch(() => {});
    roll.hidden = $("#dlg-rollout-title").hidden = !c.rollout;
    if (c.rollout) { roll.src = c.rollout; roll.muted = true; roll.play().catch(() => {}); } else roll.removeAttribute("src");
    const o = order();
    $("#dlg-pos").textContent = `${o.indexOf(id) + 1} / ${o.length}`;
    if (!dlg.open) { dlg.showModal(); document.body.classList.add("modal-open"); }
  }
  function dialog() {
    const dlg = $("#case-dialog");
    const stepBy = (d) => { const o = order(); openCase(o[(o.indexOf(current) + d + o.length) % o.length]); };
    dlg.addEventListener("close", () => { document.body.classList.remove("modal-open"); ["#dlg-triptych", "#dlg-rollout"].forEach((q) => $(q).pause()); });
    $("#dialog-close").onclick = () => dlg.close();
    dlg.addEventListener("click", (e) => { if (e.target === dlg) dlg.close(); });
    $("#dlg-prev").onclick = () => stepBy(-1);
    $("#dlg-next").onclick = () => stepBy(1);
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") stepBy(-1); if (e.key === "ArrowRight") stepBy(1); });
  }

  /* ---------------- before / after sliders ---------------- */
  function compares() {
    D.compares.forEach((p, i) => {
      const box = el("div", { class: "compare", role: "slider", tabindex: "0", "aria-label": "Comparison handle, " + p.caption, "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "50" },
        el("img", { src: p.before, alt: "OOD observation", loading: "lazy" }),
        el("img", { class: "after", src: p.after, alt: "WAP output", loading: "lazy" }),
        el("span", { class: "handle" }), el("span", { class: "tagl", text: "OOD" }), el("span", { class: "tagr", text: "WAP" }));
      const set = (f) => { f = Math.max(0, Math.min(100, f)); box.style.setProperty("--split", f + "%"); box.setAttribute("aria-valuenow", Math.round(f)); };
      let drag = false;
      const at = (e) => { const r = box.getBoundingClientRect(); set(100 * (e.clientX - r.left) / r.width); };
      box.addEventListener("pointerdown", (e) => { drag = true; box.setPointerCapture(e.pointerId); at(e); });
      box.addEventListener("pointermove", (e) => drag && at(e));
      box.addEventListener("pointerup", () => (drag = false));
      box.addEventListener("keydown", (e) => { const v = +box.getAttribute("aria-valuenow"); if (e.key === "ArrowLeft") set(v - 5); if (e.key === "ArrowRight") set(v + 5); });
      const caption = el("p", { class: "compare-caption", text: p.caption });
      if (p.replay) caption.append(" · ", el("a", { href: p.replay, text: "Watch the opening sequence" }));
      $("#compare-grid").append(el("div", { class: p.layout }, box, caption));
    });
  }

  /* ---------------- chart helpers ----------------
     Charts are drawn at the container's real pixel width (redrawn on resize), so chart text
     stays 12–14px on screen at any width instead of scaling with a viewBox. */
  const FONT = '"Google Sans Flex", ui-sans-serif, system-ui, -apple-system, "Segoe UI", sans-serif';
  const mctx = document.createElement("canvas").getContext("2d");
  const tw = (t, size = 14, wt = 400) => { mctx.font = `${wt} ${size}px ${FONT}`; return mctx.measureText(t).width; };
  const T = (x, y, t, a = {}) => s("text", { x, y, "font-size": a.size || 13, fill: a.fill || C.ink3, "font-weight": a.wt || 400, "text-anchor": a.anchor || "start", ...(a.extra || {}) }, t);
  const boxes = [];
  function chart(aria, draw) {
    const tip = el("div", { class: "tip", "aria-hidden": "true" });
    const wrap = el("div", { class: "chart" }, tip);
    const box = { tip, wrap, W: 0, last: 0 };
    box.render = (force) => {
      const W = Math.floor(wrap.clientWidth);
      if (!W || (W === box.last && !force)) return;
      box.last = box.W = W; tip.style.opacity = 0;
      const svg = s("svg", { role: "img", "aria-label": aria });
      const H = Math.ceil(draw(svg, W, box));
      svg.setAttribute("viewBox", `0 0 ${W} ${H}`); svg.setAttribute("width", W); svg.setAttribute("height", H);
      const old = wrap.querySelector("svg"); old ? old.replaceWith(svg) : wrap.prepend(svg);
    };
    if (window.ResizeObserver) new ResizeObserver(() => box.render()).observe(wrap);
    else addEventListener("resize", () => box.render());
    requestAnimationFrame(() => box.render());
    boxes.push(box);
    return box;
  }
  const renderIn = (root) => boxes.forEach((b) => root.contains(b.wrap) && b.render());
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(() => boxes.forEach((b) => b.render(true)));
  function tableToggle(tableRows, header) {
    const table = el("div", { class: "data-table" });
    const btn = el("button", { type: "button", class: "table-btn", "aria-pressed": "false", text: "Show table", onclick: () => {
      if (!table.firstChild) table.append(el("div", { class: "table-scroll" }, el("table", {},
        el("thead", {}, el("tr", {}, header.map((h) => el("th", { text: h })))),
        el("tbody", {}, tableRows.map((r) => el("tr", { class: r.cls || null }, r.cells.map((c) => el("td", { text: c }))))))));
      const on = table.classList.toggle("show"); btn.textContent = on ? "Hide table" : "Show table"; btn.setAttribute("aria-pressed", on);
    } });
    return el("div", { class: "table-wrap" }, el("div", { class: "chart-tools" }, btn), table);
  }
  function hover(box, target, html, anchor) {
    const show = () => {
      box.tip.innerHTML = html;
      box.tip.style.opacity = 1;
      const W = box.wrap.clientWidth, tw_ = box.tip.offsetWidth, th = box.tip.offsetHeight;
      const [ax, ay] = anchor;
      box.tip.style.left = Math.max(0, Math.min(W - tw_, ax + 14)) + "px";
      box.tip.style.top = (ay - th - 12 >= -8 ? ay - th - 12 : ay + 16) + "px";
      target.classList.add("hot");
    };
    const hide = () => { box.tip.style.opacity = 0; target.classList.remove("hot"); };
    target.setAttribute("tabindex", "0");
    target.addEventListener("mouseenter", show); target.addEventListener("focus", show);
    target.addEventListener("mouseleave", hide); target.addEventListener("blur", hide);
  }
  // legend: [kind, color, label]; kind = dot | ring | tick | sq | chip | hatch
  const legend = (items, cls) => el("div", { class: "legend" + (cls ? " " + cls : "") },
    items.map(([k, color, label]) => el("span", {}, el("i", { class: "k-" + (k || "dot"), style: color ? `--c:${color}` : null }), label)));
  const dot = (cx, cy, fill, r = 6) => s("circle", { cx, cy, r, fill, stroke: "#fff", "stroke-width": 2 });
  const ring = (cx, cy, r = 5) => s("circle", { cx, cy, r, fill: "#fff", stroke: C.ref, "stroke-width": 2 });
  const vtick = (g, x, y, color, h = 11) => { g.append(s("line", { x1: x, x2: x, y1: y - h, y2: y + h, stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round" })); g.append(s("line", { x1: x, x2: x, y1: y - h, y2: y + h, stroke: color, "stroke-width": 2.5, "stroke-linecap": "round" })); };
  // horizontal bar, square at the baseline, 4px rounded data end
  const bar = (x0, x1, y, h, fill) => {
    const w = Math.max(1, x1 - x0), r = Math.min(4, w, h / 2), t = y - h / 2, b = y + h / 2, e = x0 + w;
    return s("path", { d: `M${x0},${t}H${e - r}Q${e},${t} ${e},${t + r}V${b - r}Q${e},${b} ${e - r},${b}H${x0}Z`, fill });
  };
  const chip = (g, x, y, text) => {
    const w = tw(text, 12.5, 600) + 14;
    g.append(s("rect", { x, y: y - 11, width: w, height: 22, rx: 11, fill: C.wash }));
    g.append(T(x + w / 2, y + 4.5, text, { size: 12.5, wt: 600, fill: C.wapInk, anchor: "middle" }));
  };
  const pct = (v) => v + "%";
  /* Row-based chart layout shared by every dot/bar chart.
     cfg.items: [{label, strong, header, sep, tip, anchor(pi) -> value, paint(g, y, x, pi, geo)}]
     cfg.panels: [{title, lo, hi, ticks, fmt, padR}]; several panels sit side by side when wide enough,
     otherwise stack vertically. Row labels move above the marks when the chart is too narrow. */
  function rowsChart(svg, W, box, cfg) {
    const items = cfg.items, panels = cfg.panels, rh = cfg.rh || 36, GAP = 44;
    const labW = Math.ceil(Math.max(0, ...items.filter((r) => !r.header).map((r) => tw(r.label, 14, r.strong ? 600 : 400))));
    const side = panels.length === 1 || W >= (cfg.sideMin || 760);
    const groups = side ? [panels.map((_, i) => i)] : panels.map((_, i) => [i]);
    let y0 = 0;
    groups.forEach((pis) => {
      const above = labW + 20 > W * (cfg.labelShare || 0.4);
      const L = above ? 0 : labW + 20;
      const pw = (W - L - (pis.length - 1) * GAP) / pis.length;
      const geo = pis.map((pi, k) => {
        const p = panels[pi], x0 = L + k * (pw + GAP) + (p.padL || 0), x1 = L + k * (pw + GAP) + pw - (p.padR == null ? 44 : p.padR);
        return { p, pi, x0, x1, x: (v) => x0 + (x1 - x0) * (v - p.lo) / (p.hi - p.lo) };
      });
      let top = y0;
      if (geo.some((g) => g.p.title)) {
        geo.forEach((g) => g.p.title && svg.append(T(above ? 0 : g.x0, top + 14, g.p.title, { size: 13.5, wt: 600, fill: C.ink2 })));
        top += 30;
      }
      const tickY = top + 12; top += 24;
      let y = top;
      const pos = items.map((r) => {
        if (r.header) { const q = { y: y + 22 }; y += 34; return q; }
        const mh = cfg.markH || 8, q = above ? { ly: y + 15, y: y + 22 + mh, t: y, b: y + 36 + 2 * mh } : { y: y + rh / 2, t: y, b: y + rh };
        y = q.b; return q;
      });
      const bottom = y + 4;
      geo.forEach((g) => {
        // thin the ticks when their labels would collide
        let ticks = g.p.ticks;
        const step = Math.abs(g.x(ticks[1]) - g.x(ticks[0])), lw = Math.max(...ticks.map((v) => tw((g.p.fmt || pct)(v), 12)));
        if (ticks.length > 2 && step < lw + 10) ticks = ticks.filter((_, i) => i % 2 === 0);
        g.ticks = ticks;
      });
      geo.forEach((g) => g.ticks.forEach((v) => {
        const X = g.x(v), lab = (g.p.fmt || pct)(v), w = tw(lab, 12);
        svg.append(s("line", { x1: X, x2: X, y1: top - 4, y2: bottom, stroke: v === g.p.lo && g.p.lo === 0 ? C.axis : C.grid, "stroke-width": 1 }));
        const anchor = X - w / 2 < 0 ? "start" : X + w / 2 > W ? "end" : "middle";
        svg.append(T(anchor === "start" ? 0 : anchor === "end" ? W : X, tickY, lab, { size: 12, fill: C.ink4, anchor, extra: { class: "tick" } }));
      }));
      items.forEach((r, i) => {
        const q = pos[i];
        if (r.header) {
          svg.append(T(0, q.y, r.label, { size: 13, wt: 600, fill: C.ink3, extra: { class: "grp", stroke: "#fff", "stroke-width": 5, "paint-order": "stroke", "stroke-linejoin": "round" } }));
          if (i > 0) svg.append(s("line", { x1: 0, x2: W, y1: q.y - 24, y2: q.y - 24, stroke: C.axis }));
          return;
        }
        if (r.sep) svg.append(s("line", { x1: 0, x2: W, y1: q.t, y2: q.t, stroke: C.axis }));
        const g = s("g", { class: "row" });
        g.append(s("rect", { x: -8, y: q.t + 1, width: W + 16, height: q.b - q.t - 2, rx: 8, fill: "transparent", class: "hit" }));
        g.append(above ? T(0, q.ly, r.label, { size: 14, wt: r.strong ? 600 : 400, fill: r.strong ? C.ink : C.ink2 })
          : T(L - 14, q.y + 5, r.label, { size: 14, wt: r.strong ? 600 : 400, fill: r.strong ? C.ink : C.ink2, anchor: "end" }));
        geo.forEach((gg) => r.paint(g, q.y, gg.x, gg.pi, { x0: gg.x0, x1: gg.x1, W }));
        svg.append(g);
        const last = geo[geo.length - 1];
        if (r.tip) hover(box, g, r.tip, [Math.min(W - 20, last.x(r.anchor ? r.anchor(last.pi) : last.p.lo)), q.y]);
      });
      y0 = bottom + 30;
    });
    return y0 - 26;
  }
  const vcard = (...kids) => el("div", { class: "viz-card" }, ...kids);
  const panelHead = (title, sub) => el("h4", { class: "panel-title" }, title, sub ? el("span", { class: "n", text: sub }) : null);

  /* ---------------- results: RoboTwin ---------------- */
  function robotwinChart() {
    const R = P.robotwin;
    const items = [{ header: true, label: "Unwrapped reference policies" }];
    R.reference.forEach((r) => items.push({ label: r.policy, anchor: () => r.clean,
      tip: `<b>${r.policy}</b> (${r.family}, unwrapped)<br>Clean ${f1(r.clean)}% · Randomized ${f1(r.randomized)}%`,
      paint(g, y, x) {
        g.append(s("line", { x1: x(r.randomized), x2: x(r.clean), y1: y, y2: y, stroke: C.refLine, "stroke-width": 2 }));
        vtick(g, x(r.clean), y, C.clean, 9); g.append(ring(x(r.randomized), y));
      } }));
    items.push({ header: true, label: "Frozen policy, raw → with WAP" });
    R.paired.forEach((r) => items.push({ label: r.policy, strong: true, anchor: () => r.wap,
      tip: `<b>${r.policy}</b> (${r.family}, frozen)<br>Clean ${f1(r.clean)}%<br>Randomized, raw ${f1(r.raw)}%<br>Randomized + WAP <b>${f1(r.wap)}%</b> (+${f1(r.gain)})`,
      paint(g, y, x, pi, geo) {
        g.append(s("line", { x1: x(r.wap), x2: x(r.clean), y1: y, y2: y, stroke: C.refLine, "stroke-width": 2 }));
        g.append(s("line", { x1: x(r.raw), x2: x(r.wap), y1: y, y2: y, stroke: C.tint, "stroke-width": 8, "stroke-linecap": "round" }));
        vtick(g, x(r.clean), y, C.clean, 9);
        g.append(dot(x(r.raw), y, C.raw, 6)); g.append(dot(x(r.wap), y, C.wap, 7.5));
        g.append(T(x(r.raw) - 12, y + 4.5, f1(r.raw), { size: 13, fill: C.ink3, anchor: "end" }));
        g.append(T(x(r.wap), y - 14, f1(r.wap), { size: 13, wt: 600, fill: C.ink, anchor: "middle" }));
        chip(g, geo.x1 + 12, y, "+" + f1(r.gain));
      } }));
    const box = chart("RoboTwin2.0 success rates: raw versus with WAP", (svg, W, b) =>
      rowsChart(svg, W, b, { items, rh: 46, panels: [{ lo: 0, hi: 100, ticks: [0, 20, 40, 60, 80, 100], padR: 66 }], labelShare: 0.36 }));
    const tableRows = [...R.reference.map((r) => ({ cells: [r.policy, r.family, f1(r.clean), f1(r.randomized), "–", "–"] })),
      ...R.paired.map((r) => ({ cls: "ours", cells: [r.policy, r.family, f1(r.clean), f1(r.raw), f1(r.wap), "+" + f1(r.gain)] }))];
    return el("div", {},
      el("p", { class: "chart-intro", text: "RoboTwin2.0 Clean2Random: 50 tasks, 100 evaluation episodes per task. Randomized mixes clutter, background texture, lighting and physical variation." }),
      vcard(
        el("div", { class: "card-head" }, el("h4", { class: "card-title", text: "Success rate, %" }),
          legend([["dot", C.raw, "Randomized, raw policy"], ["dot", C.wap, "Randomized, policy + WAP"], ["tick", C.clean, "Clean (in-domain)"], ["ring", null, "Randomized, unwrapped reference"], ["chip", null, "Gain, points"]])),
        box.wrap, tableToggle(tableRows, ["Policy", "Family", "Clean", "Randomized (raw)", "Randomized + WAP", "Change"])),
      el("p", { class: "note", text: R.note + " π0.5 and X-WAM reach almost the same Clean accuracy, yet X-WAM drops much further under randomization, so its larger recovery reflects shift sensitivity rather than weaker clean competence." }));
  }

  /* ---------------- results: LIBERO-Plus ---------------- */
  function liberoChart() {
    const Lb = P.libero, pol = [...Lb.reference.map((r) => ({ ...r, kind: "ref" })), ...Lb.paired.map((r) => ({ ...r, kind: "pair" }))];
    const grid = el("div", { class: "small-multiples" });
    Lb.factors.forEach((fac, fi) => {
      const items = pol.map((r, i) => r.kind === "ref" ? {
        label: r.policy, anchor: () => r.scores[fi], tip: `<b>${r.policy}</b> · ${fac}<br>${f1(r.scores[fi])}% (unwrapped)`,
        paint(g, y, x) { g.append(ring(x(r.scores[fi]), y)); },
      } : {
        label: r.policy, strong: true, sep: i === Lb.reference.length, anchor: () => r.wap[fi],
        tip: `<b>${r.policy}</b> · ${fac}<br>raw ${f1(r.raw[fi])}% → WAP <b>${f1(r.wap[fi])}%</b><br>+${f1(r.gain[fi])} points`,
        paint(g, y, x, pi, geo) {
          g.append(s("line", { x1: x(r.raw[fi]), x2: x(r.wap[fi]), y1: y, y2: y, stroke: C.tint, "stroke-width": 7, "stroke-linecap": "round" }));
          g.append(dot(x(r.raw[fi]), y, C.raw, 5.5)); g.append(dot(x(r.wap[fi]), y, C.wap, 6.5));
          chip(g, geo.x1 + 10, y, "+" + f1(r.gain[fi]));
        },
      });
      const box = chart(`LIBERO-Plus ${fac} success rates`, (svg, W, b) =>
        rowsChart(svg, W, b, { items, rh: 34, panels: [{ lo: 30, hi: 100, ticks: [40, 60, 80, 100], padR: 62 }], labelShare: 0.42 }));
      const n = Lb.episodes[fac];
      grid.append(el("div", { class: "sm-cell" }, panelHead(fac, n ? `${n.toLocaleString()} episodes per policy` : "mean of the three factors"), box.wrap));
    });
    const tableRows = pol.map((r) => r.kind === "ref" ? { cells: [r.policy, "unwrapped", f1(r.original), ...r.scores.map(f1)] } :
      { cls: "ours", cells: [r.policy + " (raw → WAP)", "frozen", f1(r.original), ...r.raw.map((v, i) => `${f1(v)} → ${f1(r.wap[i])}`)] });

    // paired outcomes: rescue rate and paired change with CI (two panels, one unit each)
    const O = Lb.outcomes.rows, items2 = [];
    let lastPol = null;
    O.forEach((r) => {
      if (r.policy !== lastPol) { items2.push({ header: true, label: r.policy }); lastPol = r.policy; }
      const resc = 100 * r.rescue[0] / r.rescue[1], ret = 100 * r.retention[0] / r.retention[1];
      items2.push({ label: r.factor, anchor: (pi) => pi === 0 ? resc : r.ci[1],
        tip: `<b>${r.policy} · ${r.factor}</b><br>raw success ${r.raw[0]}/${r.raw[1]}<br>rescued ${r.rescue[0]}/${r.rescue[1]} (${resc.toFixed(1)}%)<br>retained ${r.retention[0]}/${r.retention[1]} (${ret.toFixed(1)}%)<br>paired change +${f1(r.change)} [${f1(r.ci[0])}, ${f1(r.ci[1])}]`,
        paint(g, y, x, pi) {
          if (pi === 0) {
            g.append(bar(x(0), x(resc), y, 14, C.wap));
            g.append(T(x(resc) + 8, y + 4.5, `${resc.toFixed(1)}%`, { size: 13, fill: C.ink2 }));
          } else {
            g.append(s("line", { x1: x(r.ci[0]), x2: x(r.ci[1]), y1: y, y2: y, stroke: C.wap, "stroke-width": 2 }));
            [r.ci[0], r.ci[1]].forEach((v) => g.append(s("line", { x1: x(v), x2: x(v), y1: y - 6, y2: y + 6, stroke: C.wap, "stroke-width": 2, "stroke-linecap": "round" })));
            g.append(dot(x(r.change), y, C.wap, 5.5));
            g.append(T(x(r.ci[1]) + 9, y + 4.5, `+${f1(r.change)}`, { size: 13, fill: C.ink2 }));
          }
        } });
    });
    const box2 = chart("Paired LIBERO-Plus outcomes: failure rescue and paired change", (svg, W, b) => rowsChart(svg, W, b, { items: items2, rh: 34, sideMin: 720, panels: [
      { title: "Raw failures rescued by WAP", lo: 0, hi: 100, ticks: [0, 25, 50, 75, 100], padR: 50 },
      { title: "Paired change, points (95% CI)", lo: 0, hi: 40, ticks: [0, 10, 20, 30, 40], fmt: (v) => (v ? "+" + v : "0"), padR: 46 }] }));
    const rows2 = O.map((r) => {
      const resc = 100 * r.rescue[0] / r.rescue[1], ret = 100 * r.retention[0] / r.retention[1];
      return { cells: [`${r.policy} · ${r.factor}`, `${r.raw[0]}/${r.raw[1]}`, `${r.rescue[0]}/${r.rescue[1]} (${resc.toFixed(1)}%)`, `${r.retention[0]}/${r.retention[1]} (${ret.toFixed(1)}%)`, `${r.clean[0]}/${r.clean[1]}`, `+${f1(r.change)} [${f1(r.ci[0])}, ${f1(r.ci[1])}]`] };
    });
    return el("div", {},
      el("p", { class: "chart-intro", text: "LIBERO-Plus: one factor varied at a time. Avg. is the unweighted mean of Light, Background and Noise. Mean success rises from 82.6% to 92.9% for π0 and from 71.4% to 92.9% for Fast-WAM." }),
      vcard(
        el("div", { class: "card-head" }, el("h4", { class: "card-title", text: "Success rate by factor, %" }),
          legend([["dot", C.raw, "Raw policy"], ["dot", C.wap, "Policy + WAP"], ["ring", null, "Unwrapped reference policy"], ["chip", null, "Gain, points"]])),
        grid, tableToggle(tableRows, ["Policy", "", "Original", ...Lb.factors])),
      el("p", { class: "note", text: Lb.note }),
      el("h3", { class: "subhead", text: "Rescued failures outweigh lost successes" }),
      el("p", { class: "subnote", text: "Each raw episode is paired with its WAP episode from the same reset and seed. Both policies keep every raw success under Light and Background; under Noise, 51 π0 and 81 Fast-WAM successes are lost, yet every paired change stays above zero." }),
      vcard(box2.wrap, tableToggle(rows2, ["Policy · factor", "Raw success", "Failure rescue", "Success retention", "Clean-scene success on shared failures", "Paired change [95% CI]"])),
      el("p", { class: "note", text: Lb.outcomes.note }));
  }

  /* ---------------- results: real robot ---------------- */
  function realChart() {
    const Rr = P.real;
    const trials = el("div", { class: "trials", role: "img", "aria-label": "Real-robot trial outcomes per condition" });
    const line = (who, [k, n], kind) => el("div", { class: "line " + kind },
      el("span", { class: "who", text: who }),
      el("span", { class: "dots" }, Array.from({ length: n }, (_, i) => el("span", { class: "dot" + (i < k ? " s" : ""), title: i < k ? "success" : "failure" }))),
      el("span", { class: "count" }, el("b", { text: `${k}/${n}` }), ` · ${Math.round(100 * k / n)}%`));
    Rr.conditions.forEach((c) => {
      trials.append(el("div", { class: "trial-row" + (c.ood ? "" : " id") },
        el("div", { class: "cond" }, c.name, el("small", { text: c.ood ? "held-out shift" : "training appearance" })),
        el("div", { class: "lines" }, line("π0.5", c.raw, "raw"), line("π0.5 + WAP", c.wap, "wap"))));
    });
    const o = Rr.overall;
    const tableRows = Rr.conditions.map((c) => ({ cells: [c.name, `${c.raw[0]}/${c.raw[1]} (${(100 * c.raw[0] / c.raw[1]).toFixed(1)}%)`, `${c.wap[0]}/${c.wap[1]} (${(100 * c.wap[0] / c.wap[1]).toFixed(1)}%)`] }));
    tableRows.push({ cls: "ours", cells: ["Overall OOD", `${o.raw[0]}/${o.raw[1]} (20.0%)`, `${o.wap[0]}/${o.wap[1]} (73.3%)`] });
    const meter = (k, n, ci, color) => el("div", { class: "meter", role: "img", "aria-label": `${(100 * k / n).toFixed(1)}% with 95% CI ${ci[0]}–${ci[1]}%` },
      el("span", { class: "ci", style: `left:${ci[0]}%;width:${ci[1] - ci[0]}%` }),
      el("span", { class: "fill", style: `width:${100 * k / n}%;background:${color}` }));
    return el("div", {},
      el("p", { class: "chart-intro", text: "Cloth folding on a Piper arm with a π0.5 checkpoint post-trained on 511 in-domain episodes. Each dot is one trial; filled dots succeeded." }),
      vcard(
        el("div", { class: "card-head" }, el("h4", { class: "card-title", text: "Trials per condition" }),
          legend([["dot", C.raw, "π0.5 alone"], ["dot", C.wap, "π0.5 + WAP"], ["ring", null, "Failed trial"]])),
        trials,
        el("div", { class: "overall-card" },
          el("div", { class: "raw" }, el("span", { class: "k" }, el("i", { class: "k-dot", style: `--c:${C.raw}` }), "π0.5 alone"), el("strong", { text: "6/30" }), meter(6, 30, o.raw_ci, C.raw),
            el("span", { text: `Overall OOD, π0.5 alone · 20.0% (95% CI ${o.raw_ci[0]}–${o.raw_ci[1]}%)` })),
          el("div", { class: "wap" }, el("span", { class: "k" }, el("i", { class: "k-dot", style: `--c:${C.wap}` }), "π0.5 + WAP"), el("strong", { text: "22/30" }), meter(22, 30, o.wap_ci, C.wap),
            el("span", { text: `Overall OOD, π0.5 + WAP · 73.3% (95% CI ${o.wap_ci[0]}–${o.wap_ci[1]}%)` }))),
        tableToggle(tableRows, ["Condition", "π0.5", "π0.5 + WAP"])),
      el("p", { class: "note", text: Rr.note + " All real-world OOD conditions are zero-shot: translator SFT uses simulator data only, and π0.5 post-training sees only in-domain appearance." }));
  }

  function results() {
    const panel = $("#result-panel");
    const make = { robotwin: robotwinChart, libero: liberoChart, real: realChart }, cache = {};
    const show = (k) => {
      $$("#result-tabs button").forEach((b) => { b.classList.toggle("active", b.dataset.bench === k); b.setAttribute("aria-selected", b.dataset.bench === k); });
      cache[k] = cache[k] || make[k]();
      panel.replaceChildren(cache[k]); renderIn(panel);
    };
    $("#result-tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.bench); });
    show("robotwin");
  }

  /* ---------------- ablations ---------------- */
  // rows: [{label, value, ref?, color?, strong?, header?, tipHtml}]
  function barPanel(title, rows, opts = {}) {
    const fmtVal = opts.fmtVal || f1;
    const items = rows.map((r) => r.header ? r : {
      label: r.label, strong: r.strong, tip: r.tipHtml, anchor: () => Math.max(r.value, r.ref == null ? 0 : r.ref),
      paint(g, y, x) {
        g.append(bar(x(0), x(r.value), y, opts.bh || 14, r.color || C.wap));
        if (r.ref != null) vtick(g, x(r.ref), y, C.raw, 11);
        g.append(T(x(Math.max(r.value, r.ref == null ? 0 : r.ref)) + 9, y + 4.5, fmtVal(r.value), { size: 13, wt: r.strong ? 600 : 400, fill: r.strong ? C.ink : C.ink2 }));
      },
    });
    const box = chart(title, (svg, W, b) => rowsChart(svg, W, b, { items, rh: opts.rh || 36,
      panels: [{ lo: 0, hi: opts.max || 100, ticks: opts.ticks || [0, 25, 50, 75, 100], fmt: opts.fmt, padR: opts.padR || 54 }], labelShare: opts.labelShare }));
    return el("div", { class: opts.bare ? null : "sm-cell" }, title ? panelHead(title, opts.sub) : null, box.wrap);
  }
  function ablations() {
    const A = P.ablation, panel = $("#ablation-panel"), cache = {};
    const pols = ["π0", "Fast-WAM"];
    const views = {
      inputs() {
        const facBar = el("div", { class: "tabs seg small", role: "tablist", "aria-label": "Factor" });
        const holder = el("div", { class: "small-multiples two" });
        const panels = {};
        const draw = (fac) => {
          [...facBar.children].forEach((b) => { b.classList.toggle("active", b.dataset.f === fac); b.setAttribute("aria-selected", b.dataset.f === fac); });
          panels[fac] = panels[fac] || pols.map((p) => barPanel(p, A.variants.map((v) => ({
            label: v.name, value: v[p][fac], ref: A.raw_subset[p][fac], strong: false,
            tipHtml: `<b>${p} · ${v.name}</b><br>${fac}: ${f1(v[p][fac])}%<br>raw OOD on the same subset: ${f1(A.raw_subset[p][fac])}%`,
          })), {}));
          holder.replaceChildren(...panels[fac]); renderIn(holder);
        };
        A.factors.forEach((f) => facBar.append(el("button", { role: "tab", "data-f": f, text: f === "Mean" ? "Three-factor mean" : f, onclick: () => draw(f) })));
        draw("Mean");
        const rowsT = A.variants.flatMap((v) => pols.map((p) => ({ cells: [v.name, p, ...A.factors.map((f) => f1(v[p][f]))] })));
        pols.forEach((p) => rowsT.push({ cls: "group", cells: ["Raw OOD (same subset)", p, ...A.factors.map((f) => f1(A.raw_subset[p][f]))] }));
        return el("div", {},
          vcard(el("div", { class: "card-head" }, el("div", { class: "seg-wrap" }, facBar),
            legend([["sq", C.wap, "Ablation translator"], ["tick", C.raw, "Raw OOD on the same episodes"]])),
          holder, tableToggle(rowsT, ["Inputs", "Policy", ...A.factors])),
          el("p", { class: "note", text: "Depth alone leaves appearance under-determined; one episode-agnostic reference cannot fix object identity; text grounds objects and layout; adding the OOD RGB leaks shifted textures back into the output. Overall, depth preserves spatial geometry, structured text anchors object identity and layout, and the in-domain reference specifies camera-level appearance while omitting raw OOD RGB prevents nuisance leakage, confirming that the joint text + reference + depth prompt is the most effective design across both policy families under the same training budget. " + A.note }));
      },
      baselines() {
        const holder = el("div", { class: "small-multiples two" });
        holder.append(...pols.map((p) => barPanel(p, A.traditional.map((t) => ({
          label: `${t.name} · ${t.shift}`, value: t[p], ref: A.raw_subset[p][t.shift], color: C.alt,
          tipHtml: `<b>${t.name}</b> on ${t.shift}, ${p}<br>${f1(t[p])}%<br>raw OOD on the same subset: ${f1(A.raw_subset[p][t.shift])}%`,
        })), { labelShare: 0.5 })));
        const rowsT = A.traditional.map((t) => ({ cells: [t.name, t.shift, f1(t["π0"]), f1(A.raw_subset["π0"][t.shift]), f1(t["Fast-WAM"]), f1(A.raw_subset["Fast-WAM"][t.shift])] }));
        return el("div", {},
          vcard(el("div", { class: "card-head" }, el("h4", { class: "card-title", text: "Success rate, %" }),
            legend([["sq", C.alt, "Classical image processing"], ["tick", C.raw, "Raw OOD on the same episodes"]])),
          holder, tableToggle(rowsT, ["Method", "Shift", "π0", "π0 raw", "Fast-WAM", "Fast-WAM raw"])),
          el("p", { class: "note", text: "Classical image processing (CLAHE, non-local means denoising and histogram matching) falls well below WAP and frequently degrades raw OOD performance (e.g., 66.7% and 30.8% under Background histogram matching), confirming that pixel-level remapping cannot substitute for generative observation rewriting." }));
      },
      controls() {
        const I = P.controls.i2i, G = P.controls.gt_depth;
        const holder = el("div", { class: "small-multiples two" });
        I.rows.forEach((r) => {
          const items = I.factors.map((f, i) => {
            const vals = [r.raw[i], r.sana[i], r.wap[i]];
            return { label: f, strong: f === "Mean", sep: f === "Mean", anchor: () => Math.max(...vals),
              tip: `<b>${r.policy} · ${f}</b><br>raw ${f1(r.raw[i])}%<br>SANA-Sprint I2I ${f1(r.sana[i])}%<br>WAP <b>${f1(r.wap[i])}%</b>`,
              paint(g, y, x) {
                g.append(s("line", { x1: x(Math.min(...vals)), x2: x(Math.max(...vals)), y1: y, y2: y, stroke: C.refLine, "stroke-width": 2 }));
                g.append(dot(x(r.raw[i]), y, C.raw, 6)); g.append(dot(x(r.sana[i]), y, C.alt, 6)); g.append(dot(x(r.wap[i]), y, C.wap, 7));
                g.append(T(x(r.wap[i]) + 13, y + 4.5, f1(r.wap[i]), { size: 13, wt: 600, fill: C.ink }));
              } };
          });
          const box = chart(`${r.policy}: raw, SANA-Sprint and WAP`, (svg, W, b) => rowsChart(svg, W, b, { items, rh: 38, panels: [{ lo: 40, hi: 100, ticks: [40, 60, 80, 100], padR: 44 }] }));
          holder.append(el("div", { class: "sm-cell" }, panelHead(r.policy), box.wrap));
        });
        const rowsT = I.rows.flatMap((r) => [["raw", r.raw], ["SANA-Sprint", r.sana], ["WAP", r.wap]].map(([n, v]) => ({ cls: n === "WAP" ? "ours" : null, cells: [`${r.policy} ${n}`, ...v.map(f1)] })));
        const gt = el("div", { class: "table-scroll" }, el("table", {}, el("thead", {}, el("tr", {}, ["Depth used by WAP", ...G.factors].map((h) => el("th", { text: h })))),
          el("tbody", {}, G.rows.flatMap((r) => [["estimated (DA3)", r.estimated], ["simulator", r.simulator]].map(([n, v]) => el("tr", { class: n === "simulator" ? "sim" : null }, [`${r.policy}, ${n}`, ...v.map(f1)].map((c) => el("td", { text: c }))))))));
        return el("div", {},
          el("h3", { class: "subhead first", text: "A learned image-to-image baseline" }),
          el("p", { class: "subnote", text: I.note + " Its three-factor mean is 73.4% for π0 and 62.4% for Fast-WAM, below the raw 82.6% and 71.4% and the 92.9% of WAP; it lowers success in every entry except Fast-WAM under Background. Conditioning on the OOD RGB carries the shifted appearance into the output." }),
          vcard(el("div", { class: "card-head" }, el("h4", { class: "card-title", text: "Success rate, %" }),
            legend([["dot", C.raw, "Raw policy"], ["dot", C.alt, "SANA-Sprint OOD-RGB → RGB"], ["dot", C.wap, "WAP"]])),
          holder, tableToggle(rowsT, ["", ...I.factors])),
          el("h3", { class: "subhead", text: "Ground-truth depth changes little" }),
          el("p", { class: "subnote", text: G.note + " Success changes by 0.0 to 0.9 points per factor. The three-factor mean moves from 92.9% to 93.3% for π0 and from 92.9% to 93.2% for Fast-WAM." }), el("div", { class: "narrow-table" }, gt),
          el("p", { class: "note", text: P.controls.unperturbed }));
      },
    };
    const show = (k) => {
      $$("#ablation-tabs button").forEach((b) => { b.classList.toggle("active", b.dataset.view === k); b.setAttribute("aria-selected", b.dataset.view === k); });
      cache[k] = cache[k] || views[k]();
      panel.replaceChildren(cache[k]); renderIn(panel);
    };
    $("#ablation-tabs").addEventListener("click", (e) => { const b = e.target.closest("button"); if (b) show(b.dataset.view); });
    show("inputs");
  }

  /* ---------------- analysis ---------------- */
  function analysis() {
    const E = P.errors;
    // shares of one whole: a tall segmented bar plus a ranked list
    const SEG = ["#3c4043", "#80868b", "#c4c7cc"], SEGINK = ["#fff", "#fff", "#202124"];
    const segBox = chart("Share of failed translations by cause", (svg, W, b) => {
      const h = 28, y = 4; let x0 = 0;
      const total = E.shares.reduce((a, r) => a + r.pct, 0), gapN = E.shares.length - 1;
      E.shares.forEach((r, i) => {
        const w = (W - 2 * gapN) * r.pct / total, g = s("g", { class: "row" });
        g.append(s("rect", { x: x0, y, width: w, height: h, rx: 4, fill: SEG[i], class: "seg" }));
        const lab = r.pct + "%";
        if (tw(lab, 13, 600) + 16 < w) g.append(T(x0 + 8, y + h / 2 + 4.5, lab, { size: 13, wt: 600, fill: SEGINK[i] }));
        svg.append(g);
        hover(b, g, `<b>${r.mode}</b><br>${r.pct}% of failures`, [x0 + w / 2, y]);
        x0 += w + 2;
      });
      return h + 8;
    });
    $("#error-chart").append(segBox.wrap,
      el("ol", { class: "share-list" }, E.shares.map((r, i) => el("li", {}, el("i", { style: `background:${SEG[i]}` }), el("span", { class: "lab", text: r.mode }), el("b", { text: r.pct + "%" })))),
      el("p", { class: "note left", text: E.note }));

    const Tm = P.runtime.per_call;
    const latRows = Tm.rows.flatMap((r) => [{ header: true, label: r.dataset },
      ...Tm.components.map((c, i) => ({ label: c, value: r.values[i], color: C.base, tipHtml: `<b>${r.dataset}</b> · ${c}<br>median ${r.values[i].toFixed(3)} s` })),
      { label: "Server total", value: r.server, strong: true, tipHtml: `<b>${r.dataset}</b><br>translation server, median ${r.server.toFixed(3)} s` }]);
    $("#latency-chart").append(
      legend([["sq", C.base, "Component"], ["sq", C.wap, "Translation server total"]], "left"),
      barPanel("", latRows, { max: 8, ticks: [0, 2, 4, 6, 8], fmt: (v) => v + " s", fmtVal: (v) => v.toFixed(2) + " s", rh: 30, bh: 12, padR: 56, bare: true, labelShare: 0.5 }),
      el("p", { class: "note left", text: Tm.note }));

    const Rn = P.runtime.episodes;
    const eff = el("div", { class: "small-multiples two" });
    eff.append(barPanel("Control steps, change vs. raw", Rn.rows.map((r) => {
      const ch = 100 * (r.steps[1] - r.steps[0]) / r.steps[0];
      return { label: r.setting, value: -ch, tipHtml: `<b>${r.setting}</b><br>control steps ${f1(r.steps[0])} → ${f1(r.steps[1])}<br>policy calls ${f1(r.calls[0])} → ${f1(r.calls[1])}` };
    }), { max: 40, ticks: [0, 10, 20, 30, 40], fmt: (v) => (v ? "−" : "") + v + "%", fmtVal: (v) => "−" + v.toFixed(1) + "%", rh: 46, padR: 62 }));
    // episode time: raw vs WAP (execution + translation), one seconds axis
    const items = Rn.rows.map((r) => {
      const exec = r.time[1] - r.translation;
      return { label: r.setting, anchor: () => r.time[1],
        tip: `<b>${r.setting}</b><br>raw episode ${f1(r.time[0])} s<br>WAP episode ${f1(r.time[1])} s<br>of which translation ${f1(r.translation)} s`,
        paint(g, y, x) {
          g.append(bar(x(0), x(r.time[0]), y - 7, 10, C.raw));
          g.append(s("rect", { x: x(0), y: y + 2, width: Math.max(1, x(exec) - x(0)), height: 10, fill: C.wap }));
          g.append(bar(x(exec) + 2, x(r.time[1]), y + 7, 10, "url(#wap-hatch)"));
          g.append(T(x(r.time[0]) + 7, y - 2.5, f1(r.time[0]), { size: 12, fill: C.ink3 }));
          g.append(T(x(r.time[1]) + 7, y + 11.5, f1(r.time[1]), { size: 12, wt: 600, fill: C.ink2 }));
        } };
    });
    const tbox = chart("Episode time, raw versus WAP", (svg, W, b) => {
      const defs = s("defs"), pat = s("pattern", { id: "wap-hatch", width: 5, height: 5, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" });
      pat.append(s("rect", { width: 5, height: 5, fill: C.tint }), s("line", { x1: 0, y1: 0, x2: 0, y2: 5, stroke: C.wap, "stroke-width": 1.6 }));
      defs.append(pat); svg.append(defs);
      return rowsChart(svg, W, b, { items, rh: 46, markH: 13, panels: [{ lo: 0, hi: 1600, ticks: [0, 400, 800, 1200, 1600], fmt: (v) => v + " s", padR: 54 }] });
    });
    eff.append(el("div", { class: "sm-cell" }, panelHead("Episode time, seconds"), tbox.wrap,
      legend([["sq", C.raw, "raw"], ["sq", C.wap, "WAP, execution"], ["hatch", null, "WAP, translation"]], "left")));
    const rowsT = Rn.rows.map((r) => ({ cells: [r.setting, `${f1(r.steps[0])} → ${f1(r.steps[1])}`, `${f1(r.calls[0])} → ${f1(r.calls[1])}`, `${f1(r.time[0])} → ${f1(r.time[1])}`, f1(r.translation)] }));
    $("#efficiency-chart").append(el("p", { class: "card-lede", text: "On episodes that succeed both with and without WAP, the policies often complete the same tasks with fewer actions and fewer policy calls. Translation still increases total time: about 7.1–9.0 s per query." }),
      eff, tableToggle(rowsT, ["Setting", "Control steps", "Policy calls", "Episode time (s)", "Translation (s)"]), el("p", { class: "note left", text: Rn.note }));
  }


  /* ---------------- misc ---------------- */
  function bib() {
    $("#copy-bib").onclick = () => navigator.clipboard.writeText($("#bibtex").textContent).then(() => { $("#copy-bib").textContent = "Copied"; setTimeout(() => ($("#copy-bib").textContent = "Copy"), 1500); });
  }
  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: 0.04 });
    $$(".reveal").forEach((n) => io.observe(n));
  }

  hero(); figures(); rows(); dialog(); compares(); results(); ablations(); analysis(); renderIn(document.body); bib(); reveal();
})();
