/* =====================================================================
   Unit 6 slidebook · interactive visuals
   Uses window.SB (slidebook.js) and window.Depth (depth.js; 3D once, for
   search on a landscape, where height is performance).
   All numbers are illustrative unless the screen says otherwise.
   The bias lab: the class's own answers are entered as counts and kept in
   this browser (SB.store), then gathered on "You were the sample".
   ===================================================================== */
(function () {
  "use strict";
  var $ = SB.$, $$ = SB.$$, S = SB.svg, D = window.Depth;
  var C = {
    ink: "#2b2620", ink2: "#4a4136", muted: "#7a6e5e", rule: "#d9cfbc", pale: "#f6ecd6", panel: "#f4eedf",
    accent: "#9a6512", deep: "#7d5009", mustard: "#d4a03a", olive: "#6e6c2c", oliveSoft: "#e6e5c8",
    terra: "#b8573a", terraSoft: "#f3d9cf", grey: "#a89c88"
  };
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); return svg; }
  function T(p, x, y, s, o) {
    o = o || {};
    var t = S("text", { x: x, y: y, "font-size": o.size || 15, fill: o.fill || C.ink, "text-anchor": o.anchor || "start",
      "font-weight": o.bold ? "bold" : "normal", "font-style": o.italic ? "italic" : "normal", transform: o.transform, opacity: o.op }, p);
    t.textContent = s;
    return t;
  }
  function L(p, x1, y1, x2, y2, stroke, w, dash, o) { o = o || {}; return S("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke || C.ink, "stroke-width": w || 1.5, "stroke-dasharray": dash, "marker-end": o.end, opacity: o.op, "class": o.cls }, p); }
  function R(p, x, y, w, h, fill, o) { o = o || {}; return S("rect", { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, rx: o.rx || 0, opacity: o.op, "stroke-dasharray": o.dash }, p); }
  function P(p, d, stroke, w, o) { o = o || {}; return S("path", { d: d, fill: o.fill || "none", stroke: stroke, "stroke-width": w || 2, "stroke-dasharray": o.dash, opacity: o.op, "stroke-linejoin": "round", "marker-end": o.end, "class": o.cls }, p); }
  function Ci(p, x, y, r, fill, o) { o = o || {}; return S("circle", { cx: x, cy: y, r: r, fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, opacity: o.op, "stroke-dasharray": o.dash }, p); }
  function num(n, d) { return (+n).toLocaleString("en-US", { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: d || 0 }); }
  function press(list, el) { list.forEach(function (b) { b.setAttribute("aria-pressed", b === el ? "true" : "false"); }); }
  function on(b) { return b.getAttribute("aria-pressed") === "true"; }
  function arrowDefs(svg, id, color) {
    var defs = S("defs", {}, svg);
    var m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    S("path", { d: "M0,0 L10,5 L0,10 z", fill: color }, m);
    return "url(#" + id + ")";
  }
  function setRead(id, html, cls) { var el = $(id); if (!el) return; el.innerHTML = html; el.className = "verdict" + (cls ? " " + cls : ""); }
  function mulberry(a) { return function () { a |= 0; a = a + 0x6D2B79F5 | 0; var t = Math.imul(a ^ a >>> 15, 1 | a); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
  function gauss(rng) { var u = 1 - rng(), v = rng(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
  /* inverse normal (Acklam), for evenly spaced reference-class samples */
  function qnorm(p) {
    var a = [-39.6968302866538, 220.946098424521, -275.928510446969, 138.357751867269, -30.6647980661472, 2.50662827745924],
      b = [-54.4760987982241, 161.585836858041, -155.698979859887, 66.8013118877197, -13.2806815528857],
      c = [-0.00778489400243029, -0.322396458041136, -2.40075827716184, -2.54973253934373, 4.37466414146497, 2.93816398269878],
      d = [0.00778469570904146, 0.32246712907004, 2.445134137143, 3.75440866190742], q, r;
    if (p < 0.02425) { q = Math.sqrt(-2 * Math.log(p)); return (((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    if (p > 1 - 0.02425) { q = Math.sqrt(-2 * Math.log(1 - p)); return -(((((c[0] * q + c[1]) * q + c[2]) * q + c[3]) * q + c[4]) * q + c[5]) / ((((d[0] * q + d[1]) * q + d[2]) * q + d[3]) * q + 1); }
    q = p - 0.5; r = q * q;
    return (((((a[0] * r + a[1]) * r + a[2]) * r + a[3]) * r + a[4]) * r + a[5]) * q / (((((b[0] * r + b[1]) * r + b[2]) * r + b[3]) * r + b[4]) * r + 1);
  }
  function goId(id) { var all = $$(".screen"); for (var i = 0; i < all.length; i++) if (all[i].id === id) { SB.go(i); return; } }
  function whenSeen(el, fn) {
    if (!el) return;
    if (!("IntersectionObserver" in window)) { fn(); return; }
    new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) fn(); }); }, { threshold: 0.4 }).observe(el);
  }
  window.WORKING = window.WORKING || {};

  /* ===== 01 · THE INVESTIGATION BOARD AND STRIP ===== */
  var LEVELS = [
    ["s-p1", "Level 1", "The person", "Judgment and choice: overconfidence, anchoring, the outside view, framing, escalation, hubris", "l1", "Person"],
    ["s-g1", "Level 2", "The group", "The silent meeting: groupthink, and how process changes who speaks", "l2", "Group"],
    ["s-o1", "Level 3", "The organisation", "Aspirations and search, attention, learning traps", "l3", "Organisation"],
    ["s-r1", "Repair", "Better decisions", "Rules of thumb, real options, and the decision room (activity)", "fix", "Repair"],
    ["s-c1", "Change", "Inertia and change", "Why firms resist change, and how it is led", "chg", "Change"]
  ];
  (function () {
    var board = $("#alt-board");
    if (board) LEVELS.forEach(function (m) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "lv " + m[4];
      b.innerHTML = '<span class="n">' + m[1] + "</span><span><b>" + m[2] + '</b><span class="g">' + m[3] + "</span></span>";
      b.addEventListener("click", function () { goId(m[0]); });
      board.appendChild(b);
    });
    $$(".alt-strip").forEach(function (el) {
      var at = +el.dataset.at;
      el.innerHTML = LEVELS.map(function (m, i) { return '<span class="' + (i + 1 < at ? "done" : i + 1 === at ? "now" : "") + '">' + m[5] + "</span>"; }).join("");
    });
  })();

  /* ===== 02 · TALLIES (hands counted by the professor) ===== */
  var tallyHooks = [];
  function tallyGet(key) { return SB.store.get("tally:" + key) || {}; }
  function tallyChanged() { tallyHooks.forEach(function (f) { f(); }); }
  $$(".tally").forEach(function (t) {
    var key = t.dataset.key, v = tallyGet(key);
    var btns = $$("button[data-t]", t);
    function draw() { btns.forEach(function (b) { $("b", b).textContent = v[b.dataset.t] || 0; }); }
    btns.forEach(function (b) { b.addEventListener("click", function () { v[b.dataset.t] = (v[b.dataset.t] || 0) + 1; SB.store.set("tally:" + key, v); draw(); tallyChanged(); }); });
    $(".t-reset", t).addEventListener("click", function () { v = {}; SB.store.set("tally:" + key, v); draw(); tallyChanged(); });
    draw();
  });

  /* ===== 03 · FLIP CARDS ===== */
  $$(".flip").forEach(function (f) {
    f.setAttribute("aria-pressed", "false");
    f.addEventListener("click", function () { f.setAttribute("aria-pressed", on(f) ? "false" : "true"); });
  });

  /* ===== 04 · FLYVBJERG: SEVENTY YEARS WITHOUT LEARNING ===== */
  (function () {
    var svg = $("#fv-svg"); if (!svg) return;
    var rng = mulberry(11), pts = [];
    var KINDS = [["Rail", 58, 45, 36, C.terra], ["Bridges and tunnels", 33, 34, 48, C.mustard], ["Roads", 167, 20, 18, C.olive]];
    KINDS.forEach(function (k, ki) {
      for (var i = 0; i < k[1]; i++) {
        var y = 1927 + rng() * 71, v = Math.max(-45, Math.min(145, k[2] + gauss(rng) * k[3]));
        pts.push({ y: y, v: v, k: ki });
      }
    });
    var over = pts.filter(function (p) { return p.v > 0; }).length;
    var n = pts.length, mx = 0, my = 0; pts.forEach(function (p) { mx += p.y; my += p.v; }); mx /= n; my /= n;
    var sxy = 0, sxx = 0; pts.forEach(function (p) { sxy += (p.y - mx) * (p.v - my); sxx += (p.y - mx) * (p.y - mx); });
    var slope = sxy / sxx;
    var x0 = 60, x1 = 540, y0 = 280, y1 = 48;
    function X(y) { return x0 + (y - 1925) / 75 * (x1 - x0); }
    function Y(v) { return y0 - (v + 50) / 200 * (y0 - y1); }
    var mode = "dots";
    function draw() {
      clear(svg);
      [-50, 0, 50, 100, 150].forEach(function (v) {
        L(svg, x0, Y(v), x1, Y(v), v === 0 ? C.ink : C.rule, v === 0 ? 1.4 : 1, v === 0 ? null : "2 4");
        T(svg, x0 - 6, Y(v) + 4, (v > 0 ? "+" : "") + v + "%", { size: 11, anchor: "end", fill: C.muted });
      });
      [1930, 1950, 1970, 1990].forEach(function (y) { T(svg, X(y), y0 + 16, String(y), { size: 11, anchor: "middle", fill: C.muted }); });
      T(svg, x0, 18, "Cost overrun of each project, by the year it was decided", { size: 12.5, bold: true });
      T(svg, x1, Y(0) + 15, "on budget", { size: 11, anchor: "end", fill: C.muted });
      pts.forEach(function (p) { Ci(svg, X(p.y), Y(p.v), 3.2, KINDS[p.k][4], { op: 0.75 }); });
      KINDS.forEach(function (k, i) { var lx = x0 + [0, 70, 225][i]; Ci(svg, lx + 5, 32, 4.5, k[4]); T(svg, lx + 14, 36, k[0], { size: 11.5 }); });
      if (mode === "trend") {
        L(svg, X(1927), Y(my + slope * (1927 - mx)), X(1998), Y(my + slope * (1998 - mx)), C.ink, 3);
        T(svg, X(1998), Y(my + slope * (1998 - mx)) - 8, "trend", { size: 12, anchor: "end", bold: true });
      }
      setRead("#fv-read", mode === "dots" ?
        "<b>" + Math.round(over / n * 100) + "%</b> of the projects cost more than planned: almost nine in ten. Rail ran about <b>45%</b> over on average." :
        "The trend is <b>flat</b>: forecasts were no better in the 1990s than in the 1930s, despite better data and methods. When errors do not shrink with experience, they are not just a matter of skill.", mode === "trend" ? "bad" : "");
    }
    $$("#fv-mode .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); mode = b.dataset.m; draw(); }); });
    draw();
  })();

  /* ===== 05 · CALIBRATION: THE FIVE 90% RANGES ===== */
  var lab = {};
  (function () {
    var box = $("#cal-counters"), svg = $("#cal-svg"); if (!box) return;
    var v = SB.store.get("cal") || [0, 0, 0, 0, 0, 0];
    box.innerHTML = v.map(function (_, i) { return '<div><span>' + i + " hit" + (i === 1 ? "" : "s") + '</span><button type="button" data-i="' + i + '" data-d="-1">−</button><output>0</output><button type="button" data-i="' + i + '" data-d="1">+</button></div>'; }).join("");
    $$("button", box).forEach(function (b) { b.addEventListener("click", function () { var i = +b.dataset.i; v[i] = Math.max(0, v[i] + +b.dataset.d); SB.store.set("cal", v); draw(); }); });
    function draw() {
      $$("output", box).forEach(function (o, i) { o.textContent = v[i]; });
      clear(svg);
      var tot = v.reduce(function (a, b) { return a + b; }, 0), mx = Math.max(1, Math.max.apply(null, v));
      var x0 = 40, bw = 58, y0 = 205, H = 160;
      L(svg, x0 - 8, y0, x0 + 6 * 64, y0, C.ink, 1.2);
      v.forEach(function (c, i) {
        var h = c / mx * H, x = x0 + i * 64;
        R(svg, x, y0 - h, bw, h, i >= 4 ? C.olive : C.mustard, { rx: 3 });
        if (c) T(svg, x + bw / 2, y0 - h - 6, String(c), { size: 13, anchor: "middle", bold: true });
        T(svg, x + bw / 2, y0 + 17, String(i), { size: 12, anchor: "middle", fill: C.muted });
      });
      T(svg, x0 + 3 * 64, y0 + 36, "hits out of 5", { size: 11.5, anchor: "middle", fill: C.muted });
      var xt = x0 + 4.5 * 64 + bw / 2;
      L(svg, xt, 20, xt, y0, C.terra, 2, "5 4");
      T(svg, xt - 4, 18, "90% ranges should give 4.5", { size: 11.5, anchor: "end", fill: C.terra, bold: true });
      if (!tot) { setRead("#cal-read", "Enter the hands to see the room."); lab.cal = null; return; }
      var avg = v.reduce(function (a, c, i) { return a + c * i; }, 0) / tot;
      lab.cal = { avg: avg, n: tot };
      setRead("#cal-read", avg >= 4 ?
        "Average: <b>" + num(avg, 1) + " of 5</b>. Well calibrated, which is rare. Ask: did people know the answers, or set wide ranges on purpose?" :
        "Average: <b>" + num(avg, 1) + " of 5</b> hits (" + Math.round(avg / 5 * 100) + "%), not 4.5. You were <b>90% sure</b> and right about " + Math.round(avg / 5 * 100) + "% of the time: the ranges were too narrow. <b>Overprecision.</b>", avg >= 4 ? "good" : "bad");
    }
    draw();
  })();

  /* ===== 06 · OVERPLACEMENT ===== */
  function aboveRead() {
    var el = $("#above-read"); if (!el) return;
    var t = tallyGet("above"), b = t.b || 0, w = t.w || 0, n = b + w;
    if (!n) { el.innerHTML = '<p class="cards-hint" style="margin:0">Count the hands: better, then worse.</p>'; lab.above = null; return; }
    var pb = b / n * 100; lab.above = { pb: pb, n: n };
    el.innerHTML = '<div class="bar2"><span style="flex-grow:' + b + ";background:" + C.terra + '">' + Math.round(pb) + '% better</span><span style="flex-grow:' + w + ";background:" + C.grey + '">' + Math.round(100 - pb) + "%</span></div>" +
      '<p style="margin:0">' + (pb > 55 ? "<b>" + Math.round(pb) + "%</b> placed themselves above the room's average. At most about half can be. <b>Overplacement.</b>" :
        pb < 45 ? "Only <b>" + Math.round(pb) + "%</b> said better: a modest room. People are often <i>under</i>-placed on tasks that feel hard, like estimating." : "About half said better: a well-placed room, this time.") + "</p>";
  }
  tallyHooks.push(aboveRead); aboveRead();

  /* ===== 07 · ANCHORING ===== */
  (function () {
    var tbl = $("#an-in"), svg = $("#an-svg"); if (!tbl) return;
    var MID = [10, 30, 50, 72], v = SB.store.get("anch") || { A: [0, 0, 0, 0], B: [0, 0, 0, 0] };
    $$("tr", tbl).slice(1).forEach(function (tr, r) {
      var key = r ? "B" : "A";
      $$("td", tr).forEach(function (td, i) {
        td.innerHTML = '<span class="ct"><button type="button" data-d="-1">−</button><output>0</output><button type="button" data-d="1">+</button></span>';
        $$("button", td).forEach(function (b) { b.addEventListener("click", function () { v[key][i] = Math.max(0, v[key][i] + +b.dataset.d); SB.store.set("anch", v); draw(); }); });
      });
    });
    function avg(a) { var n = a.reduce(function (x, y) { return x + y; }, 0); return n ? a.reduce(function (s, c, i) { return s + c * MID[i]; }, 0) / n : null; }
    function draw() {
      $$("tr", tbl).slice(1).forEach(function (tr, r) { $$("output", tr).forEach(function (o, i) { o.textContent = v[r ? "B" : "A"][i]; }); });
      clear(svg);
      var a = avg(v.A), b = avg(v.B), x0 = 150, W = 260;
      function X(p) { return x0 + p / 80 * W; }
      [0, 20, 40, 60, 80].forEach(function (p) { L(svg, X(p), 30, X(p), 170, C.rule, 1, "2 4"); T(svg, X(p), 186, p + "%", { size: 11, anchor: "middle", fill: C.muted }); });
      [["Version A", "saw 10%", a, 10, 50], ["Version B", "saw 65%", b, 65, 110]].forEach(function (r) {
        T(svg, x0 - 10, r[4] + 4, r[0], { size: 13, anchor: "end", bold: true }); T(svg, x0 - 10, r[4] + 19, r[1], { size: 11, anchor: "end", fill: C.muted });
        if (r[2] !== null) { R(svg, x0, r[4] - 14, X(r[2]) - x0, 30, r[3] === 10 ? C.olive : C.terra, { rx: 3 }); T(svg, X(r[2]) + 6, r[4] + 5, num(r[2], 0) + "%", { size: 13, bold: true }); }
        S("path", { d: "M" + X(r[3]) + "," + (r[4] - 22) + " l-5,-8 h10 z", fill: C.ink }, svg);
      });
      var xt = X(34);
      L(svg, xt, 24, xt, 172, C.accent, 2, "5 4"); T(svg, xt, 18, "about a third", { size: 11.5, anchor: "middle", fill: C.accent, bold: true });
      T(svg, x0, 214, "▼ the number printed on each version", { size: 11, fill: C.muted });
      if (a === null || b === null) { setRead("#an-read", "Enter the hands for both versions."); lab.anch = null; return; }
      lab.anch = { a: a, b: b };
      var gap = b - a;
      setRead("#an-read", gap > 5 ? "Version B estimated <b>" + num(gap, 0) + " points higher</b>, pulled by a number everyone knew was arbitrary. You <b>anchored</b> and adjusted too little." :
        "Little or no gap this time (" + num(gap, 0) + " points). In the classic study the gap was large; a room that knows the answer well resists the anchor.", gap > 5 ? "bad" : "");
    }
    draw();
  })();

  /* ===== 08 · THE OUTSIDE VIEW ===== */
  (function () {
    var svg = $("#ov-svg"); if (!svg) return;
    function sample(fn) { var a = []; for (var i = 0; i < 120; i++) a.push(fn(qnorm((i + 0.5) / 120))); return a; }
    var M = {
      t: { name: "Months to open", plan: 4, med: 6, data: sample(function (z) { return 6 * Math.exp(0.62 * z); }), lo: 0, hi: 20, step: 1, unit: " months", fmt: 1 },
      c: { name: "Cost per store", plan: 1.2, med: 1.44, data: sample(function (z) { return 1.2 * (1 + (20 + 22 * z) / 100); }), lo: 0.8, hi: 2.4, step: 0.1, unit: "", fmt: 2, money: true },
      b: { name: "Months to break even", plan: 12, med: 18, nw: 24, data: sample(function (z) { return 18 * Math.exp(0.35 * z); }), lo: 6, hi: 42, step: 2, unit: " months", fmt: 0 }
    };
    var mode = "t", adj = SB.slider("ov-adj", draw);
    $('output[for="ov-adj"]').dataset.x = "";
    function fm(m, x) { return m.money ? "R$ " + num(x, 2) + " million" : num(x, m.fmt) + m.unit; }
    function draw() {
      var m = M[mode], a = adj.get() / 100;
      $('output[for="ov-adj"]').textContent = Math.round(a * 100) + "%";
      clear(svg);
      var x0 = 40, x1 = 530, y0 = 228, H = 165, nb = Math.round((m.hi - m.lo) / m.step), bins = [];
      for (var i = 0; i < nb; i++) bins.push(0);
      m.data.forEach(function (d) { var k = Math.floor((Math.min(m.hi - 1e-9, Math.max(m.lo, d)) - m.lo) / m.step); bins[k]++; });
      var mx = Math.max.apply(null, bins), bw = (x1 - x0) / nb;
      function X(v) { return x0 + (v - m.lo) / (m.hi - m.lo) * (x1 - x0); }
      L(svg, x0, y0, x1, y0, C.ink, 1.2);
      bins.forEach(function (c, i) { R(svg, x0 + i * bw + 1, y0 - c / mx * H, bw - 2, c / mx * H, C.grey, { op: 0.55 }); });
      for (var t = 0; t <= nb; t += Math.max(1, Math.round(nb / 8))) T(svg, x0 + t * bw, y0 + 16, m.money ? num(m.lo + t * m.step, 1) : String(Math.round(m.lo + t * m.step)), { size: 11, anchor: "middle", fill: C.muted });
      T(svg, x0, 16, m.name + (m.money ? " (R$ million)" : "") + " · 120 past openings", { size: 12.5, bold: true });
      var outside = m.nw || m.med, fc = outside + a * (m.plan - outside);
      var below = m.data.filter(function (d) { return d <= m.plan + 1e-9; }).length;
      function mark(v, col, lab, row, left) { L(svg, X(v), 30 + row * 15, X(v), y0, col, 2.5, null); T(svg, X(v) + (left ? -5 : 5), 40 + row * 15, lab, { size: 11.5, fill: col, bold: true, anchor: left ? "end" : "start" }); }
      mark(m.plan, C.terra, "plan (inside view)", 0, true);
      mark(m.med, C.olive, "median of past openings", 0, false);
      if (m.nw) mark(m.nw, C.deep, "median in new states", 1, false);
      S("path", { d: "M" + X(fc) + "," + (y0 + 20) + " l-7,10 h14 z", fill: C.accent }, svg);
      T(svg, X(fc), y0 + 44, "forecast", { size: 11.5, anchor: "middle", fill: C.accent, bold: true });
      setRead("#ov-read", "Plan: <b>" + fm(m, m.plan) + "</b>. Only <b>" + below + " of 120</b> past openings did as well. " +
        (m.nw ? "This expansion is in a new state, where the median was " + m.nw + " months. " : "Past median: " + fm(m, m.med) + ". ") +
        "Start there, adjust " + Math.round(a * 100) + "% towards the plan: forecast <b>" + fm(m, fc) + "</b>." +
        (a > 0.5 ? " That is a big adjustment: what makes this team so different?" : ""), a > 0.5 ? "bad" : "good");
    }
    $$("#ov-m .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); mode = b.dataset.m; draw(); }); });
    draw();
    window.WORKING.outside = function () {
      var m = M[mode], a = adj.get() / 100, outside = m.nw || m.med;
      return "<p>Reference class forecasting: start from the outside view, then adjust for genuine differences.</p>" +
        "<p class='eq'>forecast = outside + a × (plan − outside) = " + num(outside, m.fmt || 2) + " + " + a + " × (" + num(m.plan, m.fmt || 2) + " − " + num(outside, m.fmt || 2) + ") = <b>" + num(outside + a * (m.plan - outside), 2) + "</b></p>" +
        "<p>With 40 stores, each R$ 0.2 million of extra cost per store is R$ 8 million in total. The book's worked example ends near 6 months, R$ 1.4 million and 20–24 months to break even.</p>";
    };
  })();

  /* ===== 09 · FRAMING RESULTS ===== */
  function frameRead() {
    var svg = $("#fr-svg"); if (!svg) return;
    clear(svg);
    var A = tallyGet("fa"), B = tallyGet("fb"), rows = [["Jobs saved", A, 60], ["Jobs lost", B, 140]], x0 = 110, W = 300, res = [];
    rows.forEach(function (r) {
      var s = r[1].s || 0, g = r[1].g || 0, n = s + g;
      T(svg, x0 - 10, r[2] + 5, r[0], { size: 13, anchor: "end", bold: true });
      if (!n) { R(svg, x0, r[2] - 18, W, 36, "#fff", { stroke: C.rule, dash: "4 4" }); res.push(null); return; }
      var ws = s / n * W;
      R(svg, x0, r[2] - 18, ws, 36, C.olive); R(svg, x0 + ws, r[2] - 18, W - ws, 36, C.terra);
      if (ws > 50) T(svg, x0 + 8, r[2] + 5, "sure " + Math.round(s / n * 100) + "%", { size: 12.5, fill: "#fff", bold: true });
      if (W - ws > 50) T(svg, x0 + W - 8, r[2] + 5, "gamble " + Math.round(g / n * 100) + "%", { size: 12.5, fill: "#fff", bold: true, anchor: "end" });
      res.push(s / n * 100);
    });
    T(svg, x0, 205, "Same two plans in both rows.", { size: 11.5, fill: C.muted });
    if (res[0] === null || res[1] === null) { setRead("#fr-read", "Count the hands for both versions."); lab.frame = null; return; }
    lab.frame = { a: res[0], b: res[1] };
    var d = res[0] - res[1];
    setRead("#fr-read", d > 10 ? "Described as jobs <b>saved</b>, " + Math.round(res[0]) + "% took the sure plan. As jobs <b>lost</b>, only " + Math.round(res[1]) + "% did. The words moved <b>" + Math.round(d) + " points</b> of the room: the <b>framing effect</b>." :
      "The frame moved the room by only " + Math.round(d) + " points this time. In the original studies most people flipped. Ask: who read both versions?", d > 10 ? "bad" : "");
  }
  tallyHooks.push(frameRead); frameRead();

  /* ===== 10 · PROSPECT THEORY: THE VALUE CURVE ===== */
  (function () {
    var svg = $("#vf-svg"); if (!svg) return;
    var fr = "g", sl = SB.slider("vf-l", draw), sa = SB.slider("vf-a", draw);
    function v(x, a, l) { return x >= 0 ? Math.pow(x, a) : -l * Math.pow(-x, a); }
    function draw() {
      var a = sa.get(), l = sl.get();
      $('output[for="vf-l"]').textContent = num(l, 2); $('output[for="vf-a"]').textContent = num(a, 2);
      clear(svg);
      var cx = 280, cy = 165, sx = 240 / 600, top = l * Math.pow(600, a), sy = 140 / top;
      function X(x) { return cx + x * sx; } function Y(y) { return cy - y * sy; }
      L(svg, 30, cy, 530, cy, C.ink, 1.2); L(svg, cx, 22, cx, 318, C.ink, 1.2);
      T(svg, 528, cy - 8, "gains →", { size: 12, anchor: "end", fill: C.muted }); T(svg, 32, cy - 8, "← losses", { size: 12, fill: C.muted });
      T(svg, cx + 6, 32, "how it feels", { size: 12, fill: C.muted });
      T(svg, cx + 6, cy + 16, "reference point", { size: 11, fill: C.muted });
      var d = "";
      for (var x = -600; x <= 600; x += 10) d += (x === -600 ? "M" : "L") + X(x).toFixed(1) + "," + Y(v(x, a, l)).toFixed(1);
      P(svg, d, C.accent, 3);
      var pts = fr === "g" ? [[200, 1, "sure: 200 saved", C.olive], [600, 1 / 3, "gamble: all 600 saved (⅓)", C.terra], [0, 2 / 3, "gamble: none saved (⅔)", C.terra]] :
        [[-400, 1, "sure: 400 lost", C.olive], [0, 1 / 3, "gamble: none lost (⅓)", C.terra], [-600, 2 / 3, "gamble: all 600 lost (⅔)", C.terra]];
      var OFF = fr === "g" ? [[-10, -12, "end"], [-10, -12, "end"], [10, 20, "start"]] : [[12, 14, "start"], [-10, -12, "end"], [12, 12, "start"]];
      pts.forEach(function (p, i) {
        Ci(svg, X(p[0]), Y(v(p[0], a, l)), 6.5, p[3], { stroke: "#fff", sw: 2 });
        T(svg, X(p[0]) + OFF[i][0], Y(v(p[0], a, l)) + OFF[i][1], p[2], { size: 11.5, anchor: OFF[i][2], fill: p[3], bold: true });
      });
      var vs = v(pts[0][0], a, l), vg = pts[1][1] * v(pts[1][0], a, l) + pts[2][1] * v(pts[2][0], a, l);
      T(svg, 30, 14, fr === "g" ? "Starting point: all 600 jobs lost. Outcomes are jobs saved." : "Starting point: no jobs lost. Outcomes are jobs lost.", { size: 11.5, fill: C.muted });
      var pick = Math.abs(vs - vg) < 0.5 ? "eq" : vs > vg ? "sure" : "gamble";
      setRead("#vf-read", "Sure plan feels <b>" + num(vs, 0) + "</b>; the gamble feels <b>" + num(vg, 0) + "</b> on average. " +
        (pick === "eq" ? "With no diminishing sensitivity the two are equal: the frame cannot tip the choice." :
          pick === "sure" ? "The <b>sure</b> plan wins: <b>risk averse for gains</b>." : "The <b>gamble</b> wins: <b>risk seeking for losses</b>.") +
        (fr === "l" ? " Loss aversion makes the whole loss side steeper; it decides choices that mix gains and losses." : ""), pick === "sure" ? "good" : pick === "gamble" ? "bad" : "");
      return { vs: vs, vg: vg, a: a, l: l };
    }
    $$("#vf-frame .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); fr = b.dataset.f; draw(); }); });
    sl.refresh(); sa.refresh();
    window.WORKING.value = function () {
      var r = draw();
      return "<p>Value function: v(x) = x<sup>α</sup> for gains, −λ(−x)<sup>α</sup> for losses, with α = " + r.a + " and λ = " + r.l + ". Probabilities are used as they are (no probability weighting), to keep it simple.</p>" +
        (fr === "g" ? "<p class='eq'>Sure: v(200) = <b>" + num(r.vs, 1) + "</b> · Gamble: ⅓ × v(600) + ⅔ × v(0) = <b>" + num(r.vg, 1) + "</b></p>" :
          "<p class='eq'>Sure: v(−400) = <b>" + num(r.vs, 1) + "</b> · Gamble: ⅓ × v(0) + ⅔ × v(−600) = <b>" + num(r.vg, 1) + "</b></p>") +
        "<p>Kahneman and Tversky (1979) estimated values near α = 0.88 and λ = 2.25 in later work; these are illustrative defaults.</p>";
    };
  })();

  /* ===== 11 · ESCALATION: THE HUB ===== */
  (function () {
    var svg = $("#hub-svg"); if (!svg) return;
    var rule = "fwd", sv = SB.slider("hub-v", draw);
    function draw() {
      var V = sv.get();
      clear(svg);
      var x0 = 30, y0 = 200, k = 1.1;
      function bar(x, h, col, lab, top, o) { R(svg, x, y0 - h * k, 90, h * k, col, o); T(svg, x + 45, y0 + 16, lab, { size: 12, anchor: "middle", bold: true }); T(svg, x + 45, y0 - h * k - 6, top, { size: 12, anchor: "middle" }); }
      L(svg, 10, y0, 430, y0, C.ink, 1.2);
      if (rule === "fwd") {
        bar(x0, 80, "#fff", "Spent", "R$ 80 (gone)", { stroke: C.grey, dash: "5 4" });
        T(svg, x0 + 45, y0 - 40, "same in", { size: 11, anchor: "middle", fill: C.muted }); T(svg, x0 + 45, y0 - 26, "both cases", { size: 11, anchor: "middle", fill: C.muted });
      } else {
        bar(x0, 80, C.terra, "Spent", "R$ 80", {});
        T(svg, x0 + 45, y0 - 40, "\"lost if", { size: 11, anchor: "middle", fill: "#fff", bold: true }); T(svg, x0 + 45, y0 - 26, "we stop!\"", { size: 11, anchor: "middle", fill: "#fff", bold: true });
      }
      bar(x0 + 130, 50, C.mustard, "Still to spend", "R$ 50", {});
      bar(x0 + 260, V, V > 50 ? C.olive : C.grey, "Value if finished", "R$ " + V, {});
      if (rule === "fwd") {
        setRead("#hub-read", V > 50 ? "Finish: the next R$ 50 buys R$ " + V + ". The 80 does not enter the decision." : "Stop: the next R$ 50 buys only R$ " + V + ". However painful, the 80 is gone either way.", V > 50 ? "good" : "bad");
      } else {
        setRead("#hub-read", "Stop: a sure loss of <b>80</b>. Finish: " + V + " − 130 = <b>" + (V - 130) + "</b>. " +
          "The 80 sits on both sides, so the answer is the same as looking forward. What changes is the feeling: a <b>sure</b> loss invites the gamble of finishing.", "");
      }
    }
    $$("#hub-rule .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); rule = b.dataset.r; draw(); }); });
    sv.refresh();
  })();

  /* ===== 12 · THE WINNER'S CURSE ===== */
  (function () {
    var svg = $("#wc-svg"); if (!svg) return;
    var sn = SB.slider("wc-n", reset), ss = SB.slider("wc-s", reset), rng = mulberry(5), hist = [], last = null;
    function X(v) { return 40 + (v - 40) / 120 * 480; }
    function auction() { var n = sn.get(), s = ss.get(), b = []; for (var i = 0; i < n; i++) b.push(100 + (rng() * 2 - 1) * s); return b; }
    function reset() { hist = []; last = null; draw(); }
    function draw() {
      clear(svg);
      L(svg, 40, 110, 520, 110, C.ink, 1.2);
      [40, 70, 100, 130, 160].forEach(function (v) { L(svg, X(v), 105, X(v), 115, C.ink, 1.2); T(svg, X(v), 132, String(v), { size: 11, anchor: "middle", fill: C.muted }); });
      L(svg, X(100), 26, X(100), 115, C.olive, 2.5); T(svg, X(100) - 6, 30, "true value 100", { size: 12, anchor: "end", fill: C.olive, bold: true });
      T(svg, 40, 14, "One auction: each dot is a bid", { size: 12, fill: C.muted });
      if (last) {
        var mx = Math.max.apply(null, last);
        last.forEach(function (b, i) { var w = b === mx; Ci(svg, X(b), 92 - (i % 3) * 14, w ? 8 : 6, w ? C.terra : C.grey, { stroke: "#fff", sw: 1.5 }); });
        T(svg, X(mx) + 10, 50, "winner pays " + num(mx, 0), { size: 12, anchor: mx > 135 ? "end" : "start", fill: C.terra, bold: true });
      }
      /* histogram of winners' overpayment */
      var y0 = 285, H = 100, bins = [], lo = -40, hi = 40, nb = 16;
      for (var i = 0; i < nb; i++) bins.push(0);
      hist.forEach(function (h) { var k = Math.floor((Math.max(lo, Math.min(hi - 1e-9, h)) - lo) / 5); bins[k]++; });
      var mxb = Math.max(1, Math.max.apply(null, bins));
      L(svg, 40, y0, 520, y0, C.ink, 1);
      bins.forEach(function (c, i) { var x = 40 + i * 30; R(svg, x + 1, y0 - c / mxb * H, 28, c / mxb * H, lo + i * 5 >= 0 ? C.terra : C.olive, { op: 0.8 }); });
      [-40, -20, 0, 20, 40].forEach(function (v) { T(svg, 40 + (v - lo) / 5 * 30, y0 + 13, (v > 0 ? "+" : "") + v, { size: 10.5, anchor: "middle", fill: C.muted }); });
      T(svg, 40, y0 - H - 12, "Winning bid minus true value, over " + hist.length + " auctions", { size: 12, fill: C.muted });
      var n = sn.get(), s = ss.get(), theo = s * (n - 1) / (n + 1);
      if (!hist.length) { setRead("#wc-read", "Each bidder's estimate is right <b>on average</b>. Run an auction."); return; }
      var avg = hist.reduce(function (a, b) { return a + b; }, 0) / hist.length;
      setRead("#wc-read", "Average winning bid: <b>" + num(100 + avg, 1) + "</b> for something worth 100. The winner overpays by about <b>" + num(avg, 1) + "%</b>" +
        (n > 1 ? ", though no bidder is biased: the highest estimate is usually the most wrong. More bidders and harder valuations make it worse." : ". With one bidder there is no curse: no one is selected for being too optimistic."), avg > 3 ? "bad" : "");
    }
    $("#wc-one").addEventListener("click", function () { last = auction(); hist.push(Math.max.apply(null, last) - 100); draw(); });
    $("#wc-many").addEventListener("click", function () { for (var i = 0; i < 500; i++) { last = auction(); hist.push(Math.max.apply(null, last) - 100); } draw(); });
    sn.refresh(); ss.refresh();
    window.WORKING.winner = function () {
      var n = sn.get(), s = ss.get();
      return "<p>Each of n bidders estimates the value as 100 plus an error spread evenly between −" + s + " and +" + s + ", and bids that estimate. The highest bid wins.</p>" +
        "<p class='eq'>Expected winning error = s × (n − 1) ÷ (n + 1) = " + s + " × " + (n - 1) + " ÷ " + (n + 1) + " = <b>" + num(s * (n - 1) / (n + 1), 1) + "</b></p>" +
        "<p>A careful bidder shades the bid down, more so when there are many rivals. Hubris (Roll, 1986) is the belief that one's own estimate needs no shading.</p>";
    };
  })();

  /* ===== 13 · THE SILENT MEETING ===== */
  (function () {
    var svg = $("#mt-svg"); if (!svg) return;
    var NAMES = ["CEO", "Finance", "Legal", "Operations", "Sales", "HR", "Strategy", "Board member", "Board member"];
    var DOUBT = { 2: 0.9, 4: 0.55, 6: 0.45, 7: 0.7 };
    var mode = "lead", showX = false, res = null, timer = null;
    var POS = NAMES.map(function (_, i) { var a = -Math.PI / 2 + i / 9 * 2 * Math.PI; return [260 + 190 * Math.cos(a), 165 + 120 * Math.sin(a)]; });
    function simulate(m) {
      var order = m === "lead" ? [0, 1, 2, 3, 4, 5, 6, 7, 8] : m === "da" ? [5, 1, 2, 3, 4, 6, 7, 8, 0] : [1, 2, 3, 4, 5, 6, 7, 8, 0];
      var base = m === "lead" ? 0.55 : m === "open" ? 0.4 : 0.3, k = 0, d = 0, out = {};
      order.forEach(function (i) {
        if (m === "da" && i === 5) { out[i] = "da"; d++; return; }
        if (m === "write") { out[i] = DOUBT[i] ? "doubt" : "yes"; return; }
        if (DOUBT[i] === undefined) { out[i] = "yes"; k++; return; }
        var P = base + 0.07 * k - 0.05 * d;
        if (DOUBT[i] > P) { out[i] = "doubt"; d++; } else { out[i] = "silent"; k++; }
      });
      return { order: order, out: out };
    }
    function draw(upto) {
      clear(svg);
      S("ellipse", { cx: 260, cy: 165, rx: 140, ry: 72, fill: C.panel, stroke: C.rule, "stroke-width": 2 }, svg);
      T(svg, 260, 160, mode === "write" ? "views written first" : "the meeting", { size: 13, anchor: "middle", fill: C.muted });
      var spoken = {};
      if (res) res.order.slice(0, upto).forEach(function (i) { spoken[i] = res.out[i]; });
      POS.forEach(function (p, i) {
        var st = spoken[i], col = st === "doubt" || st === "da" ? C.terra : st === "yes" || st === "silent" ? C.olive : "#fff";
        if (showX && DOUBT[i] !== undefined) Ci(svg, p[0], p[1], 27, "none", { stroke: C.terra, sw: 2, dash: "4 3" });
        Ci(svg, p[0], p[1], 20, col, { stroke: i === 0 ? C.ink : C.grey, sw: i === 0 ? 3 : 1.5 });
        T(svg, p[0], p[1] + 36, NAMES[i], { size: 11.5, anchor: "middle", fill: C.ink2, bold: i === 0 });
        var lab = st === "yes" ? "yes" : st === "silent" ? "…" : st === "doubt" ? "but…" : st === "da" ? "devil" : "";
        if (lab) T(svg, p[0], p[1] + 5, lab, { size: 12, anchor: "middle", fill: "#fff", bold: true });
      });
    }
    function run() {
      if (timer) clearInterval(timer);
      res = simulate(mode); var i = 0;
      setRead("#mt-read", "The meeting is under way…");
      timer = setInterval(function () { i++; draw(i); if (i >= 9) { clearInterval(timer); timer = null; summary(); } }, D && D.reduce ? 10 : 350);
    }
    function summary() {
      var voiced = 0, silent = 0;
      Object.keys(DOUBT).forEach(function (i) { if (res.out[i] === "doubt") voiced++; else silent++; });
      var NAME = { lead: "CEO speaks first", open: "CEO speaks last", da: "devil's advocate", write: "written views first" };
      setRead("#mt-read", "<b>" + NAME[mode] + ":</b> 4 people had doubts; <b>" + voiced + "</b> voiced them" + (mode === "da" ? ", plus the devil's advocate" : "") + ". " +
        (silent ? "The minutes record " + silent + " silent doubter" + (silent > 1 ? "s" : "") + " as agreement: an <b>illusion of unanimity</b>." : "Every doubt is on the table. Now the board can weigh them."), silent > 1 ? "bad" : silent ? "" : "good");
    }
    $$("#mt-mode .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); mode = b.dataset.m; res = null; draw(0); setRead("#mt-read", "Run the meeting."); }); });
    $("#mt-run").addEventListener("click", run);
    $("#mt-x").addEventListener("click", function () { showX = !showX; this.setAttribute("aria-pressed", showX ? "true" : "false"); draw(res ? 9 : 0); });
    draw(0);
  })();

  /* ===== 14 · THE ASPIRATION GAME ===== */
  (function () {
    var svg = $("#as-svg"); if (!svg) return;
    var PEERS = [11, 11, 11, 14, 13.5, 13, 12.5, 12.5, 12, 12];   /* years -2..7: the rivals' e-commerce gain fades as everyone copies it */
    var NEAR = [1.2, 0.8, 1.0, 1.3, 0.7, 1.0], BIG = [4.5, -3, 4.5, 4.5, -3, 4.5], DRIFT = -0.3;
    var LAB = { keep: "Keep", near: "Fix nearby", big: "Bet big" };
    var choices = SB.store.get("asp") || [];
    function state() {
      var own = [12, 12, 12, 9], hist = 12, asp = [12, 12, 12], rows = [];
      for (var y = 0; y <= choices.length && y < 6; y++) {
        var cur = own[own.length - 1], a = 0.5 * hist + 0.5 * PEERS[3 + y];
        asp.push(a);
        if (y < choices.length) {
          var c = choices[y], eff = c === "keep" ? 0 : c === "near" ? NEAR[y] : BIG[y];
          rows.push({ y: y + 1, perf: cur, asp: a, gap: cur - a, c: c });
          own.push(Math.round((cur + DRIFT + eff) * 10) / 10);
          hist = 0.7 * hist + 0.3 * cur;
        }
      }
      return { own: own, asp: asp, rows: rows };
    }
    function draw() {
      var s = state(), done = choices.length >= 6;
      clear(svg);
      var x0 = 50, x1 = 540, y0 = 260, y1 = 30;
      function X(i) { return x0 + i / 9 * (x1 - x0); } function Y(v) { return y0 - (v - 4) / 14 * (y0 - y1); }
      [5, 10, 15].forEach(function (v) { L(svg, x0, Y(v), x1, Y(v), C.rule, 1, "2 4"); T(svg, x0 - 6, Y(v) + 4, v + "%", { size: 11, anchor: "end", fill: C.muted }); });
      for (var i = 0; i < 10; i++) T(svg, X(i), y0 + 16, i < 3 ? "past" : "yr " + (i - 2), { size: 10.5, anchor: "middle", fill: C.muted, op: i < 3 && i !== 1 ? 0 : 1 });
      L(svg, X(2.5), y1, X(2.5), y0, C.rule, 1.2, "3 3");
      function line(arr, col, w, dash) { P(svg, arr.map(function (v, i) { return (i ? "L" : "M") + X(i).toFixed(1) + "," + Y(v).toFixed(1); }).join(""), col, w, { dash: dash }); }
      line(PEERS.slice(0, Math.max(4, s.own.length)), C.terra, 2.5);
      line(s.asp, C.olive, 2.5, "6 4");
      line(s.own, C.accent, 3.5);
      s.own.forEach(function (v, i) { Ci(svg, X(i), Y(v), 4, C.accent); });
      s.rows.forEach(function (r) {
        var x = X(r.y + 2), y = Y(r.perf);
        Ci(svg, x, y - 22, 11, r.c === "big" ? C.terra : r.c === "near" ? C.mustard : C.grey, { stroke: "#fff", sw: 1.5 });
        T(svg, x, y - 18, r.c === "big" ? "B" : r.c === "near" ? "N" : "K", { size: 11, anchor: "middle", fill: "#fff", bold: true });
      });
      [["Moda Viva", C.accent], ["Rivals", C.terra], ["Aspiration", C.olive]].forEach(function (l, i) { L(svg, x0 + 10 + i * 120, 16, x0 + 34 + i * 120, 16, l[1], 3, i === 2 ? "6 4" : null); T(svg, x0 + 40 + i * 120, 20, l[0], { size: 12 }); });
      var y = Math.min(choices.length, 5), cur = s.own[Math.min(s.own.length - 1, 3 + y)], a = s.asp[3 + y];
      $("#as-year").textContent = done ? "7 (the end)" : String(choices.length + 1);
      $("#as-now").innerHTML = done ? '<span>Return on capital, final year</span><b>' + num(s.own[s.own.length - 1], 1) + "%</b>" :
        '<span><i class="sw" style="background:' + C.accent + '"></i>Moda Viva, this year</span><b>' + num(cur, 1) + "%</b>" +
        '<span><i class="sw" style="background:' + C.terra + '"></i>Rivals, this year</span><b>' + num(PEERS[3 + y], 1) + "%</b>" +
        '<span><i class="sw" style="background:' + C.olive + '"></i>Aspiration (own past and rivals)</span><b>' + num(a, 1) + "%</b>" +
        "<span>Gap</span><b style='color:" + (cur < a ? C.terra : C.olive) + "'>" + (cur >= a ? "+" : "") + num(cur - a, 1) + "</b>";
      $$("#as-pick button").forEach(function (b) { b.disabled = done; });
      lab.asp = null;
      if (!s.rows.length) { setRead("#as-read", "Year 1: last year Moda Viva earned 12%. This year 9%, while rivals, after investing in e-commerce, earned 14%. The board votes."); return; }
      var below = s.rows.filter(function (r) { return r.gap < 0; }), above = s.rows.filter(function (r) { return r.gap >= 0; });
      function share(rs) { return rs.length ? Math.round(rs.filter(function (r) { return r.c !== "keep"; }).length / rs.length * 100) : null; }
      var last = s.rows[s.rows.length - 1];
      lab.asp = { below: below.length, belowChange: share(below), above: above.length, aboveChange: share(above), big: s.rows.filter(function (r) { return r.c === "big" && r.gap < 0; }).length };
      setRead("#as-read", done ?
        "Six years. Below aspiration (" + below.length + " years) the board changed something " + (share(below) === null ? "—" : share(below) + "%") + " of the time; above it (" + above.length + " years), " + (share(above) === null ? "—" : share(above) + "%") + ". " +
        (below.length && (share(above) === null || share(below) > share(above)) ? "That is <b>Greve's pattern</b>: below the target, firms search and take risks." : "Compare with Greve's pattern on the next screen.") :
        "Year " + last.y + ": <b>" + LAB[last.c] + "</b>, chosen while " + num(Math.abs(last.gap), 1) + " points " + (last.gap < 0 ? "<b>below</b>" : "<b>above</b>") + " the aspiration.", done ? "good" : "");
    }
    $$("#as-pick button").forEach(function (b) { b.addEventListener("click", function () { if (choices.length >= 6) return; choices.push(b.dataset.c); SB.store.set("asp", choices); draw(); }); });
    $("#as-reset").addEventListener("click", function () { choices = []; SB.store.set("asp", choices); draw(); });
    draw();
  })();

  /* ===== 15 · THE ASPIRATION LOOP ===== */
  (function () {
    var svg = $("#lp-svg"); if (!svg) return;
    var sp = SB.slider("lp-p", draw), sh = SB.slider("lp-h", draw), ss = SB.slider("lp-s", draw);
    var mk = arrowDefs(svg, "lp-a", C.muted), mk2 = null;
    function box(x, y, w, h, t1, t2, act, col) {
      R(svg, x, y, w, h, act ? col : "#fff", { stroke: act ? col : C.rule, rx: 10, sw: 2 });
      T(svg, x + w / 2, y + (t2 ? h / 2 - 2 : h / 2 + 5), t1, { size: 13, anchor: "middle", bold: true, fill: act ? "#fff" : C.ink });
      if (t2) T(svg, x + w / 2, y + h / 2 + 14, t2, { size: 11, anchor: "middle", fill: act ? "#fff" : C.muted });
    }
    function arrow(d, act, col) { P(svg, d, act ? col : C.rule, act ? 3 : 2, { end: act ? mk2 : mk, cls: act ? "flow" : null }); }
    function draw() {
      var p = sp.get(), h = sh.get(), s = ss.get(), a = (h + s) / 2, g = p - a;
      clear(svg); mk = arrowDefs(svg, "lp-a", C.rule); mk2 = arrowDefs(svg, "lp-b", C.accent);
      var below = g < 0, far = g <= -3;
      box(20, 20, 130, 46, "Own past", h + "%", false); box(410, 20, 130, 46, "Rivals", s + "%", false);
      box(205, 20, 150, 46, "Aspiration", num(a, 1) + "%", true, C.olive);
      arrow("M150,43 L203,43", true, C.accent); arrow("M410,43 L357,43", true, C.accent);
      box(20, 130, 130, 56, "Performance", p + "%", true, C.accent);
      box(205, 130, 150, 56, "Compare", (g >= 0 ? "+" : "") + num(g, 1) + " points", true, below ? C.terra : C.olive);
      arrow("M280,66 L280,128", true, C.accent); arrow("M150,158 L203,158", true, C.accent);
      box(410, 100, 130, 40, "Search nearby", null, below, C.terra);
      box(410, 150, 130, 40, "Search further", null, far, C.terra);
      box(410, 200, 130, 40, "Change, take risk", null, below, C.terra);
      arrow("M355,150 L408,122", below, C.accent); arrow("M475,140 L475,148", far, C.accent); arrow("M475,190 L475,198", below, C.accent);
      box(205, 250, 150, 44, "Keep routines", null, !below, C.olive); box(20, 250, 130, 44, "Slack builds up", null, !below, C.olive);
      arrow("M280,186 L280,248", !below, C.accent); arrow("M205,272 L152,272", !below, C.accent);
      arrow("M410,225 C300,225 160,225 90,190", below, C.accent);
      T(svg, 300, 316, "Cyert and March (1963) · Greve (1998)", { size: 11, anchor: "middle", fill: C.muted });
      setRead("#lp-read", below ? (far ? "<b>" + num(-g, 1) + " points below</b> the aspiration: expect search nearby first (costs, product mix, suppliers), then, if that fails, distant and risky moves. Slack is cut first, ironically removing the money for experiments." :
        "<b>Just below</b> the aspiration: a problem. Expect <b>problemistic search</b>, local first: fix what is near the symptom.") :
        "<b>At or above</b> the aspiration: little search. Routines stay, slack builds up, attention goes elsewhere. <i>Danger</i>: the firm may not look until the gap opens.", below ? "bad" : "good");
    }
    sp.refresh(); sh.refresh(); ss.refresh();
  })();

  /* ===== 16 · POLAROID: THE FILTER OF BELIEFS ===== */
  (function () {
    var svg = $("#pl-svg"); if (!svg) return;
    var SIG = [["Our digital sensors are among the best", null], ["Digital cameras use no film", "razor"], ["Camera margins are thin; the money must come from elsewhere", "razor"],
      ["People will look at photos on screens", "print"], ["Images will be shared, not printed", "print"], ["A screen shows the photo at once, too", "instant"]];
    var BX = { razor: 245, print: 305, instant: 365 }, BN = { razor: "film", print: "print", instant: "instant" }, act = { razor: true, print: true, instant: true };
    function draw() {
      clear(svg);
      T(svg, 10, 20, "Signals from the world", { size: 12, fill: C.muted, bold: true });
      T(svg, 430, 20, "What the board acts on", { size: 12, fill: C.muted, bold: true });
      R(svg, 420, 30, 130, 290, C.panel, { stroke: C.rule, rx: 10 });
      Object.keys(BX).forEach(function (k) {
        R(svg, BX[k] - 9, 30, 18, 290, act[k] ? C.ink : "#fff", { stroke: act[k] ? C.ink : C.rule, rx: 4, op: act[k] ? 0.9 : 0.6, dash: act[k] ? null : "4 4" });
        T(svg, BX[k], 335 - 4, BN[k], { size: 11, anchor: "middle", fill: act[k] ? C.ink : C.muted, bold: true });
      });
      var through = 0;
      SIG.forEach(function (s, i) {
        var y = 52 + i * 48, stop = s[1] && act[s[1]] ? BX[s[1]] - 11 : 420;
        var fo = S("foreignObject", { x: 4, y: y - 18, width: 200, height: 40 }, svg);
        var div = document.createElement("div"); div.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
        div.style.cssText = "font:12px/1.2 var(--serif);color:" + C.ink + ";"; div.textContent = s[0]; fo.appendChild(div);
        L(svg, 206, y, stop, y, stop < 420 ? C.terra : C.olive, 2, stop < 420 ? "3 3" : null);
        var dot = Ci(svg, 206, y, 5, stop < 420 ? C.terra : C.olive);
        if (!(D && D.reduce)) {
          var an = S("animate", { attributeName: "cx", from: 206, to: stop, dur: (1.6 + i * 0.15) + "s", repeatCount: "indefinite" }, dot);
        } else dot.setAttribute("cx", stop);
        if (stop < 420) T(svg, stop - 2, y - 7, "✕", { size: 13, anchor: "end", fill: C.terra, bold: true });
        else {
          var fo2 = S("foreignObject", { x: 428, y: 36 + through * 46, width: 118, height: 44 }, svg);
          var d2 = document.createElement("div"); d2.setAttribute("xmlns", "http://www.w3.org/1999/xhtml");
          d2.style.cssText = "font:11.5px/1.2 var(--serif);color:" + C.ink + ";background:#fff;border:1px solid " + C.olive + ";border-radius:6px;padding:3px 5px;"; d2.textContent = s[0]; fo2.appendChild(d2);
          through++;
        }
      });
      var all = act.razor && act.print && act.instant, none = !act.razor && !act.print && !act.instant;
      setRead("#pl-read", all ? "<b>1 of 6</b> signals reaches the board: \"our technology is excellent\". Invest in sensors, look for a product that prints. That is roughly what Polaroid did." :
        none ? "<b>All 6</b> signals reach the board: a camera with no film and no print is a business. Polaroid's managers could not switch their beliefs off with a click; that is the point." :
          "<b>" + through + " of 6</b> signals reach the board. Each belief served the firm for decades; each one hides part of the new business.", all ? "bad" : none ? "good" : "");
    }
    $$("#pl-bel .chip").forEach(function (b) { b.addEventListener("click", function () { act[b.dataset.b] = !act[b.dataset.b]; b.setAttribute("aria-pressed", act[b.dataset.b] ? "true" : "false"); draw(); }); });
    draw();
  })();

  /* ===== 17 · ATTENTION: THE AGENDA ===== */
  (function () {
    var box = $("#ag-items"), sig = $("#ag-signals"); if (!box) return;
    var ITEMS = [["sales", "Sales by region"], ["print", "Print costs"], ["ret", "Returns from bookshops"], ["gov", "Government purchasing"],
      ["dig", "Client schools' digital platforms"], ["teach", "A conversation with two teachers"], ["start", "Start-ups selling to schools"], ["staff", "Sales staff's free-text notes"]];
    var SIG = [["sales", "Sales down 3% in the South", 0], ["print", "Paper price up 12%", 0], ["ret", "Bookshop returns rising", 0], ["gov", "Next government tender in March", 0],
      ["dig", "40% of client schools now use a platform", 1], ["teach", "Teachers prefer content inside the platform", 1], ["start", "A start-up signed 200 schools this year", 1], ["staff", "\"Schools keep asking about digital\"", 1]];
    var picked = SB.store.get("agenda") || ["sales", "print", "ret", "gov"];
    box.innerHTML = ITEMS.map(function (it) { return '<button type="button" data-k="' + it[0] + '">' + it[1] + "</button>"; }).join("");
    sig.innerHTML = SIG.map(function (s) { return '<div data-k="' + s[0] + '"' + (s[2] ? ' data-key="1"' : "") + ">" + s[1] + "</div>"; }).join("");
    $$("button", box).forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.k, i = picked.indexOf(k);
        if (i >= 0) picked.splice(i, 1); else if (picked.length < 4) picked.push(k);
        SB.store.set("agenda", picked); draw();
      });
    });
    function draw() {
      $$("button", box).forEach(function (b) { var p = picked.indexOf(b.dataset.k) >= 0; b.setAttribute("aria-pressed", p ? "true" : "false"); b.disabled = !p && picked.length >= 4; });
      var keys = 0;
      $$("div", sig).forEach(function (d) { var seen = picked.indexOf(d.dataset.k) >= 0; d.classList.toggle("seen", seen); d.classList.toggle("key", seen && !!d.dataset.key); if (seen && d.dataset.key) keys++; });
      setRead("#ag-read", keys === 0 ? "The meeting sees the business it has always had. The shift to platforms is in the building, in a free-text field that nobody discusses." :
        keys < 3 ? "<b>" + keys + " of 4</b> signals about digital now reach the meeting. Nothing is decided yet, but the firm will notice. Notice also what you dropped: attention is scarce." :
          "<b>" + keys + " of 4</b> digital signals reach the meeting, and old ones drop out. Ocasio's point: attention is scarce, so choosing the agenda is a strategic decision.", keys ? "good" : "bad");
    }
    draw();
  })();

  /* ===== 18 · DENRELL: UNDERSAMPLING FAILURE ===== */
  (function () {
    var svg = $("#dn-svg"); if (!svg) return;
    var rng = mulberry(21), F = [];
    for (var i = 0; i < 300; i++) { var r = rng(), y = 50 + r * 28 * gauss(rng); F.push({ r: r, y: y, dead: y < 32 }); }
    function fit(a) { var n = a.length, mx = 0, my = 0; a.forEach(function (p) { mx += p.r; my += p.y; }); mx /= n; my /= n; var sxy = 0, sxx = 0; a.forEach(function (p) { sxy += (p.r - mx) * (p.y - my); sxx += (p.r - mx) * (p.r - mx); }); var b = sxy / sxx; return { a: my - b * mx, b: b }; }
    var mode = "all";
    function draw() {
      clear(svg);
      var x0 = 50, x1 = 540, y0 = 285, y1 = 30;
      function X(r) { return x0 + r * (x1 - x0); } function Y(v) { return y0 - (v - 10) / 95 * (y0 - y1); }
      [25, 50, 75, 100].forEach(function (v) { L(svg, x0, Y(v), x1, Y(v), C.rule, 1, "2 4"); T(svg, x0 - 6, Y(v) + 4, String(v), { size: 11, anchor: "end", fill: C.muted }); });
      L(svg, x0, Y(32), x1, Y(32), C.terra, 1.5, "5 4"); T(svg, x0 + 4, Y(32) + 14, "below this line the firm fails and disappears", { size: 11, fill: C.terra });
      T(svg, x0, y0 + 18, "safe strategy", { size: 11.5, fill: C.muted }); T(svg, x1, y0 + 18, "risky strategy →", { size: 11.5, anchor: "end", fill: C.muted });
      T(svg, x0, 18, "Result of each firm", { size: 12.5, bold: true });
      var vis = mode === "all" ? F : F.filter(function (p) { return !p.dead; });
      vis.forEach(function (p) {
        if (p.dead) { var x = X(p.r), y = Y(Math.max(13, p.y)); L(svg, x - 3, y - 3, x + 3, y + 3, C.grey, 1.5); L(svg, x - 3, y + 3, x + 3, y - 3, C.grey, 1.5); }
        else Ci(svg, X(p.r), Y(Math.min(103, p.y)), 3.3, C.accent, { op: 0.7 });
      });
      var f = fit(vis);
      L(svg, X(0), Y(f.a), X(1), Y(f.a + f.b), mode === "all" ? C.ink : C.terra, 3.5);
      var fa = fit(F), fs = fit(F.filter(function (p) { return !p.dead; })), dead = F.filter(function (p) { return p.dead; });
      var deadRisky = dead.filter(function (p) { return p.r > 0.5; }).length;
      setRead("#dn-read", mode === "all" ? "All 300 firms: from safest to riskiest, the trend changes the average result by <b>" + (fa.b >= 0 ? "+" : "") + num(fa.b, 0) + "</b> points. Risk only widens the spread. <b>" + dead.length + "</b> firms failed, " + deadRisky + " of them risky." :
        "Only the survivors: the riskiest firms now look <b>" + num(fs.b, 0) + " points</b> better than the safest. The failures are missing from the picture: \"bold strategies win\" is an artefact of whom we can still see.", mode === "all" ? "" : "bad");
    }
    $$("#dn-mode .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); mode = b.dataset.m; draw(); }); });
    draw();
  })();

  /* ===== 19 · SEARCH ON A LANDSCAPE (3D) ===== */
  (function () {
    var scene = $("#ls-scene"); if (!scene || !D) return;
    var N = 9, CELL = 42, BW = 36, HS = 2.1;
    function hills(list) { var g = []; for (var i = 0; i < N; i++) { g.push([]); for (var j = 0; j < N; j++) { var v = 8; list.forEach(function (h) { var d2 = (i - h[0]) * (i - h[0]) + (j - h[1]) * (j - h[1]); v += h[2] * Math.exp(-d2 / (2 * h[3] * h[3])); }); g[i].push(Math.round(v)); } } return g; }
    var LAND0 = hills([[2, 2, 52, 1.3], [6, 6, 90, 1.2], [6, 2, 30, 1.0], [1, 7, 35, 1.1]]);
    var LAND1 = hills([[2, 2, 26, 1.3], [6, 6, 70, 1.2], [2, 7, 95, 1.2], [6, 2, 30, 1.0]]);
    var land = LAND0, shifted = false, pos = [1, 1], tried = {}, rng = mulberry(3), log = "";
    var st = D.stage(scene, N * CELL, N * CELL, { ay: "64%", rx: "60deg" });
    var boxes = [];
    for (var i = 0; i < N; i++) { boxes.push([]); for (var j = 0; j < N; j++) { var b = D.box({ w: BW, d: BW, h: 10, x: j * CELL + 3, y: i * CELL + 3, c: C.grey }); st.appendChild(b); boxes[i].push(b); } }
    var token = D.box({ w: 22, d: 22, h: 22, x: 0, y: 0, c: C.ink, cls: "token" });
    st.appendChild(token);
    D.rotatable(scene, st, -28, 6);
    function key(p) { return p[0] + "," + p[1]; }
    function hmax() { var m = 0, at = null; land.forEach(function (r, i) { r.forEach(function (v, j) { if (v > m) { m = v; at = [i, j]; } }); }); return { v: m, at: at }; }
    function draw() {
      for (var i = 0; i < N; i++) for (var j = 0; j < N; j++) {
        var b = boxes[i][j], v = land[i][j];
        b.style.setProperty("--h", (v * HS) + "px");
        b.style.setProperty("--c", tried[i + "," + j] ? C.olive : v > 60 ? C.mustard : C.grey);
        b.classList.toggle("active", i === pos[0] && j === pos[1]);
      }
      token.style.left = (pos[1] * CELL + 10) + "px"; token.style.top = (pos[0] * CELL + 10) + "px";
      token.style.setProperty("--z", (land[pos[0]][pos[1]] * HS) + "px");
      var m = hmax(), h = land[pos[0]][pos[1]];
      setRead("#ls-read", (log ? log + " " : "") + "Height now <b>" + h + "</b>; the highest point is <b>" + m.v + "</b>." + (h === m.v ? " You are on the top." : ""), h === m.v ? "good" : "");
    }
    $("#ls-local").addEventListener("click", function () {
      var best = pos, bv = land[pos[0]][pos[1]];
      for (var di = -1; di <= 1; di++) for (var dj = -1; dj <= 1; dj++) {
        var a = pos[0] + di, c = pos[1] + dj; if (a < 0 || c < 0 || a >= N || c >= N || (!di && !dj)) continue;
        tried[a + "," + c] = true; if (land[a][c] > bv) { bv = land[a][c]; best = [a, c]; }
      }
      log = best === pos ? "<b>Stuck:</b> no neighbour is higher. A local peak: exploitation has nowhere left to go." : "One step up, to a better neighbour.";
      pos = best; tried[key(pos)] = true; draw();
    });
    $("#ls-far").addEventListener("click", function () {
      var from = land[pos[0]][pos[1]]; pos = [Math.floor(rng() * N), Math.floor(rng() * N)]; tried[key(pos)] = true;
      var to = land[pos[0]][pos[1]];
      log = to > from ? "<b>The jump paid:</b> from " + from + " to " + to + "." : "<b>The jump failed:</b> from " + from + " down to " + to + ". Most of the landscape is low ground.";
      draw();
    });
    $("#ls-shift").addEventListener("click", function () {
      shifted = !shifted; land = shifted ? LAND1 : LAND0; this.setAttribute("aria-pressed", shifted ? "true" : "false");
      log = shifted ? "<b>The market has changed:</b> the old hill sank and a new mountain rose somewhere else. Your experience is all on the old hill." : "The original market is back.";
      draw();
    });
    $("#ls-reset").addEventListener("click", function () { land = LAND0; shifted = false; $("#ls-shift").setAttribute("aria-pressed", "false"); pos = [1, 1]; tried = {}; tried[key(pos)] = true; rng = mulberry(3); log = ""; draw(); });
    tried[key(pos)] = true;
    draw(); D.fit();
  })();

  /* ===== 20 · THE COMPETENCY TRAP ===== */
  (function () {
    var svg = $("#ct-svg"); if (!svg) return;
    var ss = SB.slider("ct-s", draw), sd = SB.slider("ct-d", draw);
    function run(s, d) {
      var eo = 50, en = 0, out = [];
      for (var y = 1; y <= 20; y++) {
        var po = 40 + 40 * (1 - Math.exp(-eo / 30)) - d * Math.max(0, y - 7), pn = 20 + 90 * (1 - Math.exp(-en / 40));
        out.push({ y: y, o: po, n: pn, f: Math.max(po, pn) });
        var rest = 10 * (1 - s); if (pn > po) en += rest; else eo += rest; en += 10 * s;
      }
      return out;
    }
    function draw() {
      var s = ss.get() / 100, d = sd.get(), r = run(s, d);
      $('output[for="ct-s"]').textContent = Math.round(s * 100) + "%"; $('output[for="ct-d"]').textContent = d + " points";
      clear(svg);
      var x0 = 50, x1 = 540, y0 = 260, y1 = 44;
      function X(y) { return x0 + (y - 1) / 19 * (x1 - x0); } function Y(v) { return y0 - (v - 0) / 120 * (y0 - y1); }
      [0, 40, 80, 120].forEach(function (v) { L(svg, x0, Y(v), x1, Y(v), C.rule, 1, "2 4"); T(svg, x0 - 6, Y(v) + 4, String(v), { size: 11, anchor: "end", fill: C.muted }); });
      [1, 5, 10, 15, 20].forEach(function (y) { T(svg, X(y), y0 + 16, "yr " + y, { size: 11, anchor: "middle", fill: C.muted }); });
      if (d) { L(svg, X(8), y1, X(8), y0, C.terra, 1.2, "3 3"); T(svg, X(8) + 4, y0 - 8, "old market starts to fall", { size: 11, fill: C.terra }); }
      function line(k, col, w, dash) { P(svg, r.map(function (p, i) { return (i ? "L" : "M") + X(p.y).toFixed(1) + "," + Y(p[k]).toFixed(1); }).join(""), col, w, { dash: dash }); }
      line("o", C.grey, 2.5); line("n", C.olive, 2.5); line("f", C.accent, 4.5, null);
      [["the firm (its better way)", C.accent], ["old way: printing", C.grey], ["new way: digital", C.olive]].forEach(function (l, i) { L(svg, x0 + 10 + i * 170, 16, x0 + 34 + i * 170, 16, l[1], 3.5); T(svg, x0 + 40 + i * 170, 20, l[0], { size: 11.5 }); });
      var cross = null; r.forEach(function (p) { if (cross === null && p.n > p.o) cross = p.y; });
      var end = r[19];
      setRead("#ct-read", cross === null ? "The new way never catches up: with " + Math.round(s * 100) + "% of effort protected it stays near " + num(end.n, 0) + ". The firm ends year 20 at <b>" + num(end.f, 0) + "</b>" + (d ? ", sliding with the old market: excellent at something that stops mattering." : ".") :
        "The new way overtakes in <b>year " + cross + "</b>; then effort follows it and it grows faster. Year 20: <b>" + num(end.f, 0) + "</b>. Protected exploration is what gave it the experience to look good.", cross === null && d ? "bad" : cross !== null ? "good" : "");
    }
    ss.refresh(); sd.refresh();
  })();

  /* ===== 21 · REAL OPTIONS: SABOR DO CAMPO ===== */
  (function () {
    var svg = $("#op-svg"); if (!svg) return;
    var sp = SB.slider("op-p", draw), kill = true;
    function vals() { var p = sp.get() / 100, commit = 220 * p + 40 * (1 - p) - 100, stage = -15 + p * 120 + (1 - p) * (kill ? 5 : -60); return { p: p, commit: commit, stage: stage }; }
    function draw() {
      var v = vals(), p = v.p;
      $('output[for="op-p"]').textContent = Math.round(p * 100) + "%";
      clear(svg);
      var mk = arrowDefs(svg, "op-a", C.ink2);
      function node(x, y, t, col) { Ci(svg, x, y, 9, col || C.ink); if (t) T(svg, x, y - 15, t, { size: 12, anchor: "middle", bold: true }); }
      function leaf(x, y, t, sub, col) { R(svg, x, y - 17, 150, 34, "#fff", { stroke: col, rx: 8, sw: 2 }); T(svg, x + 8, y - 2, t, { size: 12, bold: true, fill: col }); T(svg, x + 8, y + 12, sub, { size: 10.5, fill: C.muted }); }
      function br(x1, y1, x2, y2, w, lab) { P(svg, "M" + x1 + "," + y1 + " C" + (x1 + 50) + "," + y1 + " " + (x2 - 60) + "," + y2 + " " + x2 + "," + y2, C.ink2, Math.max(1, w), { op: 0.8 }); if (lab) T(svg, (x1 + x2) / 2, (y1 + y2) / 2 - 6, lab, { size: 11, anchor: "middle", fill: C.muted }); }
      T(svg, 10, 22, "Commit now", { size: 13.5, bold: true });
      node(40, 80, "−100"); br(40, 80, 260, 45, 1 + 8 * p, "high " + Math.round(p * 100) + "%"); br(40, 80, 260, 115, 1 + 8 * (1 - p), "low " + Math.round((1 - p) * 100) + "%");
      leaf(262, 45, "worth 220", "net +120", C.olive); leaf(262, 115, "worth 40", "net −60", C.terra);
      T(svg, 430, 85, "EV " + (v.commit >= 0 ? "+" : "") + num(v.commit, 0), { size: 15, bold: true, fill: v.commit >= v.stage ? C.accent : C.muted });
      L(svg, 10, 150, 550, 150, C.rule, 1, "3 4");
      T(svg, 10, 175, "Stage: pilot in two cities first", { size: 13.5, bold: true });
      node(40, 240, "−15"); br(40, 240, 160, 205, 1 + 8 * p, "high"); br(40, 240, 160, 275, 1 + 8 * (1 - p), "low");
      node(160, 205, null, C.olive); node(160, 275, null, kill ? C.olive : C.terra);
      br(160, 205, 260, 205, 1 + 8 * p, "expand −100"); leaf(262, 205, "worth 220", "net +120", C.olive);
      br(160, 275, 260, 275, 1 + 8 * (1 - p), kill ? "stop" : "expand anyway −100");
      if (kill) leaf(262, 275, "recover 5", "net +5", C.olive); else leaf(262, 275, "worth 40", "net −60", C.terra);
      T(svg, 430, 245, "EV " + (v.stage >= 0 ? "+" : "") + num(v.stage, 0), { size: 15, bold: true, fill: v.stage > v.commit ? C.accent : C.muted });
      var be = 50 / 65;
      setRead("#op-read", kill ? (v.stage > v.commit ? "Stage: <b>" + num(v.stage, 0) + "</b> against " + num(v.commit, 0) + ". The pilot buys information and the right to stop. Committing wins only above about <b>" + Math.round(be * 100) + "%</b>: options matter most when you are unsure." :
        "Commit: " + num(v.commit, 0) + " against " + num(v.stage, 0) + ". When high demand is very likely, the pilot is mostly a fee and a delay.") :
        "Stage is now <b>" + num(v.stage, 0) + "</b>, always 15 below committing: a pilot you will not stop is the full commitment plus a fee and a year's delay. <b>Escalation kills the option.</b>", kill ? (v.stage > v.commit ? "good" : "") : "bad");
      return v;
    }
    $$("#op-kill .chip").forEach(function (b, i, all) { b.addEventListener("click", function () { press(all, b); kill = b.dataset.k === "yes"; draw(); }); });
    sp.refresh();
    window.WORKING.options = function () {
      var v = draw(), p = v.p;
      return "<p class='eq'>Commit: " + p + " × 220 + " + num(1 - p, 2) + " × 40 − 100 = <b>" + num(v.commit, 1) + "</b></p>" +
        "<p class='eq'>Stage: −15 + " + p + " × (220 − 100) + " + num(1 - p, 2) + " × " + (kill ? "5" : "(40 − 100)") + " = <b>" + num(v.stage, 1) + "</b></p>" +
        "<p>Equal when 180p − 60 = 115p − 10, so p = 50 ÷ 65 ≈ <b>0.77</b> (book question 6.7.2). No discounting, no cost of delay: the delay can cost share if a rival moves first (section 5.7).</p>";
    };
  })();

  /* ===== 22 · THE DECISION-QUALITY CHECKLIST ===== */
  (function () {
    var list = $("#ck-list"); if (!list) return;
    var Q = [["Does the team have a personal interest in the recommendation?", "self-interest, escalation"], ["Were dissenting opinions heard?", "groupthink"],
      ["Could a memorable analogy or recent success drive it?", "availability"], ["Were credible alternatives considered?", "idea imposition, limited search"],
      ["What would you want to know in a year? Can you get it now?", "overconfidence"], ["Where are the numbers from? Anchored?", "anchoring"],
      ["Is the base case too optimistic? Outside view?", "planning fallacy"], ["Is the worst case bad enough? Premortem?", "overconfidence"],
      ["Too cautious because it is framed as a loss?", "loss aversion"]];
    var v = SB.store.get("ck") || {};
    list.innerHTML = Q.map(function (q, i) { return '<div class="q"><span>' + q[0] + "<small>" + q[1] + '</small></span><span class="seg" data-i="' + i + '"><button type="button" data-v="y">OK</button><button type="button" data-v="n">Concern</button><button type="button" data-v="u">?</button></span></div>'; }).join("");
    $$(".seg", list).forEach(function (sg) { $$("button", sg).forEach(function (b) { b.addEventListener("click", function () { var i = sg.dataset.i; v[i] = v[i] === b.dataset.v ? null : b.dataset.v; SB.store.set("ck", v); draw(); }); }); });
    function draw() {
      var c = { y: 0, n: 0, u: 0 };
      $$(".seg", list).forEach(function (sg) { var s = v[sg.dataset.i]; $$("button", sg).forEach(function (b) { b.setAttribute("aria-pressed", s === b.dataset.v ? "true" : "false"); }); if (s) c[s]++; });
      var none = 9 - c.y - c.n - c.u;
      $("#ck-meter").innerHTML = '<span style="flex-grow:' + c.y + ";background:" + C.olive + '"></span><span style="flex-grow:' + c.n + ";background:" + C.terra + '"></span><span style="flex-grow:' + c.u + ";background:" + C.mustard + '"></span><span style="flex-grow:' + none + ';background:#fff"></span>';
      if (c.y + c.n + c.u === 0) { setRead("#ck-read", "Mark each question for the Santa Clara proposal."); return; }
      var t = c.n + c.u;
      setRead("#ck-read", "<b>" + c.n + "</b> concerns, <b>" + c.u + "</b> unknown, <b>" + c.y + "</b> OK" + (none ? ", " + none + " still to mark" : "") + ". " +
        (t >= 3 ? "<b>Send it back.</b> Ask for at least two alternatives (one staged), an outside-view forecast and a premortem before the vote." :
          t >= 1 ? "<b>Approve only a staged version</b>, with kill criteria and review dates set now." : "The process can be trusted. You still have to judge the content."), t >= 3 ? "bad" : t >= 1 ? "" : "good");
    }
    draw();
  })();

  /* ===== 23 · THE ROOM'S OWN PLANNING FALLACY ===== */
  (function () {
    var box = $("#pf-in"), svg = $("#pf-svg"); if (!box) return;
    var v = SB.store.get("pf") || [];
    var NT = 8;
    var html = "";
    for (var i = 0; i < NT; i++) html += '<div><span class="h">T' + (i + 1) + '</span><input type="number" min="0" max="120" placeholder="est." data-i="' + i + '" data-k="e" aria-label="Team ' + (i + 1) + ' estimate in minutes"><input type="number" min="0" max="120" placeholder="real" data-i="' + i + '" data-k="a" aria-label="Team ' + (i + 1) + ' actual minutes"></div>';
    box.innerHTML = html;
    $$("input", box).forEach(function (inp) {
      var i = +inp.dataset.i, k = inp.dataset.k;
      if (v[i] && v[i][k] !== undefined && v[i][k] !== null) inp.value = v[i][k];
      inp.addEventListener("input", function () { v[i] = v[i] || {}; v[i][k] = inp.value === "" ? null : +inp.value; SB.store.set("pf", v); draw(); });
    });
    function draw() {
      clear(svg);
      var rows = []; for (var i = 0; i < NT; i++) if (v[i] && v[i].e > 0 && v[i].a > 0) rows.push({ t: i + 1, e: v[i].e, a: v[i].a });
      var x0 = 60, x1 = 540, mx = Math.max(40, Math.max.apply(null, rows.map(function (r) { return Math.max(r.e, r.a); }).concat([0])) * 1.1);
      function X(m) { return x0 + m / mx * (x1 - x0); }
      for (var m = 0; m <= mx; m += 10) { L(svg, X(m), 20, X(m), 240, C.rule, 1, "2 4"); T(svg, X(m), 256, m + "", { size: 11, anchor: "middle", fill: C.muted }); }
      T(svg, x1, 268, "minutes", { size: 11, anchor: "end", fill: C.muted });
      Ci(svg, x0 + 10, 12, 5, C.olive); T(svg, x0 + 20, 16, "estimate", { size: 11.5 }); Ci(svg, x0 + 100, 12, 5, C.terra); T(svg, x0 + 110, 16, "actual", { size: 11.5 });
      rows.forEach(function (r, i) {
        var y = 40 + i * 25;
        T(svg, x0 - 8, y + 4, "Team " + r.t, { size: 11.5, anchor: "end" });
        L(svg, X(r.e), y, X(r.a), y, r.a > r.e ? C.terra : C.olive, 3);
        Ci(svg, X(r.e), y, 6, C.olive); Ci(svg, X(r.a), y, 6, C.terra);
      });
      if (!rows.length) { setRead("#pf-read", "Enter each team's estimate and the minutes it really took."); lab.pf = null; return; }
      var se = 0, sa = 0, late = 0; rows.forEach(function (r) { se += r.e; sa += r.a; if (r.a > r.e) late++; });
      var over = (sa / se - 1) * 100; lab.pf = { over: over, late: late, n: rows.length };
      setRead("#pf-read", "Teams estimated <b>" + num(se / rows.length, 0) + "</b> minutes on average and took <b>" + num(sa / rows.length, 0) + "</b>: " + (over > 0 ? "<b>" + num(over, 0) + "% longer</b>" : "on time or faster") + ". " +
        late + " of " + rows.length + " teams ran late. " + (over > 0 ? "You knew about the planning fallacy, from this very class." : "A rare room. Was the estimate made before or after reading the task?"), over > 10 ? "bad" : "good");
    }
    draw();
  })();

  /* ===== 24 · CONVERGENCE AND REORIENTATION ===== */
  (function () {
    var svg = $("#pq-svg"); if (!svg) return;
    var sy = SB.slider("pq-y", draw);
    function draw() {
      var Yr = sy.get();
      $('output[for="pq-y"]').textContent = "year " + Yr;
      clear(svg);
      var x0 = 50, x1 = 540, y0 = 250, y1 = 30;
      function X(t) { return x0 + t / 15 * (x1 - x0); } function Y(v) { return y0 - (v - 40) / 65 * (y0 - y1); }
      var fit = [], lost = 0, crisis = null;
      for (var t = 0; t <= 15; t += 0.25) {
        var F = t < Yr ? 0.3 * t : Yr + 1 + 0.3 * (t - Yr), gap = Math.max(0, t - F), f = 100 - 5 * gap;
        fit.push([t, f]); if (t < 15) lost += (100 - f) * 0.25;
        if (crisis === null && f < 75 && t < Yr) crisis = t;
      }
      [50, 75, 100].forEach(function (v) { L(svg, x0, Y(v), x1, Y(v), v === 75 ? C.terra : C.rule, 1, v === 75 ? "5 4" : "2 4"); T(svg, x0 - 6, Y(v) + 4, String(v), { size: 11, anchor: "end", fill: C.muted }); });
      T(svg, x0 + 4, Y(75) + 14, "below this line the crisis is felt", { size: 11, fill: C.terra });
      for (var yy = 0; yy <= 15; yy += 3) T(svg, X(yy), y0 + 16, "yr " + yy, { size: 11, anchor: "middle", fill: C.muted });
      T(svg, x0, 18, "Fit between the firm's strategy and its environment", { size: 12.5, bold: true });
      var area = "M" + X(0) + "," + Y(100) + fit.map(function (p) { return "L" + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join("") + "L" + X(15) + "," + Y(100) + "Z";
      P(svg, area, "none", 0, { fill: C.terraSoft });
      L(svg, X(0), Y(100), X(15), Y(100), C.olive, 2, "6 4"); T(svg, X(0) + 4, Y(100) - 6, "perfect fit", { size: 11, fill: C.olive });
      P(svg, fit.map(function (p, i) { return (i ? "L" : "M") + X(p[0]).toFixed(1) + "," + Y(p[1]).toFixed(1); }).join(""), C.accent, 3.5);
      L(svg, X(Yr), y1 + 10, X(Yr), y0, C.ink, 1.5, "3 3"); T(svg, X(Yr), y1 + 6, "reorientation", { size: 11.5, anchor: "middle", bold: true });
      var ant = crisis === null;
      setRead("#pq-read", (ant ? "<b>Anticipatory</b>: the firm moves in year " + Yr + ", before the crisis is felt. Harder to start (no felt need), but there is time and money to do it well." :
        "<b>Reactive</b>: the crisis is felt from about year " + Math.ceil(crisis) + "; the firm moves only in year " + Yr + ". Easier to start, often too late, and usually with new leaders.") +
        " Fit lost over 15 years: <b>" + num(lost, 0) + "</b> points (the shaded area).", ant ? "good" : "bad");
    }
    sy.refresh();
  })();

  /* ===== 25 · THE INVESTIGATION REPORT BOARD ===== */
  (function () {
    var board = $("#rp-board"), st = $("#rp-steps"); if (!board || !st) return;
    var V = [["The person", "Inside view, anchoring"], ["The choice", "Escalation, loss framing"], ["The group", "Who says no?"], ["The organisation", "Beliefs and routines"], ["The repair", "Outside view, stages, kill criteria"], ["The limit", "Fraud is not a bias"]];
    board.innerHTML = V.map(function (v, i) { return '<div class="rp"><span class="n">Finding ' + (i + 1) + '</span><b>' + v[0] + '</b><span class="g">' + v[1] + "</span></div>"; }).join("");
    var tiles = $$(".rp", board);
    st.addEventListener("sb:step", function (e) { tiles.forEach(function (t, i) { t.classList.toggle("on", i < e.detail); t.classList.toggle("now", i === e.detail - 1); }); });
  })();

  /* ===== 26 · YOU WERE THE SAMPLE ===== */
  (function () {
    var grid = $("#sm-grid"); if (!grid) return;
    function tile(n, big, sub, text, empty) { return '<div class="tile' + (empty ? " empty" : "") + '"><span class="n">' + n + '</span><span class="big">' + big + (sub ? " <small>" + sub + "</small>" : "") + "</span><p>" + text + "</p></div>"; }
    function draw() {
      aboveRead(); frameRead();
      var h = "";
      h += lab.cal ? tile("Overprecision", num(lab.cal.avg, 1), "of 5 hits", "You were 90% sure; your ranges caught the truth " + Math.round(lab.cal.avg / 5 * 100) + "% of the time.") : tile("Overprecision", "—", "", "Part 1 was not entered.", true);
      h += lab.above ? tile("Overplacement", Math.round(lab.above.pb) + "%", "said better", "At most about half of a room can be above its own average.") : tile("Overplacement", "—", "", "Part 4 was not counted.", true);
      h += lab.anch ? tile("Anchoring", (lab.anch.b - lab.anch.a >= 0 ? "+" : "") + num(lab.anch.b - lab.anch.a, 0), "points", "Version B (saw 65%) against version A (saw 10%).") : tile("Anchoring", "—", "", "Part 2 was not counted.", true);
      h += lab.frame ? tile("Framing", Math.round(lab.frame.a) + "% → " + Math.round(lab.frame.b) + "%", "chose sure", "Jobs saved against jobs lost: the same two plans.") : tile("Framing", "—", "", "Part 3 was not counted.", true);
      h += lab.asp ? tile("Aspirations", lab.asp.below, "years below", "Your board changed something " + (lab.asp.belowChange === null ? "—" : lab.asp.belowChange + "%") + " of the years below target, " + (lab.asp.aboveChange === null ? "—" : lab.asp.aboveChange + "%") + " above it.") : tile("Aspirations", "—", "", "The Moda Viva game was not played.", true);
      h += lab.pf ? tile("Planning fallacy", (lab.pf.over > 0 ? "+" : "") + num(lab.pf.over, 0) + "%", "time", lab.pf.late + " of " + lab.pf.n + " teams took longer than they said, in the decision room.") : tile("Planning fallacy", "—", "", "Team times were not entered.", true);
      grid.innerHTML = h;
    }
    whenSeen($("#s-sample"), draw); draw();
  })();

})();
