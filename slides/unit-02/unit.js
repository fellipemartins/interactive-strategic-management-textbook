/* =====================================================================
   Unit 2 slidebook · interactive visuals
   Uses window.SB (slidebook.js). Numbers are illustrative.
   ===================================================================== */
(function () {
  "use strict";
  var $ = SB.$, $$ = SB.$$, S = SB.svg;
  var C = {
    ink: "#2b2620", ink2: "#4a4136", muted: "#7a6e5e", rule: "#d9cfbc", pale: "#f6ecd6", soft: "#f1e3c4",
    accent: "#9a6512", deep: "#7d5009", mustard: "#d4a03a", olive: "#6e6c2c", oliveSoft: "#c9c79a",
    terra: "#b8573a", terraSoft: "#ecc9bb", grey: "#a89c88", white: "#fff"
  };
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); return svg; }
  function T(p, x, y, s, o) {
    o = o || {};
    var t = S("text", { x: x, y: y, "font-size": o.size || 16, fill: o.fill || C.ink, "text-anchor": o.anchor || "start",
      "font-weight": o.bold ? "bold" : "normal", "font-style": o.italic ? "italic" : "normal", transform: o.transform }, p);
    t.textContent = s; return t;
  }
  function L(p, x1, y1, x2, y2, stroke, w, dash, marker) { return S("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke || C.ink, "stroke-width": w || 1.5, "stroke-dasharray": dash, "marker-end": marker }, p); }
  function R(p, x, y, w, h, fill, o) { o = o || {}; return S("rect", { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, rx: o.rx || 0 }, p); }
  function arrowDef(svg, id, color) {
    var d = S("defs", {}, svg), m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 9, refY: 5, markerWidth: 7, markerHeight: 7, orient: "auto-start-reverse" }, d);
    S("path", { d: "M0,0 L10,5 L0,10 z", fill: color || C.ink }, m);
    return "url(#" + id + ")";
  }
  function box(p, x, y, w, h, fill, label, o) {
    o = o || {};
    R(p, x, y, w, h, fill, { stroke: o.stroke || C.deep, rx: 8 });
    var lines = String(label).split("\n");
    lines.forEach(function (ln, i) {
      T(p, x + w / 2, y + h / 2 + 6 + (i - (lines.length - 1) / 2) * 19, ln, { anchor: "middle", bold: o.bold !== false && i === 0, size: o.size || 16, fill: o.fill || C.ink });
    });
  }
  function press(sel, el) { $$(sel).forEach(function (b) { b.setAttribute("aria-pressed", b === el ? "true" : "false"); }); }
  function f2(x) { return SB.fmt(x, 2); }
  function f1(x) { return SB.fmt(x, 1); }
  function f0(x) { return SB.fmt(x, 0); }
  function axes(p, x0, y0, x1, y1, xl, yl) {
    L(p, x0, y0, x0, y1, C.ink, 1.5); L(p, x0, y1, x1, y1, C.ink, 1.5);
    if (xl) T(p, (x0 + x1) / 2, y1 + 36, xl, { anchor: "middle", size: 14, fill: C.muted });
    if (yl) T(p, x0 - 42, (y0 + y1) / 2, yl, { anchor: "middle", size: 14, fill: C.muted, transform: "rotate(-90 " + (x0 - 42) + " " + ((y0 + y1) / 2) + ")" });
  }
  function poly(p, pts, stroke, w, dash) { return S("polyline", { points: pts.map(function (q) { return q[0].toFixed(1) + "," + q[1].toFixed(1); }).join(" "), fill: "none", stroke: stroke, "stroke-width": w || 2.5, "stroke-dasharray": dash }, p); }
  window.WORKING = window.WORKING || {};

  /* ---------------- 2.1 Contracts: n(n-1)/2 vs n ---------------- */
  (function () {
    var svg = $("#ct-svg"); if (!svg) return;
    var verdict = $("#ct-verdict"), mode = "mkt";
    var n = SB.slider("ct-n", draw);
    function draw() {
      var k = n.get(); clear(svg);
      var cx = 280, cy = 205, r = 160, pts = [];
      for (var i = 0; i < k; i++) { var a = -Math.PI / 2 + i * 2 * Math.PI / k; pts.push([cx + r * Math.cos(a), cy + r * Math.sin(a)]); }
      if (mode === "mkt") { for (i = 0; i < k; i++) for (var j = i + 1; j < k; j++) L(svg, pts[i][0], pts[i][1], pts[j][0], pts[j][1], C.terra, 1.2); }
      else { pts.forEach(function (q) { L(svg, cx, cy, q[0], q[1], C.olive, 2); }); S("circle", { cx: cx, cy: cy, r: 26, fill: C.mustard, stroke: C.deep, "stroke-width": 2 }, svg); T(svg, cx, cy + 5, "firm", { anchor: "middle", bold: true, size: 14 }); }
      pts.forEach(function (q) { S("circle", { cx: q[0], cy: q[1], r: 13, fill: C.soft, stroke: C.deep, "stroke-width": 1.5 }, svg); });
      var c = mode === "mkt" ? k * (k - 1) / 2 : k;
      T(svg, 280, 24, c + (c === 1 ? " contract" : " contracts"), { anchor: "middle", bold: true, size: 18, fill: mode === "mkt" ? C.terra : C.olive });
      verdict.className = "verdict";
      verdict.innerHTML = "<b>" + k + " people:</b> everyone with everyone = " + k + " × " + (k - 1) + " ÷ 2 = <b>" + (k * (k - 1) / 2) + "</b> contracts; with a central party = <b>" + k + "</b>. For 10 people: 45 vs 10. For 100: 4,950 vs 100.";
      press("[data-ct]", $('[data-ct="' + mode + '"]'));
    }
    $$("[data-ct]").forEach(function (b) { b.addEventListener("click", function () { mode = b.dataset.ct; draw(); }); });
    n.refresh();
  })();

  /* ---------------- 2.2 Cost curves ---------------- */
  (function () {
    var svg = $("#cc-svg"); if (!svg) return;
    var verdict = $("#cc-verdict"), table = $("#cc-table");
    var q = SB.slider("cc-q", draw), F = SB.slider("cc-f", draw);
    function c(qq, f) { return { afc: f / qq, avc: 2 + 0.0005 * qq, ac: f / qq + 2 + 0.0005 * qq, mc: 2 + 0.001 * qq }; }
    function draw() {
      var qq = q.get(), f = F.get(); clear(svg);
      var x0 = 70, x1 = 540, y0 = 20, y1 = 340, X = function (v) { return x0 + v / 2000 * (x1 - x0); }, Y = function (v) { return y1 - v / 6 * (y1 - y0); };
      axes(svg, x0, y0, x1, y1, "monthly output (thousand litres)", "R$ per litre");
      [0, 1, 2, 3, 4, 5, 6].forEach(function (v) { T(svg, x0 - 8, Y(v) + 5, String(v), { anchor: "end", size: 12, fill: C.muted }); });
      [500, 1000, 1500, 2000].forEach(function (v) { T(svg, X(v), y1 + 18, f0(v), { anchor: "middle", size: 12, fill: C.muted }); });
      var A = [], V = [], AF = [], M = [];
      for (var v = 100; v <= 2000; v += 20) { var k = c(v, f); if (k.ac <= 6) A.push([X(v), Y(k.ac)]); if (k.afc <= 6) AF.push([X(v), Y(k.afc)]); V.push([X(v), Y(k.avc)]); M.push([X(v), Y(k.mc)]); }
      poly(svg, AF, C.grey, 2, "5 4"); poly(svg, V, C.olive, 2); poly(svg, M, C.terra, 2.5); poly(svg, A, C.deep, 3.5);
      var lg = [["Average cost", C.deep], ["Marginal cost", C.terra], ["Avg variable", C.olive], ["Avg fixed", C.grey]];
      lg.forEach(function (l, i) { L(svg, 360, 30 + i * 20, 384, 30 + i * 20, l[1], 3); T(svg, 390, 35 + i * 20, l[0], { size: 13 }); });
      var qm = Math.sqrt(f / 0.0005), cm = c(qm, f);
      S("circle", { cx: X(qm), cy: Y(cm.ac), r: 5, fill: C.white, stroke: C.deep, "stroke-width": 2 }, svg);
      L(svg, X(qq), y0, X(qq), y1, C.accent, 1.5, "4 4");
      var k0 = c(qq, f);
      S("circle", { cx: X(qq), cy: Y(Math.min(k0.ac, 6)), r: 6, fill: C.mustard, stroke: C.deep, "stroke-width": 2 }, svg);
      table.innerHTML = "<tr><th>At " + f0(qq) + " thousand litres</th><th>R$ per litre</th></tr>" +
        "<tr><td>Average fixed cost</td><td>" + f2(k0.afc) + "</td></tr><tr><td>Average variable cost</td><td>" + f2(k0.avc) + "</td></tr>" +
        "<tr><td><b>Average cost</b></td><td><b>" + f2(k0.ac) + "</b></td></tr><tr><td>Marginal cost</td><td>" + f2(k0.mc) + "</td></tr>";
      var msg = k0.mc < k0.ac ? "Marginal cost (" + f2(k0.mc) + ") is <b>below</b> average cost, so average cost is still <b>falling</b>." : "Marginal cost (" + f2(k0.mc) + ") is <b>above</b> average cost, so average cost is <b>rising</b>: the plant is crowded.";
      verdict.className = "verdict";
      verdict.innerHTML = msg + " Lowest average cost: R$ " + f2(cm.ac) + " at about " + f0(Math.round(qm / 10) * 10) + " thousand litres." + (f !== 600 ? " (The book's brewery has F = 600.)" : "");
    }
    window.WORKING.curves = function () {
      var qq = q.get(), f = F.get(), k = c(qq, f), qm = Math.sqrt(f / 0.0005);
      return "<p>Total cost per month (R$ thousand) = <b>" + f + " + 2q + 0.0005q²</b>, with q = " + f0(qq) + " thousand litres.</p>" +
        '<div class="eq">Average fixed = ' + f + " ÷ " + qq + " = <b>" + f2(k.afc) + "</b></div>" +
        '<div class="eq">Average variable = 2 + 0.0005 × ' + qq + " = <b>" + f2(k.avc) + "</b></div>" +
        '<div class="eq">Average cost = ' + f2(k.afc) + " + " + f2(k.avc) + " = <b>" + f2(k.ac) + "</b></div>" +
        '<div class="eq">Marginal cost = 2 + 0.001 × ' + qq + " = <b>" + f2(k.mc) + "</b></div>" +
        "<p>Lowest average cost where marginal = average: 0.0005q² = F, so q = √(" + f + " ÷ 0.0005) ≈ <b>" + f0(qm) + "</b> thousand litres, at R$ " + f2(c(qm, f).ac) + " per litre.</p>";
    };
    q.refresh(); F.refresh();
  })();

  /* ---------------- 2.2 Economic profit ---------------- */
  (function () {
    var svg = $("#ep-svg"); if (!svg) return;
    var verdict = $("#ep-verdict");
    var K = SB.slider("ep-k", draw), P = SB.slider("ep-p", draw), r = SB.slider("ep-r", draw);
    function draw() {
      var k = K.get(), p = P.get(), rr = r.get(), oc = k * rr / 100, ep = p - oc; clear(svg);
      var B = 190, sc = 165 / 20, hh = function (v) { return Math.min(Math.abs(v), 20) * sc; };
      L(svg, 40, B, 540, B, C.ink, 1.5);
      R(svg, 80, B - hh(p), 110, hh(p), C.olive, { stroke: C.deep, sw: 1 });
      R(svg, 230, B - hh(oc), 110, hh(oc), C.grey, { stroke: C.deep, sw: 1 });
      R(svg, 380, ep >= 0 ? B - hh(ep) : B, 110, Math.max(hh(ep), 1), ep >= 0 ? C.mustard : C.terra, { stroke: C.deep, sw: 1 });
      T(svg, 135, B - hh(p) - 8, "R$ " + f1(p) + "m", { anchor: "middle", bold: true, size: 15 });
      T(svg, 285, B - hh(oc) - 8, "R$ " + f1(oc) + "m", { anchor: "middle", bold: true, size: 15 });
      T(svg, 435, ep >= 0 ? B - hh(ep) - 8 : B + hh(ep) + 18, (ep >= 0 ? "+" : "−") + "R$ " + f1(Math.abs(ep)) + "m", { anchor: "middle", bold: true, size: 15, fill: ep >= 0 ? C.ink : C.terra });
      T(svg, 135, B + 20, "Accounting profit", { anchor: "middle", size: 13 });
      T(svg, 285, B + 20, "Cost of capital", { anchor: "middle", size: 13 });
      T(svg, 285, B + 38, k + " × " + rr + "%", { anchor: "middle", size: 12, fill: C.muted });
      T(svg, 435, 290, "Economic profit", { anchor: "middle", size: 13, bold: true });
      verdict.className = "verdict " + (ep >= 0 ? "good" : "bad");
      verdict.innerHTML = "Return in the accounts: " + f1(p / k * 100) + "%. Owners could earn " + rr + "%. Economic profit = " + f1(p) + " − " + f1(oc) + " = <b>" + (ep < 0 ? "−" : "") + "R$ " + f1(Math.abs(ep)) + " million</b>: " + (ep >= 0 ? "it <b>creates</b> value." : "profitable in the accounts, but it <b>destroys</b> value.");
    }
    window.WORKING.profit = function () {
      var k = K.get(), p = P.get(), rr = r.get(), oc = k * rr / 100;
      return '<div class="eq">Opportunity cost of capital = ' + k + " × " + rr + "% = <b>R$ " + f1(oc) + " million</b></div>" +
        '<div class="eq">Economic profit = ' + f1(p) + " − " + f1(oc) + " = <b>R$ " + f1(p - oc) + " million</b></div>" +
        '<div class="eq">Accounting return = ' + f1(p) + " ÷ " + k + " = <b>" + f1(p / k * 100) + "%</b> against " + rr + "% available elsewhere</div>" +
        "<p>Book case: 4 − 50 × 12% = 4 − 6 = <b>−R$ 2 million</b>.</p>";
    };
    K.refresh(); P.refresh(); r.refresh();
  })();

  /* ---------------- 2.3 Cube–square ---------------- */
  (function () {
    var svg = $("#cu-svg"); if (!svg) return;
    var verdict = $("#cu-verdict"), table = $("#cu-table");
    var s = SB.slider("cu-s", draw);
    function cube(p, x, y, a, fill) {
      var d = a * .45;
      S("polygon", { points: [x, y, x + a, y, x + a, y + a, x, y + a].join(" "), fill: fill, stroke: C.deep, "stroke-width": 1.5 }, p);
      S("polygon", { points: [x, y, x + d, y - d, x + a + d, y - d, x + a, y].join(" "), fill: C.soft, stroke: C.deep, "stroke-width": 1.5 }, p);
      S("polygon", { points: [x + a, y, x + a + d, y - d, x + a + d, y + a - d, x + a, y + a].join(" "), fill: C.pale, stroke: C.deep, "stroke-width": 1.5 }, p);
    }
    function draw() {
      var k = s.get(); clear(svg);
      var u = 52;
      cube(svg, 40, 300 - u, u, C.mustard); T(svg, 40 + u / 2, 330, "side 1", { anchor: "middle", size: 13 });
      var a = Math.min(k * u, 230);
      cube(svg, 200, 330 - a, a, C.oliveSoft); T(svg, 200 + a / 2, 360, "side " + k, { anchor: "middle", size: 13, bold: true });
      var surf = 6 * k * k, vol = k * k * k;
      table.innerHTML = "<tr><th></th><th>Side 1</th><th>Side " + k + "</th><th>×</th></tr>" +
        "<tr><td>Surface (steel)</td><td>6</td><td>" + surf + "</td><td>" + k * k + "</td></tr>" +
        "<tr><td>Volume (capacity)</td><td>1</td><td>" + vol + "</td><td>" + vol + "</td></tr>" +
        "<tr><td><b>Steel per unit of capacity</b></td><td>6</td><td><b>" + f2(surf / vol) + "</b></td><td>÷ " + k + "</td></tr>";
      verdict.className = "verdict" + (k > 1 ? " good" : "");
      verdict.innerHTML = k === 1 ? "Move the slider to grow the tank." : "Side ×" + k + ": steel ×" + (k * k) + ", capacity ×" + vol + ". Steel per unit of capacity falls to <b>1/" + k + "</b> of the small tank's.";
    }
    s.refresh();
  })();

  /* ---------------- 2.4 MES and market size: plants filling the market ---------------- */
  (function () {
    var svg = $("#m-svg"); if (!svg) return;
    var verdict = $("#m-verdict");
    var M = SB.slider("m-mkt", draw), E = SB.slider("m-mes", draw), S2 = SB.slider("m-ent", draw);
    function ac(q, mes) { return q >= mes ? 1 : 1 + 0.12 * (mes / q - 1); }
    function draw() {
      var mkt = M.get(), mes = E.get(), sh = S2.get(), eq = mkt * sh / 100; clear(svg);
      var x0 = 30, W = 500, y = 70, H = 90, X = function (q) { return x0 + q / mkt * W; };
      T(svg, x0, 40, "The whole market: " + f0(mkt) + " million litres a year", { bold: true, size: 15 });
      R(svg, x0, y, W, H, "#fff", { stroke: C.deep, rx: 6 });
      var nPl = Math.floor(mkt / mes), shown = Math.min(nPl, 40);
      for (var i = 0; i < shown; i++) {
        R(svg, X(i * mes) + 1.5, y + 4, Math.max(X(mes) - x0 - 3, 1), H - 8, i % 2 ? C.mustard : C.soft, { stroke: C.deep, sw: 1, rx: 4 });
        if (X(mes) - x0 > 26) T(svg, X(i * mes + mes / 2), y + H / 2 + 6, String(i + 1), { anchor: "middle", size: 15, bold: true });
      }
      var rest = mkt - nPl * mes;
      if (rest > 0) { R(svg, X(nPl * mes) + 1.5, y + 4, X(rest) - x0 - 3, H - 8, "#eee", { stroke: C.grey, sw: 1, rx: 4 }); }
      T(svg, x0, y + H + 22, "each block = one plant at the MES (" + f0(mes) + " million litres)", { size: 13, fill: C.muted });
      // entrant
      var ey = 230, pen = ac(eq, mes), ew = Math.max(X(eq) - x0, 4);
      T(svg, x0, ey - 12, "An entrant with " + sh + "% of the market", { bold: true, size: 15, fill: C.terra });
      R(svg, x0, ey, ew, 50, C.terraSoft, { stroke: C.terra, rx: 4 });
      R(svg, x0, ey, X(mes) - x0, 50, "none", { stroke: C.deep, rx: 4, sw: 1.5 });
      L(svg, X(mes), ey - 4, X(mes), ey + 54, C.deep, 1.5, "4 3");
      T(svg, x0 + ew + 8 < X(mes) - 60 ? x0 + ew + 8 : x0, ey + 75, f0(eq) + " million litres → cost per litre " + (pen > 1.0001 ? "+" + f0((pen - 1) * 100) + "% above the leaders" : "the same as the leaders"), { size: 14, bold: true, fill: pen > 1.0001 ? C.terra : C.olive });
      T(svg, X(mes) + 6, ey + 30, "MES", { size: 13, fill: C.deep });
      verdict.className = "verdict " + (nPl <= 5 ? "bad" : "good");
      verdict.innerHTML = "Market ÷ MES = " + f0(mkt) + " ÷ " + f0(mes) + " = <b>" + f1(mkt / mes) + "</b>: room for about <b>" + nPl + " efficient plant" + (nPl === 1 ? "" : "s") + "</b>" + (nPl <= 5 ? " (a concentrated industry)." : nPl >= 20 ? " (room for many firms)." : ".") +
        " The entrant " + (pen > 1.0001 ? "must come in big or pay about <b>" + f0((pen - 1) * 100) + "%</b> more per litre." : "is at or above the MES: <b>no penalty</b>.");
    }
    window.WORKING.mes = function () {
      var mkt = M.get(), mes = E.get(), sh = S2.get(), eq = mkt * sh / 100, pen = ac(eq, mes);
      return '<div class="eq">Efficient plants ≈ market ÷ MES = ' + f0(mkt) + " ÷ " + f0(mes) + " = <b>" + f1(mkt / mes) + "</b></div>" +
        '<div class="eq">Entrant output = ' + sh + "% × " + f0(mkt) + " = <b>" + f0(eq) + "</b> million litres</div>" +
        "<p>Cost below the MES: 1 + 0.12 × (MES ÷ q − 1), so half the MES costs 12% more (the book's example); at or above the MES, cost is flat.</p>" +
        '<div class="eq">Entrant cost index = ' + (eq >= mes ? "1 (at or above MES)" : "1 + 0.12 × (" + f0(mes) + " ÷ " + f0(eq) + " − 1)") + " = <b>" + f2(pen) + "</b> → penalty " + f0((pen - 1) * 100) + "%</div>";
    };
    M.refresh(); E.refresh(); S2.refresh();
  })();

  /* ---------------- 2.5 Scope: one shared input or two ---------------- */
  (function () {
    var svg = $("#sc-svg"); if (!svg) return;
    var verdict = $("#sc-verdict");
    var Sh = SB.slider("sc-s", draw), Co = SB.slider("sc-c", draw);
    var own1 = 30, own2 = 25;
    function draw() {
      var s = Sh.get(), co = Co.get(); clear(svg);
      var mk = arrowDef(svg, "ar-sc", C.deep);
      // left: two firms
      T(svg, 135, 22, "Two separate firms", { anchor: "middle", bold: true, size: 15 });
      R(svg, 20, 34, 230, 230, "none", { stroke: C.rule, rx: 12 });
      box(svg, 35, 60, 90, 54, C.mustard, "shared\ninput " + s, { size: 13 });
      box(svg, 145, 60, 90, 54, C.mustard, "shared\ninput " + s, { size: 13 });
      box(svg, 35, 180, 90, 54, C.soft, "product 1\n" + own1, { size: 13 });
      box(svg, 145, 180, 90, 54, C.pale, "product 2\n" + own2, { size: 13 });
      L(svg, 80, 116, 80, 176, C.deep, 2, null, mk); L(svg, 190, 116, 190, 176, C.deep, 2, null, mk);
      T(svg, 135, 290, "Total " + (own1 + own2 + 2 * s), { anchor: "middle", bold: true, size: 16 });
      // right: one firm
      T(svg, 415, 22, "One firm, both products", { anchor: "middle", bold: true, size: 15 });
      R(svg, 300, 34, 230, 230, "none", { stroke: C.rule, rx: 12 });
      box(svg, 370, 55, 90, 54, C.mustard, "shared\ninput " + s, { size: 13 });
      if (co > 0) box(svg, 470, 112, 54, 50, C.terraSoft, "mgmt\n" + co, { size: 12, stroke: C.terra });
      box(svg, 315, 180, 90, 54, C.soft, "product 1\n" + own1, { size: 13 });
      box(svg, 425, 180, 90, 54, C.pale, "product 2\n" + own2, { size: 13 });
      L(svg, 400, 111, 362, 176, C.deep, 2, null, mk); L(svg, 430, 111, 468, 176, C.deep, 2, null, mk);
      T(svg, 415, 290, "Total " + (own1 + own2 + s + co), { anchor: "middle", bold: true, size: 16 });
      var gain = s - co;
      verdict.className = "verdict " + (gain > 0 ? "good" : "bad");
      verdict.innerHTML = gain > 0 ? "<b>Economies of scope:</b> one firm pays for the shared input once and saves R$ " + gain + "m, net of the cost of managing both." : "<b>No economies of scope:</b> managing both costs at least as much as sharing saves" + (gain < 0 ? " (diseconomies of R$ " + (-gain) + "m)." : ".");
    }
    window.WORKING.scope = function () {
      var s = Sh.get(), co = Co.get();
      return "<p>Own costs: product 1 = " + own1 + ", product 2 = " + own2 + " (R$ million). Shared input = " + s + ". Extra cost of managing both = " + co + ".</p>" +
        '<div class="eq">Separately: C(q₁,0) + C(0,q₂) = (' + own1 + " + " + s + ") + (" + own2 + " + " + s + ") = <b>" + (own1 + own2 + 2 * s) + "</b></div>" +
        '<div class="eq">Together: C(q₁,q₂) = ' + own1 + " + " + own2 + " + " + s + " + " + co + " = <b>" + (own1 + own2 + s + co) + "</b></div>" +
        '<div class="eq">Saving = shared input − cost of managing both = ' + s + " − " + co + " = <b>" + (s - co) + "</b></div>";
    };
    Sh.refresh(); Co.refresh();
  })();

  /* ---------------- 2.5 Teece: rent or enter ---------------- */
  (function () {
    var verdict = $("#tc-verdict"); if (!verdict) return;
    var D = {
      truck: ["good", "<b>Easy to rent out.</b> Truck space is tangible and easy to price: sell it through a logistics marketplace. No need to enter another business."],
      ware: ["good", "<b>Easy to rent out.</b> Lease the spare space. A contract captures the saving."],
      know: ["bad", "<b>Hard to trade.</b> Tacit know-how is hard to describe, price and protect in a contract, and easy to copy once shown. The firm itself is often the cheapest way to use it: a reason to enter the business (Teece, 1982)."],
      brand: ["bad", "<b>Hard to rent safely.</b> Brands can be licensed, but the licensee can damage the reputation and quality is hard to control. Often a reason to use it inside the firm."],
      data: ["bad", "<b>Hard to trade</b>, and often not legal to sell. Knowledge of customers' finances is best used by the bank itself to offer new products."]
    };
    $$("[data-tc]").forEach(function (b) { b.addEventListener("click", function () { var d = D[b.dataset.tc]; verdict.className = "verdict " + d[0]; verdict.innerHTML = d[1]; press("[data-tc]", b); }); });
  })();

  /* ---------------- 2.6 Learning: a staircase, one doubling per click ---------------- */
  (function () {
    var svg = $("#lc-svg"); if (!svg) return;
    var verdict = $("#lc-verdict"), rate = 0.8, d = 0;
    function draw() {
      clear(svg);
      var x0 = 40, y1 = 330, bw = 56, gap = 6, Hh = 270;
      L(svg, x0 - 6, y1, x0 + 8 * (bw + gap), y1, C.ink, 1.5);
      for (var k = 0; k <= 7; k++) {
        var c = 100 * Math.pow(rate, k), x = x0 + k * (bw + gap), h = c / 100 * Hh, on = k <= d;
        R(svg, x, y1 - h, bw, h, on ? (k === d ? C.mustard : C.soft) : "#f3efe6", { stroke: on ? C.deep : C.rule, sw: 1, rx: 3 });
        T(svg, x + bw / 2, y1 + 20, "#" + Math.pow(2, k), { anchor: "middle", size: 13, fill: on ? C.ink : C.muted });
        if (on) T(svg, x + bw / 2, y1 - h - 8, f0(c), { anchor: "middle", size: 14, bold: k === d });
        else T(svg, x + bw / 2, y1 - h - 8, "?", { anchor: "middle", size: 14, fill: C.muted });
      }
      T(svg, x0, 30, "Hours for unit number…", { size: 14, fill: C.muted });
      T(svg, x0 + 4 * (bw + gap), y1 + 44, "each step = cumulative output doubles", { anchor: "middle", size: 13, fill: C.muted, italic: true });
      var n = Math.pow(2, d), cn = 100 * Math.pow(rate, d);
      verdict.className = "verdict";
      verdict.innerHTML = d === 0 ? "Unit 1 takes 100 hours. Predict the next bar, then double." :
        "Unit " + n + ": 100 × " + f2(rate) + "<sup>" + d + "</sup> = <b>" + f1(cn) + " hours</b>. To save the next " + f0((1 - rate) * 100) + "%, the firm must build another " + n + " units. Learning is fast for new products, slow for mature ones.";
      press("[data-rate]", $('[data-rate="' + Math.round(rate * 100) + '"]'));
      $("#lc-double").disabled = d >= 7;
    }
    $$("[data-rate]").forEach(function (b) { b.addEventListener("click", function () { rate = +b.dataset.rate / 100; draw(); }); });
    $("#lc-double").addEventListener("click", function () { d = Math.min(7, d + 1); draw(); });
    $("#lc-reset").addEventListener("click", function () { d = 0; draw(); });
    window.WORKING.learning = function () {
      var rows = "";
      for (var k = 0; k <= 7; k++) rows += "<tr><td>" + Math.pow(2, k) + "</td><td>100 × " + f2(rate) + "<sup>" + k + "</sup></td><td><b>" + f1(100 * Math.pow(rate, k)) + "</b></td></tr>";
      return "<p>Learning rate " + Math.round(rate * 100) + "%: each doubling of cumulative output multiplies hours by " + f2(rate) + ".</p><table><tr><th>Unit</th><th>Calculation</th><th>Hours</th></tr>" + rows + "</table>" +
        "<p>Exponent b = −log(" + f2(rate) + ") ÷ log 2 = " + f2(-Math.log(rate) / Math.log(2)) + ", so Cₙ = 100 × n<sup>−" + f2(-Math.log(rate) / Math.log(2)) + "</sup>.</p>" +
        '<div class="eq">Check 9 (shipyard): 200,000 × 0.8³ = 200,000 × 0.512 = <b>102,400 hours</b></div>';
    };
    draw();
  })();

  /* ---------------- 2.6 Scale vs learning ---------------- */
  (function () {
    var svg = $("#sl-svg"); if (!svg) return;
    var verdict = $("#sl-verdict");
    var S3 = {
      start: [1, 200, "A new firm produces 200 a year, high on its cost curve."],
      more: [1, 400, "<b>Scale: it moves along the curve.</b> More output per period lowers cost per unit. The curve itself has not moved."],
      learn: [0.64, 400, "<b>Learning: the whole curve shifts down</b> (80% curve, two doublings: × 0.64). At any output, the firm is now cheaper."],
      fall: [0.64, 200, "<b>Output halves:</b> the firm moves back up the curve and loses its scale economies, but it <b>keeps the learning</b>: still far cheaper than at the start."]
    };
    var cur = "start";
    function ac(q) { return 400 / q + 4; }
    function draw() {
      var st = S3[cur]; clear(svg);
      var x0 = 70, x1 = 540, y0 = 20, y1 = 320, X = function (q) { return x0 + q / 600 * (x1 - x0); }, Y = function (v) { return y1 - v / 7 * (y1 - y0); };
      axes(svg, x0, y0, x1, y1, "output per year", "cost per unit");
      var base = [], now = [];
      for (var q = 70; q <= 600; q += 5) { base.push([X(q), Y(ac(q))]); now.push([X(q), Y(ac(q) * st[0])]); }
      poly(svg, base, st[0] < 1 ? C.grey : C.deep, st[0] < 1 ? 2 : 3.5, st[0] < 1 ? "6 5" : null);
      if (st[0] < 1) { poly(svg, now, C.olive, 3.5); T(svg, X(560), Y(ac(560) * st[0]) + 22, "after learning", { anchor: "end", size: 13, fill: C.olive, bold: true }); T(svg, X(560), Y(ac(560)) - 10, "before", { anchor: "end", size: 13, fill: C.muted }); }
      var y = ac(st[1]) * st[0];
      S("circle", { cx: X(st[1]), cy: Y(y), r: 9, fill: C.mustard, stroke: C.deep, "stroke-width": 2 }, svg);
      T(svg, X(st[1]) + 14, Y(y) - 10, "cost " + f1(y), { size: 14, bold: true });
      verdict.className = "verdict"; verdict.innerHTML = st[2];
      press("[data-sl]", $('[data-sl="' + cur + '"]'));
    }
    $$("[data-sl]").forEach(function (b) { b.addEventListener("click", function () { cur = b.dataset.sl; draw(); }); });
    draw();
  })();
})();
