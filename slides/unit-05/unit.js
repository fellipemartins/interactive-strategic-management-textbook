/* =====================================================================
   Unit 5 slidebook · interactive visuals
   Uses window.SB (slidebook.js) and window.Depth (depth.js; 3D once, for
   the shadow of the future, where distance stands for time).
   All numbers are illustrative unless the screen says otherwise.
   ===================================================================== */
(function () {
  "use strict";
  var $ = SB.$, $$ = SB.$$, S = SB.svg, D = window.Depth;
  var C = {
    ink: "#2b2620", ink2: "#4a4136", muted: "#7a6e5e", rule: "#d9cfbc", pale: "#f6ecd6", panel: "#f4eedf",
    accent: "#9a6512", deep: "#7d5009", mustard: "#d4a03a", olive: "#6e6c2c", oliveSoft: "#e6e5c8",
    terra: "#b8573a", terraSoft: "#f3d9cf", grey: "#a89c88"
  };
  var reduce = D ? D.reduce : false;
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
  function P(p, d, stroke, w, o) { o = o || {}; return S("path", { d: d, fill: o.fill || "none", stroke: stroke, "stroke-width": w || 2, "stroke-dasharray": o.dash, opacity: o.op, "stroke-linejoin": "round" }, p); }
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
  window.WORKING = window.WORKING || {};

  /* ===== 01 · THE LEAGUE ===== */
  var MATCHES = [
    ["s-m1", "Match 1", "The crossroads", "Price at the same time"],
    ["s-m2", "Match 2", "How low can it go?", "Price or capacity"],
    ["s-m3", "Match 3", "The entrant", "Threats and commitment"],
    ["s-m4", "Match 4", "Every week, for years", "Repeated games · the activity"],
    ["s-m5", "Match 5", "Who will answer?", "Actions and responses"],
    ["s-m6", "Match 6", "First or fast?", "Timing and flexibility"],
    ["s-final", "Final", "The delivery-app war", "The unit's case, read last"]
  ];
  function goId(id) { var all = $$(".screen"); for (var i = 0; i < all.length; i++) if (all[i].id === id) { SB.go(i); return; } }
  (function () {
    var board = $("#league-board");
    if (board) MATCHES.forEach(function (m, i) {
      var b = document.createElement("button");
      b.type = "button"; b.className = "mt" + (i === 6 ? " final" : "");
      b.innerHTML = '<span class="n">' + m[1] + "</span><b>" + m[2] + '</b><span class="g">' + m[3] + "</span>";
      b.addEventListener("click", function () { goId(m[0]); });
      board.appendChild(b);
    });
    $$(".league").forEach(function (el) {
      var at = +el.dataset.at;
      el.innerHTML = MATCHES.map(function (m, i) { return '<span class="' + (i + 1 < at ? "done" : i + 1 === at ? "now" : "") + '">' + (i === 6 ? "Final" : String(i + 1)) + "</span>"; }).join("");
    });
  })();

  /* ===== 02 · TALLIES (hands counted by the professor) ===== */
  function tallyGet(key) { return SB.store.get("tally:" + key) || {}; }
  function tallyReads() {
    $$(".tally-read").forEach(function (el) {
      var v = tallyGet(el.dataset.key), hi = v.hi || 0, lo = v.lo || 0;
      el.innerHTML = hi + lo ? '<p class="note olive" style="margin:0">In this room, <b>' + lo + " of " + (hi + lo) + "</b> wrote LOW in Match 1, without any theory.</p>" : "";
    });
  }
  $$(".tally").forEach(function (t) {
    var key = t.dataset.key, v = tallyGet(key);
    var btns = $$("button[data-t]", t);
    function draw() { btns.forEach(function (b) { $("b", b).textContent = v[b.dataset.t] || 0; }); tallyReads(); }
    btns.forEach(function (b) { b.addEventListener("click", function () { v[b.dataset.t] = (v[b.dataset.t] || 0) + 1; SB.store.set("tally:" + key, v); draw(); }); });
    $(".t-reset", t).addEventListener("click", function () { v = {}; SB.store.set("tally:" + key, v); draw(); });
    draw();
  });

  /* ===== 03 · WARM-UP: TWO-THIRDS OF THE AVERAGE ===== */
  (function () {
    var svg = $("#guess-svg"), svg2 = $("#guess-svg2"); if (!svg) return;
    var levels = false;
    var DEMO = [50, 33, 22, 67, 40, 33, 25, 30, 0, 15, 22, 35, 50, 45, 33, 20, 1, 27, 33, 60, 22, 18, 30, 33, 10, 44, 22, 66, 25, 33, 38, 15, 50, 23, 29, 12, 33, 21, 70, 30];
    function get() { return SB.store.get("guess") || []; }
    function stats(a) {
      if (!a.length) return null;
      var avg = a.reduce(function (s, x) { return s + x; }, 0) / a.length, tgt = avg * 2 / 3, best = a[0];
      a.forEach(function (x) { if (Math.abs(x - tgt) < Math.abs(best - tgt)) best = x; });
      return { n: a.length, avg: avg, tgt: tgt, best: best };
    }
    function draw(el, a, lv) {
      clear(el);
      var X = function (v) { return 40 + v * 4.9; }, base = 285;
      L(el, X(0), base, X(100), base, C.ink, 1.5);
      [0, 10, 20, 30, 40, 50, 60, 70, 80, 90, 100].forEach(function (v) { L(el, X(v), base, X(v), base + 5, C.muted, 1); T(el, X(v), base + 20, String(v), { size: 12, anchor: "middle", fill: C.muted }); });
      var st = stats(a);
      if (!st) { T(el, 280, 150, "Type the class's numbers, or try the example class.", { anchor: "middle", fill: C.muted, size: 15 }); return; }
      var bins = []; for (var i = 0; i < 20; i++) bins.push(0);
      a.forEach(function (x) { bins[Math.min(19, Math.floor(x / 5))]++; });
      var mx = Math.max.apply(null, bins), h = 210 / Math.max(4, mx);
      bins.forEach(function (c, i) { if (c) { R(el, X(i * 5) + 1.5, base - c * h, 4.9 * 5 - 3, c * h, C.mustard, { rx: 2 }); T(el, X(i * 5 + 2.5), base - c * h - 5, String(c), { size: 11, anchor: "middle", fill: C.ink2 }); } });
      if (lv) {
        [[50, "50"], [33.3, "33"], [22.2, "22"], [14.8, "15"], [0, "0"]].forEach(function (l, i) {
          L(el, X(l[0]), 44, X(l[0]), base, C.olive, 1.5, "4 4");
          T(el, X(l[0]), 40, l[1], { size: 12, fill: C.olive, bold: true, anchor: "middle" });
        });
        T(el, X(100), 58, "Green lines: steps of reasoning", { size: 12, fill: C.olive, anchor: "end", bold: true });
        T(el, X(100), 74, "50 at random · 33 one step · 22 two", { size: 11.5, fill: C.olive, anchor: "end" });
        T(el, X(100), 89, "15 three · 0 all the way", { size: 11.5, fill: C.olive, anchor: "end" });
      }
      L(el, X(st.tgt), 25, X(st.tgt), base, C.terra, 2.5);
      T(el, X(st.tgt) + 6, 22, "⅔ of the average = " + num(st.tgt, 1), { size: 13, anchor: st.tgt > 70 ? "end" : "start", fill: C.terra, bold: true });
    }
    function update() {
      var a = get(), st = stats(a);
      draw(svg, a, levels); if (svg2) draw(svg2, a, true);
      if (!st) { setRead("#guess-read", "Waiting for the class's numbers."); return; }
      setRead("#guess-read", st.n + " numbers. Average <b>" + num(st.avg, 1) + "</b>, so the target is <b>" + num(st.tgt, 1) + "</b>. Closest guess: <b>" + st.best + "</b>." +
        (levels ? " Most guesses sit near one or two steps of reasoning, not at 0." : ""), "good");
    }
    $("#guess-go").addEventListener("click", function () {
      var a = ($("#guess-input").value.match(/\d+(\.\d+)?/g) || []).map(Number).filter(function (x) { return x >= 0 && x <= 100; });
      SB.store.set("guess", a); update();
    });
    $("#guess-demo").addEventListener("click", function () { $("#guess-input").value = DEMO.join(" "); SB.store.set("guess", DEMO); update(); });
    $("#guess-levels").addEventListener("click", function () { levels = !levels; this.setAttribute("aria-pressed", levels); update(); });
    var a0 = get(); if (a0.length) $("#guess-input").value = a0.join(" ");
    update();
    window.WORKING.guess = function () {
      var st = stats(get());
      return "<p>If everyone picked at random, the average would be about 50, so ⅔ of it is 33 (one step). If everyone expects that, the target is ⅔ × 33 = 22 (two steps), then 15, 10… If everyone reasons all the way, the only number nobody wants to move away from is <b>0</b>: the game's Nash equilibrium.</p>" +
        (st ? "<p class='eq'>Class: average = " + num(st.avg, 2) + "; ⅔ × " + num(st.avg, 2) + " = <b>" + num(st.tgt, 2) + "</b>; closest guess " + st.best + ".</p>" : "") +
        "<p class='muted'>Experiments with this game (behavioral game theory, Camerer 2003) find that most people stop after one or two steps. Book section 5.9.</p>";
    };
  })();

  /* ===== 04 · FLIP CARDS AND LEVERS ===== */
  $$(".flip, .parts .lever").forEach(function (b) {
    b.setAttribute("aria-pressed", "false");
    b.addEventListener("click", function () { b.setAttribute("aria-pressed", on(b) ? "false" : "true"); });
  });

  /* ===== 05 · PAYOFF MATRIX ===== */
  var GAMES = {
    pd: { A: "Station A", B: "Station B", r: ["High", "Low"], c: ["High", "Low"], pa: [[10, 4], [14, 6]], pb: [[10, 14], [4, 6]],
      story: "Fuel, airlines, cement: identical products and prices everyone can see. Also advertising races and capacity races." },
    std: { A: "Maker 1", B: "Maker 2", r: ["Standard A", "Standard B"], c: ["Standard A", "Standard B"], pa: [[8, 0], [0, 6]], pb: [[6, 0], [0, 8]],
      story: "Two appliance makers choose a connector. Mismatched standards: nobody buys. A focal point (custom, the biggest player, whoever moves first) decides. More in Unit 9." },
    chk: { A: "Firm 1", B: "Firm 2", r: ["Build", "Stay out"], c: ["Build", "Stay out"], pa: [[-5, 10], [0, 0]], pb: [[-5, 0], [10, 0]],
      story: "A market big enough for one plant. Whoever convinces the other that it will build no matter what (contracts signed, plant announced) wins. Match 3 is about exactly that." },
    len: { A: "Member 1", B: "Member 2", r: ["Stay silent", "Confess"], c: ["Stay silent", "Confess"], pa: [[5, 0], [7, 2]], pb: [[5, 7], [0, 2]], story: "" }
  };
  function ownGame(R_, T_, S_, P_) {
    return { A: "You", B: "Rival", r: ["High", "Low"], c: ["High", "Low"], pa: [[R_, S_], [T_, P_]], pb: [[R_, T_], [S_, P_]], story: "Move the sliders. Try reward 10, temptation 11, sucker 7, punishment 6: the book's first question for thought." };
  }
  function analyse(g) {
    var brA = [[], []], brB = [[], []]; // brA[col] = best rows; brB[row] = best cols
    for (var c = 0; c < 2; c++) { var a0 = g.pa[0][c], a1 = g.pa[1][c]; brA[c] = a0 > a1 ? [0] : a1 > a0 ? [1] : [0, 1]; }
    for (var r = 0; r < 2; r++) { var b0 = g.pb[r][0], b1 = g.pb[r][1]; brB[r] = b0 > b1 ? [0] : b1 > b0 ? [1] : [0, 1]; }
    var domA = brA[0].length === 1 && brA[1].length === 1 && brA[0][0] === brA[1][0] ? brA[0][0] : null;
    var domB = brB[0].length === 1 && brB[1].length === 1 && brB[0][0] === brB[1][0] ? brB[0][0] : null;
    var ne = [];
    for (r = 0; r < 2; r++) for (c = 0; c < 2; c++) if (brA[c].indexOf(r) >= 0 && brB[r].indexOf(c) >= 0) ne.push([r, c]);
    var better = []; // cells better for both than every equilibrium
    for (r = 0; r < 2; r++) for (c = 0; c < 2; c++) {
      var isNe = ne.some(function (e) { return e[0] === r && e[1] === c; });
      if (!isNe && ne.length && ne.every(function (e) { return g.pa[r][c] > g.pa[e[0]][e[1]] && g.pb[r][c] > g.pb[e[0]][e[1]]; })) better.push([r, c]);
    }
    return { brA: brA, brB: brB, domA: domA, domB: domB, ne: ne, better: better };
  }
  function drawGame(svg, g, step, ids) {
    clear(svg);
    var mA = arrowDefs(svg, ids + "a", C.accent), mB = arrowDefs(svg, ids + "b", C.olive);
    var x0 = 150, y0 = 78, W = 170, H = 100, an = analyse(g);
    T(svg, x0 + W, 22, g.B, { anchor: "middle", bold: true, fill: C.olive, size: 16 });
    T(svg, 30, y0 + H, g.A, { anchor: "middle", bold: true, fill: C.accent, size: 16, transform: "rotate(-90 30 " + (y0 + H) + ")" });
    g.c.forEach(function (n, c) { T(svg, x0 + c * W + W / 2, y0 - 14, n, { anchor: "middle", fill: C.olive, bold: true }); });
    g.r.forEach(function (n, r) { T(svg, x0 - 12, y0 + r * H + H / 2 + 5, n, { anchor: "end", fill: C.accent, bold: true }); });
    for (var r = 0; r < 2; r++) for (var c = 0; c < 2; c++) {
      var x = x0 + c * W, y = y0 + r * H;
      var isNe = step >= 2 && an.ne.some(function (e) { return e[0] === r && e[1] === c; });
      var isBetter = step >= 3 && an.better.some(function (e) { return e[0] === r && e[1] === c; });
      R(svg, x, y, W, H, isNe ? C.pale : "#fff", { stroke: C.rule });
      if (isNe) S("ellipse", { cx: x + W / 2, cy: y + H / 2 - 4, rx: 64, ry: 26, fill: "none", stroke: C.terra, "stroke-width": 3 }, svg);
      if (isBetter) R(svg, x + 6, y + 6, W - 12, H - 12, "none", { stroke: C.olive, sw: 2.5, dash: "6 4", rx: 8 });
      T(svg, x + W / 2 - 8, y + H / 2 + 4, num(g.pa[r][c]), { anchor: "end", size: 26, bold: true, fill: C.accent });
      T(svg, x + W / 2, y + H / 2 + 4, ",", { anchor: "middle", size: 24, fill: C.muted });
      T(svg, x + W / 2 + 8, y + H / 2 + 4, num(g.pb[r][c]), { anchor: "start", size: 26, bold: true, fill: C.olive });
      if (isNe) T(svg, x + W / 2, y + 16, "equilibrium", { anchor: "middle", size: 12, fill: C.terra, bold: true });
      if (isBetter) T(svg, x + W / 2, y + 18, "better for both", { anchor: "middle", size: 12, fill: C.olive, bold: true });
    }
    if (step >= 1) {
      for (c = 0; c < 2; c++) { // A's best response in column c: vertical arrow
        var ax = x0 + c * W + 18, br = an.brA[c];
        if (br.length === 1) L(svg, ax, y0 + (1 - br[0]) * H + H / 2, ax, y0 + br[0] * H + H / 2, C.accent, 3, null, { end: mA });
        else T(svg, ax, y0 + H + 5, "=", { anchor: "middle", size: 22, fill: C.accent, bold: true });
      }
      for (r = 0; r < 2; r++) { // B's best response in row r: horizontal arrow
        var ay = y0 + r * H + H - 18, bb = an.brB[r];
        if (bb.length === 1) L(svg, x0 + (1 - bb[0]) * W + W / 2, ay, x0 + bb[0] * W + W / 2, ay, C.olive, 3, null, { end: mB });
        else T(svg, x0 + W, ay + 6, "=", { anchor: "middle", size: 22, fill: C.olive, bold: true });
      }
    }
    T(svg, x0, y0 + 2 * H + 24, "First number: " + g.A + ". Second: " + g.B + ".", { size: 12.5, fill: C.muted });
    if (step >= 1) T(svg, x0, y0 + 2 * H + 41, "Arrows point to each player's best answer to the other's choice.", { size: 12.5, fill: C.muted });
    return an;
  }
  function gameText(g, an, step) {
    var out = [];
    if (step >= 1) {
      out.push("<b>1 · Dominant strategy?</b> " + (an.domA !== null ? g.A + ": yes, <b>" + g.r[an.domA] + "</b>, whatever the other does." : g.A + ": no, the best choice depends on the other.") + " " +
        (an.domB !== null ? g.B + ": yes, <b>" + g.c[an.domB] + "</b>." : g.B + ": no."));
    }
    if (step >= 2) {
      out.push("<b>2 · Equilibrium.</b> " + (an.ne.length === 0 ? "No cell where both are best responses: players must randomise (mixed strategies, like penalty kicks)." :
        (an.ne.length === 1 ? "One: " : an.ne.length + " equilibria: ") + an.ne.map(function (e) { return "(" + g.r[e[0]] + ", " + g.c[e[1]] + ")"; }).join(" and ") + "."));
    }
    if (step >= 3) {
      if (an.better.length) out.push("<b>3 · Good for them?</b> No. Both would prefer (" + an.better.map(function (e) { return g.r[e[0]] + ", " + g.c[e[1]]; }).join("; ") + "), but it is not an equilibrium: each gains by deviating alone. <b>A prisoner's dilemma.</b>");
      else if (an.ne.length > 1) out.push("<b>3 · Good for them?</b> Each equilibrium beats a mismatch, but each player prefers a different one. The problem is <b>which one</b>: focal points, or whoever commits first.");
      else if (an.ne.length === 1) out.push("<b>3 · Good for them?</b> Nothing else is better for both. No dilemma here.");
      else out.push("<b>3 · Good for them?</b> Without a stable cell, predictability itself is costly.");
    }
    return out.join("<br>") || "Press the three questions in order.";
  }
  (function () {
    var svg = $("#gm-svg"); if (!svg) return;
    var key = "pd", step = 0, sl = {};
    ["r", "t", "s", "p"].forEach(function (k) { sl[k] = SB.slider("gm-" + k, function () { if (key === "own") draw(); }); sl[k].refresh(); });
    function game() { return key === "own" ? ownGame(sl.r.get(), sl.t.get(), sl.s.get(), sl.p.get()) : GAMES[key]; }
    function draw() {
      var g = game(), an = drawGame(svg, g, step, "gm");
      $("#gm-read").innerHTML = gameText(g, an, step);
      $("#gm-story").textContent = g.story;
    }
    var pre = $$("#gm-pre .chip"), st = $$("#gm-steps .chip");
    pre.forEach(function (b) { b.addEventListener("click", function () { key = b.dataset.g; press(pre, b); $("#gm-own").hidden = key !== "own"; step = 0; press(st, null); draw(); }); });
    st.forEach(function (b) { b.addEventListener("click", function () { step = +b.dataset.s; st.forEach(function (x) { x.setAttribute("aria-pressed", +x.dataset.s <= step ? "true" : "false"); }); draw(); }); });
    draw();
    window.WORKING.matrix = function () {
      var g = game(), an = analyse(g), h = "<p>Reason case by case for " + g.A + " (first number):</p><ul>";
      for (var c = 0; c < 2; c++) h += "<li>If " + g.B + " plays <b>" + g.c[c] + "</b>: " + g.r[0] + " gives " + g.pa[0][c] + ", " + g.r[1] + " gives " + g.pa[1][c] + " → best: <b>" + an.brA[c].map(function (r) { return g.r[r]; }).join(" or ") + "</b>.</li>";
      h += "</ul><p>And for " + g.B + " (second number):</p><ul>";
      for (var r = 0; r < 2; r++) h += "<li>If " + g.A + " plays <b>" + g.r[r] + "</b>: " + g.c[0] + " gives " + g.pb[r][0] + ", " + g.c[1] + " gives " + g.pb[r][1] + " → best: <b>" + an.brB[r].map(function (c) { return g.c[c]; }).join(" or ") + "</b>.</li>";
      h += "</ul><p>A Nash equilibrium is a cell where both choices are best responses to each other.</p><p class='muted'>Illustrative payoffs (book section 5.2).</p>";
      return h;
    };
  })();
  (function () {
    var svg = $("#len-svg"); if (!svg) return;
    var g = GAMES.len, an = drawGame(svg, g, 3, "len");
    setRead("#len-read", "Whatever the other does, confessing scores more (7 > 5, 2 > 0): a <b>dominant strategy</b>. Both confess, although both staying silent was better for them. The State built a prisoner's dilemma on purpose, so cartels become unstable and easier to uncover.");
  })();

  /* ===== 06 · BERTRAND UNDERCUTTING ===== */
  (function () {
    var svg = $("#uc-svg"); if (!svg) return;
    var mode = "same", seq = [], i = 0, timer = null;
    var STOP = { same: 10, cap: 40, diff: 30 };
    function build() {
      var p = [55, 55], out = [{ p: p.slice(), who: -1 }], turn = 0, stop = STOP[mode];
      while (Math.min(p[0], p[1]) - 5 >= stop) { p[turn] = Math.min(p[0], p[1]) - 5; out.push({ p: p.slice(), who: turn }); turn = 1 - turn; }
      if (p[0] !== p[1]) { var lo = Math.min(p[0], p[1]); p = [lo, lo]; out.push({ p: p.slice(), who: 2 }); }
      return out;
    }
    function shares(p) {
      var Q = 100 - Math.min(p[0], p[1]);
      if (p[0] === p[1]) return [Q / 2, Q / 2];
      var c = p[0] < p[1] ? 0 : 1, q = [0, 0];
      if (mode === "same") q[c] = Q;
      else if (mode === "cap") { q[c] = Math.min(30, Q); q[1 - c] = Math.max(0, Math.min(30, (100 - Math.max(p[0], p[1])) - q[c])); }
      else { q[c] = Q * 0.7; q[1 - c] = Q * 0.3; }
      return q;
    }
    function draw() {
      clear(svg);
      var st = seq[i] || { p: [55, 55] }, p = st.p, q = shares(p);
      var Y = function (v) { return 280 - v * 4.4; };
      L(svg, 60, Y(0), 60, Y(60), C.ink, 1.5);
      [0, 10, 20, 30, 40, 50, 60].forEach(function (v) { L(svg, 55, Y(v), 60, Y(v), C.muted, 1); T(svg, 50, Y(v) + 4, "R$ " + v, { size: 11, anchor: "end", fill: C.muted }); });
      L(svg, 60, Y(10), 545, Y(10), C.terra, 1.5, "5 4"); T(svg, 545, Y(10) - 6, "unit cost R$ 10", { size: 12, anchor: "end", fill: C.terra });
      if (mode === "cap") { L(svg, 60, Y(40), 545, Y(40), C.olive, 1.2, "3 5"); T(svg, 545, Y(40) - 6, "R$ 40: demand = both capacities", { size: 12, anchor: "end", fill: C.olive }); }
      [0, 1].forEach(function (k) {
        var x = 140 + k * 150, col = k ? C.olive : C.accent;
        // price history trail
        var pts = seq.slice(0, i + 1).map(function (s, j) { return (x - 40 + j * (80 / Math.max(1, seq.length - 1))) + "," + Y(s.p[k]); });
        if (pts.length > 1) P(svg, "M" + pts.join(" L"), col, 1.5, { op: 0.45 });
        R(svg, x - 48, Y(p[k]) - 17, 96, 30, col, { rx: 6 });
        T(svg, x, Y(p[k]) + 4, "R$ " + p[k], { anchor: "middle", fill: "#fff", bold: true, size: 15 });
        T(svg, x, 22, "Firm " + (k + 1), { anchor: "middle", bold: true, fill: col });
        var prof = (p[k] - 10) * q[k];
        T(svg, x, 304, "sells " + num(q[k]) + "k · profit " + num(prof) + "k", { anchor: "middle", size: 12.5, fill: C.ink2 });
        R(svg, x - 60, 312, 120 * q[k] / 90, 8, col, { rx: 3 });
      });
    }
    function finish() {
      var stop = STOP[mode];
      var msg = mode === "same" ? "Price ends at <b>R$ 10</b>, the cost. Both earn <b>zero</b>. Two firms behave like perfect competition: the <b>Bertrand paradox</b>." :
        mode === "cap" ? "The war stops at <b>R$ 40</b>. Below it, a cut wins customers the firm <b>cannot serve</b>. Capacity chosen first, then price, gives the Cournot result (Kreps and Scheinkman, 1983)." :
        "The war stops at about <b>R$ 30</b> (illustrative): a small cut no longer wins the whole market, because some buyers prefer one brand. Differentiation softens price competition (Unit 7).";
      setRead("#uc-read", msg, stop > 10 ? "good" : "bad");
    }
    function reset() { clearTimeout(timer); seq = build(); i = 0; draw(); setRead("#uc-read", "Each firm reasons: \"one centavo less and the whole market is mine.\""); }
    function stepRun() { if (i < seq.length - 1) { i++; draw(); timer = setTimeout(stepRun, reduce ? 0 : 520); } else finish(); }
    $("#uc-run").addEventListener("click", function () { reset(); timer = setTimeout(stepRun, 300); });
    $("#uc-reset").addEventListener("click", reset);
    var ms = $$("#uc-mode .chip");
    ms.forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.m; press(ms, b); reset(); }); });
    reset();
  })();

  /* ===== 07 · COURNOT BEST RESPONSES ===== */
  (function () {
    var svg = $("#cn-svg"); if (!svg) return;
    var X = function (q) { return 60 + q * 4.4; }, Y = function (q) { return 380 - q * 3.9; };
    var path = [], timer = null, cur;
    function br(q) { return Math.max(0, (90 - q) / 2); }
    var q2s = SB.slider("cn-q2", function (v) { clearTimeout(timer); cur = [br(v), v]; path = [[0, v], cur.slice()]; draw(); });
    function draw() {
      clear(svg);
      L(svg, X(0), Y(0), X(90), Y(0), C.ink); L(svg, X(0), Y(0), X(0), Y(90), C.ink);
      [0, 30, 45, 60, 90].forEach(function (v) { T(svg, X(v), Y(0) + 18, String(v), { size: 11, anchor: "middle", fill: C.muted }); T(svg, X(0) - 8, Y(v) + 4, String(v), { size: 11, anchor: "end", fill: C.muted }); });
      T(svg, X(90), Y(0) + 34, "Firm 1's quantity (thousand) →", { anchor: "end", size: 12.5, fill: C.accent, bold: true });
      T(svg, 16, Y(90) - 10, "↑ Firm 2's quantity", { size: 12.5, fill: C.olive, bold: true });
      L(svg, X(45), Y(0), X(0), Y(90), C.accent, 3); T(svg, X(22), Y(50) - 6, "Firm 1's best response", { size: 12, fill: C.accent, bold: true, transform: "rotate(-63 " + X(22) + " " + (Y(50) - 6) + ")" });
      L(svg, X(0), Y(45), X(90), Y(0), C.olive, 3); T(svg, X(62), Y(15) - 8, "Firm 2's best response", { size: 12, fill: C.olive, bold: true, transform: "rotate(-24 " + X(62) + " " + (Y(15) - 8) + ")" });
      S("circle", { cx: X(30), cy: Y(30), r: 8, fill: "none", stroke: C.terra, "stroke-width": 2.5 }, svg);
      T(svg, X(30) + 12, Y(30) - 10, "equilibrium (30, 30)", { size: 12.5, fill: C.terra, bold: true });
      if (path.length > 1) P(svg, "M" + path.map(function (p) { return X(p[0]) + "," + Y(p[1]); }).join(" L"), C.ink2, 1.6, { dash: "5 4" });
      if (cur) S("circle", { cx: X(cur[0]), cy: Y(cur[1]), r: 7, fill: C.ink }, svg);
      if (cur) {
        var Q = cur[0] + cur[1], p = Math.max(0, 100 - Q);
        setRead("#cn-read", "Firm 1 makes <b>" + num(cur[0], 1) + "</b>, firm 2 makes <b>" + num(cur[1], 1) + "</b>. Price = 100 − " + num(Q, 1) + " = <b>R$ " + num(p, 1) + "</b>. Profits: " + num((p - 10) * cur[0]) + "k and " + num((p - 10) * cur[1]) + "k." +
          (Math.abs(cur[0] - 30) < 0.6 && Math.abs(cur[1] - 30) < 0.6 ? " <b>Neither wants to change: R$ 40 and R$ 900k each, far above zero.</b>" : ""), Math.abs(cur[0] - 30) < 0.6 ? "good" : "");
      }
    }
    function run() {
      clearTimeout(timer);
      var n = 0;
      (function step() {
        if (n >= 12) return;
        if (n % 2 === 0) cur = [cur[0], br(cur[0])]; else cur = [br(cur[1]), cur[1]];
        path.push(cur.slice()); n++; draw();
        timer = setTimeout(step, reduce ? 0 : 420);
      })();
    }
    $("#cn-run").addEventListener("click", function () { q2s.refresh(); run(); });
    q2s.refresh();
    window.WORKING.cournot = function () {
      return "<p>Demand: price = 100 − (q₁ + q₂). Cost R$ 10. Firm 1's profit = (100 − q₁ − q₂ − 10) × q₁. The best q₁ halves what is left: <b>q₁ = (90 − q₂) ÷ 2</b>.</p>" +
        "<p class='eq'>Equilibrium: q = (90 − q) ÷ 2 → 3q = 90 → q = 30. Price = 100 − 60 = 40. Profit = 30 × 30 = 900 each.</p>" +
        "<p>Monopoly for comparison: q = 45, price 55, profit 45 × 45 = 2,025.</p><p class='muted'>The zig-zag is a teaching device to find the crossing; in the model both firms choose once, at the same time. Book section 5.3.</p>";
    };
  })();

  /* ===== 08 · NUMBER OF FIRMS ===== */
  (function () {
    var svg = $("#nf-svg"); if (!svg) return;
    function pc(n) { return 10 + 90 / (n + 1); }
    function pb(n) { return n === 1 ? 55 : 10; }
    function prof(n) { var m = 90 / (n + 1); return m * m; }
    var n = 2, F = 600;
    var sn = SB.slider("nf-n", function (v) { n = v; draw(); }), sf = SB.slider("nf-f", function (v) { F = v; draw(); });
    function draw() {
      clear(svg);
      var X = function (k) { return 70 + (k - 1) * 50; }, Y = function (p) { return 170 - (p - 0) * 2.6; };
      L(svg, 70, Y(0), 520, Y(0), C.ink, 1.2); L(svg, 70, Y(0), 70, Y(60), C.ink, 1.2);
      [10, 25, 40, 55].forEach(function (v) { T(svg, 64, Y(v) + 4, "R$ " + v, { size: 11, anchor: "end", fill: C.muted }); L(svg, 70, Y(v), 520, Y(v), C.rule, 1, "2 4"); });
      T(svg, 75, 14, "Price", { size: 12.5, bold: true });
      var dc = "", db = "";
      for (var k = 1; k <= 10; k++) { dc += (k > 1 ? " L" : "M") + X(k) + "," + Y(pc(k)); db += (k > 1 ? " L" : "M") + X(k) + "," + Y(pb(k)); }
      P(svg, db, C.terra, 2.5, { dash: "6 4" }); P(svg, dc, C.accent, 3);
      T(svg, X(10), Y(pc(10)) - 8, "Cournot", { size: 12.5, anchor: "end", fill: C.accent, bold: true });
      T(svg, X(10), Y(10) + 16, "Bertrand", { size: 12.5, anchor: "end", fill: C.terra, bold: true });
      L(svg, X(n), Y(0), X(n), Y(60), C.ink, 1, "3 3");
      S("circle", { cx: X(n), cy: Y(pc(n)), r: 6, fill: C.accent }, svg); S("circle", { cx: X(n), cy: Y(pb(n)), r: 6, fill: C.terra }, svg);
      // profit bars
      var B0 = 335, sc = 125 / 2100;
      T(svg, 75, 200, "Cournot profit per firm, per year, before the plant (R$ thousand)", { size: 12.5, bold: true });
      for (k = 1; k <= 10; k++) {
        var pr = prof(k), ok = pr >= F;
        R(svg, X(k) - 15, B0 - pr * sc, 30, pr * sc, k === n ? (ok ? C.olive : C.terra) : (ok ? C.oliveSoft : C.terraSoft), { rx: 2 });
        T(svg, X(k), B0 + 15, String(k), { size: 11, anchor: "middle", fill: C.muted });
      }
      L(svg, 50, B0 - F * sc, 530, B0 - F * sc, C.ink, 1.5, "6 4"); T(svg, 530, B0 - F * sc - 5, "fixed cost R$ " + F + "k", { size: 11.5, anchor: "end", fill: C.ink });
      L(svg, 50, B0, 530, B0, C.ink, 1);
      var maxN = 0; for (k = 1; k <= 10; k++) if (prof(k) >= F) maxN = k;
      var pr2 = prof(n), net = pr2 - F;
      setRead("#nf-read", "<b>" + n + (n > 1 ? " firms" : " firm") + ".</b> Cournot price <b>R$ " + num(pc(n), 1) + "</b>; Bertrand price <b>R$ " + num(pb(n)) + "</b>." +
        "<br>Under Cournot each firm earns " + num(pr2) + "k before the plant; after R$ " + F + "k it " + (net >= 0 ? "keeps <b>" + num(net) + "k</b>." : "<b>loses " + num(-net) + "k</b>.") +
        "<br>With this fixed cost the market holds at most <b>" + (maxN || 0) + "</b> firm" + (maxN === 1 ? "" : "s") + ". Under Bertrand, with two or more, no one covers any fixed cost.", net >= 0 ? "good" : "bad");
    }
    sn.refresh(); sf.refresh();
    window.WORKING.nfirms = function () {
      var rows = ""; for (var k = 1; k <= 10; k++) rows += "<tr><td>" + k + "</td><td>" + num(pc(k), 1) + "</td><td>" + num(pc(k) - 10, 1) + "</td><td>" + num(prof(k)) + "</td><td>" + num(prof(k) * k) + "</td></tr>";
      return "<p>With n identical Cournot firms: price = 10 + 90 ÷ (n + 1); each firm's margin = 90 ÷ (n + 1) and its quantity is the same number, so profit = (90 ÷ (n + 1))².</p>" +
        "<table><tr><th>Firms</th><th>Price</th><th>Margin</th><th>Profit per firm</th><th>Industry profit</th></tr>" + rows + "</table>" +
        "<p>Book example: a third firm earns 22.5 × 22.5 = 506 a year, less than the R$ 600 thousand plant: entry does not pay.</p><p class='muted'>Illustrative market, book section 5.3.</p>";
    };
  })();

  /* ===== 09 · THE ENTRY GAME TREE ===== */
  (function () {
    var svg = $("#tr-svg"); if (!svg) return;
    var mode = "no", solved = 0, timers = [];
    var fs = SB.slider("tr-f", function () { if (mode === "no") { reset(true); } });
    function pay() {
      return mode === "no" ? { out: [0, 100], fight: [-20, fs.get()], acc: [30, 50] } : { out: [0, 85], fight: [-20, 45], acc: [30, 35] };
    }
    function solve() {
      var p = pay(), inc = p.fight[1] > p.acc[1] ? "fight" : p.fight[1] < p.acc[1] ? "acc" : "tie";
      var entVal = inc === "fight" ? -20 : 30, ent = entVal > 0 ? "in" : "out";
      return { p: p, inc: inc, ent: ent };
    }
    var N = { root: [60, 170], out: [300, 55], inc: [250, 240], fight: [470, 180], acc: [470, 292] };
    var LOFF = { out: [-6, -12], in: [-4, 26], fight: [0, -12], acc: [0, 28] };
    function edge(a, b, label, state, k) {
      var col = state === "win" ? C.ink : state === "lose" ? C.rule : C.ink2, w = state === "win" ? 5 : 2;
      L(svg, N[a][0], N[a][1], N[b][0], N[b][1], col, w, state === "lose" ? "5 5" : null);
      var mx = (N[a][0] + N[b][0]) / 2 + LOFF[k][0], my = (N[a][1] + N[b][1]) / 2 + LOFF[k][1];
      T(svg, mx, my, label, { anchor: "middle", size: 13.5, bold: true, fill: state === "lose" ? C.grey : C.ink });
    }
    function leaf(k, v) {
      var x = N[k][0], y = N[k][1];
      R(svg, x - 4, y - 22, 76, 44, "#fff", { stroke: C.rule, rx: 8 });
      T(svg, x + 34, y - 4, (v[0] > 0 ? "" : "") + v[0], { anchor: "middle", size: 15, bold: true, fill: C.olive });
      T(svg, x + 34, y + 15, String(v[1]), { anchor: "middle", size: 15, bold: true, fill: C.accent });
    }
    function node(k, label, col, hot) {
      S("circle", { cx: N[k][0], cy: N[k][1], r: hot ? 15 : 11, fill: col, stroke: hot ? C.terra : "none", "stroke-width": 4 }, svg);
      T(svg, N[k][0], N[k][1] + (k === "root" ? 34 : 34), label, { anchor: "middle", size: 13, bold: true, fill: col });
    }
    function draw() {
      clear(svg);
      var s = solve(), p = s.p;
      var incState = function (k) { return solved >= 1 ? (s.inc === "tie" ? "" : (s.inc === k ? "win" : "lose")) : ""; };
      var entState = function (k) { return solved >= 2 ? (s.ent === k ? "win" : "lose") : ""; };
      edge("root", "out", "Stay out", entState("out"), "out");
      edge("root", "inc", "Enter", entState("in"), "in");
      edge("inc", "fight", "Fight", incState("fight"), "fight");
      edge("inc", "acc", "Accommodate", incState("acc"), "acc");
      node("root", "Newcomer", C.olive, solved === 2);
      node("inc", "Incumbent", C.accent, solved === 1);
      leaf("out", p.out); leaf("fight", p.fight); leaf("acc", p.acc);
      T(svg, 14, 350, "At each end: newcomer (green) above, incumbent (gold) below. R$ million, illustrative." + (mode === "yes" ? " Incumbent's payoffs include the plant (−15)." : ""), { size: 11.5, fill: C.muted });
    }
    function reset(keep) {
      timers.forEach(clearTimeout); timers = []; solved = 0; draw();
      $("#tr-steps").innerHTML = '<li class="muted">Press "Solve backwards". Start at the last move.</li>';
      var s = solve(), f = s.p.fight[1];
      $("#tr-f").closest(".slider").style.display = mode === "yes" ? "none" : "";
      setRead("#tr-read", mode === "no" ? (f > 50 ? "With fighting worth " + f + " to the incumbent, more than 50 from sharing, the threat is <b>credible</b>." : f === 50 ? "At 50 the incumbent is indifferent: the threat is on a knife edge." : "Fighting is worth " + f + " to the incumbent, sharing 50. The threat needs fighting to pay <b>more than 50</b>.") :
        "The plant (cost 15, sunk) makes fighting cheaper (45) and sharing worse (35). Same words, different payoffs.", mode === "no" && f <= 50 ? "" : "good");
    }
    function add(html) { var li = document.createElement("li"); li.className = "new"; li.innerHTML = html; $("#tr-steps").appendChild(li); }
    $("#tr-solve").addEventListener("click", function () {
      reset(); $("#tr-steps").innerHTML = "";
      var s = solve(), p = s.p;
      timers.push(setTimeout(function () {
        solved = 1; draw();
        add("<b>Last move first.</b> After entry the incumbent compares fight (" + p.fight[1] + ") with accommodate (" + p.acc[1] + "): it will " + (s.inc === "fight" ? "<b>fight</b>." : s.inc === "acc" ? "<b>accommodate</b>." : "be indifferent; assume it shares.") );
      }, reduce ? 0 : 400));
      timers.push(setTimeout(function () {
        solved = 2; draw();
        var ev = s.inc === "fight" ? -20 : 30;
        add("<b>One step back.</b> The newcomer foresees this: entering gives " + ev + ", staying out gives 0. It <b>" + (s.ent === "in" ? "enters" : "stays out") + "</b>.");
      }, reduce ? 0 : 1500));
      timers.push(setTimeout(function () {
        var inc = s.ent === "in" ? (s.inc === "fight" ? p.fight[1] : p.acc[1]) : p.out[1];
        add("<b>Result:</b> the incumbent earns <b>" + inc + "</b>." + (mode === "no" && s.inc !== "fight" ? " The announcement was an <b>empty threat</b>: words that change no payoff change nothing." : mode === "yes" ? " Compare 50 without the plant: the unused capacity was worth 35. <b>The value of inflexibility.</b>" : ""));
      }, reduce ? 0 : 2500));
    });
    $("#tr-reset").addEventListener("click", function () { reset(); });
    var ms = $$("#tr-mode .chip");
    ms.forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.m; press(ms, b); reset(); }); });
    fs.refresh(); reset();
    window.WORKING.tree = function () {
      return "<p><b>Without commitment</b> (payoffs: newcomer, incumbent): stay out (0, 100); enter → fight (−20, 30) or accommodate (30, 50). After entry 50 > 30, so the incumbent accommodates; the newcomer gets 30 > 0 and enters. Outcome (30, 50).</p>" +
        "<p><b>With a plant costing 15</b>: stay out (0, 85); fight (−20, 45); accommodate (30, 35). After entry 45 > 35, so the incumbent fights; the newcomer gets −20 < 0 and stays out. Outcome (0, 85).</p>" +
        "<p class='eq'>85 with the plant &gt; 50 without it.</p><p class='muted'>Illustrative, book section 5.4 and figure 5.3.</p>";
    };
  })();

  /* ===== 10 · REPEATED GAME SCOREBOARD ===== */
  (function () {
    var svg = $("#rg-svg"); if (!svg) return;
    var data = SB.store.get("rg") || { g1: [], g2: [] }, game = 1, cnt = { hh: 0, hl: 0, ll: 0 };
    function save() { SB.store.set("rg", data); }
    function series() { return data["g" + game]; }
    function showCounts() { $$("#rg-counters output").forEach(function (o) { o.textContent = cnt[o.dataset.c]; }); }
    function draw() {
      clear(svg);
      var n = Math.max(8, data.g1.length, data.g2.length), X = function (r) { return 60 + (r - 1) * (460 / Math.max(1, n - 1)); }, Y = function (v) { return 285 - v * 220; };
      L(svg, 60, Y(0), 520, Y(0), C.ink, 1.2); L(svg, 60, Y(0), 60, Y(1), C.ink, 1.2);
      [0, 0.5, 1].forEach(function (v) { T(svg, 54, Y(v) + 4, num(v * 100) + "%", { size: 11, anchor: "end", fill: C.muted }); L(svg, 60, Y(v), 520, Y(v), C.rule, 1, "2 4"); });
      for (var r = 1; r <= n; r++) T(svg, X(r), Y(0) + 18, String(r), { size: 11, anchor: "middle", fill: C.muted });
      T(svg, 520, Y(0) + 36, "round →", { size: 12, anchor: "end", fill: C.muted });
      T(svg, 60, 22, "Share of pairs where both kept the price HIGH", { size: 12.5, bold: true });
      if (game === 2 || data.g2.length) { L(svg, X(6), Y(0), X(6), Y(1), C.terra, 1.2, "4 4"); T(svg, X(6) + 4, Y(0) - 8, "known last round", { size: 11, fill: C.terra }); }
      [["g1", C.olive, "Game 1 · unknown end"], ["g2", C.terra, "Game 2 · known end"]].forEach(function (s, k) {
        var a = data[s[0]]; if (!a.length) return;
        var pts = a.map(function (d, j) { var t = d.hh + d.hl + d.ll; return [X(j + 1), Y(t ? d.hh / t : 0)]; });
        P(svg, "M" + pts.map(function (p) { return p.join(","); }).join(" L"), s[1], 3);
        pts.forEach(function (p) { S("circle", { cx: p[0], cy: p[1], r: 5, fill: s[1] }, svg); });
        R(svg, 60 + k * 190, 36, 12, 12, s[1], { rx: 2 }); T(svg, 78 + k * 190, 46, s[2], { size: 12 });
      });
      $("#rg-round").textContent = String(series().length + 1) + (game === 2 ? " of 6" : "");
      $("#rg-die").disabled = game === 2;
    }
    $$("#rg-counters button").forEach(function (b) { b.addEventListener("click", function () { var k = b.dataset.c; cnt[k] = Math.max(0, cnt[k] + +b.dataset.d); showCounts(); }); });
    $("#rg-save").addEventListener("click", function () {
      if (cnt.hh + cnt.hl + cnt.ll === 0) return;
      if (game === 2 && data.g2.length >= 6) return;
      series().push({ hh: cnt.hh, hl: cnt.hl, ll: cnt.ll }); save(); cnt = { hh: 0, hl: 0, ll: 0 }; showCounts(); draw();
    });
    $("#rg-undo").addEventListener("click", function () { series().pop(); save(); draw(); });
    var gs = $$("#rg-game .chip");
    gs.forEach(function (b) { b.addEventListener("click", function () { game = +b.dataset.g; press(gs, b); $("#rg-face").textContent = ""; draw(); }); });
    $("#rg-die").addEventListener("click", function () {
      var f = $("#rg-face"), v = 1 + Math.floor(Math.random() * 6);
      f.className = "die-face roll"; f.textContent = "…";
      setTimeout(function () { f.className = "die-face " + (v === 6 ? "stop" : "go"); f.textContent = v === 6 ? "⚅ The game ends here" : "⚀⚁⚂⚃⚄"[v - 1] + " Continue"; }, reduce ? 0 : 450);
    });
    showCounts(); draw();
  })();

  /* ===== 11 · THE SHADOW OF THE FUTURE (3D) ===== */
  (function () {
    var scene = $("#sh-scene"); if (!scene || !D) return;
    var W = 12, ROW = [30, 190], BW = 90, BD = 30, GAP = 40, HS = 8;
    var st = D.stage(scene, 330, W * GAP + 20, { ay: "62%", rx: "66deg" });
    st.style.setProperty("--rz", "-12deg");
    var rows = [[], []];
    for (var r = 0; r < 2; r++) for (var t = 0; t < W; t++) {
      var b = D.box({ w: BW, d: BD, h: 10, x: ROW[r], y: (W - 1 - t) * GAP + 10, c: r ? C.terra : C.olive, cls: "week" });
      st.appendChild(b); rows[r].push(b);
    }
    D.flat(st, "Keep HIGH", ROW[0] - 10, W * GAP + 22, BW + 20, "color:" + C.olive);
    D.flat(st, "Cut now", ROW[1] - 10, W * GAP + 22, BW + 20, "color:" + C.terra);
    D.flat(st, "this week", 292, (W - 1) * GAP + 14, 80, "font-size:13px;text-align:left");
    D.flat(st, "week 12:<br>far future", 292, 6, 90, "font-size:13px;text-align:left");
    D.rotatable(scene, st, -12, 3);
    var sd = SB.slider("sh-d", draw), stt = SB.slider("sh-t", draw), sk = SB.slider("sh-k", draw);
    function vals() {
      var d = sd.get(), Tm = stt.get(), k = sk.get();
      var keep = 10 / (1 - d), cut = Tm * (1 - Math.pow(d, k)) / (1 - d) + 6 * Math.pow(d, k) / (1 - d);
      var thr = Math.pow((Tm - 10) / (Tm - 6), 1 / k);
      return { d: d, T: Tm, k: k, keep: keep, cut: cut, thr: thr };
    }
    function draw() {
      var v = vals();
      $('output[for="sh-d"]').textContent = v.d.toFixed(2);
      for (var t = 0; t < W; t++) {
        var w = Math.pow(v.d, t);
        rows[0][t].style.setProperty("--h", Math.max(1, 10 * w * HS) + "px");
        var pc = t < v.k ? v.T : 6;
        rows[1][t].style.setProperty("--h", Math.max(1, pc * w * HS) + "px");
        rows[1][t].style.setProperty("--c", t < v.k ? C.terra : C.grey);
      }
      $("#sh-tot").innerHTML = '<span><i class="sw" style="background:' + C.olive + '"></i>Keep HIGH, every week for ever</span><b>' + num(v.keep, 1) + "</b>" +
        '<span><i class="sw" style="background:' + C.terra + '"></i>Cut: ' + v.T + " for " + v.k + " week" + (v.k > 1 ? "s" : "") + ", then 6 for ever</span><b>" + num(v.cut, 1) + "</b>" +
        "<span class='muted'>Truce holds when d is at least</span><b>" + num(v.thr, 2) + "</b>";
      var holds = v.keep >= v.cut - 1e-9;
      setRead("#sh-read", holds ? "<b>The truce holds.</b> The future losses outweigh the one-off gain, with no agreement at all: tacit collusion." :
        "<b>The truce breaks.</b> The gain now is worth more than the war later." + (v.k > 1 ? " Slow detection stretches the temptation." : ""), holds ? "good" : "bad");
    }
    stt.refresh(); sk.refresh(); draw(); D.fit();
    window.WORKING.shadow = function () {
      var v = vals();
      return "<p>Weight of a profit t weeks ahead: d<sup>t</sup>. Summing for ever: 10 + 10d + 10d² + … = 10 ÷ (1 − d).</p>" +
        "<p class='eq'>Keep HIGH: 10 ÷ (1 − " + v.d + ") = <b>" + num(v.keep, 2) + "</b></p>" +
        "<p class='eq'>Cut: " + v.T + " for " + v.k + " week(s), then 6 for ever = " + v.T + " × (1 − d<sup>" + v.k + "</sup>) ÷ (1 − d) + 6 × d<sup>" + v.k + "</sup> ÷ (1 − d) = <b>" + num(v.cut, 2) + "</b></p>" +
        "<p>Cooperation pays when d<sup>k</sup> ≥ (T − 10) ÷ (T − 6). With k = 1: d ≥ (" + v.T + " − 10) ÷ (" + v.T + " − 6) = <b>" + num((v.T - 10) / (v.T - 6), 2) + "</b>. With k = " + v.k + ": d ≥ " + num(v.thr, 2) + ".</p>" +
        "<p class='muted'>The 3D bars show only the first 12 weeks; the totals run for ever. Payoffs from the filling-station game, book section 5.5.</p>";
    };
  })();

  /* ===== 12 · A LEAGUE OF STRATEGIES ===== */
  (function () {
    var svg = $("#ax-svg"); if (!svg) return;
    var NAMES = { tft: "Tit for tat", alld: "Always LOW", grim: "Grim trigger", allc: "Always HIGH", tf2t: "Tit for two tats", rand: "Coin toss" };
    var PAY = { HH: [10, 10], HL: [4, 14], LH: [14, 4], LL: [6, 6] };
    var RULE = {
      tft: function (me, op) { return op.length ? op[op.length - 1] : "H"; },
      alld: function () { return "L"; },
      grim: function (me, op) { return op.indexOf("L") >= 0 ? "L" : "H"; },
      allc: function () { return "H"; },
      rand: function (me, op, r) { return r() < 0.5 ? "H" : "L"; },
      tf2t: function (me, op) { var n = op.length; return n >= 2 && op[n - 1] === "L" && op[n - 2] === "L" ? "L" : "H"; }
    };
    function rng(seed) { return function () { seed |= 0; seed = seed + 0x6D2B79F5 | 0; var t = Math.imul(seed ^ seed >>> 15, 1 | seed); t = t + Math.imul(t ^ t >>> 7, 61 | t) ^ t; return ((t ^ t >>> 14) >>> 0) / 4294967296; }; }
    var noise = false, last = null, timer = null;
    function field() { return $$("#ax-field .chip").filter(on).map(function (b) { return b.dataset.s; }); }
    function play(keys) {
      var r = rng(7), tot = {}, cnt = {}, pair = {}, wins = {};
      keys.forEach(function (k) { tot[k] = 0; cnt[k] = 0; wins[k] = 0; });
      for (var i = 0; i < keys.length; i++) for (var j = i; j < keys.length; j++) {
        var a = keys[i], b = keys[j], ha = [], hb = [], sa = 0, sb = 0;
        for (var t = 0; t < 100; t++) {
          var ma = RULE[a](ha, hb, r), mb = RULE[b](hb, ha, r), p = PAY[ma + mb];
          sa += p[0]; sb += p[1];
          ha.push(noise && r() < 0.05 ? (ma === "H" ? "L" : "H") : ma);
          hb.push(noise && r() < 0.05 ? (mb === "H" ? "L" : "H") : mb);
        }
        pair[a + "|" + b] = [sa / 100, sb / 100];
        tot[a] += sa / 100; cnt[a]++;
        if (i !== j) { tot[b] += sb / 100; cnt[b]++; if (sa >= sb) wins[a]++; if (sb >= sa) wins[b]++; }
      }
      var res = keys.map(function (k) { return { k: k, s: tot[k] / cnt[k], w: wins[k] }; }).sort(function (x, y) { return y.s - x.s; });
      return { res: res, pair: pair, keys: keys };
    }
    function draw(res, f) {
      clear(svg);
      var x0 = 160, Wd = 360, lo = 6, hi = 10;
      [6, 7, 8, 9, 10].forEach(function (v) { var x = x0 + (v - lo) / (hi - lo) * Wd; L(svg, x, 20, x, 268, C.rule, 1, "2 4"); T(svg, x, 284, String(v), { size: 11, anchor: "middle", fill: C.muted }); });
      T(svg, x0 + Wd, 14, "average profit per week", { size: 11.5, anchor: "end", fill: C.muted });
      res.forEach(function (r, i) {
        var y = 24 + i * 40, w = Math.max(0, (r.s - lo) / (hi - lo) * Wd) * f;
        var nice = r.k !== "alld" && r.k !== "rand";
        T(svg, x0 - 10, y + 20, NAMES[r.k], { size: 14, anchor: "end", bold: i === 0 });
        R(svg, x0, y + 4, w, 24, i === 0 ? C.olive : nice ? C.oliveSoft : C.terraSoft, { rx: 3, stroke: nice ? C.olive : C.terra, sw: 1 });
        if (f >= 1) T(svg, x0 + w + 6, y + 21, num(r.s, 2), { size: 12.5, bold: true });
      });
    }
    function run() {
      var f = field();
      if (f.length < 2) { setRead("#ax-read", "Choose at least two rules."); return; }
      last = play(f);
      var k = 0; clearTimeout(timer);
      (function grow() { k = Math.min(1, k + 0.08); draw(last.res, k); if (k < 1) timer = setTimeout(grow, reduce ? 0 : 30); else report(); })();
    }
    function report() {
      var res = last.res, top = res[0], ad = res.filter(function (r) { return r.k === "alld"; })[0];
      var tops = res.filter(function (r) { return top.s - r.s < 0.05; });
      var msg = tops.length > 1 ? "<b>" + tops.map(function (r) { return NAMES[r.k]; }).join("</b> and <b>") + "</b> tie at the top" + (noise ? ", with mistakes" : "") + "." : "<b>" + NAMES[top.k] + "</b> wins this league" + (noise ? ", with mistakes" : "") + ".";
      if (ad) msg += " <b>Always LOW</b> never scores less than its partner in a match, yet finishes " + (res.indexOf(ad) + 1) + " of " + res.length + ".";
      msg += " In Axelrod's tournaments <b>tit for tat</b> won both rounds (A): be nice, retaliate, forgive, be clear. The winner depends on the field" + (noise ? "; with mistakes, forgiving rules gain, since tit for tat echoes every error." : ".");
      setRead("#ax-read", msg, "good");
    }
    $("#ax-run").addEventListener("click", run);
    $("#ax-noise").addEventListener("click", function () { noise = !noise; this.setAttribute("aria-pressed", noise); run(); });
    $$("#ax-field .chip").forEach(function (b) { b.addEventListener("click", function () { b.setAttribute("aria-pressed", on(b) ? "false" : "true"); }); });
    draw(field().map(function (k) { return { k: k, s: 6 }; }), 0);
    window.WORKING.axelrod = function () {
      if (!last) return "<p>Run the league first.</p>";
      var h = "<p>Average profit per week of the row rule against the column rule (100 weeks; payoffs 10/10, 14/4, 6/6).</p><table><tr><th></th>" + last.keys.map(function (k) { return "<th>" + NAMES[k] + "</th>"; }).join("") + "</tr>";
      last.keys.forEach(function (a) {
        h += "<tr><th>" + NAMES[a] + "</th>" + last.keys.map(function (b) {
          var v = last.pair[a + "|" + b] ? last.pair[a + "|" + b][0] : last.pair[b + "|" + a][1];
          return "<td>" + num(v, 2) + "</td>";
        }).join("") + "</tr>";
      });
      return h + "</table><p class='muted'>Each rule also plays a copy of itself, as in Axelrod (1984). Coin toss and mistakes use a fixed random seed, so the result repeats.</p>";
    };
  })();

  /* ===== 13 · WHO IS MY COMPETITOR? (CHEN'S MAP) ===== */
  (function () {
    var svg = $("#ch-svg"); if (!svg) return;
    var X = function (v) { return 70 + v * 420; }, Y = function (v) { return 380 - v * 340; };
    var VIEW = {
      reg: { me: "Regional chain", dots: [["National chain", 0.72, 0.88], ["Other regional chain", 0.9, 0.7], ["Wholesale club", 0.42, 0.62], ["Delivery app", 0.12, 0.38]],
        read: "From the <b>regional chain's</b> side, the national chain is a <b>direct rival</b>: it is in every market that matters to the regional firm, with similar resources." },
      nat: { me: "National chain", dots: [["Regional chain", 0.72, 0.14], ["Other national chain", 0.9, 0.9], ["Wholesale club", 0.45, 0.66], ["Delivery app", 0.18, 0.4]],
        read: "From the <b>national chain's</b> side, the same regional chain is a <b>potential rival</b> at most: one state is a small part of its business. It may barely notice a regional price cut, while its own cut would be life-threatening for the regional firm." }
    };
    var g = {}, view = "reg";
    function base() {
      clear(svg);
      R(svg, X(0), Y(1), 420, 340, "#fff", { stroke: C.rule });
      L(svg, X(0.5), Y(0), X(0.5), Y(1), C.rule, 1.5, "4 4"); L(svg, X(0), Y(0.5), X(1), Y(0.5), C.rule, 1.5, "4 4");
      [["Different weapons", 0.02, 0.53, "start"], ["Direct rivals", 0.98, 0.53, "end"], ["Remote", 0.02, 0.03, "start"], ["Potential rivals", 0.98, 0.03, "end"]].forEach(function (q) { T(svg, X(q[1]), Y(q[2]), q[0], { size: 13, anchor: q[3], fill: C.muted, bold: true }); });
      T(svg, X(1), Y(0) + 26, "Resource similarity →", { anchor: "end", size: 13, bold: true });
      T(svg, 24, Y(0.5), "Market commonality →", { anchor: "middle", size: 13, bold: true, transform: "rotate(-90 24 " + Y(0.5) + ")" });
      g.me = T(svg, X(0), Y(1) - 10, "", { size: 14, fill: C.accent, bold: true });
      g.dots = [0, 1, 2, 3].map(function (i) {
        var gg = S("g", { class: "ch-dot" }, svg);
        gg.style.transition = reduce ? "none" : "transform .8s cubic-bezier(.2,.8,.2,1)";
        S("circle", { cx: 0, cy: 0, r: i === 0 ? 12 : 9, fill: i === 0 ? C.terra : C.olive, stroke: "#fff", "stroke-width": 2 }, gg);
        var t = T(gg, 0, -16, "", { size: 12.5, anchor: "middle", bold: i === 0 });
        return { g: gg, t: t };
      });
    }
    function place() {
      var v = VIEW[view];
      g.me.textContent = "Seen from: " + v.me;
      v.dots.forEach(function (d, i) { g.dots[i].g.style.transform = "translate(" + X(d[1]) + "px," + Y(d[2]) + "px)"; g.dots[i].t.textContent = d[0]; });
      setRead("#ch-read", v.read);
    }
    base(); place();
    var cs = $$("#ch-side .chip");
    cs.forEach(function (b) { b.addEventListener("click", function () { view = b.dataset.v; press(cs, b); place(); }); });
  })();

  /* ===== 14 · AWARENESS, MOTIVATION, CAPABILITY ===== */
  (function () {
    var box = $("#amc-bars"); if (!box) return;
    var M = {
      big: [0.95, 0.95, 0.9, "Fast, visible, strong: promotions near the new shops, loyalty bonuses, possibly shops next door. You attacked the leader's key market, in public.", "And look south: São Paulo is half of Grão Real's revenue, but the South is most of yours, where Grão Real has nothing to lose. It could counter-attack there."],
      slow: [0.5, 0.55, 0.9, "A delayed, local answer, once the shops add up. Lower awareness buys time.", ""],
      kiosk: [0.35, 0.3, 0.55, "Likely ignored for a while: small, in places the leader does not watch, with a format its shops cannot easily copy.", ""],
      other: [0.12, 0.08, 0.9, "No response: you are not in its markets yet. You build scale first, and attack later from strength.", ""],
      price: [1, 1, 1, "Immediate price match. A tactical move is easy to copy and answered fast: you have started a Bertrand war against a larger rival.", "Tactical moves draw the most and fastest responses (Smith et al., 1991; Chen, 1996)."]
    };
    var LBL = ["Awareness", "Motivation", "Capability"], WHY = ["Will it notice?", "Will it care?", "Can it answer?"];
    box.innerHTML = LBL.map(function (l, i) { return '<div class="row"><b>' + l + '</b><span class="bar"><i></i></span><span>' + WHY[i] + "</span></div>"; }).join("") + '<div class="row"><b>Response</b><span class="bar"><i style="background:' + C.ink + '"></i></span><span class="lk"></span></div>';
    var bars = $$(".bar i", box);
    function set(k) {
      var m = M[k], p = m[0] * m[1] * m[2];
      for (var i = 0; i < 3; i++) bars[i].style.width = (m[i] * 100) + "%";
      bars[3].style.width = (p * 100) + "%";
      $(".lk", box).textContent = p > 0.6 ? "likely" : p > 0.2 ? "possible" : "unlikely";
      setRead("#amc-read", "<b>Prediction.</b> " + m[3], p > 0.6 ? "bad" : p < 0.2 ? "good" : "");
      var c = $("#amc-counter"); c.hidden = !m[4]; c.innerHTML = m[4];
    }
    var ms = $$("#amc-moves .chip");
    ms.forEach(function (b) { b.addEventListener("click", function () { press(ms, b); set(b.dataset.m); }); });
    set("big");
  })();

  /* ===== 15 · MULTIMARKET CONTACT ===== */
  (function () {
    var svg = $("#fb-svg"); if (!svg) return;
    var CITY = { SP: [250, 250, "São Paulo"], RJ: [400, 215, "Rio"], BH: [360, 120, "Belo Horizonte"], BSB: [220, 75, "Brasília"], SSA: [480, 40, "Salvador"], POA: [95, 320, "Porto Alegre"] };
    var RT = [["SP", "RJ"], ["SP", "BH"], ["SP", "BSB"], ["SP", "POA"], ["RJ", "BH"], ["RJ", "BSB"], ["BSB", "SSA"], ["RJ", "SSA"]];
    var SHARE = { 1: [0], 4: [0, 2, 5, 1], 7: [0, 1, 2, 3, 4, 5, 7] }, over = 4, attacked = false, timers = [];
    function who(i) { if (SHARE[over].indexOf(i) >= 0) return "both"; return i % 2 ? "A" : "B"; }
    function draw(pulse) {
      clear(svg);
      RT.forEach(function (r, i) {
        var a = CITY[r[0]], b = CITY[r[1]], w = who(i);
        var hit = attacked && i === 0, host = attacked && i !== 0 && w === "both";
        if (w === "both") {
          L(svg, a[0], a[1], b[0], b[1], hit ? C.terra : host && pulse ? C.terra : C.ink, hit ? 7 : 5, null, { op: host && !pulse ? 0.9 : 1 });
          L(svg, a[0], a[1], b[0], b[1], "#fff", 1.5);
        } else L(svg, a[0], a[1], b[0], b[1], w === "A" ? C.mustard : C.olive, 3);
        if (host) { var mx = (a[0] + b[0]) / 2, my = (a[1] + b[1]) / 2; S("circle", { cx: mx, cy: my, r: 10, fill: pulse ? C.terra : "#fff", stroke: C.terra, "stroke-width": 2 }, svg); T(svg, mx, my + 4.5, "B", { size: 12, anchor: "middle", fill: pulse ? "#fff" : C.terra, bold: true }); }
      });
      Object.keys(CITY).forEach(function (k) {
        var c = CITY[k]; S("circle", { cx: c[0], cy: c[1], r: 8, fill: "#fff", stroke: C.ink, "stroke-width": 2 }, svg);
        T(svg, c[0] + 12, c[1] + 4, c[2], { size: 13, bold: true });
      });
      [["Airline A only", C.mustard], ["Airline B only", C.olive], ["Both fly it", C.ink]].forEach(function (l, i) {
        L(svg, 20, 30 + i * 20, 44, 30 + i * 20, l[1], 4); T(svg, 50, 34 + i * 20, l[0], { size: 12 });
      });
      if (attacked && SHARE[over].length > 1) { S("circle", { cx: 32, cy: 90, r: 9, fill: C.terra }, svg); T(svg, 32, 94, "B", { size: 11, anchor: "middle", fill: "#fff", bold: true }); T(svg, 50, 94, "B can answer here", { size: 12, fill: C.terra, bold: true }); }
    }
    function read() {
      var n = SHARE[over].length;
      if (!attacked) setRead("#fb-read", "The airlines meet on <b>" + n + "</b> route" + (n > 1 ? "s" : "") + ". Press the button to attack the busiest one.");
      else setRead("#fb-read", n === 1 ? "A cut on the only shared route: B can answer only there. <b>Rivalry is cheap to start.</b>" :
        "A gains on one route, but B can answer on <b>" + (n - 1) + "</b> other routes where A also flies. Each airline holds <b>hostages</b> in the other's markets, so both hold back: <b>mutual forbearance</b>.", n === 1 ? "bad" : "good");
    }
    $("#fb-attack").addEventListener("click", function () {
      attacked = true; timers.forEach(clearTimeout); timers = [];
      var k = 0; (function blink() { draw(k % 2 === 0); if (++k < 7) timers.push(setTimeout(blink, reduce ? 0 : 350)); })();
      read();
    });
    var os = $$("#fb-over .chip");
    os.forEach(function (b) { b.addEventListener("click", function () { over = +b.dataset.o; press(os, b); attacked = false; draw(true); read(); }); });
    draw(true); read();
  })();

  /* ===== 16 · PIONEERS AND SURVIVORS ===== */
  (function () {
    var svg = $("#pi-svg"); if (!svg) return;
    var FAIL = []; for (var i = 0; i < 50; i++) FAIL.push(((i * 37 + 11) % 50) < 24);
    var LEAD = [3, 5, 6, 8, 9, 10, 11, 11, 12, 13, 13, 14, 15, 16, 17, 18, 20, 22, 25, 18];
    function draw(v) {
      clear(svg);
      if (v === "lead") {
        var X = function (y) { return 60 + y * 15.5; };
        L(svg, X(0), 250, X(30), 250, C.ink, 1.5);
        [0, 5, 10, 13, 15, 20, 25, 30].forEach(function (y) { L(svg, X(y), 250, X(y), 256, C.muted, 1); T(svg, X(y), 272, String(y), { size: 11, anchor: "middle", fill: C.muted }); });
        T(svg, X(30), 292, "years after the pioneer entered →", { size: 12, anchor: "end", fill: C.muted });
        S("circle", { cx: X(0), cy: 230, r: 10, fill: C.grey }, svg); T(svg, X(0), 205, "pioneer", { size: 12, anchor: "middle", bold: true });
        LEAD.forEach(function (y, j) { S("circle", { cx: X(y), cy: 230 - (j % 5) * 22, r: 8, fill: C.olive, opacity: 0.85 }, svg); });
        L(svg, X(13), 60, X(13), 250, C.terra, 2, "5 4"); T(svg, X(13) + 6, 60, "average: about 13 years later", { size: 12.5, fill: C.terra, bold: true });
        T(svg, 60, 30, "When did the eventual early market leaders enter? (illustrative dots)", { size: 13, bold: true });
        return;
      }
      for (var k = 0; k < 50; k++) {
        var x = 70 + (k % 10) * 44, y = 50 + Math.floor(k / 10) * 52, f = FAIL[k];
        if (v === "surv" && f) continue;
        S("circle", { cx: x, cy: y, r: v === "surv" ? 15 : 13, fill: f ? "#fff" : C.accent, stroke: f ? C.grey : C.accent, "stroke-width": 2 }, svg);
        if (f) { L(svg, x - 8, y - 8, x + 8, y + 8, C.terra, 2.5); L(svg, x - 8, y + 8, x + 8, y - 8, C.terra, 2.5); }
      }
      T(svg, 70, 318, v === "surv" ? "26 pioneers still around to be counted" : "50 pioneers, 24 of them failed and forgotten", { size: 13.5, bold: true, fill: v === "surv" ? C.accent : C.terra });
    }
    var TXT = {
      surv: "Older studies used databases of <b>surviving</b> businesses, and firms' own claims to have been first. Pioneers looked like winners with big shares.",
      all: "Golder and Tellis (1993) used historical sources: <b>almost half of the pioneers had failed</b>, and survivors' shares were smaller than believed. <b>Studying only survivors makes pioneering look safer than it is.</b>",
      lead: "The firms that became <b>early market leaders</b> entered on average about <b>13 years after</b> the pioneer: the <b>fast second</b> that scales a market others created (Markides and Geroski, 2005). Brazil: Orkut was first and loved, and gone."
    };
    var vs = $$("#pi-view .chip");
    vs.forEach(function (b) { b.addEventListener("click", function () { press(vs, b); draw(b.dataset.v); setRead("#pi-read", TXT[b.dataset.v]); }); });
    draw("surv"); setRead("#pi-read", TXT.surv);
  })();

  /* ===== 17 · FIRST-MOVER SCORECARD ===== */
  (function () {
    var box = $("#fm-card"); if (!box) return;
    var ROWS = [
      ["plus", "Learning that stays inside", "Local habits, delivery routes; but anyone can buy the app technology."],
      ["plus", "Scarce assets to pre-empt", "Stores as warehouses in the best spots (owned already, first or not)."],
      ["plus", "Switching costs for buyers", "A second app installs in a minute; a store-linked loyalty scheme could help."],
      ["minus", "Free riding by followers", "National apps learn from what works locally."],
      ["minus", "Uncertainty about what works", "Will local customers pay for delivery?"],
      ["minus", "Risk of a technology shift", "Delivery models change fast."]
    ];
    var v = SB.store.get("fm") || [1, 1, 1, 1, 1, 1];
    ROWS.forEach(function (r, i) {
      if (i === 0) box.insertAdjacentHTML("beforeend", "<h4>Why first can pay</h4>");
      if (i === 3) box.insertAdjacentHTML("beforeend", "<h4>Why first can hurt</h4>");
      var d = document.createElement("div"); d.className = "sc-row " + r[0];
      d.innerHTML = "<div><b>" + r[1] + "</b><small>" + r[2] + '</small></div><div class="seg">' + ["Weak", "Moderate", "Strong"].map(function (l, k) { return '<button type="button" data-k="' + k + '">' + l + "</button>"; }).join("") + "</div>";
      box.appendChild(d);
      var bs = $$("button", d);
      function mark() { bs.forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.k === v[i] ? "true" : "false"); }); }
      bs.forEach(function (b) { b.addEventListener("click", function () { v[i] = +b.dataset.k; SB.store.set("fm", v); mark(); verdict(); }); });
      mark();
    });
    function verdict() {
      var plus = v[0] + v[1] + v[2], minus = v[3] + v[4] + v[5], s = plus - minus;
      setRead("#fm-read", "Advantages " + plus + " · disadvantages " + minus + ". " +
        (s >= 2 ? "<b>Move first</b>: being first gives something rivals could not take away." :
          s >= -1 ? "<b>Prepare to move fast</b>: build the capability in a few stores, learn, and scale if demand or a rival appears. Or <b>partner</b>." :
            "<b>Wait, or partner</b>: being first would mostly educate the market for others."), s >= 2 ? "good" : s >= -1 ? "" : "bad");
    }
    verdict();
  })();

  /* ===== 18 · THE RED QUEEN ===== */
  (function () {
    var svg = $("#rq-svg"); if (!svg) return;
    var resp = true;
    var sa = SB.slider("rq-a", draw);
    function draw() {
      clear(svg);
      var a = sa.get(), rr = resp ? 0.85 * a + 0.5 : 0.5;
      var X = function (t) { return 60 + t * 46; }, Y = function (v) { return 290 - v * 2.3; };
      L(svg, X(0), Y(0), X(10), Y(0), C.ink, 1.2); L(svg, X(0), Y(0), X(0), Y(110), C.ink, 1.2);
      for (var t = 0; t <= 10; t += 2) T(svg, X(t), Y(0) + 18, "year " + t, { size: 11, anchor: "middle", fill: C.muted });
      T(svg, 64, 20, "Capability (index, starts at 10)", { size: 12.5, bold: true });
      var you = function (t) { return 10 + a * t; }, riv = function (t) { return 10 + rr * t; };
      S("path", { d: "M" + X(0) + "," + Y(you(0)) + " L" + X(10) + "," + Y(you(10)) + " L" + X(10) + "," + Y(riv(10)) + " L" + X(0) + "," + Y(riv(0)) + " Z", fill: you(10) >= riv(10) ? C.oliveSoft : C.terraSoft, opacity: 0.8 }, svg);
      L(svg, X(0), Y(you(0)), X(10), Y(you(10)), C.accent, 3.5);
      L(svg, X(0), Y(riv(0)), X(10), Y(riv(10)), C.olive, 3, "7 4");
      T(svg, X(10) + 6, Y(you(10)) + 4, "you", { size: 13, bold: true, fill: C.accent });
      T(svg, X(10) + 6, Y(riv(10)) + 16, "rivals", { size: 13, bold: true, fill: C.olive });
      var lead = (a - rr) * 10;
      setRead("#rq-read", "After ten years your capability rose by <b>" + num(a * 10) + "</b>; your lead over rivals is <b>" + (lead >= 0 ? "+" : "") + num(lead, 1) + "</b>." +
        (resp ? (a === 0 ? " <b>Standing still means falling behind.</b>" : " Rivals matched most of what you did: you ran hard to stay almost in place.") : " Without rival responses every action is pure gain. Rare in practice."), lead > 5 ? "good" : lead < 0 ? "bad" : "");
    }
    $("#rq-resp").addEventListener("click", function () { resp = !resp; this.setAttribute("aria-pressed", resp); draw(); });
    sa.refresh();
  })();

  /* ===== 19 · COMMIT OR WAIT? ===== */
  (function () {
    var svg = $("#fx-svg"); if (!svg) return;
    var sp = SB.slider("fx-p", draw);
    function ev(p) { return { c: 500 * p + 50 * (1 - p), f: 250 * p + 200 * (1 - p) }; }
    function draw() {
      clear(svg);
      var p = sp.get() / 100, e = ev(p);
      var X = function (v) { return 70 + v * 440; }, Y = function (v) { return 290 - v * 0.5; };
      L(svg, X(0), Y(0), X(1), Y(0), C.ink, 1.2); L(svg, X(0), Y(0), X(0), Y(520), C.ink, 1.2);
      [0, 100, 200, 300, 400, 500].forEach(function (v) { T(svg, 64, Y(v) + 4, String(v), { size: 11, anchor: "end", fill: C.muted }); L(svg, X(0), Y(v), X(1), Y(v), C.rule, 1, "2 4"); });
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { T(svg, X(v), Y(0) + 18, num(v * 100) + "%", { size: 11, anchor: "middle", fill: C.muted }); });
      T(svg, X(1), Y(0) + 36, "chance today's technology lasts →", { size: 12, anchor: "end", fill: C.muted });
      T(svg, 74, 14, "Expected value (R$ million)", { size: 12.5, bold: true });
      L(svg, X(0), Y(300), X(1), Y(300), C.terra, 2, "6 4"); T(svg, X(0) + 4, Y(300) - 6, "big plant's cost: 300", { size: 12, fill: C.terra });
      L(svg, X(0), Y(60), X(1), Y(60), C.olive, 2, "6 4"); T(svg, X(0) + 4, Y(60) - 6, "pilot line's cost: 60", { size: 12, fill: C.olive });
      L(svg, X(0), Y(50), X(1), Y(500), C.accent, 3.5); T(svg, X(1) - 4, Y(500) - 8, "commit now", { size: 13, anchor: "end", bold: true, fill: C.accent });
      L(svg, X(0), Y(200), X(1), Y(250), C.olive, 3.5); T(svg, X(1) - 4, Y(250) + 18, "keep flexibility", { size: 13, anchor: "end", bold: true, fill: C.olive });
      var be = 250 / 450;
      L(svg, X(be), Y(0), X(be), Y(300), C.ink, 1, "3 3"); T(svg, X(be), Y(0) - 6, num(be * 100) + "%", { size: 11.5, anchor: "middle", bold: true });
      L(svg, X(p), Y(0), X(p), Y(520), C.ink2, 1.5);
      S("circle", { cx: X(p), cy: Y(e.c), r: 7, fill: C.accent }, svg); S("circle", { cx: X(p), cy: Y(e.f), r: 7, fill: C.olive }, svg);
      setRead("#fx-read", "<b>Commit now:</b> expected value " + num(e.c) + " for 300 → " + (e.c >= 300 ? "<b>pays</b>." : "<b>does not pay</b>.") +
        "<br><b>Pilot line:</b> expected value " + num(e.f) + " for 60 now (plus a later investment made only in the future where it pays)." +
        "<br>The commitment pays only above about <b>56%</b>. <b>The value of commitment falls as uncertainty rises.</b>", e.c >= 300 ? "good" : "bad");
    }
    sp.refresh();
    window.WORKING.flex = function () {
      var p = sp.get() / 100, e = ev(p);
      return "<p class='eq'>Commit: " + num(p, 2) + " × 500 + " + num(1 - p, 2) + " × 50 = <b>" + num(e.c, 1) + "</b> (cost 300)</p>" +
        "<p class='eq'>Flexible: " + num(p, 2) + " × 250 + " + num(1 - p, 2) + " × 200 = <b>" + num(e.f, 1) + "</b> (cost 60 now)</p>" +
        "<p>Break-even for the big plant: 50 + 450p = 300 → p = 250 ÷ 450 ≈ 0.56.</p><p class='muted'>Illustrative numbers from the book's Movel example, section 5.8. Later investments are left out.</p>";
    };
  })();


  /* ===== 20 · THE REPLAY BOARD ===== */
  (function () {
    var board = $("#rp-board"), st = $("#rp-steps"); if (!board || !st) return;
    var V = [["Dilemma", "Discounts burned money"], ["Bertrand trap", "Same service, price war"], ["Credible fight", "The leader could answer"], ["Endgame", "No future to protect"], ["Head-on attack", "Core market, in public"], ["Network lead", "Switching costs, contracts"]];
    board.innerHTML = V.map(function (v, i) { return '<div class="rp"><span class="n">Match ' + (i + 1) + '</span><b>' + v[0] + '</b><span class="g">' + v[1] + '</span></div>'; }).join("");
    var tiles = $$(".rp", board);
    st.addEventListener("sb:step", function (e) { tiles.forEach(function (t, i) { t.classList.toggle("on", i < e.detail); t.classList.toggle("now", i === e.detail - 1); }); });
  })();

})();
