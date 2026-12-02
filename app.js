/* Fiction v1 project page. Reads window.FICTION from data/site-data.js. No dependencies. */
(function () {
  "use strict";
  const D = window.FICTION;
  const $ = (s, r = document) => r.querySelector(s);
  const el = (tag, attrs = {}, ...kids) => {
    const n = document.createElement(tag);
    for (const [k, v] of Object.entries(attrs)) {
      if (k === "class") n.className = v;
      else if (k === "text") n.textContent = v;
      else if (k.startsWith("on")) n.addEventListener(k.slice(2), v);
      else n.setAttribute(k, v);
    }
    kids.flat().forEach((c) => c != null && n.append(c));
    return n;
  };
  const pct = (s, n) => (100 * s / n).toFixed(2) + "%";
  const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- hero carousel ---------- */
  function hero() {
    const media = $("#hero-media"), tabs = $("#hero-tabs");
    let idx = 0;
    const cards = D.hero.map((h, i) => {
      const v = el("video", { muted: "", loop: "", playsinline: "", preload: i === 0 ? "auto" : "none", poster: h.poster, "aria-label": h.title });
      v.muted = true;
      v.src = h.video;
      const c = el("div", { class: "hero-card", role: "button", "aria-label": "Open " + h.title, onclick: () => (i === idx ? openCase(h.case) : show(i)) }, v);
      media.append(c);
      tabs.append(el("button", { role: "tab", text: h.tab, onclick: () => show(i) }));
      return c;
    });
    function show(i) {
      idx = (i + cards.length) % cards.length;
      cards.forEach((c, j) => {
        const d = (j - idx + cards.length) % cards.length;
        c.dataset.pos = d === 0 ? "active" : d === 1 ? "next" : d === cards.length - 1 ? "prev" : "hidden";
        c.style.opacity = c.dataset.pos === "hidden" ? 0 : "";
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

  /* ---------- inputs explainer ---------- */
  function inputDemo() {
    const box = $("#input-demo");
    D.inputDemo.forEach((f) => box.append(el("figure", {}, el("img", { src: f.src, alt: f.caption, loading: "lazy" }), el("figcaption", { text: f.caption }))));
  }

  /* ---------- case cards and rows ---------- */
  function card(id) {
    const c = D.cases[id];
    const badge = c.success ? el("span", { class: "case-badge ok", text: c.raw_success ? "kept ✓" : "rescued ✓" }) : el("span", { class: "case-badge bad", text: "still fails ✗" });
    const video = el("video", { muted: "", loop: "", playsinline: "", preload: "none" });
    video.muted = true;
    const b = el("button", { class: "case-card", "aria-label": c.title + ": " + c.instruction },
      el("span", { class: "case-visual" }, badge, el("img", { src: c.card_poster, alt: "", loading: "lazy" }), video),
      el("span", { class: "case-label", text: c.title }),
      el("span", { class: "case-instr", text: c.instruction }));
    b.addEventListener("mouseenter", () => { if (!video.src) video.src = c.card_video; video.play().then(() => b.classList.add("playing")).catch(() => {}); });
    b.addEventListener("mouseleave", () => { video.pause(); b.classList.remove("playing"); });
    b.addEventListener("click", () => { if (!b.dataset.dragged) openCase(id); });
    return b;
  }
  function row(title, sub, ids) {
    const track = el("div", { class: "marquee-track" }, ids.map(card));
    const marquee = el("div", { class: "marquee" }, track);
    const scrollBy = (dir) => marquee.scrollBy({ left: dir * 640, behavior: "smooth" });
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
      if (moved) { track.querySelectorAll(".case-card").forEach((b) => (b.dataset.dragged = "1")); setTimeout(() => track.querySelectorAll(".case-card").forEach((b) => delete b.dataset.dragged), 0); }
    });
    return el("div", { class: "case-row" },
      el("div", { class: "row-heading" }, el("div", {}, el("h3", { text: title }), el("span", { text: sub })),
        el("div", { class: "row-controls" }, el("button", { "aria-label": "Scroll left", text: "←", onclick: () => scrollBy(-1) }), el("button", { "aria-label": "Scroll right", text: "→", onclick: () => scrollBy(1) }))),
      marquee);
  }
  function rows() {
    const box = $("#case-rows");
    D.families.forEach((f) => box.append(row(f.name, f.sub, f.cases)));
    if (D.retention.length) box.append(row("Already working, still working", "π0.5 succeeded alone and with Fiction in front of it", D.retention));
    $("#failure-row").append(row("Where it still fails", "π0.5 failed with and without Fiction", D.failures));
  }

  /* ---------- dialog ---------- */
  const order = () => [...D.families.flatMap((f) => f.cases), ...D.retention, ...D.failures];
  let current = null;
  function openCase(id) {
    const c = D.cases[id], dlg = $("#case-dialog");
    current = id;
    $("#dialog-title").textContent = c.title;
    $("#dlg-instr").textContent = "“" + c.instruction + "”";
    const res = (ok) => el("span", { class: ok ? "ok" : "bad", text: ok ? "success" : "failure" });
    $("#dlg-outcome").replaceChildren(
      el("div", {}, el("span", { text: "π0.5 alone (official baseline)" }), res(c.raw_success)),
      el("div", {}, el("span", { text: "π0.5 + Fiction v1" }), res(c.success)));
    $("#dlg-ref").src = c.reference;
    $("#dlg-meta").textContent = `Task ${c.task} · episode seed ${c.seed} · ${c.decisions} policy queries shown · step-2000 weights`;
    for (const [sel, src] of [["#dlg-triptych", c.triptych], ["#dlg-rollout", c.rollout]]) {
      const v = $(sel); v.src = src; v.muted = true; v.play().catch(() => {});
    }
    if (!dlg.open) { dlg.showModal(); document.body.classList.add("modal-open"); }
  }
  function step(d) {
    const o = order(); openCase(o[(o.indexOf(current) + d + o.length) % o.length]);
  }
  function dialog() {
    const dlg = $("#case-dialog");
    const close = () => { dlg.close(); };
    dlg.addEventListener("close", () => { document.body.classList.remove("modal-open"); ["#dlg-triptych", "#dlg-rollout"].forEach((s) => $(s).pause()); });
    $("#dialog-close").onclick = close;
    dlg.addEventListener("click", (e) => { if (e.target === dlg) close(); });
    $("#dlg-prev").onclick = () => step(-1);
    $("#dlg-next").onclick = () => step(1);
    dlg.addEventListener("keydown", (e) => { if (e.key === "ArrowLeft") step(-1); if (e.key === "ArrowRight") step(1); });
  }

  /* ---------- before/after sliders ---------- */
  function compares() {
    const grid = $("#compare-grid");
    D.compares.forEach((p) => {
      const box = el("div", { class: "compare", role: "slider", tabindex: "0", "aria-label": "Comparison handle, " + p.caption, "aria-valuemin": "0", "aria-valuemax": "100", "aria-valuenow": "50" },
        el("img", { src: p.before, alt: "Randomized scene, three cameras", loading: "lazy" }),
        el("img", { class: "after", src: p.after, alt: "Fiction output, three cameras", loading: "lazy" }),
        el("span", { class: "handle" }), el("span", { class: "tagl", text: "camera (shifted)" }), el("span", { class: "tagr", text: "Fiction v1" }));
      const set = (f) => { f = Math.max(0, Math.min(100, f)); box.style.setProperty("--split", f + "%"); box.setAttribute("aria-valuenow", Math.round(f)); };
      let drag = false;
      const at = (e) => { const r = box.getBoundingClientRect(); set(100 * (e.clientX - r.left) / r.width); };
      box.addEventListener("pointerdown", (e) => { drag = true; box.setPointerCapture(e.pointerId); at(e); });
      box.addEventListener("pointermove", (e) => drag && at(e));
      box.addEventListener("pointerup", () => (drag = false));
      box.addEventListener("keydown", (e) => { const v = +box.getAttribute("aria-valuenow"); if (e.key === "ArrowLeft") set(v - 5); if (e.key === "ArrowRight") set(v + 5); });
      grid.append(el("div", {}, box, el("p", { class: "compare-caption", text: p.caption })));
    });
  }

  /* ---------- results bars ---------- */
  function results() {
    const bars = $("#result-bars");
    function render(key) {
      const r = D.results5k[key];
      bars.replaceChildren(...[["π0.5 alone", r.raw, "var(--raw)"], ["π0.5 + Fiction v1", r.fic, "var(--fic)"]].map(([name, [s, n], color]) => {
        const fill = el("span", { class: "bar-fill", style: `width:0;background:${color}` });
        requestAnimationFrame(() => requestAnimationFrame(() => (fill.style.width = (100 * s / n) + "%")));
        return el("div", { class: "bar-row" }, el("span", { class: "name", text: name }), el("span", { class: "bar-track" }, fill),
          el("span", { class: "value" }, pct(s, n), " ", el("small", { text: `(${s.toLocaleString()}/${n.toLocaleString()})` })));
      }));
    }
    $("#result-tabs").addEventListener("click", (e) => {
      const b = e.target.closest("button"); if (!b) return;
      [...$("#result-tabs").children].forEach((x) => x.classList.toggle("active", x === b));
      render(b.dataset.subset);
    });
    render("overall");
  }

  /* ---------- per-task dumbbell chart ---------- */
  function perTask() {
    const wrap = $("#viz-wrap"), tip = $("#viz-tip"), NS = "http://www.w3.org/2000/svg";
    const s = (tag, a) => { const n = document.createElementNS(NS, tag); for (const k in a) n.setAttribute(k, a[k]); return n; };
    let svg = null;
    function draw(sort) {
      const rows = D.perTask.map((t) => ({ ...t, r: 100 * t.raw / t.n, f: 100 * t.fic / t.n }));
      rows.sort(sort === "name" ? (a, b) => a.task.localeCompare(b.task) : sort === "fic" ? (a, b) => b.f - a.f : (a, b) => (b.f - b.r) - (a.f - a.r));
      const W = 1100, L = 210, R = 70, rowH = 22, top = 30, H = top + rows.length * rowH + 12;
      const x = (v) => L + (W - L - R) * v / 100;
      if (svg) svg.remove();
      svg = s("svg", { viewBox: `0 0 ${W} ${H}`, role: "img", "aria-label": "Per-task success rate with and without Fiction" });
      for (let v = 0; v <= 100; v += 25) {
        svg.append(s("line", { x1: x(v), x2: x(v), y1: top - 8, y2: H - 8, stroke: "var(--grid)", "stroke-width": 1 }));
        const t = s("text", { x: x(v), y: top - 14, "text-anchor": "middle", "font-size": 12, fill: "var(--text-secondary)" }); t.textContent = v + "%"; svg.append(t);
      }
      rows.forEach((t, i) => {
        const y = top + i * rowH + rowH / 2;
        const g = s("g", { tabindex: "0" });
        const lab = s("text", { x: L - 12, y: y + 4, "text-anchor": "end", "font-size": 12.5, fill: "var(--text-primary)" }); lab.textContent = t.task.replace(/_/g, " ");
        g.append(s("rect", { x: 0, y: y - rowH / 2, width: W, height: rowH, fill: "transparent" }), lab,
          s("line", { x1: x(Math.min(t.r, t.f)), x2: x(Math.max(t.r, t.f)), y1: y, y2: y, stroke: "#c9d3e0", "stroke-width": 2 }),
          s("circle", { cx: x(t.r), cy: y, r: 5, fill: "var(--raw)", stroke: "var(--surface-1)", "stroke-width": 2 }),
          s("circle", { cx: x(t.f), cy: y, r: 5, fill: "var(--fic)", stroke: "var(--surface-1)", "stroke-width": 2 }));
        const show = (e) => {
          tip.innerHTML = `<b>${t.task.replace(/_/g, " ")}</b><br>π0.5 alone: ${t.r.toFixed(0)}% (${t.raw}/${t.n})<br>+ Fiction v1: ${t.f.toFixed(0)}% (${t.fic}/${t.n})<br>change: ${(t.f - t.r >= 0 ? "+" : "") + (t.f - t.r).toFixed(0)} pts`;
          const wr = wrap.getBoundingClientRect(), sc = wr.width / W;
          tip.style.left = Math.min(wr.width - 200, x(Math.max(t.r, t.f)) * sc + 14) + "px";
          tip.style.top = (y * sc - 30) + "px"; tip.style.opacity = 1;
          g.querySelector("rect").setAttribute("fill", "#f4f6f9");
        };
        const hide = () => { tip.style.opacity = 0; g.querySelector("rect").setAttribute("fill", "transparent"); };
        g.addEventListener("mouseenter", show); g.addEventListener("focus", show);
        g.addEventListener("mouseleave", hide); g.addEventListener("blur", hide);
        svg.append(g);
      });
      wrap.prepend(svg);
      const tb = el("table", {}, el("thead", {}, el("tr", {}, ["Task", "π0.5 alone", "+ Fiction v1", "Change"].map((h) => el("th", { text: h })))),
        el("tbody", {}, rows.map((t) => el("tr", {}, el("td", { text: t.task }), el("td", { text: `${t.raw}/${t.n}` }), el("td", { text: `${t.fic}/${t.n}` }), el("td", { text: `${t.fic - t.raw >= 0 ? "+" : ""}${t.fic - t.raw}` })))));
      $("#viz-table").replaceChildren(tb);
    }
    $("#viz-sort").onchange = (e) => draw(e.target.value);
    $("#viz-table-toggle").onclick = (e) => { const on = $("#viz-table").classList.toggle("show"); e.target.setAttribute("aria-pressed", on); e.target.textContent = on ? "Hide table" : "Show table"; };
    draw("gain");
  }

  /* ---------- reveal on scroll ---------- */
  function reveal() {
    const io = new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("visible"); io.unobserve(e.target); } }), { threshold: 0.08 });
    document.querySelectorAll(".reveal").forEach((n) => io.observe(n));
  }

  hero(); inputDemo(); rows(); dialog(); compares(); results(); perTask(); reveal();
})();
