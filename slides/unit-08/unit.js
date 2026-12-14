/* =====================================================================
   Unit 8 slidebook · interactive visuals
   Uses window.SB (slidebook.js) and window.Depth (depth.js; 3D once, for
   the bathtub, where the water is the stock and the tap is the flow).
   The class plays Motores Atlas, a fictional rival with R$ 600 million
   trying to copy the leader five ways; then VRIO as "the law", a court on
   the book's closing case, the leader's own risks, the appeal (evidence)
   and internal analysis. Counts typed in class are kept in this browser
   (SB.store). All numbers are illustrative unless the screen says otherwise.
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
  function on(b) { return b.getAttribute("aria-pressed") === "true"; }
  function toggle(b) { b.setAttribute("aria-pressed", on(b) ? "false" : "true"); }
  function arrowDefs(svg, id, color) {
    var defs = S("defs", {}, svg);
    var m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    S("path", { d: "M0,0 L10,5 L0,10 z", fill: color }, m);
    return "url(#" + id + ")";
  }
  function setRead(id, html, cls) { var el = $(id); if (!el) return; el.innerHTML = html; el.className = "verdict" + (cls ? " " + cls : ""); }
  function onStep(id, fn) { var el = $(id); if (!el) return; el.addEventListener("sb:step", function (e) { fn(e.detail); }); fn(1); }
  window.WORKING = window.WORKING || {};

  /* ===== 01 · THE ATTEMPT STRIP ===== */
  var ATT = ["Buy it", "Out-produce it", "Hurry", "Copy the recipe", "Hire their people"];
  $$(".cp-strip").forEach(function (el) {
    var at = +el.dataset.at;
    el.innerHTML = ATT.map(function (m, i) { return '<span class="' + (i + 1 < at ? "done" : i + 1 === at ? "now" : "") + '">' + (i + 1) + " · " + m + "</span>"; }).join("");
  });

  /* ===== 02 · THE FIRST MOVE (counted by hands, kept in this browser) ===== */
  var MOVES = [
    ["buy", "Buy it", "Buy a rival's plant, the best sites, a famous brand."],
    ["out", "Out-produce it", "Build the biggest, most modern plant in a low-cost region."],
    ["hurry", "Hurry", "A crash programme: R&D, training and marketing, all at once."],
    ["recipe", "Copy the recipe", "Pay consultants to study the leader; copy it line by line."],
    ["hire", "Hire their people", "Poach the leader's best engineers and managers."]
  ];
  function movesGet() { return SB.store.get("moves") || {}; }
  (function () {
    var grid = $("#mv-grid"); if (!grid) return;
    var v = movesGet();
    function draw() {
      var tot = 0, best = null; MOVES.forEach(function (m) { tot += v[m[0]] || 0; if ((v[m[0]] || 0) > ((best && v[best]) || 0)) best = m[0]; });
      grid.innerHTML = MOVES.map(function (m, i) {
        var n = v[m[0]] || 0;
        return '<button type="button" class="mv' + (m[0] === best ? " top" : "") + '" data-m="' + m[0] + '"><span class="n">' + (i + 1) + '</span><b>' + m[1] + "</b><span class=\"g\">" + m[2] + '</span><span class="c">' + n + (tot ? ' <small>· ' + Math.round(100 * n / tot) + "%</small>" : "") + "</span></button>";
      }).join("");
      $$(".mv", grid).forEach(function (b) { b.addEventListener("click", function () { v[b.dataset.m] = (v[b.dataset.m] || 0) + 1; SB.store.set("moves", v); draw(); }); });
    }
    $("#mv-demo").addEventListener("click", function () { v = { buy: 9, out: 6, hurry: 3, recipe: 4, hire: 8 }; SB.store.set("moves", v); draw(); });
    $("#mv-clear").addEventListener("click", function () { v = {}; SB.store.set("moves", v); draw(); });
    draw();
    window.addEventListener("hashchange", function () { v = movesGet(); draw(); });
  })();

  /* ===== 03 · THE AUCTION AND THE WINNER'S CURSE ===== */
  (function () {
    var svg = $("#au-svg"); if (!svg) return;
    var ns = SB.slider("au-n", function () { runs = []; last = null; draw(); }), runs = [], last = null;
    function auction(n) { var e = []; for (var i = 0; i < n; i++) e.push(10 + (Math.random() * 6 - 3)); return e; }
    $("#au-one").addEventListener("click", function () { last = auction(ns.get()); runs.push(Math.max.apply(null, last)); draw(); });
    $("#au-many").addEventListener("click", function () { for (var k = 0; k < 500; k++) { last = auction(ns.get()); runs.push(Math.max.apply(null, last)); } draw(); });
    $("#au-reset").addEventListener("click", function () { runs = []; last = null; draw(); });
    function X(v) { return 40 + (v - 6) * 60; }
    function draw() {
      clear(svg);
      L(svg, X(6), 96, X(14), 96, C.ink, 1.5);
      for (var t = 6; t <= 14; t++) { L(svg, X(t), 92, X(t), 100, C.ink, 1.2); T(svg, X(t), 116, t, { anchor: "middle", size: 12, fill: C.muted }); }
      T(svg, X(14), 134, "estimate of the site's value, R$ million", { anchor: "end", size: 12, fill: C.muted });
      L(svg, X(10), 14, X(10), 100, C.olive, 2, "6 4"); T(svg, X(10) + 6, 20, "true value: 10", { size: 13, fill: C.olive, bold: true });
      if (last) {
        var mx = Math.max.apply(null, last), cols = {};
        last.forEach(function (e) {
          var b = Math.round((e - 6) * 4), k = cols[b] = (cols[b] || 0) + 1, w = e === mx;
          Ci(svg, X(e), 88 - (k - 1) * 9, w ? 7 : 4.5, w ? C.terra : C.grey, { stroke: "#fff", sw: 1 });
        });
        T(svg, X(mx), 40, "winner bids " + num(mx, 1), { anchor: mx > 12.5 ? "end" : "middle", size: 13, bold: true, fill: C.terra });
      }
      // histogram of the winner's overpayment
      var y0 = 238, h = 70, bins = [0, 0, 0, 0, 0, 0, 0, 0], lab = ["<0", "0–0.5", "0.5–1", "1–1.5", "1.5–2", "2–2.5", "2.5–3", "3"];
      runs.forEach(function (m) { var o = m - 10, i = o < 0 ? 0 : Math.min(7, 1 + Math.floor(o / 0.5)); bins[i]++; });
      var mxb = Math.max.apply(null, bins) || 1;
      T(svg, 40, 156, runs.length ? "Winner's overpayment over " + num(runs.length) + " auctions (R$ million)" : "Run auctions to see how often the winner overpays", { size: 12.5, fill: C.ink2, bold: true });
      bins.forEach(function (b, i) {
        var x = 40 + i * 62, hh = h * b / mxb;
        R(svg, x, y0 - hh, 54, hh, i === 0 ? C.olive : C.terra, { op: 0.85 });
        T(svg, x + 27, y0 + 12, lab[i], { anchor: "middle", size: 10.5, fill: C.muted });
      });
      if (!runs.length) { setRead("#au-read", "Bid in the room first. Then run the auction here with as many bidders as you have." ); return; }
      var avg = runs.reduce(function (a, b) { return a + b; }, 0) / runs.length - 10, over = runs.filter(function (m) { return m > 10; }).length / runs.length;
      setRead("#au-read", "With <b>" + ns.get() + "</b> bidders the winner overpaid in <b>" + Math.round(over * 100) + "%</b> of auctions, by <b>R$ " + num(avg, 1) + " million</b> on average. Nobody was foolish: each estimate was honest. The winner is simply <b>the one who guessed highest</b>. More bidders, bigger curse.", avg > 0.5 ? "bad" : "");
    }
    ns.refresh();
  })();
  WORKING.auction = function () {
    var n = +($("#au-n") || { value: 30 }).value, e = -3 + 6 * n / (n + 1);
    return "<p>Each bidder's estimate = 10 + noise, with noise spread evenly between −3 and +3 (the birthday rule: (day − 16) ÷ 5).</p>" +
      "<p>The winner holds the <b>highest</b> of n estimates. For n estimates spread evenly over [−3, +3], the expected highest noise is −3 + 6 × n ÷ (n + 1).</p>" +
      "<p>With n = " + n + ": −3 + 6 × " + n + " ÷ " + (n + 1) + " = <b>" + num(e, 2) + "</b>. So if everyone bids their estimate, the winner pays about R$ " + num(10 + e, 2) + " million for a site worth 10.</p>" +
      "<p>The fix is to bid <b>below</b> your estimate, more so the more bidders there are. Then, if the market is competitive, the price still ends close to the value: the seller keeps the rent.</p>";
  };

  /* ===== 04 · THE CORNER ON THE MAIN SQUARE ===== */
  (function () {
    var svg = $("#co-svg"); if (!svg) return;
    var CASES = [
      { v: [10, 10, 10], price: 10, win: 0, note: "the seller keeps the value" },
      { v: [13, 10, 10], price: 10.2, win: 0, note: "gain from the hub A already had" },
      { v: [13, 14, 10], price: 13.2, win: 1, note: "gain from what B knew" },
      { v: [11.5, 9, 12.4], price: 11.6, win: 2, truth: 10, note: "the winner guessed highest" }
    ];
    var NAMES = ["Chain A", "Chain B", "Chain C"];
    function Y(v) { return 280 - v * 14; }
    function draw(n) {
      clear(svg);
      var c = CASES[n - 1];
      L(svg, 60, 280, 520, 280, C.ink, 1.5); L(svg, 60, 280, 60, 30, C.ink, 1.5);
      [0, 5, 10, 15].forEach(function (t) { T(svg, 52, Y(t) + 4, t, { anchor: "end", size: 12, fill: C.muted }); L(svg, 56, Y(t), 60, Y(t), C.ink); });
      T(svg, 66, 22, "R$ million", { size: 12, fill: C.muted });
      c.v.forEach(function (v, i) {
        var x = 90 + i * 120, w = 80, win = i === c.win;
        R(svg, x, Y(v), w, 280 - Y(v), n === 4 ? C.pale : (win ? C.oliveSoft : C.panel), { stroke: n === 4 ? C.grey : (win ? C.olive : C.rule), dash: n === 4 ? "4 3" : null });
        T(svg, x + w / 2, 300, NAMES[i], { anchor: "middle", size: 13.5, bold: win, fill: win ? C.ink : C.ink2 });
        T(svg, x + w / 2, Y(v) - 8, (n === 4 ? "guess " : "worth ") + f1(v), { anchor: "middle", size: 13, fill: C.ink2 });
        if (win && n < 4 && v > c.price + 0.2) { R(svg, x, Y(v), w, Y(c.price) - Y(v), C.olive, { op: 0.85 }); T(svg, x + w / 2, (Y(v) + Y(c.price)) / 2 + 5, "gain " + f1(v - c.price), { anchor: "middle", size: 13, bold: true, fill: "#fff" }); }
      });
      L(svg, 70, Y(c.price), 520, Y(c.price), C.mustard, 2.5); T(svg, 520, Y(c.price) - 6, "price paid ≈ " + f1(c.price), { anchor: "end", size: 13, bold: true, fill: C.accent });
      if (c.truth) {
        L(svg, 70, Y(c.truth), 520, Y(c.truth), C.olive, 2, "6 4"); T(svg, 520, Y(c.truth) + 16, "true value 10", { anchor: "end", size: 13, bold: true, fill: C.olive });
        var x = 90 + c.win * 120; R(svg, x, Y(c.price), 80, Y(c.truth) - Y(c.price), C.terra, { op: 0.85 }); T(svg, x + 40, (Y(c.price) + Y(c.truth)) / 2 + 5, "loss " + f1(c.price - c.truth), { anchor: "middle", size: 13, bold: true, fill: "#fff" });
      }
      T(svg, 290, 48, "Case " + n + ": " + c.note, { anchor: "middle", size: 14, bold: true, fill: C.ink });
    }
    onStep("#co-steps", draw);
  })();

  /* ===== 05 · RICARDO'S FARMS ===== */
  function farmsModel(q, irr, nw) {
    var F = [["A", 600], ["B", 700], ["C", 800], ["D", 900], ["E", irr ? 750 : 1000]];
    if (nw) F.push(["Atlas", 850]);
    F.sort(function (a, b) { return a[1] - b[1]; });
    var k = q / 1000, price = F[k - 1][1];
    return { F: F, k: k, price: price, rents: F.map(function (f, i) { return i < k ? price - f[1] : null; }) };
  }
  (function () {
    var svg = $("#fm-svg"); if (!svg) return;
    var qs = SB.slider("fm-q", draw), irr = $("#fm-irr"), nw = $("#fm-new");
    [irr, nw].forEach(function (b) { b.addEventListener("click", function () { toggle(b); draw(); }); });
    function Y(v) { return 290 - v * 0.23; }
    function draw() {
      clear(svg);
      var m = farmsModel(qs.get(), on(irr), on(nw)), W = 74, x0 = 70, tot = 0;
      L(svg, 60, 290, 530, 290, C.ink, 1.5); L(svg, 60, 290, 60, 30, C.ink, 1.5);
      [0, 200, 400, 600, 800, 1000].forEach(function (t) { T(svg, 54, Y(t) + 4, num(t), { anchor: "end", size: 11.5, fill: C.muted }); L(svg, 56, Y(t), 60, Y(t), C.ink); });
      T(svg, 64, 24, "cost per tonne (R$)", { size: 12, fill: C.muted });
      m.F.forEach(function (f, i) {
        var x = x0 + i * W, used = i < m.k, at = f[0] === "Atlas";
        R(svg, x + 3, Y(f[1]), W - 6, 290 - Y(f[1]), used ? (at ? C.terraSoft : C.panel) : "#fff", { stroke: used ? (at ? C.terra : C.grey) : C.rule, dash: used ? null : "4 3" });
        T(svg, x + W / 2, 306, f[0], { anchor: "middle", size: 13.5, bold: true, fill: at ? C.terra : (used ? C.ink : C.grey) });
        T(svg, x + W / 2, Y(f[1]) + 16, num(f[1]), { anchor: "middle", size: 12, fill: used ? C.ink2 : C.grey });
        if (used && m.rents[i] > 0) {
          R(svg, x + 3, Y(m.price), W - 6, Y(f[1]) - Y(m.price), at ? C.terra : C.olive, { op: 0.85 });
          T(svg, x + W / 2, (Y(m.price) + Y(f[1])) / 2 + 5, m.rents[i], { anchor: "middle", size: 13, bold: true, fill: "#fff" });
          tot += m.rents[i];
        }
        if (!used) T(svg, x + W / 2, Y(f[1]) - 8, "not needed", { anchor: "middle", size: 11, fill: C.grey });
      });
      L(svg, 62, Y(m.price), 530, Y(m.price), C.mustard, 2.5);
      T(svg, 74, Y(m.price) - 8, "price = R$ " + num(m.price), { size: 14, bold: true, fill: C.accent });
      T(svg, 530, 318, "each bar: 1,000 tonnes · shaded: rent per tonne", { anchor: "end", size: 11.5, fill: C.muted });
      var marg = m.F[m.k - 1][0], atI = -1; m.F.forEach(function (f, i) { if (f[0] === "Atlas") atI = i; });
      var msg = "Price is set by the <b>marginal</b> farm needed, " + marg + ", at R$ " + num(m.price) + ". Total rent: <b>R$ " + num(tot * 1000 / 1000) + " thousand</b> a year.";
      if (on(nw)) msg += atI < m.k ? " Atlas's new plant earns <b>R$ " + (m.price - 850) + "</b> a tonne: a modern plant with <b>ordinary</b> costs is close to the margin. Its entry pushed the price down for everyone." : " Atlas's plant is <b>not even needed</b> at this demand.";
      else if (on(irr)) msg += " Cheaper water for E pushed D out as the marginal farm: the price fell, and <b>every</b> rent fell with it. Buyers gained.";
      else if (qs.get() < 5000) msg += " Lower demand, a cheaper marginal farm: the superior farms still earn more, but how much more depends on the <b>market</b>.";
      else msg += " A to D earn their cost advantage over E. The rent comes from <b>scarce, superior land</b>, not from restricting output.";
      setRead("#fm-read", msg, on(nw) ? "bad" : "");
    }
    qs.refresh();
  })();
  WORKING.farms = function () {
    var q = +($("#fm-q") || { value: 5000 }).value, m = farmsModel(q, on($("#fm-irr")), on($("#fm-new")));
    var rows = m.F.map(function (f, i) { return "<tr><td>" + f[0] + "</td><td>" + num(f[1]) + "</td><td>" + (i < m.k ? num(m.price) + " − " + num(f[1]) + " = <b>" + (m.price - f[1]) + "</b>" : "not needed") + "</td></tr>"; }).join("");
    return "<p>Buyers need " + num(q) + " tonnes, so the " + m.k + " cheapest farms produce (1,000 tonnes each). The price must cover the cost of the last one needed: <b>R$ " + num(m.price) + "</b>.</p>" +
      "<table class='wk-table'><tr><th>Farm</th><th>Cost per tonne</th><th>Rent per tonne</th></tr>" + rows + "</table>" +
      "<p>Rent per year = rent per tonne × 1,000 tonnes, so R$ 400 a tonne is R$ 400 thousand a year.</p>";
  };

  /* ===== 06 · THE BATHTUB RACE (3D) ===== */
  function tubModel(T, ero, moving) {
    var e = ero ? 0.1 : 0, Lt = 20;
    for (var t = 0; t < T; t++) Lt = moving ? Lt * (1 - e) + 2 : Lt * (1 - e);
    var factor = e ? (1 - Math.pow(1 - e, T)) / e : T, a = Lt / factor, s = a <= 2 ? a : 2 + 2 * (a - 2);
    return { target: Lt, a: a, s: s, total: s * T, e: e };
  }
  (function () {
    var scene = $("#tb-scene"); if (!scene || !D) return;
    var st = D.stage(scene, 420, 170, { ay: "70%", rx: "62deg" }), PX = 6, H = 40 * PX;
    function tub(x, c) {
      var g = D.box({ w: 150, d: 120, h: H, x: x, y: 20, c: C.rule, cls: "glass" }); st.appendChild(g);
      var w = D.box({ w: 136, d: 106, h: 2, x: x + 7, y: 27, c: c, top: "0" }); w.style.setProperty("--z", "1px"); st.appendChild(w);
      return w;
    }
    var wL = tub(20, C.olive), wA = tub(250, C.water);
    D.flat(st, "The leader", 20, 150, 150, "font-size:18px;color:" + C.olive);
    D.flat(st, "Motores Atlas", 250, 150, 150, "font-size:18px;color:" + C.water);
    var fL = D.flat(st, "", 20, 172, 150, "font-size:15px;font-weight:normal;color:" + C.ink2), fA = D.flat(st, "", 250, 172, 150, "font-size:15px;font-weight:normal;color:" + C.ink2);
    D.rotatable(scene, st, -14, 5);
    var ts = SB.slider("tb-t", function () { stop(); year = null; draw(); }), ero = $("#tb-ero"), mv = $("#tb-move"), play = $("#tb-play"), year = null, timer = null;
    [ero, mv].forEach(function (b) { b.addEventListener("click", function () { toggle(b); stop(); year = null; draw(); }); });
    function stop() { if (timer) { clearInterval(timer); timer = null; } play.textContent = "▶ Play the years"; }
    play.addEventListener("click", function () {
      if (timer) { stop(); return; }
      year = 0; draw(); play.textContent = "■ Stop";
      timer = setInterval(function () { year++; draw(); if (year >= ts.get()) stop(); }, 650);
    });
    function level(w, pts) { w.style.setProperty("--h", Math.max(2, Math.min(H - 4, pts * PX)) + "px"); $(".top-label", w).textContent = f1(pts); }
    function draw() {
      var T0 = ts.get(), m = tubModel(T0, on(ero), on(mv)), y = year === null ? T0 : year;
      var Ly = 20; for (var t = 0; t < y; t++) Ly = on(mv) ? Ly * (1 - m.e) + 2 : Ly * (1 - m.e);
      var Ay = 0; for (t = 0; t < y; t++) Ay = Ay * (1 - m.e) + m.a;
      level(wL, Ly); level(wA, Ay);
      fL.textContent = "tap: R$ 2 m a year"; fA.textContent = "tap: R$ " + f1(m.s) + " m a year";
      var extra = Math.round((m.total / 20 - 1) * 100);
      $("#tb-table").innerHTML = "<tr><th></th><th>The leader</th><th>Atlas</th></tr>" +
        "<tr><td>Years of building</td><td>10 (done)</td><td>" + T0 + "</td></tr>" +
        "<tr><td>Spending a year</td><td>R$ 2 m</td><td>R$ " + f1(m.s) + " m</td></tr>" +
        "<tr><td>Total spending</td><td>R$ 20 m</td><td class='hl'>R$ " + f1(m.total) + " m</td></tr>" +
        "<tr><td>Stock at year " + (year === null ? T0 : y) + "</td><td>" + f1(Ly) + "</td><td>" + f1(Ay) + "</td></tr>";
      var msg;
      if (T0 >= 10 && !on(ero) && !on(mv)) msg = "Take as long as the leader did, and it costs the same: <b>R$ 20 million</b>. But you spend ten years behind, while the leader earns its rent.";
      else msg = "To catch up in <b>" + T0 + " year" + (T0 > 1 ? "s" : "") + "</b> Atlas spends <b>R$ " + f1(m.total) + " million</b>, " + (extra >= 0 ? "<b>" + extra + "% more</b> than" : "less than") + " the leader's R$ 20 million, for the same reputation. Every year saved costs more: <b>time compression diseconomies</b>.";
      if (on(ero) && on(mv)) msg += " With leaks, the leader's R$ 2 m a year just holds its stock at 20, while what Atlas pours in early drains away before the finish: catching up costs more.";
      else if (on(ero)) msg += " Here the leader has <b>stopped</b> investing, so its stock leaks and the target shrinks. Leaders cannot afford to stop: switch on \"the leader keeps investing\".";
      else if (on(mv)) msg += " And the leader did not stand still: the target moved.";
      setRead("#tb-read", msg, extra > 40 ? "bad" : "");
    }
    ts.refresh(); D.fit();
  })();
  WORKING.tub = function () {
    var T0 = +($("#tb-t") || { value: 2 }).value, m = tubModel(T0, on($("#tb-ero")), on($("#tb-move")));
    return "<p><b>Rule (time compression diseconomies):</b> in any one year the first R$ 2 million adds one point per million; each extra million adds only half a point. So adding <i>a</i> points a year costs <i>s</i> = 2 + 2 × (<i>a</i> − 2) when <i>a</i> &gt; 2.</p>" +
      "<p><b>Target:</b> the leader's stock after " + T0 + " years = " + f1(m.target) + " points" + (m.e ? " (with 10% leaking a year" + (on($("#tb-move")) ? ", while it keeps adding 2" : "") + ")" : on($("#tb-move")) ? " (20 + 2 a year)" : "") + ".</p>" +
      "<p><b>Points needed a year:</b> " + (m.e ? "<i>a</i> × (1 − 0.9<sup>" + T0 + "</sup>) ÷ 0.1 = " + f1(m.target) + ", so <i>a</i> = " + num(m.a, 2) : f1(m.target) + " ÷ " + T0 + " = " + num(m.a, 2)) + ".</p>" +
      "<p><b>Spending a year:</b> " + (m.a <= 2 ? num(m.a, 2) : "2 + 2 × (" + num(m.a, 2) + " − 2) = " + num(m.s, 2)) + " million. <b>Total:</b> " + num(m.s, 2) + " × " + T0 + " = <b>R$ " + num(m.total, 1) + " million</b>.</p>" +
      "<p>Book table (no leaks, leader still): 10 years 20 · 5 years 30 · 4 years 32 · 2 years 36 · 1 year 38.</p>";
  };

  /* ===== 07 · COPY THE RECIPE ===== */
  function recipeScore(s, w, t, v) { return 10 + 2 * s + 0.25 * w * s + (3 * t - 0.25 * t * t) + (t >= 5 ? 1.5 * v : -0.5 * v); }
  (function () {
    var svg = $("#rc-svg"); if (!svg) return;
    var sl = ["rc-s", "rc-w", "rc-t", "rc-v"].map(function (id) { var s = SB.slider(id); s.refresh(); return s; }), tries = [], shown = false, MAX = 6;
    var bake = $("#rc-bake");
    bake.addEventListener("click", function () {
      if (tries.length >= MAX) return;
      var x = sl.map(function (s) { return s.get(); });
      tries.push({ x: x, sc: recipeScore(x[0], x[1], x[2], x[3]) }); draw();
    });
    $("#rc-reveal").addEventListener("click", function () { shown = true; draw(); });
    $("#rc-reset").addEventListener("click", function () { tries = []; shown = false; draw(); });
    function Y(v) { return 210 - v * 1.9; }
    function draw() {
      clear(svg);
      L(svg, 40, 210, 500, 210, C.ink, 1.5); L(svg, 40, 210, 40, 20, C.ink, 1.5);
      [0, 25, 50, 75, 100].forEach(function (t) { T(svg, 34, Y(t) + 4, t, { anchor: "end", size: 11.5, fill: C.muted }); });
      L(svg, 40, Y(93), 500, Y(93), C.olive, 2, "6 4"); T(svg, 500, Y(93) - 6, "the leader: 93", { anchor: "end", size: 13, bold: true, fill: C.olive });
      if (shown) { L(svg, 40, Y(79), 500, Y(79), C.terra, 1.8, "3 3"); T(svg, 500, Y(79) + 16, "best possible copy: 79", { anchor: "end", size: 12.5, bold: true, fill: C.terra }); }
      for (var i = 0; i < MAX; i++) {
        var x = 60 + i * 72, tr = tries[i];
        if (tr) { R(svg, x, Y(tr.sc), 52, 210 - Y(tr.sc), C.water, { op: 0.9 }); T(svg, x + 26, Y(tr.sc) - 6, Math.round(tr.sc), { anchor: "middle", size: 13, bold: true }); T(svg, x + 26, 226, tr.x.join("·"), { anchor: "middle", size: 10.5, fill: C.muted }); }
        else R(svg, x, 150, 52, 60, "none", { stroke: C.rule, dash: "4 3" });
        T(svg, x + 26, 242, "batch " + (i + 1), { anchor: "middle", size: 11, fill: C.muted });
      }
      bake.disabled = tries.length >= MAX;
      bake.textContent = tries.length >= MAX ? "R$ 120 million spent" : "Make a trial batch (R$ 20 million)";
      var best = tries.reduce(function (a, b) { return Math.max(a, b.sc); }, 0);
      if (shown) setRead("#rc-read", "<b>The leader's recipe:</b> steel 10, winding 10, testing 6, varnish 10 = <b>79</b> from the four sliders. The other <b>14 points</b> come from how its teams work together, which is <b>not on any slider</b>. And the sliders interact: precise winding pays only with good steel; good varnish pays only with enough testing; testing past 6 hours wastes time. <b>Causal ambiguity</b> and <b>social complexity</b>: a perfect copy of everything visible still falls short.", "bad");
      else if (!tries.length) setRead("#rc-read", "Set the four sliders and make a batch. You see only the <b>score</b>, as a rival sees only the leader's motors. You can afford <b>six</b> batches.");
      else setRead("#rc-read", "Best so far: <b>" + Math.round(best) + "</b>, gap " + Math.round(93 - best) + ". " + (tries.length < MAX ? (MAX - tries.length) + " batch" + (MAX - tries.length > 1 ? "es" : "") + " left. Which slider do you think matters most?" : "Budget for trials gone. Ready to see the leader's recipe?"), "");
    }
    draw();
  })();
  WORKING.recipe = function () {
    return "<p><b>Play the game before opening this.</b></p><p>Quality = 10 + 2 × steel + 0.25 × winding × steel + (3 × testing − 0.25 × testing²) + (testing ≥ 5 ? 1.5 × varnish : −0.5 × varnish).</p>" +
      "<p>Best visible copy: steel 10, winding 10, testing 6, varnish 10 → 10 + 20 + 25 + 9 + 15 = <b>79</b>. The leader adds 14 points from how its teams coordinate: 93.</p>" +
      "<p>Three things make copying hard even with unlimited trials: <b>interactions</b> (winding × steel; varnish only with testing), a <b>peak</b> (more testing is not always better) and a <b>hidden factor</b> no slider controls. Reed and DeFillippi (1990): complexity, tacitness, specificity.</p>";
  };

  /* ===== 08 · ESTRELA: A MANUAL OR PEOPLE? ===== */
  function bakery(y, leak) {
    var A = 540 * y - 50, B = 945 * y - 600, riv = leak ? Math.max(0, y - 1) * 600 : 0;
    return { A: A, B: B, riv: riv };
  }
  (function () {
    var svg = $("#bk-svg"); if (!svg) return;
    var ys = SB.slider("bk-y", draw), leak = $("#bk-leak");
    leak.addEventListener("click", function () { toggle(leak); draw(); });
    function X(y) { return 70 + y * 88; } function Y(v) { return 270 - (v + 800) * 0.042; }
    function draw() {
      clear(svg);
      var yy = ys.get(), m = bakery(yy, on(leak));
      L(svg, 70, Y(0), 520, Y(0), C.ink, 1.5); L(svg, 70, 280, 70, 20, C.ink, 1.5);
      [-500, 0, 1000, 2000, 3000, 4000].forEach(function (t) { T(svg, 64, Y(t) + 4, num(t), { anchor: "end", size: 11.5, fill: C.muted }); L(svg, 66, Y(t), 70, Y(t), C.ink); });
      for (var k = 1; k <= 5; k++) T(svg, X(k), Y(0) + 18, "year " + k, { anchor: "middle", size: 11.5, fill: k <= yy ? C.ink2 : C.rule });
      T(svg, 76, 22, "cumulative net gain, R$ thousand", { size: 12, fill: C.muted });
      function line(fn, col, dash, lab, dy) {
        var d = "M" + X(0) + "," + Y(fn(0)); for (var k = 1; k <= yy; k++) d += " L" + X(k) + "," + Y(fn(k));
        P(svg, d, col, 3, { dash: dash });
        for (k = 1; k <= yy; k++) Ci(svg, X(k), Y(fn(k)), 4, col);
        T(svg, X(yy) + 8, Y(fn(yy)) + (dy || 4), lab, { size: 13, bold: true, fill: col });
      }
      line(function (k) { return k ? 540 * k - 50 : -50; }, C.mustard, null, "A · manual", 4);
      line(function (k) { return k ? 945 * k - 600 : -600; }, C.olive, null, "B · people", -4);
      if (on(leak)) line(function (k) { return Math.max(0, k - 1) * 600; }, C.terra, "6 4", "the rival", 14);
      $("#bk-table").innerHTML = "<tr><th>After " + yy + " year" + (yy > 1 ? "s" : "") + "</th><th>A · manual</th><th>B · people</th></tr><tr><td>Net gain for Estrela</td><td" + (m.A > m.B ? " class='hl'" : "") + ">R$ " + num(m.A) + " k</td><td" + (m.B >= m.A ? " class='hl'" : "") + ">R$ " + num(m.B) + " k</td></tr>" + (on(leak) ? "<tr><td>Gain for the rival</td><td>R$ " + num(m.riv) + " k</td><td>≈ 0</td></tr>" : "");
      var msg = yy === 1 ? "In year 1 the manual wins: <b>R$ 490 thousand</b> against R$ 345 thousand. Cheap, fast, and it captures only the <b>explicit</b> part." : "From year 2, moving people pays almost twice as much a year: know-how that is <b>tacit</b> spreads by working together.";
      if (on(leak)) msg += " And the manual can walk out of the door: one manager hands the rival <b>R$ " + num(m.riv) + " thousand</b> of Estrela's know-how. Codifying helps <b>replication</b> and <b>imitation</b> alike.";
      setRead("#bk-read", msg, on(leak) ? "bad" : "");
    }
    ys.refresh();
  })();
  WORKING.bakery = function () {
    var y = +($("#bk-y") || { value: 3 }).value, m = bakery(y, on($("#bk-leak")));
    return "<p>Gap: 12% − 7% = 5 points on R$ 3 million of sales = R$ 150 thousand a year per store, nine stores.</p>" +
      "<p><b>A · manual:</b> closes 40% → R$ 60 k per store × 9 = R$ 540 k a year; cost R$ 50 k once. After " + y + " years: 540 × " + y + " − 50 = <b>R$ " + num(m.A) + " k</b>.</p>" +
      "<p><b>B · people:</b> closes 70% → R$ 105 k × 9 = R$ 945 k a year; cost R$ 600 k. After " + y + " years: 945 × " + y + " − 600 = <b>R$ " + num(m.B) + " k</b>.</p>" +
      "<p><b>The leak (assumed):</b> a manager leaves at the end of year 1 with the manual; a rival with ten similar stores closes 40% of the same gap: R$ 60 k × 10 = R$ 600 k a year from year 2" + (on($("#bk-leak")) ? ": R$ " + num(m.riv) + " k so far" : "") + ".</p>";
  };

  /* ===== 09 · THE VRIO PATH (Bom Dia) ===== */
  (function () {
    var svg = $("#vr-svg"); if (!svg) return;
    var RES = [
      { n: "Inventory software from a national vendor", a: [1, 0], out: 1, why: "Valuable, but <b>every rival can buy it</b>: parity. It is a condition for competing, not a source of advantage." },
      { n: "Leases on the best corner of the main square, in 18 towns", a: [1, 1, 1, 1], out: 4, why: "Valuable, few, and impossible to copy while the leases last: there is one main square per town. Sustained <b>as long as the leases</b>, and landlords who see the value will raise the rent (mobility, 8.2)." },
      { n: "Pharmacists who have known customers and doctors for decades", a: [1, 1, 1, 0], out: 3, why: "Decades of trust: <b>social complexity</b>, hard to copy. But they are paid on volume and have no time to advise: the organisation does not use them. <b>Unexploited</b>, and the most promising resource of all." },
      { n: "A home-delivery app built last year by a local agency", a: [1, 1, 0], out: 2, why: "New in these towns, so valuable and rare, but any rival can commission one: a <b>temporary</b> advantage. The one managers talk about most." },
      { n: "A 1990s store layout: medicines behind the counter, little room for cosmetics", a: [0], out: 0, why: "Not valuable: customers who want cosmetics, where margins are high, go elsewhere. A resource with no value is a <b>weakness</b>." }
    ];
    var QX = [70, 190, 310, 430], QY = 90, QL = ["Valuable?", "Rare?", "Costly to imitate?", "Organised?"], QK = ["V", "R", "I", "O"];
    var OUT = [["Disadvantage", C.terra], ["Parity", C.grey], ["Temporary advantage", C.mustard], ["Unexploited advantage", C.accent], ["Sustained advantage", C.olive]];
    var mk = null, tok = null, sel = -1, anim = null;
    function base() {
      clear(svg); mk = arrowDefs(svg, "vr-ar", C.ink2);
      L(svg, 10, QY, QX[0] - 34, QY, C.ink2, 1.8, null, { end: mk });
      QX.forEach(function (x, i) {
        P(svg, "M" + x + "," + (QY - 32) + " L" + (x + 34) + "," + QY + " L" + x + "," + (QY + 32) + " L" + (x - 34) + "," + QY + " Z", C.ink, 1.8, { fill: "#fff" });
        T(svg, x, QY + 7, QK[i], { anchor: "middle", size: 22, bold: true, fill: C.accent });
        T(svg, x, QY - 42, QL[i], { anchor: "middle", size: 14, bold: true, fill: C.ink2 });
        var nx = i < 3 ? QX[i + 1] - 36 : 472; L(svg, x + 36, QY, nx, QY, C.ink2, 1.8, null, { end: mk }); T(svg, (x + nx) / 2, QY - 6, "yes", { anchor: "middle", size: 11.5, fill: C.olive });
        L(svg, x, QY + 34, x, 212, C.ink2, 1.8, null, { end: mk }); T(svg, x + 6, 172, "no", { size: 11.5, fill: C.terra });
      });
      OUT.forEach(function (o, i) {
        var x = i < 4 ? QX[i] - 56 : 474, y = i < 4 ? 216 : QY - 34, w = i < 4 ? 112 : 104, h = i < 4 ? 58 : 68;
        var r = R(svg, x, y, w, h, "#fff", { stroke: o[1], rx: 10, sw: 2 }); r.setAttribute("data-o", i);
        var words = o[0].split(" ");
        T(svg, x + w / 2, y + h / 2 + (words.length > 1 ? -3 : 5), words[0], { anchor: "middle", size: 15, bold: true, fill: o[1] });
        if (words[1]) T(svg, x + w / 2, y + h / 2 + 15, words[1], { anchor: "middle", size: 15, bold: true, fill: o[1] });
      });
      T(svg, 290, 306, "\"Organised\" applies all along: poor organisation loses part of the benefit at every level.", { anchor: "middle", size: 13, fill: C.muted, italic: true });
      tok = Ci(svg, 10, QY, 10, C.water, { stroke: "#fff", sw: 2 });
    }
    function path(r) {
      var p = [[10, QY]], i;
      for (i = 0; i < r.a.length; i++) { p.push([QX[i], QY]); if (!r.a[i]) { p.push([QX[i], 244]); return p; } }
      p.push([526, QY]); return p;
    }
    function go(k) {
      sel = k; base(); var r = RES[k], pts = path(r), seg = 0, f = 0;
      $$(".vr-res button").forEach(function (b, i) { b.setAttribute("aria-pressed", i === k ? "true" : "false"); });
      setRead("#vr-read", "<b>" + QK.slice(0, r.a.length).map(function (q, i) { return q + (r.a[i] ? " ✓" : " ✗"); }).join(" · ") + "</b> → " + OUT[r.out][0] + ". " + r.why, r.out === 4 ? "good" : r.out === 0 ? "bad" : "");
      if (anim) clearInterval(anim);
      anim = setInterval(function () {
        f += 0.12; if (f >= 1) { f = 0; seg++; }
        if (seg >= pts.length - 1) { clearInterval(anim); anim = null; var b = svg.querySelector('[data-o="' + r.out + '"]'); if (b) { b.setAttribute("fill", OUT[r.out][1]); b.setAttribute("fill-opacity", "0.22"); } tok.setAttribute("cx", pts[pts.length - 1][0]); tok.setAttribute("cy", pts[pts.length - 1][1]); return; }
        var a = pts[seg], c = pts[seg + 1]; tok.setAttribute("cx", a[0] + (c[0] - a[0]) * f); tok.setAttribute("cy", a[1] + (c[1] - a[1]) * f);
      }, 30);
    }
    $("#vr-res").innerHTML = RES.map(function (r, i) { return '<button type="button" class="vr-btn" aria-pressed="false"><span class="k">' + (i + 1) + "</span>" + r.n + "</button>"; }).join("");
    $$(".vr-res button").forEach(function (b, i) { b.addEventListener("click", function () { go(i); }); });
    base();
    setRead("#vr-read", "Each of your five attempts failed one of these questions. Click a resource to send it down the path.");
  })();

  /* ===== 10 · THE COURT (docket kept in this browser) ===== */
  var EXH = [
    { n: "Thirty years of patient histories", d: "No rival has them. Doctors could see a patient's results over decades; new services could be built on them.", p: "Are they organised to be used? Do patients consent? Would a giant with an app build its own history in five years?" },
    { n: "Nurses who collect samples in nursing homes and rural towns", d: "Built over years, trusted by families and care homes; the giants' app does not reach these places.", p: "Is home collection by app a substitute? How many patients does this really serve, compared with the busy units?" },
    { n: "Trust of doctors and patients", d: "Thirty years of results that doctors rely on: history and social complexity.", p: "How do we measure it? Do rival laboratories score lower? Is trust in results now a qualifier every laboratory meets?" },
    { n: "Units near the main clinics and hospitals", d: "The best sites were taken early, when the cities were smaller: unique history.", p: "The giants are opening next door to the busiest units. Is the location rare, or just first?" },
    { n: "A central laboratory with recent equipment", d: "Fast, modern, reliable results.", p: "Bought from the same suppliers as the giants, who have more of it. Who cannot buy this?" },
    { n: "Qualified staff", d: "Experienced biochemists and technicians.", p: "Compared with whom? Can the giants hire them at a little more pay?" }
  ];
  var OUTN = ["Disadvantage", "Parity", "Temporary advantage", "Unexploited advantage", "Sustained advantage"];
  function vrioOut(a) {
    if (a[0] === 0) return 0; if (a[0] !== 1) return -1;
    if (a[1] === 0) return 1; if (a[1] !== 1) return -1;
    if (a[2] === 0) return 2; if (a[2] !== 1) return -1;
    if (a[3] === 0) return 3; if (a[3] === 1) return 4; return -1;
  }
  function courtGet() { var v = SB.store.get("court"); return v && v.length === 6 ? v : EXH.map(function () { return [null, null, null, null]; }); }
  var courtHooks = [];
  (function () {
    var board = $("#ct-board"); if (!board) return;
    var v = courtGet(), sel = 0;
    function save() { SB.store.set("court", v); courtHooks.forEach(function (f) { f(); }); }
    function draw() {
      board.innerHTML = '<div class="ct-row ct-hd"><span>Exhibit</span><span>V</span><span>R</span><span>I</span><span>O</span><span>Verdict</span></div>' + EXH.map(function (e, i) {
        var o = vrioOut(v[i]);
        return '<div class="ct-row' + (i === sel ? " sel" : "") + '" data-i="' + i + '"><button type="button" class="ct-n">' + (i + 1) + ". " + e.n + "</button>" +
          v[i].map(function (x, q) { return '<button type="button" class="ct-q ' + (x === 1 ? "y" : x === 0 ? "n" : "") + '" data-q="' + q + '" aria-label="' + "VRIO"[q] + '">' + (x === 1 ? "yes" : x === 0 ? "no" : "·") + "</button>"; }).join("") +
          '<span class="ct-v o' + o + '">' + (o < 0 ? "…" : OUTN[o]) + "</span></div>";
      }).join("");
      $$(".ct-row[data-i]", board).forEach(function (row) {
        var i = +row.dataset.i;
        $(".ct-n", row).addEventListener("click", function () { sel = i; draw(); });
        $$(".ct-q", row).forEach(function (b) { b.addEventListener("click", function () { var q = +b.dataset.q, x = v[i][q]; v[i][q] = x === null ? 1 : x === 1 ? 0 : null; sel = i; save(); draw(); }); });
      });
      var e = EXH[sel];
      $("#ct-panel").innerHTML = "<h4>Exhibit " + (sel + 1) + " · " + e.n + "</h4><p><b>The defence might say:</b> " + e.d + "</p><p><b>The prosecution might ask:</b> " + e.p + "</p>";
      var done = v.filter(function (a) { return vrioOut(a) >= 0; }).length, sus = v.filter(function (a) { return vrioOut(a) === 4; }).length;
      setRead("#ct-read", done ? "<b>" + done + " of 6</b> verdicts in. Sustained advantage: <b>" + sus + "</b>. Click V, R, I, O to record the jury's vote: yes, no, or not yet. The path stops at the first no." : "Click an exhibit to see its brief. Record each jury vote by clicking V, R, I and O: yes, then no, then clear.");
    }
    $("#ct-reset").addEventListener("click", function () { v = EXH.map(function () { return [null, null, null, null]; }); save(); draw(); });
    draw();
    window.addEventListener("hashchange", function () { v = courtGet(); draw(); });
  })();
  (function () {
    var mini = $("#ct-mini"); if (!mini) return;
    function draw() {
      var v = courtGet();
      mini.innerHTML = "<h4>The court's verdicts</h4>" + EXH.map(function (e, i) { var o = vrioOut(v[i]); return '<div class="ct-mrow"><span>' + (i + 1) + ". " + e.n + '</span><b class="ct-v o' + o + '">' + (o < 0 ? "no verdict" : OUTN[o]) + "</b></div>"; }).join("");
    }
    courtHooks.push(draw); draw();
    window.addEventListener("hashchange", draw);
  })();

  /* ===== 11 · CAMPO BOM'S ROOTS ===== */
  (function () {
    var svg = $("#tr-svg"); if (!svg) return;
    var CAND = [
      { k: "A", n: "A traditional recipe for queijo minas", t: ["✗ one product", "✓", "± rivals have similar"], core: false, lab: "a product feature" },
      { k: "B", n: "Ties with 600 small dairy farmers, with support and testing", t: ["± dairy only", "✓ fresh, consistent milk", "✓ years of trust"], core: false, lab: "strong, but narrow" },
      { k: "C", n: "Chilled delivery to thousands of small shops, several times a week", t: ["✓ any chilled product", "✓ always fresh, always there", "✓ routes, density, routines"], core: true, lab: "core competence" },
      { k: "D", n: "A modern accounting system", t: ["✓", "✗ customers never see it", "✗ anyone can buy it"], core: false, lab: "not core" }
    ];
    var done = {};
    var box = $("#tr-cands");
    box.innerHTML = CAND.map(function (c, i) { return '<button type="button" class="tr-c" data-i="' + i + '"><span class="k">' + c.k + "</span><span class=\"t\">" + c.n + '</span><span class="tests"></span></button>'; }).join("");
    $$(".tr-c", box).forEach(function (b) { b.addEventListener("click", function () { var i = +b.dataset.i; done[i] = true; var c = CAND[i]; $(".tests", b).innerHTML = c.t.map(function (x) { return "<i>" + x + "</i>"; }).join(""); b.classList.add(c.core ? "core" : "fail"); draw(i); }); });
    function draw(last) {
      clear(svg);
      var grown = !!done[2], G = 200;
      R(svg, 0, G, 560, 140, "#efe6d2");
      L(svg, 0, G, 560, G, C.muted, 1.5);
      T(svg, 8, G + 18, "underground: competences", { size: 11.5, fill: C.muted, italic: true });
      T(svg, 8, 20, grown ? "Campo Bom as a tree" : "Find the root first", { size: 13, bold: true, fill: C.ink2 });
      var op = grown ? 1 : 0.15, dash = grown ? null : "5 4";
      // roots
      [["Chilled distribution to small shops", 280, 300, C.olive], ["Ties with small farmers", 150, 262, C.mustard], ["Quality testing", 420, 262, C.mustard]].forEach(function (r) {
        P(svg, "M280," + G + " Q" + ((280 + r[1]) / 2) + "," + (G + 20) + " " + r[1] + "," + (r[2] - 12), C.deep, r[3] === C.olive ? 5 : 3, { op: op, dash: dash });
        if (grown) T(svg, r[1], r[2] + 4, r[0], { anchor: "middle", size: 12, bold: true, fill: r[3] === C.olive ? C.olive : C.deep });
      });
      // trunk
      P(svg, "M270," + G + " L272,140 L288,140 L290," + G + " Z", C.deep, 1.5, { fill: grown ? "#8a6a3e" : "none", op: op, dash: dash });
      if (grown) T(svg, 300, 170, "core product: a daily chilled-delivery network", { size: 12, fill: C.ink2, bold: true });
      // branches and leaves
      [["Dairy", 140, 100, ["milk", "cheese", "yoghurt"]], ["Juices & desserts", 280, 74, ["juices", "desserts"]], ["Contract distribution", 420, 100, ["other firms' chilled goods"]]].forEach(function (b, i) {
        P(svg, "M280,140 Q" + ((280 + b[1]) / 2) + ",122 " + b[1] + "," + (b[2] + 14), C.deep, 3.5, { op: op, dash: dash });
        Ci(svg, b[1], b[2], 34, grown ? C.oliveSoft : "none", { stroke: C.olive, op: op, dash: dash });
        if (grown) { T(svg, b[1], b[2] - 2, b[0], { anchor: "middle", size: 11.5, bold: true, fill: C.olive }); T(svg, b[1], b[2] + 13, b[3].join(", "), { anchor: "middle", size: 10, fill: C.ink2 }); }
      });
      // tested candidates that failed
      var fails = CAND.map(function (c, i) { return [c, i]; }).filter(function (x) { return done[x[1]] && !x[0].core; });
      fails.forEach(function (x, j) { T(svg, 552, 20 + j * 16, x[0].k + ": " + x[0].lab, { anchor: "end", size: 11.5, fill: C.terra, bold: true }); });
      var c = last === undefined ? null : CAND[last];
      if (!c) setRead("#tr-read", "Click a candidate to run the three tests. Before you click: which one would you bet on?");
      else if (c.core) setRead("#tr-read", "<b>C passes all three.</b> The competence is <b>getting chilled products into small shops, reliably and cheaply</b>: a root for juices, desserts, even other firms' goods. The risk: it needs small shops to stay important (Unit 7).", "good");
      else setRead("#tr-read", "<b>" + c.k + "</b> fails: " + c.lab + ". " + (c.k === "B" ? "Hard to imitate and valuable, but it opens only dairy markets." : c.k === "A" ? "Valuable in one product, not a root for many." : "Useful, invisible to customers, and for sale to anyone."), "");
    }
    draw();
  })();

  /* ===== 12 · A CAPABILITY FOR CHANGE, OR IMPROVISE? ===== */
  function nLab(n) { return n === 0.25 ? "0.25 (one every 4 years)" : n === 0.5 ? "0.5 (one every 2 years)" : String(+n.toFixed(2)); }
  function dynModel(n, p) { var per = p * 5 - 0.5, cap = per * n - 1.2, imp = 1.0 * n, be = 1.2 / (per - 1.0); return { per: per, cap: cap, imp: imp, be: be }; }
  (function () {
    var svg = $("#dy-svg"); if (!svg) return;
    var nsl = SB.slider("dy-n", draw), psl = SB.slider("dy-p", draw);
    function N() { return nsl.get() / 4; }
    function X(n) { return 70 + n * 150; } function Y(v) { return 250 - (v + 1.5) * 18; }
    function draw() {
      clear(svg);
      var n = N(), p = psl.get() / 100, m = dynModel(n, p);
      $("output[for=dy-n]").textContent = nLab(n);
      L(svg, 70, Y(0), 530, Y(0), C.ink, 1.5); L(svg, 70, 280, 70, 20, C.ink, 1.5);
      [0, 2, 4, 6, 8, 10].forEach(function (t) { T(svg, 64, Y(t) + 4, t, { anchor: "end", size: 11.5, fill: C.muted }); L(svg, 66, Y(t), 70, Y(t), C.ink); });
      [0.5, 1, 1.5, 2, 2.5, 3].forEach(function (t) { L(svg, X(t), Y(0) - 3, X(t), Y(0) + 3, C.ink); T(svg, X(t), 268, t, { anchor: "middle", size: 11.5, fill: C.muted }); });
      T(svg, 530, 286, "redesigns needed per year →", { anchor: "end", size: 12, fill: C.muted });
      T(svg, 76, 22, "expected value a year, R$ million", { size: 12, fill: C.muted });
      var yTop = function (v) { return Math.max(20, Y(v)); };
      P(svg, "M" + X(0) + "," + Y(-1.2) + " L" + X(3) + "," + yTop(m.per * 3 - 1.2), C.olive, 3);
      P(svg, "M" + X(0) + "," + Y(0) + " L" + X(3) + "," + Y(3), C.mustard, 3);
      T(svg, X(3) - 4, yTop(m.per * 3 - 1.2) + (m.per * 3 - 1.2 > 9.5 ? 16 : -8), "dynamic capability", { anchor: "end", size: 13, bold: true, fill: C.olive });
      T(svg, X(3) - 4, Y(3) + 18, "improvise", { anchor: "end", size: 13, bold: true, fill: C.accent });
      if (m.be > 0 && m.be < 3) { L(svg, X(m.be), Y(m.be), X(m.be), 256, C.ink2, 1.5, "4 3"); Ci(svg, X(m.be), Y(m.be), 6, "#fff", { stroke: C.ink, sw: 2 }); T(svg, X(m.be) + 8, 252, "break-even " + num(m.be, 2), { size: 12.5, bold: true, fill: C.ink }); }
      L(svg, X(n), 30, X(n), 270, C.terra, 1.5, "2 3");
      Ci(svg, X(n), Y(m.cap), 6, C.olive, { stroke: "#fff", sw: 2 }); Ci(svg, X(n), Y(m.imp), 6, C.mustard, { stroke: "#fff", sw: 2 });
      var better = m.cap > m.imp;
      setRead("#dy-read", "At <b>" + nLab(n) + "</b> redesigns a year: the team gives <b>R$ " + num(m.cap, 2) + " m</b>, improvising <b>R$ " + num(m.imp, 2) + " m</b>. " + (better ? "Keep the dynamic capability: change comes often enough to use it." : "Improvise: a permanent team would sit idle between changes.") + " Break-even: about <b>" + num(m.be, 2) + "</b> redesigns a year.", better ? "good" : "");
    }
    nsl.refresh();
  })();
  WORKING.dyn = function () {
    var n = +($("#dy-n") || { value: 2 }).value / 4, p = +($("#dy-p") || { value: 80 }).value / 100, m = dynModel(n, p);
    return "<p><b>With the team:</b> each redesign = " + num(p, 2) + " × 5 − 0.5 = R$ " + num(m.per, 2) + " m; a year = " + num(m.per, 2) + " × n − 1.2.</p>" +
      "<p><b>Improvising:</b> each redesign = 0.5 × 5 − 1.5 = R$ 1.0 m; a year = 1.0 × n.</p>" +
      "<p><b>Break-even:</b> " + num(m.per, 2) + " n − 1.2 = n → n = 1.2 ÷ " + num(m.per - 1, 2) + " = <b>" + num(m.be, 2) + "</b>.</p>" +
      "<p>At n = " + num(n, 2) + ": team " + num(m.cap, 2) + ", improvising " + num(m.imp, 2) + ". The book's question: two redesigns a year with 60% success gives 2.5 × 2 − 1.2 = 3.8 against 2.0, still worth it.</p>";
  };

  /* ===== 13 · WHAT 0.22 LOOKS LIKE ===== */
  (function () {
    var svg = $("#cl-svg"); if (!svg) return;
    var seed = 7; function rnd() { seed = (seed * 16807) % 2147483647; return (seed - 1) / 2147483646; }
    function gauss() { var u = rnd() || 1e-9, v = rnd(); return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * v); }
    var PTS = []; for (var i = 0; i < 150; i++) PTS.push([gauss(), gauss()]);
    var mx = PTS.reduce(function (a, p) { return a + p[0]; }, 0) / 150; PTS.forEach(function (p) { p[0] -= mx; });
    var rs = SB.slider("cl-r", draw), top = $("#cl-top");
    top.addEventListener("click", function () { toggle(top); draw(); });
    $$("#s-cloud .chip[data-r]").forEach(function (b) { b.addEventListener("click", function () { rs.set(+b.dataset.r); }); });
    function X(v) { return 290 + v * 72; } function Y(v) { return 160 - v * 46; }
    function draw() {
      clear(svg);
      var r = rs.get() / 100;
      $("output[for=cl-r]").textContent = num(r, 2);
      L(svg, 60, 300, 530, 300, C.ink, 1.5); L(svg, 60, 300, 60, 16, C.ink, 1.5);
      T(svg, 530, 316, "strength of strategic resources →", { anchor: "end", size: 12, fill: C.muted });
      T(svg, 52, 20, "performance →", { anchor: "end", size: 12, fill: C.muted, transform: "rotate(-90 52 20)" });
      var Q = PTS.map(function (p) { return [p[0], r * p[0] + Math.sqrt(1 - r * r) * p[1]]; });
      var order = Q.map(function (q, i) { return i; }).sort(function (a, b) { return Q[b][1] - Q[a][1]; }), best = {}; order.slice(0, 10).forEach(function (i) { best[i] = 1; });
      Q.forEach(function (q, i) {
        var x = Math.max(66, Math.min(524, X(q[0]))), y = Math.max(20, Math.min(294, Y(q[1])));
        Ci(svg, x, y, on(top) && best[i] ? 6.5 : 4.5, on(top) ? (best[i] ? C.terra : C.rule) : C.water, { stroke: "#fff", sw: 1, op: on(top) && !best[i] ? 0.8 : 0.9 });
      });
      L(svg, X(-3), Y(-3 * r), X(3), Y(3 * r), C.olive, 2.5);
      var hiRes = Q.filter(function (q) { return q[0] > 0; }).length, topHi = order.slice(0, 10).filter(function (i) { return Q[i][0] > 0; }).length;
      var msg = "r = <b>" + num(r, 2) + "</b>: resources explain about <b>" + Math.round(r * r * 100) + "%</b> of the differences in performance (r²). ";
      if (Math.abs(r - 0.22) < 0.005) msg += "A real relationship, and a loose one: many firms with strong resources do badly, and many with weak ones do well.";
      else if (Math.abs(r - 0.29) < 0.005) msg += "When resources really meet the theory's conditions, and performance is measured before employees take their share, the link is stronger. Still far from everything.";
      else msg += r > 0.6 ? "This tight cloud is what many case studies make advantage look like. The evidence is much looser." : "";
      if (on(top)) msg += " <b>Study only the ten best:</b> " + topHi + " of them have above-average resources, so it looks like a rule. But of the " + hiRes + " firms with above-average resources, only " + topHi + " are in the top ten. Winners alone mislead (6.6).";
      setRead("#cl-read", msg, on(top) ? "bad" : "");
    }
    rs.refresh();
  })();

  /* ===== 14 · TOWS FOR CAFÉ ALTO ===== */
  (function () {
    var grid = $("#tw-grid"); if (!grid) return;
    var IN = [["S1", "Ties with 120 specialty farms, traceable batches"], ["S2", "Roasting that wins regional awards"], ["S3", "Brand known by 70% of local buyers"], ["W1", "Online sales below 3%"], ["W2", "Three chains = 60% of sales"], ["W3", "Absent from large cities"]];
    var OUTS = [["O1", "Specialty coffee growing in big cities"], ["O2", "Home subscription services"], ["O3", "Demand abroad for traceable coffee"], ["T1", "Global capsule brands"], ["T2", "Supermarkets' own labels"], ["T3", "Volatile green-coffee prices"]];
    var OPT = [
      [["S1", "S2"], ["O1", "O2"], "SO", "A home subscription that tells each customer which farm their coffee came from, for large cities."],
      [["S1", "S2"], ["O3"], "SO", "Export batches of traceable specialty coffee."],
      [["S1"], ["T3"], "ST", "Long-term contracts with partner farms, to secure supply and soften price swings."],
      [["S2", "S3"], ["T1"], "ST", "A premium range positioned against capsules."],
      [["W1", "W3"], ["O1"], "WO", "Sell through online marketplaces and specialty cafés in the state capital."],
      [["W1"], ["O2"], "WO", "Partner with an existing subscription platform."],
      [["W2"], ["T2"], "WT", "Reduce dependence on the three supermarket chains; or supply their premium own labels on contract."]
    ];
    var si = null, so = null;
    $("#tw-in").innerHTML = IN.map(function (x) { return '<button type="button" class="chip tw-c ' + x[0][0].toLowerCase() + '" data-k="' + x[0] + '" aria-pressed="false"><b>' + x[0] + "</b> " + x[1] + "</button>"; }).join("");
    $("#tw-out").innerHTML = OUTS.map(function (x) { return '<button type="button" class="chip tw-c ' + x[0][0].toLowerCase() + '" data-k="' + x[0] + '" aria-pressed="false"><b>' + x[0] + "</b> " + x[1] + "</button>"; }).join("");
    var bi = $$("#tw-in .chip"), bo = $$("#tw-out .chip");
    bi.forEach(function (b) { b.addEventListener("click", function () { si = b.dataset.k; press(bi, b); draw(); }); });
    bo.forEach(function (b) { b.addEventListener("click", function () { so = b.dataset.k; press(bo, b); draw(); }); });
    var found = {};
    function draw() {
      var cell = si && so ? si[0] + so[0] : null, hit = null;
      if (cell) OPT.forEach(function (o, i) { if (o[0].indexOf(si) >= 0 && o[1].indexOf(so) >= 0) { hit = o; found[i] = 1; } });
      var CELLS = [["SO", "use strengths to seize opportunities"], ["WO", "use opportunities to overcome weaknesses"], ["ST", "use strengths to reduce threats"], ["WT", "defend: reduce weaknesses, avoid threats"]];
      grid.innerHTML = '<span></span><span class="hd">Strengths</span><span class="hd">Weaknesses</span><span class="hd side">Oppor&shy;tunities</span>' +
        [CELLS[0], CELLS[1]].map(cellHtml).join("") + '<span class="hd side">Threats</span>' + [CELLS[2], CELLS[3]].map(cellHtml).join("");
      function cellHtml(c) {
        var opts = OPT.map(function (o, i) { return [o, i]; }).filter(function (x) { return x[0][2] === c[0] && found[x[1]]; });
        return '<div class="tw-cell' + (cell === c[0] ? " on" : "") + '"><b>' + c[0] + "</b><small>" + c[1] + "</small>" + opts.map(function (x) { return "<p>" + x[0][3] + "</p>"; }).join("") + "</div>";
      }
      if (!cell) setRead("#tw-read", "Pick one item inside and one outside. The matrix says which kind of option the pair calls for.");
      else if (hit) setRead("#tw-read", "<b>" + si + " × " + so + " → " + hit[2] + ":</b> " + hit[3] + (hit[2] === "SO" && hit[1][0] === "O1" ? " It rests on relationships built over years: hard for brokers' clients or capsule giants to copy (8.4)." : ""), "good");
      else setRead("#tw-read", "<b>" + si + " × " + so + " → " + cell + ".</b> The book has no option for this pair. <b>Your turn:</b> write one with your pair. Then ask: what value does it create, how will rivals respond, does it fit?", "");
    }
    draw();
  })();

  /* ===== 15 · THE LEDGER: WHAT THE R$ 600 MILLION BOUGHT ===== */
  (function () {
    var list = $("#ld-list"); if (!list) return;
    var RES = {
      buy: ["Parity at best", "In a competitive auction the seller kept the rent, and the winner probably overpaid. A gain only from better information, luck, or a resource Atlas already had."],
      out: ["A marginal farm", "A plant with ordinary costs sits near the margin: little or no rent, and a lower price for everyone. The rent goes to superior, scarce resources."],
      hurry: ["The same stock, at a premium", "Time compression diseconomies: about 80% more to catch up in two years, chasing a leader that keeps investing."],
      recipe: ["Everything visible, still short", "Causal ambiguity and social complexity: interactions no one can see and coordination no report contains."],
      hire: ["One person, not the routine", "Know-how is tacit and distributed. Atlas hired the engineer, not the routines and common knowledge around her."]
    };
    function draw() {
      var v = movesGet(), tot = 0, top = null; MOVES.forEach(function (m) { tot += v[m[0]] || 0; if ((v[m[0]] || 0) > ((top && v[top]) || 0)) top = m[0]; });
      list.innerHTML = MOVES.map(function (m, i) {
        var n = v[m[0]] || 0;
        return '<div class="ld-row' + (m[0] === top ? " top" : "") + '"><span class="k">' + (i + 1) + '</span><div><b>' + m[1] + "</b>" + (tot ? ' <small>' + n + " hand" + (n === 1 ? "" : "s") + "</small>" : "") + '<span class="st">' + RES[m[0]][0] + "</span><p>" + RES[m[0]][1] + "</p></div></div>";
      }).join("");
      var mm = MOVES.filter(function (m) { return m[0] === top; })[0];
      setRead("#ld-read", top ? "Most of the room chose <b>" + mm[1] + "</b> first. Each attempt bought something, usually <b>parity</b>. None bought the leader's advantage." : "No hands were counted at the start. Ask the room now: which attempt came closest?", "");
    }
    draw();
    window.addEventListener("hashchange", draw);
  })();
})();
