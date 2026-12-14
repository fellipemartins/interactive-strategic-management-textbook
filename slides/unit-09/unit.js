/* =====================================================================
   Unit 9 slidebook · interactive visuals
   Uses window.SB (slidebook.js) and window.Depth (depth.js; 3D once, for
   the ambidextrous bank: a shared base, a tower of its own, a bridge at
   the top). The class lives through the card-machine story stop by stop,
   deciding as the leader's board before learning what happened, then runs
   a design sprint for the book's closing case. Counts typed in class are
   kept in this browser (SB.store). Numbers are the book's worked examples
   unless the screen says "illustrative".
   ===================================================================== */
(function () {
  "use strict";
  var $ = SB.$, $$ = SB.$$, S = SB.svg, D = window.Depth;
  var C = {
    ink: "#2b2620", ink2: "#4a4136", muted: "#7a6e5e", rule: "#d9cfbc", pale: "#f6ecd6", panel: "#f4eedf",
    accent: "#9a6512", deep: "#7d5009", mustard: "#d4a03a", olive: "#6e6c2c", oliveSoft: "#e6e5c8",
    terra: "#b8573a", terraSoft: "#f3d9cf", grey: "#a89c88", water: "#6f93a8"
  };
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); return svg; }
  function T(p, x, y, s, o) {
    o = o || {};
    var t = S("text", { x: x, y: y, "font-size": o.size || 15, fill: o.fill || C.ink, "text-anchor": o.anchor || "start",
      "font-weight": o.bold ? "bold" : "normal", "font-style": o.italic ? "italic" : "normal", transform: o.transform, opacity: o.op }, p);
    t.textContent = s;
    return t;
  }
  function L(p, x1, y1, x2, y2, stroke, w, dash, o) { o = o || {}; return S("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke || C.ink, "stroke-width": w || 1.5, "stroke-dasharray": dash, "marker-end": o.end, opacity: o.op }, p); }
  function R(p, x, y, w, h, fill, o) { o = o || {}; return S("rect", { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, rx: o.rx || 0, opacity: o.op, "stroke-dasharray": o.dash }, p); }
  function P(p, d, stroke, w, o) { o = o || {}; return S("path", { d: d, fill: o.fill || "none", stroke: stroke, "stroke-width": w || 2, "stroke-dasharray": o.dash, opacity: o.op, "stroke-linejoin": "round", "marker-end": o.end }, p); }
  function Ci(p, x, y, r, fill, o) { o = o || {}; return S("circle", { cx: x, cy: y, r: r, fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, opacity: o.op, "stroke-dasharray": o.dash }, p); }
  function num(n, d) { return (+n).toLocaleString("en-US", { maximumFractionDigits: d === undefined ? 0 : d, minimumFractionDigits: d || 0 }); }
  function f1(n) { return Math.abs(n - Math.round(n)) < 0.05 ? num(Math.round(n)) : num(n, 1); }
  function press(list, el) { list.forEach(function (b) { b.setAttribute("aria-pressed", b === el ? "true" : "false"); }); }
  function on(b) { return !!b && b.getAttribute("aria-pressed") === "true"; }
  function toggle(b) { b.setAttribute("aria-pressed", on(b) ? "false" : "true"); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function arrowDefs(svg, id, color) {
    var defs = S("defs", {}, svg);
    var m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    S("path", { d: "M0,0 L10,5 L0,10 z", fill: color }, m);
    return "url(#" + id + ")";
  }
  function setRead(id, html, cls) { var el = $(id); if (!el) return; el.innerHTML = html; el.className = "verdict" + (cls ? " " + cls : ""); }
  function poly(pts) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "); }
  window.WORKING = window.WORKING || {};
  function outHalf(id) { var i = document.getElementById(id), o = document.querySelector('output[for="' + id + '"]'); if (i && o) o.textContent = (i.dataset.prefix || "") + f1(+i.value) + (i.dataset.suffix || ""); }

  /* ===== 01 · THE TIMELINE STRIP ===== */
  var STOPS = ["2009", "2010", "the 2010s", "who keeps value?", "eat your lunch?", "2020 · Pix", "2021 · Open Finance", "today"];
  $$(".tl-strip").forEach(function (el) {
    var at = +el.dataset.at;
    el.innerHTML = STOPS.map(function (m, i) { return '<span class="' + (i + 1 < at ? "done" : i + 1 === at ? "now" : "") + '">' + (i + 1) + " · " + m + "</span>"; }).join("");
  });

  /* ===== 02 · THE BET (counted by hands, kept in this browser) ===== */
  var BETS = [
    ["a", "They still lead", "Networks, bank owners and margins keep them on top."],
    ["b", "Newcomers take much of it", "New firms win a large share of the market."],
    ["c", "Something from outside", "A change from outside card payments reshapes the industry."],
    ["d", "Both B and C", "Newcomers win share, and an outside change hits everyone."]
  ];
  function betGet() { return SB.store.get("bet") || {}; }
  function betCards(grid, v, clickable, mark) {
    var tot = 0, best = null;
    BETS.forEach(function (m) { tot += v[m[0]] || 0; if ((v[m[0]] || 0) > ((best && v[best]) || 0)) best = m[0]; });
    grid.innerHTML = BETS.map(function (m) {
      var n = v[m[0]] || 0;
      return '<button type="button" class="mv' + (m[0] === best ? " top" : "") + (mark && m[0] === "d" ? " right" : "") + '" data-m="' + m[0] + '"' + (clickable ? "" : " tabindex='-1'") + '><span class="n">' + m[0].toUpperCase() + "</span><b>" + m[1] + '</b><span class="g">' + m[2] + '</span><span class="c">' + n + (tot ? " <small>· " + Math.round(100 * n / tot) + "%</small>" : "") + "</span></button>";
    }).join("");
  }
  (function () {
    var grid = $("#bt-grid"); if (!grid) return;
    var v = betGet();
    function draw() {
      betCards(grid, v, true, false);
      $$(".mv", grid).forEach(function (b) { b.addEventListener("click", function () { v[b.dataset.m] = (v[b.dataset.m] || 0) + 1; SB.store.set("bet", v); draw(); }); });
    }
    $("#bt-demo").addEventListener("click", function () { v = { a: 11, b: 9, c: 3, d: 7 }; SB.store.set("bet", v); draw(); });
    $("#bt-clear").addEventListener("click", function () { v = {}; SB.store.set("bet", v); draw(); });
    draw();
    window.addEventListener("hashchange", function () { v = betGet(); draw(); });
  })();
  (function () {
    var grid = $("#bt-back"); if (!grid) return;
    var shown = false;
    function draw() { betCards(grid, betGet(), false, shown); }
    $("#bt-show").addEventListener("click", function () { shown = true; $("#bt-read").hidden = false; draw(); });
    draw();
    window.addEventListener("hashchange", draw);
  })();

  /* ===== 03 · WHY THE GOOD MANAGER WALKS AWAY ===== */
  function walkModel(o) {
    var s = { rev: 80, gm: 0.45 }, d = { rev: 20, gm: 0.25 };
    s.gp = s.rev * s.gm; s.oh = s.rev * 0.35; s.c = s.gp - s.oh;
    d.gp = d.rev * d.gm; d.oh = d.rev * o / 100; d.c = d.gp - d.oh;
    return { s: s, d: d };
  }
  (function () {
    var svg = $("#wk-svg"); if (!svg) return;
    var later = $("#wk-later"), os = SB.slider("wk-o", draw);
    $("#wk-usual").addEventListener("click", function () { os.set(35); });
    $("#wk-sep").addEventListener("click", function () { os.set(15); });
    later.addEventListener("click", function () { toggle(later); draw(); });
    var Z = 244, K = 4.8;
    function bars(x0, p, title, sub) {
      T(svg, x0 + 105, 24, title, { anchor: "middle", size: 15, bold: true });
      T(svg, x0 + 105, 42, sub, { anchor: "middle", size: 12, fill: C.muted });
      [["Gross profit", p.gp, C.olive], ["Overheads", p.oh, C.terra], ["Contribution", p.c, p.c >= 0 ? C.deep : C.terra]].forEach(function (b, i) {
        var x = x0 + i * 72, h = Math.abs(b[1]) * K, y = b[1] >= 0 ? Z - h : Z;
        if (i === 1) { R(svg, x, Z - h, 56, h, b[2], { op: 0.35 }); }
        else R(svg, x, y, 56, h, b[2], { op: i === 2 ? 1 : 0.85 });
        T(svg, x + 28, b[1] >= 0 ? Z - h - 6 : Z + h + 15, (i === 1 ? "−" : b[1] > 0 && i === 2 ? "+" : "") + f1(b[1]), { anchor: "middle", size: 14, bold: true, fill: i === 2 ? (b[1] >= 0 ? C.deep : C.terra) : C.ink });
        T(svg, x + 28, 292, b[0], { anchor: "middle", size: 11.5, fill: C.muted });
      });
    }
    function draw() {
      clear(svg);
      var m = walkModel(os.get());
      L(svg, 20, Z, 540, Z, C.ink, 1.5);
      bars(20, m.s, "Hospital scanner", "R$ million a year · 45% margin");
      bars(300, m.d, "Portable scanner", "R$ million a year · 25% margin");
      
      if (on(later)) {
        R(svg, 300, 52, 226, 70, "#fff", { stroke: C.terra, rx: 8 });
        T(svg, 413, 74, "Eight years later:", { anchor: "middle", size: 13.5, bold: true, fill: C.terra });
        T(svg, 413, 93, "portable images are good enough", { anchor: "middle", size: 12.5 });
        T(svg, 413, 110, "for most routine hospital uses", { anchor: "middle", size: 12.5 });
      }
      var o = os.get(), c = m.d.c, msg;
      if (o >= 30) msg = "Loaded with the firm's usual overheads, the portable scanner <b>loses R$ " + f1(-c) + " million</b> a year, while the hospital scanner adds <b>R$ 8 million</b>. Its market is small and no current customer asks for it. A good manager says no.";
      else if (o > 25) msg = "At " + o + "% the portable scanner still loses R$ " + f1(-c) + " million. The break-even is <b>25%</b>: the product is fine; the cost structure around it is not.";
      else if (o === 25) msg = "At 25% it breaks even. Below that, the same product <b>makes money</b>.";
      else msg = "Run as a <b>separate, lean unit</b> (" + o + "% overheads), the same product contributes <b>+R$ " + f1(c) + " million</b> from the start. The problem was not the product: it was the firm's <b>values</b>, its margin and overhead rules, applied to a business they did not fit.";
      if (on(later)) msg += " <b>Eight years later</b> the large-scanner market has shrunk to the most demanding uses. Each year's \"no\" was correct; together they lost the market.";
      setRead("#wk-read", msg, c < 0 ? "bad" : "good");
    }
    os.refresh();
  })();
  WORKING.walk = function () {
    var o = +($("#wk-o") || { value: 35 }).value, m = walkModel(o);
    return "<table class='wk-table'><tr><th></th><th>Hospital scanner</th><th>Portable scanner</th></tr>" +
      "<tr><td>Revenue</td><td>80</td><td>20</td></tr>" +
      "<tr><td>Gross profit</td><td>80 × 45% = 36</td><td>20 × 25% = 5</td></tr>" +
      "<tr><td>Overheads</td><td>80 × 35% = 28</td><td>20 × " + o + "% = " + f1(m.d.oh) + "</td></tr>" +
      "<tr><td>Contribution</td><td><b>+8</b></td><td><b>" + (m.d.c >= 0 ? "+" : "") + f1(m.d.c) + "</b></td></tr></table>" +
      "<p>Break-even overhead rate for the portable scanner = gross margin = 25%. In R$ million a year; the book's worked example (illustrative).</p>";
  };

  /* ===== 04 · SAME PARTS, NEW LINKS (Henderson and Clark's fans) ===== */
  (function () {
    var svg = $("#fn-svg"); if (!svg) return;
    var bc = $("#fn-ceil"), bp = $("#fn-port"), bo = $("#fn-org");
    var X = { M: 85, B: 215, C: 345, H: 475 }, NAME = { M: "Motor", B: "Blades", C: "Control", H: "Housing" }, TEAM = { M: "Motor team", B: "Blade team", C: "Controls team", H: "Housing team" };
    var CEIL = [["M", "B", "drive"], ["M", "C", "speed"], ["M", "H", "mounting"]];
    var PORT = [["M", "B", "drive"], ["M", "C", "speed"], ["M", "H", "heat: keep the body cool", 1], ["B", "H", "guard and blades, for safety", 1], ["C", "H", "fits a small body", 1]];
    [bc, bp].forEach(function (b) { b.addEventListener("click", function () { press([bc, bp], b); draw(); }); });
    bo.addEventListener("click", function () { toggle(bo); draw(); });
    function arc(a, b, y, up, depth) {
      var x1 = X[a], x2 = X[b], h = depth * (up ? -1 : 1);
      return "M" + x1 + "," + y + " Q" + ((x1 + x2) / 2) + "," + (y + h) + " " + x2 + "," + y;
    }
    function draw() {
      clear(svg);
      var port = on(bp), links = port ? PORT : CEIL, org = on(bo);
      T(svg, 10, 16, port ? "A small portable fan" : "A large ceiling fan", { size: 14, bold: true, fill: C.ink2 });
      // links through the motor: arcs above the parts
      links.filter(function (l) { return l[0] === "M"; }).forEach(function (l) {
        var span = X[l[1]] - X[l[0]], depth = 10 + span * 0.14, isNew = l[3], mx = (X[l[0]] + X[l[1]]) / 2;
        P(svg, arc(l[0], l[1], 80, true, depth * 2), isNew ? C.terra : C.olive, isNew ? 2.6 : 2, { dash: isNew ? "6 4" : null });
        T(svg, mx, 80 - depth - 4, l[2], { anchor: "middle", size: 11.5, fill: isNew ? C.terra : C.olive, bold: !!isNew });
      });
      // new links between other parts: arcs below the parts
      links.filter(function (l) { return l[0] !== "M"; }).forEach(function (l) {
        var span = X[l[1]] - X[l[0]], depth = span > 200 ? 50 : 13, mx = (X[l[0]] + X[l[1]]) / 2;
        P(svg, arc(l[0], l[1], 120, false, depth * 2), C.terra, 2.6, { dash: "6 4" });
        T(svg, mx + (span > 200 ? 0 : 10), 120 + depth + (span > 200 ? 15 : 13), l[2], { anchor: "middle", size: 11.5, fill: C.terra, bold: true });
      });
      Object.keys(X).forEach(function (k) {
        R(svg, X[k] - 52, 80, 104, 40, "#fff", { stroke: C.ink, rx: 8 });
        T(svg, X[k], 105, NAME[k], { anchor: "middle", size: 14, bold: true });
      });
      if (org) {
        L(svg, 10, 198, 550, 198, C.rule, 1, "3 3");
        T(svg, 10, 216, "Underneath: the maker's teams (lines = who talks to whom)", { size: 13, bold: true, fill: C.ink2 });
        CEIL.forEach(function (l) {
          var span = X[l[1]] - X[l[0]];
          P(svg, arc(l[0], l[1], 292, false, (6 + span * 0.04) * 2), C.olive, 2);
        });
        if (port) {
          P(svg, arc("B", "H", 256, true, 36), C.terra, 2, { dash: "3 4" });
          P(svg, arc("C", "H", 256, true, 18), C.terra, 2, { dash: "3 4" });
          T(svg, 548, 240, "no channel", { anchor: "end", size: 11.5, bold: true, fill: C.terra });
        }
        Object.keys(X).forEach(function (k) {
          R(svg, X[k] - 52, 256, 104, 36, C.panel, { stroke: C.muted, rx: 8 });
          T(svg, X[k], 279, TEAM[k], { anchor: "middle", size: 12.5, bold: true, fill: C.ink2 });
        });
      }
      var msg;
      if (!port) msg = "Four familiar parts, linked in familiar ways. The maker's engineers know each part, and its teams talk along the links that matter.";
      else if (!org) msg = "<b>No part is new</b>, so the product feels familiar: \"a smaller version of what we do\". But three links are new or different (dashed). That is an <b>architectural</b> innovation.";
      else msg = "The organisation's <b>channels</b> follow the old links. Nobody's job is to connect blades with housing, or controls with the body: the information the firm now needs passes through <b>no channel</b>, and its <b>filters</b> discard it. The firm fails not for lack of skill, but because it is sure it understands.";
      setRead("#fn-read", msg, port ? (org ? "bad" : "") : "");
    }
    draw();
  })();

  /* ===== 05 · DISRUPTION TRAJECTORIES ===== */
  function trajModel(r, g) {
    var d = r - g;
    return { d: d, tL: d > 0 ? 15 / d : Infinity, tM: d > 0 ? 40 / d : Infinity, over0: 10, overRate: 5 - g };
  }
  (function () {
    var svg = $("#tj-svg"); if (!svg) return;
    var non = $("#tj-non"), rs = SB.slider("tj-r", draw), gs = SB.slider("tj-g", draw);
    non.addEventListener("click", function () { toggle(non); draw(); });
    var X = function (t) { return 60 + t * 30; }, Y = function (v) { return 280 - v * 1.6; }, TMAX = 15, VMAX = 160;
    function line(f, col, w, dash, lab, dy) {
      var pts = [];
      for (var t = 0; t <= TMAX + 0.001; t += 0.25) { var v = f(t); if (v > VMAX) break; pts.push([X(t), Y(v)]); }
      if (pts.length) P(svg, poly(pts), col, w, { dash: dash });
      if (lab) { var last = pts[pts.length - 1]; T(svg, last[0], last[1] + (dy || -7), lab, { size: 12, bold: true, fill: col, anchor: "end" }); }
      return pts;
    }
    function draw() {
      clear(svg);
      var r = rs.get(), g = gs.get(), m = trajModel(r, g); outHalf("tj-r"); outHalf("tj-g");
      L(svg, 60, 280, 520, 280, C.ink, 1.5); L(svg, 60, 280, 60, 20, C.ink, 1.5);
      for (var t = 0; t <= TMAX; t += 3) { L(svg, X(t), 280, X(t), 285, C.ink); T(svg, X(t), 298, t, { anchor: "middle", size: 11.5, fill: C.muted }); }
      T(svg, 520, 314, "years →", { anchor: "end", size: 12, fill: C.muted });
      T(svg, 64, 16, "performance", { size: 12, fill: C.muted });
      // overshoot band
      var up = [], dn = [];
      for (t = 0; t <= TMAX; t += 0.5) { var a = Math.min(VMAX, 70 + 5 * t), b = 60 + g * t; if (a > b) { up.push([X(t), Y(a)]); dn.unshift([X(t), Y(b)]); } }
      if (up.length > 1) S("path", { d: poly(up.concat(dn)) + " Z", fill: C.terraSoft, opacity: 0.55 }, svg);
      line(function (t) { return 60 + g * t; }, C.olive, 2.4, null, "mainstream needs", 17);
      line(function (t) { return 35 + g * t; }, C.olive, 2, "6 4", "low-end needs", 17);
      if (on(non)) line(function (t) { return 12 + g * t; }, C.grey, 2, "2 4", "non-consumers", 17);
      line(function (t) { return 70 + 5 * t; }, C.deep, 3, null, "the leader", 18);
      line(function (t) { return 20 + r * t; }, C.terra, 3, null, "the entrant");
      if (up.length > 4) T(svg, X(6.5), Y(70 + 5 * 6.5) + 26, "overshooting", { size: 12, italic: true, fill: C.terra, anchor: "middle" });
      [[m.tL, 35, "low end"], [m.tM, 60, "good enough"]].forEach(function (c) {
        if (c[0] <= TMAX) { var v = 20 + r * c[0]; Ci(svg, X(c[0]), Y(v), 6, "#fff", { stroke: C.terra, sw: 2.5 }); T(svg, X(c[0]) + 9, Y(v) + 16, c[2] + " · yr " + f1(c[0]), { size: 12, bold: true, fill: C.terra }); }
      });
      var msg;
      if (m.d <= 0) msg = "The entrant improves no faster than what customers can use: it <b>never</b> becomes good enough. This is a niche, not a disruption. Leaders can ignore it safely.";
      else msg = "The entrant becomes good enough for the <b>low end</b> after <b>" + f1(m.tL) + " years</b> and for the <b>mainstream</b> after <b>" + f1(m.tM) + "</b>." + (m.tM > TMAX ? " (beyond this chart)" : "") + " Meanwhile the leader " + (m.overRate > 0 ? "overshoots what the mainstream can use by <b>" + f1(10 + m.overRate * Math.min(m.tM, TMAX)) + " points</b>: performance customers will not pay for." : "keeps pace with its customers.") + (on(non) ? " Non-consumers were served from <b>day one</b>: competing with nothing is easy." : "");
      setRead("#tj-read", msg, m.d > 0 && m.tM <= TMAX ? "bad" : "");
    }
    rs.refresh(); gs.refresh();
  })();
  WORKING.traj = function () {
    var r = +($("#tj-r") || { value: 6 }).value, g = +($("#tj-g") || { value: 1.5 }).value, m = trajModel(r, g);
    return "<p>Entrant: 20 + " + r + "t. Low end can use: 35 + " + g + "t. Mainstream can use: 60 + " + g + "t. Leader: 70 + 5t.</p>" +
      "<p>Good enough for the low end when 20 + " + r + "t = 35 + " + g + "t, so t = 15 ÷ (" + r + " − " + g + ")" + (m.d > 0 ? " = <b>" + f1(m.tL) + "</b> years." : ": never.") + "</p>" +
      "<p>For the mainstream: t = 40 ÷ (" + r + " − " + g + ")" + (m.d > 0 ? " = <b>" + f1(m.tM) + "</b> years." : ": never.") + "</p>" +
      "<p>The leader's overshoot grows by 5 − " + g + " = " + f1(5 - g) + " points a year from 10 at the start. Illustrative numbers.</p>";
  };

  /* ===== 06 · THE S-CURVE SWITCH (Volta Sul) ===== */
  var SC = { yr: [0, 3, 6, 9], old: [80, 90, 95, 97], neu: [30, 40, 60, 90], gO: [4.0, 2.0, 0.8], gN: [2.0, 5.0, 7.5] };
  (function () {
    var svg = $("#sc-svg"); if (!svg) return;
    var p = 1, choice = null, real = $("#sc-real");
    $("#sc-switch").addEventListener("click", function () { if (choice) return; choice = p; draw(); });
    $("#sc-wait").addEventListener("click", function () { if (choice) return; if (p < 3) p++; else choice = "never"; draw(); });
    $("#sc-reset").addEventListener("click", function () { p = 1; choice = null; draw(); });
    real.addEventListener("click", function () { toggle(real); draw(); });
    var X = function (y) { return 60 + y * 40; }, Y = function (v) { return 270 - v * 2.3; };
    function smooth(vals, upto) {
      var pts = [];
      for (var i = 0; i < upto; i++) {
        var y0 = SC.yr[i], y1 = SC.yr[i + 1], v0 = vals[i], v1 = vals[i + 1];
        for (var k = 0; k <= 6; k++) { var s = k / 6, e = s * s * (3 - 2 * s) * 0.35 + s * 0.65; pts.push([X(y0 + 3 * s), Y(v0 + (v1 - v0) * e)]); }
      }
      return pts;
    }
    function draw() {
      clear(svg);
      var shown = choice ? 3 : p;
      L(svg, 60, 270, 520, 270, C.ink, 1.5); L(svg, 60, 270, 60, 20, C.ink, 1.5);
      [0, 25, 50, 75, 100].forEach(function (v) { T(svg, 54, Y(v) + 4, v, { anchor: "end", size: 11.5, fill: C.muted }); L(svg, 60, Y(v), 520, Y(v), C.rule, 1, "2 4"); });
      for (var y = 0; y <= 11; y += 3) T(svg, X(y), 288, "yr " + y, { anchor: "middle", size: 11.5, fill: C.muted });
      T(svg, 64, 16, "energy per kilogram (index)", { size: 12, fill: C.muted });
      for (var i = 1; i <= 3; i++) if (i > shown) R(svg, X(SC.yr[i - 1]) + 1, 20, 119, 249, C.panel, { op: 0.8 });
      P(svg, poly(smooth(SC.old, shown)), C.deep, 3);
      P(svg, poly(smooth(SC.neu, shown)), C.terra, 3);
      var lo = SC.old[shown], ln = SC.neu[shown];
      T(svg, X(SC.yr[shown]) + 6, Y(lo) - 6, "old " + lo, { size: 12.5, bold: true, fill: C.deep });
      T(svg, X(SC.yr[shown]) + 6, Y(ln) + 14, "new " + ln, { size: 12.5, bold: true, fill: C.terra });
      if (choice) {
        P(svg, "M" + X(9) + "," + Y(97) + " L" + X(11) + "," + Y(98), C.deep, 2, { dash: "5 4" });
        P(svg, "M" + X(9) + "," + Y(90) + " Q" + X(10) + "," + Y(97) + " " + X(11) + "," + Y(102), C.terra, 2, { dash: "5 4" });
        T(svg, X(11), Y(104) - 4, "if the trend continues", { anchor: "end", size: 11, italic: true, fill: C.muted });
        if (choice !== "never") { var cy = SC.yr[choice]; L(svg, X(cy), 22, X(cy), 270, C.ink, 2, "4 3"); T(svg, X(cy) + 4, 34, "you switched", { size: 12, bold: true }); }
      }
      if (on(real)) {
        var st = [[0, 30], [1, 31], [2, 32], [2.1, 44], [4, 45], [5, 46], [5.1, 58], [6, 60], [7.5, 61], [7.6, 84], [9, 90]];
        P(svg, poly(st.map(function (q) { return [X(q[0]), Y(q[1] + 4)]; })), C.olive, 2.2, { dash: "2 3" });
        T(svg, X(6.3), Y(30), "real paths: steps", { size: 12, bold: true, fill: C.olive });
      }
      var rows = "<tr><th>Years</th><th>Old</th><th>gain*</th><th>New</th><th>gain*</th></tr>";
      for (i = 0; i < shown; i++) rows += "<tr><td>" + (SC.yr[i] + 1) + "–" + SC.yr[i + 1] + "</td><td>" + SC.old[i] + " → " + SC.old[i + 1] + "</td><td" + (SC.gO[i] > SC.gN[i] ? " class='hl'" : "") + ">" + num(SC.gO[i], 1) + "</td><td>" + SC.neu[i] + " → " + SC.neu[i + 1] + "</td><td" + (SC.gN[i] > SC.gO[i] ? " class='hl'" : "") + ">" + num(SC.gN[i], 1) + "</td></tr>";
      $("#sc-table").innerHTML = rows;
      var msg, cls = "";
      if (!choice) msg = p === 1 ? "Years 1–3: the old chemistry is better on <b>both</b> counts, higher and improving faster. Switch, or wait?" : p === 2 ? "Years 4–6: the old one still performs far better, 95 against 60. But look at the gains per real spent." : "Years 7–9: the new chemistry is close to matching the old, and still accelerating. Switch, or wait?";
      else if (choice === 1) { msg = "You switched in <b>years 1–3</b>, when nothing showed the new chemistry would succeed. Here it did; many new technologies never climb their curve at all. A brave bet, not a signal."; }
      else if (choice === 2) { msg = "You switched in <b>years 4–6</b>: the right signal. Performance was still far worse, but the new chemistry's <b>rate of improvement</b> per real had overtaken the old one's (5.0 against 2.0). That is Foster's attacker's advantage."; cls = "good"; }
      else if (choice === 3) { msg = "You switched in <b>years 7–9</b>, when the new chemistry was nearly as good. By then the firms that bet earlier hold the patents, the know-how and the customers."; cls = "bad"; }
      else { msg = "You never switched. The old chemistry has almost stopped improving (0.8 per R$ 10 m); the new one is about to overtake it."; cls = "bad"; }
      setRead("#sc-read", msg + " <small>* points gained per R$ 10 m of development.</small>" + (on(real) ? " <b>Sood and Tellis:</b> real performance often moves in jumps, and paths may cross more than once. The smooth S is drawn after the fact." : ""), cls);
      $("#sc-switch").disabled = $("#sc-wait").disabled = !!choice;
    }
    draw();
  })();
  WORKING.scurve = function () {
    return "<p>The book's table for <i>Volta Sul</i> (illustrative): performance index and the gain per R$ 10 million of development.</p>" +
      "<table class='wk-table'><tr><th>Years</th><th>Old</th><th>Gain</th><th>New</th><th>Gain</th></tr><tr><td>1–3</td><td>80 → 90</td><td>4.0</td><td>30 → 40</td><td>2.0</td></tr><tr><td>4–6</td><td>90 → 95</td><td>2.0</td><td>40 → 60</td><td>5.0</td></tr><tr><td>7–9</td><td>95 → 97</td><td>0.8</td><td>60 → 90</td><td>7.5</td></tr></table>" +
      "<p>The signal: in years 4–6 the new chemistry's gain per real (5.0) overtook the old one's (2.0), while its level was still far lower (60 against 95).</p>";
  };

  /* ===== 07 · TEECE'S MAP ===== */
  (function () {
    var svg = $("#te-svg"), box = $("#te-cases"); if (!svg) return;
    var CASES = [
      { k: "emi", t: "EMI's CT scanner", c: 1, r: 1, x: 0.55, y: 0.6, m: "<b>EMI</b> invented the CT scanner, one of the great advances in medical imaging. Within a few years of its US launch, larger medical-equipment makers, with the manufacturing, sales and service that hospitals need, dominated the market, and EMI had left it. The innovator created the value; the <b>asset holders</b> captured it." },
      { k: "font", t: "Typesetters with font libraries", c: 1, r: 1, x: 0.35, y: 0.84, m: "<b>Tripsas (1997):</b> three waves of competence-destroying technology. Incumbents often lost the technical race, but those owning a proprietary <b>library of fonts</b> and close customer ties survived and prospered: entrants needed what they had. The technology changed; the bottleneck did not." },
      { k: "drug", t: "A patented drug, during the patent", c: 0, r: 1, x: 0.5, y: 0.66, m: "Patents work best where a molecule can be described exactly: appropriability is <b>tight</b>. The originator captures much of the value, though it needs specialised assets (sales forces that visit doctors) and can bargain from strength to get them." },
      { k: "gen", t: "Generic drugs, after the patent", c: 1, r: 1, x: 0.7, y: 0.76, m: "When the patent expires, appropriability <b>collapses</b> and value passes to customers and efficient producers. The generic makers that prospered owned the <b>complementary assets</b>: large-scale manufacturing, national distribution to pharmacies, regulatory skill, trusted brands." },
      { k: "ibm", t: "IBM's PC operating system", c: 1, r: 1, x: 0.4, y: 0.62, m: "IBM reached the market fast by <b>licensing</b> the operating system instead of controlling it. The supplier kept control of a <b>bottleneck</b>, and with the microprocessor maker and the makers of compatible computers, captured most of the industry's value." },
      { k: "seed", t: "GenAgro's drought-tolerant seed", c: 0.5, r: 1, x: 0.5, y: 0.84, m: "Moderate appropriability (patents, but farmers save seed and rivals may find another route in four or five years) and specialised assets held by <b>two</b> seed companies. GenAgro creates most of the value; its share will be limited. Next screen." }
    ];
    var sel = null;
    box.innerHTML = CASES.map(function (c) { return '<button type="button" class="chip" data-k="' + c.k + '" aria-pressed="false">' + c.t + "</button>"; }).join("");
    var btns = $$(".chip", box);
    btns.forEach(function (b) { b.addEventListener("click", function () { sel = b.dataset.k; press(btns, b); draw(); }); });
    var CELL = [
      [{ h: "The innovator should win", s: "" }, { h: "Hard for anyone to profit", s: "value goes to customers" }],
      [{ h: "The innovator should win,", s: "but must share with, or buy, the assets" }, { h: "The asset holders likely win", s: "the innovator risks losing" }]
    ];
    function draw() {
      clear(svg);
      var x0 = 100, y0 = 40, w = 220, h = 135;
      T(svg, x0 + w / 2, 26, "Appropriability tight", { anchor: "middle", size: 13.5, bold: true, fill: C.deep });
      T(svg, x0 + w * 1.5, 26, "Appropriability weak", { anchor: "middle", size: 13.5, bold: true, fill: C.deep });
      T(svg, 88, y0 + h / 2, "Generic", { anchor: "end", size: 13, bold: true, fill: C.deep });
      T(svg, 88, y0 + h / 2 + 16, "assets", { anchor: "end", size: 12, fill: C.muted });
      T(svg, 88, y0 + h * 1.5, "Specialised", { anchor: "end", size: 13, bold: true, fill: C.deep });
      T(svg, 88, y0 + h * 1.5 + 16, "assets", { anchor: "end", size: 12, fill: C.muted });
      var cur = CASES.filter(function (c) { return c.k === sel; })[0];
      for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) {
        var act = cur && cur.r === r && (cur.c === c || cur.c === 0.5);
        R(svg, x0 + c * w, y0 + r * h, w, h, act ? C.pale : "#fff", { stroke: act ? C.accent : C.rule, sw: act ? 2.5 : 1.5 });
        T(svg, x0 + c * w + w / 2, y0 + r * h + 28, CELL[r][c].h, { anchor: "middle", size: 13.5, bold: true, fill: r === 1 && c === 1 ? C.terra : C.ink });
        if (CELL[r][c].s) T(svg, x0 + c * w + w / 2, y0 + r * h + 46, CELL[r][c].s, { anchor: "middle", size: 12, fill: C.ink2 });
      }
      if (cur) {
        var cx = x0 + (cur.c === 0.5 ? w : cur.c * w + cur.x * w), cy = y0 + cur.r * h + cur.y * h;
        Ci(svg, cx, cy, 10, C.terra, { stroke: "#fff", sw: 2.5 });
        T(svg, cx, cy + 28, cur.t, { anchor: "middle", size: 12.5, bold: true, fill: C.terra });
      }
      setRead("#te-read", cur ? cur.m : "Click a case. Where does it sit, and who captured the value?");
    }
    draw();
  })();

  /* ===== 08 · THE SEED ===== */
  (function () {
    var svg = $("#sd-svg"); if (!svg) return;
    var rs = SB.slider("sd-r", draw);
    function draw() {
      clear(svg);
      var r = rs.get(), g = 6 * r, W = 480, x0 = 20;
      T(svg, x0, 26, "Value created in dry years: R$ 300 × 2 million hectares = R$ 600 million", { size: 13, bold: true, fill: C.ink2 });
      R(svg, x0, 50, W * r / 100, 60, C.terra);
      R(svg, x0 + W * r / 100, 50, W * (1 - r / 100), 60, C.oliveSoft, { stroke: C.olive, sw: 1 });
      T(svg, x0 + W * r / 200, 86, "R$ " + num(g) + " m", { anchor: "middle", size: 14, bold: true, fill: "#fff" });
      T(svg, x0 + W * r / 100 + W * (1 - r / 100) / 2, 86, "R$ " + num(600 - g) + " m: farmers and the seed companies", { anchor: "middle", size: 13, fill: C.olive, bold: true });
      T(svg, x0, 134, "GenAgro's royalty, " + r + "%", { size: 12.5, bold: true, fill: C.terra });
      T(svg, x0, 160, "The book's licence option: 15% → about R$ 90 million a year in dry years.", { size: 12, fill: C.muted });
      T(svg, x0, 178, "How high can it go? That depends on bargaining power.", { size: 12, fill: C.muted });
    }
    rs.refresh();
  })();
  WORKING.seed = function () {
    var r = +($("#sd-r") || { value: 15 }).value;
    return "<p>Value created = R$ 300 per hectare × 2,000,000 hectares = R$ 600 million a year (dry years).</p><p>GenAgro's royalty = " + r + "% × 600 = <b>R$ " + num(6 * r) + " million</b> a year.</p><p>The book's licence option: 15% → about R$ 90 million.</p>";
  };

  /* ===== 09 · THE REPLACEMENT EFFECT ===== */
  function replModel(p) { var keep = 100 * (1 - p / 100); return { ent: 120, inc: 120 - keep, keep: keep, cost: 50 }; }
  (function () {
    var svg = $("#rp-svg"); if (!svg) return;
    var ps = SB.slider("rp-p", draw), Z = 250, K = 1.6;
    function draw() {
      clear(svg);
      var m = replModel(ps.get());
      L(svg, 30, Z, 540, Z, C.ink, 1.5);
      R(svg, 90, Z - 120 * K, 120, 120 * K, C.olive);
      T(svg, 150, Z - 120 * K - 8, "R$ 120 m", { anchor: "middle", size: 15, bold: true });
      T(svg, 150, Z + 20, "A new entrant", { anchor: "middle", size: 13, bold: true });
      R(svg, 330, Z - 120 * K, 120, 120 * K, "none", { stroke: C.deep, dash: "5 4" });
      R(svg, 330, Z - 120 * K, 120, m.keep * K, C.terraSoft);
      if (m.keep > 8) T(svg, 390, Z - 120 * K + m.keep * K / 2 + 5, "film it gives up: " + f1(m.keep), { anchor: "middle", size: 12, fill: C.terra, bold: true });
      R(svg, 330, Z - m.inc * K, 120, m.inc * K, C.deep);
      T(svg, 390, Z - m.inc * K - 8 + (m.keep > 8 ? 0 : 0), "gain R$ " + f1(m.inc) + " m", { anchor: "middle", size: 15, bold: true, fill: m.inc >= 50 ? C.deep : C.terra });
      T(svg, 390, Z + 20, "Foto Real", { anchor: "middle", size: 13, bold: true });
      L(svg, 40, Z - 50 * K, 545, Z - 50 * K, C.terra, 2, "6 4");
      T(svg, 545, Z - 50 * K - 6, "cost R$ 50 m", { anchor: "end", size: 12.5, bold: true, fill: C.terra });
      T(svg, 30, 22, "Yearly gain from developing digital", { size: 13, bold: true, fill: C.ink2 });
      var p = ps.get(), msg;
      if (p === 0) msg = "If <b>Foto Real</b> could keep film safe by not innovating, its gain is only <b>120 − 100 = R$ 20 million</b>, below the R$ 50 million cost. The entrant gains the full 120. The incumbent hesitates, and it is being <b>rational</b>: Arrow's replacement effect.";
      else if (p < 100) msg = "If there is a " + p + "% chance someone else brings digital anyway, film is no longer safe: Foto Real's expected gain from innovating rises to <b>R$ " + f1(m.inc) + " million</b>" + (m.inc >= 50 ? ", now above the cost." : ", still below the cost of 50.");
      else msg = "If digital will arrive <b>anyway</b>, the real choice is \"digital by us\" (120) or \"digital by someone else\" (close to 0). The gain is the full <b>R$ 120 million</b>. Cannibalising yourself is the lesser loss.";
      setRead("#rp-read", msg, m.inc >= 50 ? "good" : "bad");
    }
    ps.refresh();
  })();
  WORKING.replace = function () {
    var p = +($("#rp-p") || { value: 0 }).value, m = replModel(p);
    return "<p>Entrant's gain = R$ 120 m (all of digital's profit).</p><p>Foto Real's gain = digital's profit − the film profit it would otherwise keep = 120 − 100 × (1 − " + p / 100 + ") = <b>R$ " + f1(m.inc) + " m</b>.</p><p>At 0% the gain is 20 (the replacement effect); at 100% it is 120, the same as an entrant's. Compare with the cost of R$ 50 m a year. The book's worked example (illustrative).</p>";
  };

  /* ===== 10 · STRATEGY DECAY: FOUR WARNING LIGHTS ===== */
  (function () {
    var box = $("#dc-lights"); if (!box) return;
    var SIGNS = [
      ["Profit and revenue grow at very different rates", "+70% against +5%: profit grew <b>fourteen times</b> faster than revenue, by closing branches and cutting costs. That cannot be repeated for ever."],
      ["Return on capital up, the multiple down", "12% → 19%, while investors now pay 9 times earnings instead of 14. The market expects these profits to <b>fall</b>."],
      ["Profits from rents on old assets", "60% of profit comes from a <b>rule</b> the firm does not control, now under public review: a rent, not new value for customers."],
      ["Rivals' strategies converge", "Rival chains sell the <b>same packages</b> at similar prices, while apps that book independent instructors grow."]
    ];
    var lit = [false, false, false, false];
    function draw() {
      box.innerHTML = SIGNS.map(function (s, i) { return '<button type="button" class="dc-light' + (lit[i] ? " on" : "") + '" data-i="' + i + '"><span class="bulb"></span><b>' + (i + 1) + " · " + s[0] + "</b>" + (lit[i] ? "<span class='g'>" + s[1] + "</span>" : "") + "</button>"; }).join("");
      $$(".dc-light", box).forEach(function (b) { b.addEventListener("click", function () { lit[+b.dataset.i] = !lit[+b.dataset.i]; draw(); }); });
      var n = lit.filter(Boolean).length;
      if (n === 4) setRead("#dc-read", "<b>All four lights are on</b>, while every conventional measure looks better than five years ago. Williamson: decay hides behind record returns. The time to explore a new model is <b>now</b>, while profits can still pay for the search.", "bad");
      else if (n) setRead("#dc-read", n + " of 4 lights on. Keep going.");
    }
    draw();
  })();

  /* ===== 11 · THE AMBIDEXTROUS BANK (3D) ===== */
  (function () {
    var scene = $("#am-scene"), list = $("#am-list"); if (!scene || !D) return;
    var ITEMS = [
      ["Capital", "share"], ["The banking licence", "share"], ["Risk models", "share"],
      ["Fee and margin targets", "own"], ["How fast products are developed", "own"], ["The app and its pricing", "own"], ["The team and its incentives", "own"],
      ["How much money each side gets", "top"], ["A shared vision of where the bank is going", "top"]
    ];
    var ZONES = [["share", "Share"], ["own", "Its own"], ["top", "At the top"]], pick = {}, checked = false, blocks = {};
    var st = D.stage(scene, 460, 230, { ay: "66%", rx: "60deg" });
    var base = D.box({ w: 450, d: 220, h: 14, x: 5, y: 5, c: C.oliveSoft }); st.appendChild(base);
    var main = D.box({ w: 150, d: 120, h: 200, x: 30, y: 30, c: C.deep, cls: "glass", z: 14 }); st.appendChild(main);
    var dig = D.box({ w: 120, d: 110, h: 110, x: 300, y: 35, c: C.terra, cls: "glass", z: 14 }); st.appendChild(dig);
    var bridge = D.box({ w: 122, d: 50, h: 12, x: 180, y: 65, c: C.accent, z: 112 }); st.appendChild(bridge);
    D.flat(st, "the main bank", 30, 152, 150, "font-size:15px;color:" + C.deep);
    D.flat(st, "the digital bank", 300, 148, 120, "font-size:15px;color:" + C.terra);
    D.flat(st, "shared base", 120, 196, 220, "font-size:15px;color:" + C.olive);
    D.rotatable(scene, st, -12, 6);
    function slot(zone, k) {
      if (zone === "share") return { x: 40 + k * 44, y: 168, z: 14 };
      if (zone === "own") return { x: 306 + (k % 3) * 36, y: 42 + Math.floor(k / 3) * 38, z: 124 };
      return { x: 186 + (k % 3) * 38, y: 72, z: 124 + Math.floor(k / 3) * 26 };
    }
    function place() {
      Object.keys(blocks).forEach(function (i) { blocks[i].remove(); }); blocks = {};
      var cnt = { share: 0, own: 0, top: 0 };
      ITEMS.forEach(function (it, i) {
        var z = pick[i]; if (!z) return;
        var s = slot(z, cnt[z]++), ok = it[1] === z;
        var b = D.box({ w: 30, d: 30, h: 24, x: s.x, y: s.y, z: s.z, c: checked ? (ok ? C.olive : C.terra) : C.mustard, top: String(i + 1) });
        st.appendChild(b); blocks[i] = b;
      });
    }
    function draw() {
      list.innerHTML = ITEMS.map(function (it, i) {
        var z = pick[i], mark = checked && z ? (it[1] === z ? " ok" : " no") : "";
        return '<div class="am-row' + mark + '"><span class="t"><b>' + (i + 1) + "</b> " + it[0] + "</span>" + ZONES.map(function (zz) { return '<button type="button" class="am-b" data-i="' + i + '" data-z="' + zz[0] + '" aria-pressed="' + (z === zz[0]) + '">' + zz[1] + "</button>"; }).join("") + "</div>";
      }).join("");
      $$(".am-b", list).forEach(function (b) { b.addEventListener("click", function () { pick[+b.dataset.i] = b.dataset.z; checked = false; draw(); }); });
      place();
      var n = Object.keys(pick).length;
      if (!checked) setRead("#am-read", n < ITEMS.length ? "Place all nine, then compare with the book. " + n + " of 9 placed." : "All placed. Compare with the book.");
      else {
        var right = ITEMS.filter(function (it, i) { return pick[i] === it[1]; }).length;
        setRead("#am-read", "<b>" + right + " of 9</b> as the book has it. <b>Own</b> processes and values (targets, pace, app, pricing, team); <b>shared</b> resources (capital, licence, risk models); joined <b>at the top</b> by one vision and one budget. O'Reilly and Tushman call this structural ambidexterity. Several Brazilian banks later moved their digital units closer again.", right >= 7 ? "good" : "");
      }
    }
    $("#am-check").addEventListener("click", function () { checked = true; draw(); });
    $("#am-reset").addEventListener("click", function () { pick = {}; checked = false; draw(); });
    draw(); D.fit();
  })();

  /* ===== 12 · TIPPING: CAN THE BETTER NETWORK WIN? ===== */
  function tipRun(q, disc, exp, mh) {
    var a = 600, b = 200, A = [[0, a]], B = [[0, b]], last = null;
    for (var k = 1; k <= 100; k++) {
      var arr = (k - 1) * 10, vA = 5 + 0.01 * a, vB = q + 0.01 * (b + (exp ? 400 : 0)) + (arr < 300 ? disc : 0), d = vB - vA;
      var fB, fA, fBoth = 0;
      if (mh) { fA = clamp((vA - 10 + 1.5) / 3, 0, 1); fB = clamp((vB - 10 + 1.5) / 3, 0, 1); }
      else { fB = clamp((d + 1.5) / 3, 0, 1); fA = 1 - fB; }
      a += 10 * (fA + fBoth); b += 10 * (fB + fBoth);
      A.push([k * 10, a]); B.push([k * 10, b]);
      last = { vA: vA, vB: vB, fB: fB + fBoth, fA: fA + fBoth };
    }
    return { A: A, B: B, a: a, b: b, last: last, v0A: 11, v0B: q + 0.01 * (200 + (exp ? 400 : 0)) + disc };
  }
  (function () {
    var svg = $("#tp-svg"); if (!svg) return;
    var ds = SB.slider("tp-d", reset), qs = SB.slider("tp-q", reset), exp = $("#tp-exp"), mh = $("#tp-mh"), go = $("#tp-go"), step = 100, timer = null;
    [exp, mh].forEach(function (b) { b.addEventListener("click", function () { toggle(b); reset(); }); });
    go.addEventListener("click", function () {
      if (timer) return;
      step = 0; draw();
      timer = setInterval(function () { step += 2; draw(); if (step >= 100) { clearInterval(timer); timer = null; } }, 40);
    });
    function reset() { if (timer) { clearInterval(timer); timer = null; } step = 0; draw(); }
    var X = function (k) { return 60 + k * 0.47; }, Y = function (u) { return 260 - u * 0.15; };
    function draw() {
      clear(svg);
      var r = tipRun(qs.get(), ds.get(), on(exp), on(mh)); outHalf("tp-d"); outHalf("tp-q");
      L(svg, 60, 260, 530, 260, C.ink, 1.5); L(svg, 60, 260, 60, 20, C.ink, 1.5);
      [0, 400, 800, 1200, 1600].forEach(function (u) { T(svg, 54, Y(u) + 4, num(u), { anchor: "end", size: 11, fill: C.muted }); L(svg, 60, Y(u), 530, Y(u), C.rule, 1, "2 4"); });
      [0, 250, 500, 750, 1000].forEach(function (k) { T(svg, X(k), 278, num(k), { anchor: "middle", size: 11, fill: C.muted }); });
      T(svg, 530, 294, "new users arrived (thousands) →", { anchor: "end", size: 11.5, fill: C.muted });
      T(svg, 64, 16, "users (thousands)", { size: 12, fill: C.muted });
      if (ds.get() > 0) { R(svg, X(0), 20, X(300) - X(0), 240, C.terraSoft, { op: 0.45 }); T(svg, X(150), 34, "B's discount runs", { anchor: "middle", size: 11.5, fill: C.terra, italic: true }); }
      var n = step + 1, pA = r.A.slice(0, n).map(function (p) { return [X(p[0]), Y(Math.min(p[1], 1700))]; }), pB = r.B.slice(0, n).map(function (p) { return [X(p[0]), Y(Math.min(p[1], 1700))]; });
      P(svg, poly(pA), C.deep, 3); P(svg, poly(pB), C.terra, 3);
      var eA = r.A[step], eB = r.B[step];
      var an = step > 70 ? "end" : "start", dx = step > 70 ? -4 : 6;
      T(svg, X(eA[0]) + dx, Y(Math.min(eA[1], 1700)) + (eA[1] > eB[1] ? -8 : 18), "A " + num(eA[1]), { size: 12.5, bold: true, fill: C.deep, anchor: an });
      T(svg, X(eB[0]) + dx, Y(Math.min(eB[1], 1700)) + (eB[1] >= eA[1] ? -8 : 18), "B " + num(eB[1]), { size: 12.5, bold: true, fill: C.terra, anchor: an });
      if (step < 100) { setRead("#tp-read", "At the start, a new user values A at <b>R$ " + f1(r.v0A) + "</b> (5 + 6) and B at <b>R$ " + f1(r.v0B) + "</b> (" + f1(qs.get()) + " + 2" + (on(exp) ? " + 4 expected" : "") + (ds.get() ? " + " + f1(ds.get()) + " discount" : "") + "). Press play."); return; }
      var wB = r.b > r.a * 1.5, wA = r.a > r.b * 1.5, msg;
      if (on(mh)) msg = "Each user now joins <b>every</b> app worth having, not just the better one. A ends with " + num(r.a) + " thousand users, B with " + num(r.b) + " thousand: <b>both</b> survive and grow. When multi-homing is cheap, network effects do not crown one winner.";
      else if (wA) msg = "The market <b>tipped to A</b>, the bigger, worse app: " + num(r.a) + " thousand against " + num(r.b) + ". Each new user gained more from A's network than from B's quality, so A's lead fed itself.";
      else if (wB) msg = "The market <b>tipped to B</b>: " + num(r.b) + " thousand against " + num(r.a) + "." + (on(exp) ? " Users <b>expected</b> B to win, so they joined it before it led: the belief fulfilled itself." : ds.get() ? " The discount bought B its way <b>past the tipping point</b>; after it ended, B's network alone kept it ahead." : " Quality was enough to overcome A's network.");
      else msg = "No clear winner yet: A " + num(r.a) + ", B " + num(r.b) + " thousand.";
      setRead("#tp-read", msg, wB ? "good" : wA ? "bad" : "");
    }
    ds.refresh(); qs.refresh(); step = 0; draw();
  })();
  WORKING.tip = function () {
    return "<p><b>Value to a new user</b> = quality + 0.01 × users (thousands), plus B's discount while it runs. The book: A = 5 + 0.01 × 600 = <b>11</b>; B = 8 + 0.01 × 200 = <b>10</b>. With a R$ 2 discount, B = 12. After 100,000 extra users, B = 8 + 3 = 11 without it.</p>" +
      "<p><b>Tastes:</b> each user adds a personal liking for B between −1.5 and +1.5, so the share joining B is (value of B − value of A + 1.5) ÷ 3, between 0 and 1.</p>" +
      "<p><b>Expectations:</b> users count B as if it had 400 thousand more users. <b>Multi-homing:</b> each user joins any app worth more than R$ 10 to them, so many join both.</p>" +
      "<p>New users arrive 10 thousand at a time; values are updated after each batch. The tastes, expectations and multi-homing rules are illustrative.</p>";
  };

  /* ===== 13 · WILL THE MARKET TIP? ===== */
  (function () {
    var box = $("#wt-board"); if (!box) return;
    var MK = ["Food-delivery apps", "Payment apps", "Online marketplaces for used goods", "Ride-hailing"], CO = ["Strong network effects", "Multi-homing is costly", "Little demand for different features"];
    var v = MK.map(function () { return [0, 0, 0]; });
    function draw() {
      box.innerHTML = '<div class="wt-row wt-hd"><span></span>' + CO.map(function (c) { return "<span>" + c + "</span>"; }).join("") + "<span>One winner?</span></div>" +
        MK.map(function (m, i) {
          var all = v[i].every(function (x) { return x === 1; }), any = v[i].some(function (x) { return x === 2; }), done = v[i].every(function (x) { return x; });
          return '<div class="wt-row"><span class="wt-m">' + m + "</span>" + v[i].map(function (x, j) { return '<button type="button" class="wt-c ' + ["", "y", "n"][x] + '" data-i="' + i + '" data-j="' + j + '">' + ["?", "yes", "no"][x] + "</button>"; }).join("") +
            '<span class="wt-v ' + (all ? "y" : any ? "n" : "") + '">' + (all ? "likely one winner" : any ? "room for several" : done ? "" : "…") + "</span></div>";
        }).join("");
      $$(".wt-c", box).forEach(function (b) { b.addEventListener("click", function () { var i = +b.dataset.i, j = +b.dataset.j; v[i][j] = (v[i][j] + 1) % 3; draw(); }); });
      var ones = v.filter(function (r) { return r.every(function (x) { return x === 1; }); }).length;
      if (v.every(function (r) { return r.every(function (x) { return x; }); })) setRead("#wt-read", "Your board: <b>" + ones + " of 4</b> markets likely to end with one winner. Which \"no\" was the hardest to agree on? Most markets with network effects keep <b>several</b> players.");
    }
    draw();
  })();

  /* ===== 14 · WHO SHOULD PAY? (Prato Já) ===== */
  function priceModel(f, c) {
    var Dn = 40000 - 3750 * f, Rr = 200 - (c - 12) * 50 / 13, o = 2 * Dn, fees = o * f, com = c / 100 * o * 50;
    return { D: Dn, R: Rr, o: o, fees: fees, com: com, tot: fees + com };
  }
  (function () {
    var svg = $("#pr-svg"); if (!svg) return;
    var fs = SB.slider("pr-f", draw), cs = SB.slider("pr-c", draw), mk = arrowDefs(svg, "pr-ar", C.ink2);
    $("#pr-s1").addEventListener("click", function () { fs.set(8); cs.set(12); });
    $("#pr-s2").addEventListener("click", function () { fs.set(0); cs.set(25); });
    function draw() {
      clear(svg); mk = arrowDefs(svg, "pr-ar", C.ink2);
      var f = fs.get(), c = cs.get(), m = priceModel(f, c);
      var rD = 16 + Math.sqrt(m.D / 40000) * 44, rR = 16 + Math.sqrt(m.R / 200) * 44;
      Ci(svg, 105, 110, rD, C.terraSoft, { stroke: C.terra, sw: 2 });
      T(svg, 105, 106, num(m.D), { anchor: "middle", size: 16, bold: true, fill: C.terra });
      T(svg, 105, 124, "diners", { anchor: "middle", size: 12.5, fill: C.terra });
      Ci(svg, 455, 110, rR, C.oliveSoft, { stroke: C.olive, sw: 2 });
      T(svg, 455, 106, f1(m.R), { anchor: "middle", size: 16, bold: true, fill: C.olive });
      T(svg, 455, 124, "restaurants", { anchor: "middle", size: 12.5, fill: C.olive });
      R(svg, 228, 84, 104, 52, C.ink, { rx: 10 });
      T(svg, 280, 115, "Prato Já", { anchor: "middle", size: 15, bold: true, fill: "#fff" });
      P(svg, "M224,100 L" + (110 + rD + 8) + ",100", C.ink2, 2, { end: mk });
      T(svg, 222, 70, f ? "fee R$ " + f : "free delivery", { anchor: "end", size: 12.5, bold: true, fill: C.terra });
      P(svg, "M336,100 L" + (450 - rR - 8) + ",100", C.ink2, 2, { end: mk });
      T(svg, 338, 70, "commission " + c + "%", { size: 12.5, bold: true, fill: C.olive });
      P(svg, "M105," + (110 + rD + 6) + " Q280,215 455," + (110 + rR + 6), C.muted, 1.5, { dash: "4 4" });
      T(svg, 280, 196, "more diners → more orders → more restaurants → more diners", { anchor: "middle", size: 11.5, italic: true, fill: C.muted });
      var W = 440, sc = W / 1000000;
      T(svg, 60, 230, "Monthly revenue", { size: 12.5, bold: true, fill: C.ink2 });
      R(svg, 60, 238, m.fees * sc, 30, C.terra);
      R(svg, 60 + m.fees * sc, 238, m.com * sc, 30, C.olive);
      var inB = m.tot * sc > 330; T(svg, 60 + m.tot * sc + (inB ? -8 : 8), 259, "R$ " + num(m.tot), { size: 15, bold: true, anchor: inB ? "end" : "start", fill: inB ? "#fff" : C.ink });
      T(svg, 60, 288, "fees", { size: 11, fill: C.terra }); T(svg, 100, 288, "commission (orders × R$ 50 × rate)", { size: 11, fill: C.olive });
      $("#pr-table").innerHTML = "<tr><td>Diners · orders a month</td><td>" + num(m.D) + " · " + num(m.o) + "</td></tr><tr><td>Delivery fees</td><td>R$ " + num(m.fees) + "</td></tr><tr><td>Commission</td><td>R$ " + num(m.com) + "</td></tr><tr><td>Total a month</td><td class='hl'>R$ " + num(m.tot) + "</td></tr>";
      var msg;
      if (f === 8 && c === 12) msg = "<b>Structure 1</b>: diners pay, restaurants pay little. 10,000 diners, R$ 280,000 a month, all 200 restaurants.";
      else if (f === 0 && c === 25) msg = "<b>Structure 2</b>: free delivery, high commission. Four times the diners and <b>R$ 1,000,000</b> a month. Diners are <b>price-sensitive</b>; restaurants value <b>orders</b>: subsidise the first, charge the second.";
      else msg = "Diners react strongly to the fee (free delivery quadruples them); restaurants react weakly to the commission. Where does revenue peak?";
      setRead("#pr-read", msg + (f === 0 ? " <small>Ignored here: someone must pay the courier, and restaurants paying 25% look for other apps.</small>" : ""), m.tot >= 900000 ? "good" : "");
    }
    fs.refresh(); cs.refresh();
  })();
  WORKING.price = function () {
    var f = +($("#pr-f") || { value: 8 }).value, c = +($("#pr-c") || { value: 12 }).value, m = priceModel(f, c);
    return "<p><b>Diners</b> join along a straight line between the book's two points: 10,000 at R$ 8, 40,000 at R$ 0. At R$ " + f + ": " + num(m.D) + ". <b>Restaurants</b>: 200 at 12%, 150 at 25%; at " + c + "%: " + f1(m.R) + ".</p>" +
      "<p>Orders = diners × 2 = " + num(m.o) + ". Fees = " + num(m.o) + " × R$ " + f + " = R$ " + num(m.fees) + ". Commission = " + c + "% × " + num(m.o) + " × R$ 50 = R$ " + num(m.com) + ".</p>" +
      "<p><b>Total: R$ " + num(m.tot) + "</b> a month. Book: structure 1 = 160,000 + 120,000 = 280,000; structure 2 = 25% × 4,000,000 = 1,000,000. Points between them are interpolated (illustrative).</p>";
  };

  /* ===== 15 · WHEN DATA CREATES ADVANTAGE ===== */
  function dataModel(flow, stale, open) {
    var rival = open ? 80 : stale ? 72 : 78;
    if (flow) rival += 3;
    return { leader: 80, rival: rival, lead: 80 - rival };
  }
  (function () {
    var svg = $("#da-svg"); if (!svg) return;
    var bf = $("#da-flow"), bs = $("#da-stale"), bo = $("#da-open");
    [bf, bs, bo].forEach(function (b) { b.addEventListener("click", function () { toggle(b); draw(); }); });
    var X = function (n) { return 70 + (Math.log(n) / Math.LN10 - 4) * 210; }, Y = function (a) { return 260 - (a - 50) * 6; };
    var PTS = [[1e4, 60], [5e4, 72], [2.5e5, 78], [1e6, 80]], STALE = [[1e4, 52], [5e4, 61], [2.5e5, 72], [1e6, 80]];
    function draw() {
      clear(svg);
      var m = dataModel(on(bf), on(bs), on(bo));
      L(svg, 70, 260, 500, 260, C.ink, 1.5); L(svg, 70, 260, 70, 20, C.ink, 1.5);
      [50, 60, 70, 80, 90].forEach(function (a) { T(svg, 64, Y(a) + 4, a + "%", { anchor: "end", size: 11, fill: C.muted }); L(svg, 70, Y(a), 500, Y(a), C.rule, 1, "2 4"); });
      [[1e4, "10k"], [5e4, "50k"], [2.5e5, "250k"], [1e6, "1 million"]].forEach(function (q) { T(svg, X(q[0]), 278, q[1], { anchor: "middle", size: 11.5, fill: C.muted }); });
      T(svg, 500, 294, "past loans used to train the model (each step ×4 or ×5)", { anchor: "end", size: 11, fill: C.muted });
      T(svg, 74, 16, "share of defaults correctly predicted", { size: 12, fill: C.muted });
      var pts = (on(bs) ? STALE : PTS).map(function (p) { return [X(p[0]), Y(p[1])]; });
      P(svg, poly(pts), on(bs) ? C.accent : C.deep, 2.5, { dash: on(bs) ? "6 4" : null });
      (on(bs) ? STALE : PTS).forEach(function (p, i) { Ci(svg, X(p[0]), Y(p[1]), 4, on(bs) ? C.accent : C.deep); if (i && !on(bs)) T(svg, X(p[0]) - 4, Y(p[1]) + 18, "+" + (p[1] - PTS[i - 1][1]), { anchor: "middle", size: 11, fill: C.muted }); });
      Ci(svg, X(1e6), Y(80), 9, C.deep, { stroke: "#fff", sw: 2 });
      T(svg, X(1e6) - 12, Y(80) - 12, "Crédito Fácil 80%", { anchor: "end", size: 12.5, bold: true, fill: C.deep });
      var rx = on(bo) ? X(1e6) : X(2.5e5);
      Ci(svg, rx, Y(m.rival), 9, C.terra, { stroke: "#fff", sw: 2 });
      T(svg, rx + (on(bo) ? -12 : 12), Y(m.rival) + (on(bo) ? 26 : 22), "rival " + m.rival + "%" + (on(bf) ? " (illustrative)" : ""), { anchor: on(bo) ? "end" : "start", size: 12.5, bold: true, fill: C.terra });
      var CONDS = [
        ["Data adds much value", true, "credit decisions live on it"],
        ["More data keeps helping", on(bs), on(bs) ? "fresh data counts" : "+2 points for 4× the data"],
        ["The data is proprietary", !on(bo), on(bo) ? "customers can share it" : "only the leader sees it"],
        ["Improvements are hard to copy", true, "the model is hidden"],
        ["One customer's data helps others", true, "partly"]
      ];
      $("#da-list").innerHTML = CONDS.map(function (c) { return '<li class="' + (c[1] ? "y" : "n") + '"><b>' + (c[1] ? "✓" : "✗") + "</b> " + c[0] + " <small>· " + c[2] + "</small></li>"; }).join("");
      var held = CONDS.filter(function (c) { return c[1]; }).length, msg;
      msg = "The leader's edge: <b>" + (m.lead > 0 ? m.lead + " points" : m.lead === 0 ? "none" : "the rival is ahead by " + -m.lead) + "</b>. " + held + " of Hagiu and Wright's 5 conditions hold. ";
      if (on(bo)) msg += "With <b>Open Finance</b>, the data is no longer proprietary: advantage moves to whoever <b>uses</b> it best, and whom customers trust enough to share with.";
      else if (on(bs)) msg += "If borrowers and conditions change, old data goes stale and a <b>constant flow</b> of new data is needed: now the bigger lender's lead is real.";
      else if (on(bf)) msg += "A <b>different kind</b> of data beats more of the same kind.";
      else msg += "Four times more data bought <b>2 points</b>. Amount alone is rarely a lasting advantage.";
      setRead("#da-read", msg, m.lead >= 6 ? "good" : m.lead <= 0 ? "bad" : "");
    }
    draw();
  })();
  WORKING.data = function () {
    return "<p>The book's table for <i>Crédito Fácil</i> (illustrative):</p><table class='wk-table'><tr><th>Past loans</th><th>Accuracy</th><th>Gain</th></tr><tr><td>10,000</td><td>60%</td><td></td></tr><tr><td>50,000</td><td>72%</td><td>+12</td></tr><tr><td>250,000</td><td>78%</td><td>+6</td></tr><tr><td>1,000,000</td><td>80%</td><td>+2</td></tr></table>" +
      "<p>Leader 80% against the rival's 78%: a 2-point lead. The other switches are illustrative: payment flows add 3 points to the rival; a stale-data curve (52, 61, 72, 80) shows a case where the marginal value of data falls slowly; Open Finance lets the rival see the same data.</p>";
  };

  /* ===== 16 · AI AS CHEAP PREDICTION ===== */
  (function () {
    var svg = $("#pd-svg"); if (!svg) return;
    var COST = [100, 30, 10, 3, 1];
    var BARS = [
      ["Predictions used", C.ink, [0.1, 0.25, 0.45, 0.7, 0.95]],
      ["Value of unique data", C.olive, [0.3, 0.45, 0.6, 0.75, 0.85]],
      ["Value of judgment", C.olive, [0.3, 0.4, 0.55, 0.7, 0.8]],
      ["Value of the ability to act", C.olive, [0.3, 0.42, 0.58, 0.72, 0.82]],
      ["Prediction itself as an edge", C.terra, [0.7, 0.55, 0.35, 0.18, 0.08]]
    ];
    var cs = SB.slider("pd-c", draw);
    function draw() {
      var i = cs.get(), out = $('output[for="pd-c"]');
      if (out) out.textContent = COST[i];
      clear(svg);
      BARS.forEach(function (b, k) {
        var y = 20 + k * 52, w = 300 * b[2][i];
        T(svg, 210, y + 26, b[0], { anchor: "end", size: 13.5, bold: k === 0 || k === 4, fill: b[1] });
        R(svg, 222, y + 8, 300, 26, C.panel, { rx: 4 });
        R(svg, 222, y + 8, w, 26, b[1], { rx: 4, op: k === 0 ? 0.75 : 0.9 });
      });
      L(svg, 222, 282, 522, 282, C.rule);
      var msg = i === 0 ? "Prediction is expensive: firms that can afford it stand out." : i < 3 ? "As prediction gets cheaper, firms use more of it, and what <b>complements</b> it gains value." : "Cheap prediction is everywhere, like electricity: a source of <b>parity</b>. The edge moves to the scarce complements: <b>unique data</b>, <b>judgment</b> about which errors matter, and the assets to <b>act</b> on the prediction (customers, distribution, licences). Teece again (stop 4).";
      setRead("#pd-read", msg, i >= 3 ? "good" : "");
    }
    cs.refresh();
  })();

  /* ===== 17 · WAS IT DISRUPTION, STRICTLY? ===== */
  (function () {
    var box = $("#kb-board"); if (!box) return;
    var EL = ["Improving on a trajectory", "Outpacing needs", "Could respond", "Failed because of it"];
    var CASES = [
      ["Disk drives (Christensen's own study)", "Lepore (2014): many incumbents said to have been disrupted actually <b>survived and prospered</b>. Christensen replied that the theory had been refined and was misapplied by others."],
      ["Steel minimills", "The classic <b>low-end</b> case: from reinforcing bar to angle iron, beams and finally sheet steel, each step taking the bottom tier of the integrated mills' business."],
      ["Uber, in its main market", "<b>Not</b> disruptive by Christensen's own narrow definition: it began as good as or better than taxis, for people who already used taxis. An innovator, not a disruptor."],
      ["Brazil's low-cost airline (2001)", "Elements of both kinds (overserved travellers, bus users), but it went <b>straight for mainstream routes</b>, and the old leaders' troubles also reflected debt, costs and management."],
      ["The card readers in our story", "The book leaves this to you (9.4, question 3). Check each element: did the leaders <b>fail</b>, or lose share and adapt?"]
    ];
    var v = CASES.map(function () { return [0, 0, 0, 0]; }), book = false;
    function draw() {
      box.innerHTML = '<div class="kb-row kb-hd"><span></span>' + EL.map(function (e) { return "<span>" + e + "</span>"; }).join("") + "</div>" + CASES.map(function (c, i) {
        var all = v[i].every(function (x) { return x === 1; });
        return '<div class="kb-row' + (all ? " all" : "") + '"><span class="kb-m">' + c[0] + "</span>" + v[i].map(function (x, j) { return '<button type="button" class="wt-c ' + ["", "y", "n"][x] + '" data-i="' + i + '" data-j="' + j + '">' + ["?", "yes", "no"][x] + "</button>"; }).join("") + "</div>" +
          (book ? '<div class="kb-note">' + c[1] + "</div>" : "");
      }).join("");
      $$(".wt-c", box).forEach(function (b) { b.addEventListener("click", function () { var i = +b.dataset.i, j = +b.dataset.j; v[i][j] = (v[i][j] + 1) % 3; draw(); }); });
      var n = v.filter(function (r) { return r.every(function (x) { return x === 1; }); }).length;
      setRead("#kb-read", book ? "King and Baatartogtokh's conclusion: not that the theory is wrong, but that it describes a <b>specific</b> situation, rarer than its fame, and no substitute for analysing each case. " + (n ? "Your board found all four elements in " + n + " case" + (n > 1 ? "s" : "") + "." : "") : "Click the elements you think were present. Then open what the book says." + (n ? " All four in " + n + " case" + (n > 1 ? "s" : "") + " so far." : ""));
    }
    $("#kb-book").addEventListener("click", function () { book = !book; draw(); });
    draw();
  })();

  /* ===== 17b · THE CONDITIONS, ONE AT A TIME ===== */
  (function () {
    var box = $("#fr-steps"); if (!box) return;
    var items = $$(".step", box), n = 1;
    function show() {
      items.forEach(function (s, i) { s.classList.toggle("shown", i < n); });
      $("#fr-pos").textContent = n + " / " + items.length;
      $("#fr-next").disabled = n >= items.length; $("#fr-prev").disabled = n <= 1;
    }
    $("#fr-next").addEventListener("click", function () { n = Math.min(items.length, n + 1); show(); });
    $("#fr-prev").addEventListener("click", function () { n = Math.max(1, n - 1); show(); });
    show();
  })();

  /* ===== 18 · THE BUSINESS MODEL CANVAS ===== */
  (function () {
    var grid = $("#bm-grid"); if (!grid) return;
    var BLK = [["kp", "Key partners"], ["ka", "Key activities"], ["kr", "Key resources"], ["vp", "Value proposition"], ["cr", "Customer relationships"], ["ch", "Channels"], ["cs", "Customer segments"], ["co", "Cost structure"], ["re", "Revenue streams"]];
    var M = {
      reader: { kp: "Card brands; chip and reader makers; banks or a payment licence; mobile carriers", ka: "Risk analysis and fraud control; software; mass marketing; logistics of readers", kr: "Licence; technology platform; brand; data on transactions", vp: "Accept cards from today: no rent, quick sign-up, money in your account fast", cr: "Self-service by app; online support", ch: "Online sales; retail stores; resellers in poorer neighbourhoods", cs: "Micro-entrepreneurs; informal and small sellers", co: "Readers sold near cost; technology; marketing; card-brand fees; credit losses", re: "A fee on each transaction; fees for early payment; later accounts, credit and other services" },
      hz: { kp: "Authors", ka: "Producing textbooks; visiting schools; training teachers", kr: "The quality of its authors; 300 sales consultants; ties with school owners and coordinators; fifty years of name", vp: "Quality textbooks from early childhood to secondary school, with consultants who train teachers", cr: "Personal: consultants visit and train", ch: "The sales force, visiting about 2,000 private schools", cs: "Private schools, whose owners and coordinators choose; families, who buy", co: "Authors; producing the books; a large sales force", re: "Families buy the books every year; high margins" },
      sys: { kp: "The school networks or prep courses they grew from; content and app makers", ka: "Running a digital platform; assessments; teacher training; analysing exercise data", kr: "The platform; data from millions of exercises; content", vp: "A complete package: printed material, videos and exercises, assessments, training, and data on who needs help", cr: "A contract with the school; dashboards for teachers", ch: "Contracts with schools", cs: "Private schools, and through them their students", co: "Building and running the platform; content; training", re: "Paid per student, every year" }
    };
    var DIFF = { kp: 1, ka: 1, kr: 1, vp: 1, cr: 1, ch: 0, cs: 0, co: 1, re: 1 }, cur = "reader", diff = $("#bm-diff"), tabs = $$("#bm-tabs .chip[data-m]");
    tabs.forEach(function (b) { b.addEventListener("click", function () { cur = b.dataset.m; press(tabs, b); draw(); }); });
    diff.addEventListener("click", function () { toggle(diff); draw(); });
    function draw() {
      var m = M[cur], mark = on(diff) && cur === "sys";
      grid.innerHTML = BLK.map(function (b) { return '<div class="bm-b bm-' + b[0] + (mark && DIFF[b[0]] ? " diff" : "") + '"><h4>' + b[1] + "</h4><p>" + m[b[0]] + "</p></div>"; }).join("");
      diff.disabled = cur !== "sys";
      diff.title = cur === "sys" ? "" : "Open the teaching-system rival to compare";
    }
    draw();
  })();

  /* ===== 19 · THE BOARD'S DOTS AND THE STRESS TEST ===== */
  (function () {
    var grid = $("#bd-grid"); if (!grid) return;
    var OPT = [
      ["a", "Strengthen the core", "Books, plus digital features for the schools it serves."],
      ["b", "A separate unit", "A teaching system sold per student, run apart from the books."],
      ["c", "An open platform", "Other publishers, teachers and app makers sell through it."],
      ["d", "Partner or buy", "Join forces with, or acquire, a platform or a teaching-system group."]
    ];
    var Q = [
      "<b>Stop 1.</b> Which schools or students does it serve that Horizonte does not serve today? Would today's sales force want to sell it?",
      "<b>Stop 2.</b> Which of Horizonte's competences does it build on, and which does it make worthless?",
      "<b>Stop 4.</b> Which complementary assets does Horizonte own that others need?",
      "<b>Stop 5.</b> How much book income does it eat, and what happens to that income if Horizonte does nothing? What is separate, what is shared, who decides at the top?",
      "<b>Stop 6.</b> If it is a platform: who are the sides, who is subsidised, how does it start, and will the market tip?",
      "<b>Stop 7.</b> Does the exercise data meet Hagiu and Wright's conditions?"
    ];
    $("#bd-q").innerHTML = Q.map(function (q) { return "<li>" + q + "</li>"; }).join("");
    var v = SB.store.get("board") || {};
    function draw() {
      var tot = 0, best = null;
      OPT.forEach(function (m) { tot += v[m[0]] || 0; if ((v[m[0]] || 0) > ((best && v[best]) || 0)) best = m[0]; });
      grid.innerHTML = OPT.map(function (m) {
        var n = v[m[0]] || 0;
        return '<button type="button" class="mv' + (m[0] === best ? " top" : "") + '" data-m="' + m[0] + '"><span class="n">' + m[0].toUpperCase() + "</span><b>" + m[1] + '</b><span class="g">' + m[2] + '</span><span class="c">' + n + (tot ? " <small>· " + Math.round(100 * n / tot) + "%</small>" : "") + "</span></button>";
      }).join("");
      $$(".mv", grid).forEach(function (b) { b.addEventListener("click", function () { v[b.dataset.m] = (v[b.dataset.m] || 0) + 1; SB.store.set("board", v); draw(); }); });
    }
    $("#bd-demo").addEventListener("click", function () { v = { a: 18, b: 37, c: 22, d: 13 }; SB.store.set("board", v); draw(); });
    $("#bd-clear").addEventListener("click", function () { v = {}; SB.store.set("board", v); draw(); });
    draw();
  })();
})();
