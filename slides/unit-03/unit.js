/* =====================================================================
   Unit 3 slidebook · interactive visuals
   Uses window.SB (slidebook.js). All numbers are illustrative.
   ===================================================================== */
(function () {
  "use strict";
  var $ = SB.$, $$ = SB.$$, S = SB.svg;
  var C = {
    ink: "#2b2620", ink2: "#4a4136", muted: "#7a6e5e", rule: "#d9cfbc", pale: "#f6ecd6",
    accent: "#9a6512", deep: "#7d5009", mustard: "#d4a03a", olive: "#6e6c2c", terra: "#b8573a",
    delight: "#efdfbd", margin: "#d4a03a", supply: "#c9c79a", grey: "#a89c88"
  };
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); return svg; }
  function T(parent, x, y, s, o) {
    o = o || {};
    var t = S("text", { x: x, y: y, "font-size": o.size || 17, fill: o.fill || C.ink, "text-anchor": o.anchor || "start",
      "font-weight": o.bold ? "bold" : "normal", "font-style": o.italic ? "italic" : "normal", transform: o.transform }, parent);
    t.textContent = s;
    return t;
  }
  function L(p, x1, y1, x2, y2, stroke, w, dash) { return S("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke || C.ink, "stroke-width": w || 1.5, "stroke-dasharray": dash }, p); }
  function R(p, x, y, w, h, fill, o) { o = o || {}; return S("rect", { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, rx: o.rx || 0 }, p); }
  function money(v, d) { return "R$ " + SB.fmt(v, d === undefined ? (v % 1 ? 1 : 0) : d); }

  /* ------------------------------------------------------------------
     The value stick. o = {x, w, top, bot, vmin, vmax, wtp, p, c, wts,
     show (1–5), compact, unit (formatter), names (bool), brace (bool)}
     ------------------------------------------------------------------ */
  function stick(g, o) {
    var Y = function (v) { return o.bot - (v - o.vmin) / (o.vmax - o.vmin) * (o.bot - o.top); };
    var f = o.unit || money, show = o.show || 5, x = o.x, w = o.w;
    var valid = o.wtp >= o.p && o.p >= o.c && o.c >= o.wts;
    var slices = [
      { lo: o.p, hi: o.wtp, fill: C.delight, name: "Customer delight", f: "WTP − P", min: 2 },
      { lo: o.c, hi: o.p, fill: C.margin, name: o.firmName || "Firm margin", f: "P − C", min: 3 },
      { lo: o.wts, hi: o.c, fill: C.supply, name: "Supplier surplus", f: "C − WTS", min: 4 }
    ];
    if (valid) {
      slices.forEach(function (s) {
        if (show < s.min) return;
        R(g, x, Y(s.hi), w, Y(s.lo) - Y(s.hi), s.fill, { stroke: C.deep });
        var h = Y(s.lo) - Y(s.hi), cy = (Y(s.lo) + Y(s.hi)) / 2;
        if (o.compact) {
          if (h >= 16) T(g, x + w / 2, cy + 6, SB.fmt(s.hi - s.lo), { anchor: "middle", bold: true, size: 16 });
        } else {
          L(g, x + w + 6, cy, x + w + 24, cy, C.muted, 1);
          if (h >= 30) {
            T(g, x + w + 30, cy - 3, s.name, { bold: true, size: 17 });
            T(g, x + w + 30, cy + 17, s.f + " = " + f(s.hi - s.lo), { size: 15, fill: C.muted });
          } else {
            T(g, x + w + 30, cy + 5, s.name + " · " + f(s.hi - s.lo), { size: 14, bold: true });
          }
        }
      });
    } else if (show >= 4) {
      R(g, x, Y(Math.max(o.wtp, o.p, o.c, o.wts)), w, Y(Math.min(o.wtp, o.p, o.c, o.wts)) - Y(Math.max(o.wtp, o.p, o.c, o.wts)), "#eee8dc", { stroke: C.terra, rx: 0 });
    }
    var levels = [["wtp", "Willingness to pay", "WTP", 1], ["p", "Price", "P", 2], ["c", "Cost", "C", 3], ["wts", "Willingness to sell", "WTS", 4]];
    var lastY = -99;
    levels.forEach(function (lv) {
      if (show < lv[3]) return;
      var v = o[lv[0]], y = Y(v);
      L(g, x - 12, y, x + w, y, C.ink, 2);
      if (o.compact) {
        T(g, x - 16, y + 5, lv[2] + " " + SB.fmt(v), { anchor: "end", size: 14, fill: C.ink2 });
      } else {
        var ly = y + 6;
        if (Math.abs(ly - lastY) < 20) ly = lastY + 20;
        T(g, x - 18, ly, lv[1] + " · " + f(v), { anchor: "end", size: 16, bold: lv[3] === show && show < 5 });
        lastY = ly;
      }
    });
    if (show >= 5 && valid && o.brace !== false) {
      var bx = o.compact ? x + w + 14 : 24, yt = Y(o.wtp), yb = Y(o.wts), cy = (yt + yb) / 2;
      L(g, bx, yt, bx, yb, C.accent, 2.5); L(g, bx, yt, bx + 8, yt, C.accent, 2.5); L(g, bx, yb, bx + 8, yb, C.accent, 2.5);
      if (!o.compact) T(g, bx - 6, cy, "Value created = " + f(o.wtp - o.wts), { anchor: "middle", bold: true, fill: C.accent, size: 17, transform: "rotate(-90 " + (bx - 6) + " " + cy + ")" });
    }
    return valid;
  }

  /* ---------------- Opening: four people around a cup ---------------- */
  (function () {
    var svg = $("#coffee-people"); if (!svg) return;
    var g = svg;
    R(g, 220, 140, 80, 70, "#fff", { stroke: C.deep, rx: 8 });
    S("path", { d: "M300,155 q28,0 28,20 q0,20 -28,20", fill: "none", stroke: C.deep, "stroke-width": 3 }, g);
    S("path", { d: "M240,128 q8,-14 0,-26 M262,128 q8,-14 0,-26 M284,128 q8,-14 0,-26", fill: "none", stroke: C.grey, "stroke-width": 2 }, g);
    T(g, 260, 182, "R$ 7", { anchor: "middle", bold: true, fill: C.deep, size: 18 });
    [["Customer", 90, 70, C.delight], ["Café", 430, 70, C.margin], ["Barista", 90, 290, C.supply], ["Farmer", 430, 290, C.supply]].forEach(function (p) {
      L(g, p[1], p[2], 260, 175, C.rule, 2, "5 5");
      S("circle", { cx: p[1], cy: p[2], r: 46, fill: p[3], stroke: C.deep, "stroke-width": 2 }, g);
      T(g, p[1], p[2] - 4, p[0], { anchor: "middle", bold: true, size: 17 });
      T(g, p[1], p[2] + 20, "gains R$ ?", { anchor: "middle", size: 15, fill: C.ink2 });
    });
  })();

  /* ---------------- Part 1: build the stick step by step ---------------- */
  (function () {
    var svg = $("#stick-build"), steps = $("#build-steps"); if (!svg) return;
    var vals = { wtp: 12, p: 7, c: 4, wts: 3 };
    function draw(n) { clear(svg); stick(svg, Object.assign({ x: 260, w: 110, top: 30, bot: 440, vmin: 0, vmax: 14, show: n }, vals)); }
    steps.addEventListener("sb:step", function (e) { draw(e.detail); });
    draw(1);
  })();

  /* ---------------- Part 1: play with the stick ---------------- */
  (function () {
    var svg = $("#stick-play"); if (!svg) return;
    var verdict = $("#play-verdict"), base = { wtp: 12, p: 7, c: 4, wts: 3 };
    var s = { wtp: SB.slider("v-wtp", draw), p: SB.slider("v-p", draw), c: SB.slider("v-c", draw), wts: SB.slider("v-wts", draw) };
    function draw() {
      var v = { wtp: s.wtp.get(), p: s.p.get(), c: s.c.get(), wts: s.wts.get() };
      clear(svg);
      var ok = stick(svg, Object.assign({ x: 260, w: 110, top: 30, bot: 440, vmin: 0, vmax: 20, show: 5 }, v));
      var msg, cls = "";
      if (v.p > v.wtp) { msg = "<b>No sale.</b> The price is above what the customer would pay. She walks away: no deal, no value for anyone."; cls = "bad"; }
      else if (v.c < v.wts) { msg = "<b>No supply.</b> The café pays less than its employees and suppliers would accept. They walk away."; cls = "bad"; }
      else if (v.p < v.c) { msg = "<b>The café loses money on each cup</b> (price below cost). Value is still created (" + money(v.wtp - v.wts) + "), but the café cannot keep this up."; cls = "bad"; }
      else {
        msg = "Value created: <b>" + money(v.wtp - v.wts) + "</b>. Customer " + money(v.wtp - v.p) + " · café " + money(v.p - v.c) + " · employees and suppliers " + money(v.c - v.wts) + ".";
        cls = (v.wtp - v.wts) > 9 ? "good" : "";
        if (v.wtp - v.wts > 9) msg += " The stick got <b>longer</b> than the espresso's R$ 9.";
        else if (v.wtp - v.wts < 9) msg += " The stick got <b>shorter</b> than the espresso's R$ 9.";
        else msg += " Same total as the espresso: only the split changed.";
      }
      verdict.className = "verdict " + cls;
      verdict.innerHTML = msg;
    }
    $$("[data-play]").forEach(function (b) {
      b.addEventListener("click", function () {
        var k = b.dataset.play;
        if (k === "reset") { Object.keys(base).forEach(function (n) { s[n].input.value = base[n]; s[n].refresh(); }); }
        if (k === "price") { s.p.set(s.p.get() + 1); }
        if (k === "wtp") { s.wtp.set(s.wtp.get() + 2); }
      });
    });
    Object.keys(s).forEach(function (n) { s[n].refresh(); });
  })();

  /* ---------------- Part 2: two routes to advantage ---------------- */
  (function () {
    var svg = $("#routes"); if (!svg) return;
    var verdict = $("#route-verdict");
    var wtp = SB.slider("r-wtp", draw), wts = SB.slider("r-wts", draw);
    var Y = function (v) { return 400 - v / 150 * 360; };
    function bar(x, top, bot, fill, label, textFill) {
      R(svg, x, Y(top), 110, Y(bot) - Y(top), fill, { stroke: C.deep });
      T(svg, x + 55, Y(top) - 8, "WTP " + top, { anchor: "middle", size: 15 });
      T(svg, x + 55, Y(bot) + 20, "WTS " + bot, { anchor: "middle", size: 15 });
      T(svg, x + 55, (Y(top) + Y(bot)) / 2 + 9, String(top - bot), { anchor: "middle", bold: true, size: 26, fill: textFill || C.ink });
      T(svg, x + 55, 432, label, { anchor: "middle", bold: true, size: 17 });
    }
    function draw() {
      clear(svg);
      L(svg, 40, Y(100), 540, Y(100), C.grey, 1, "5 5"); L(svg, 40, Y(40), 540, Y(40), C.grey, 1, "5 5");
      T(svg, 40, Y(100) - 6, "rival's WTP", { size: 13, fill: C.muted }); T(svg, 40, Y(40) + 16, "rival's WTS", { size: 13, fill: C.muted });
      bar(120, 100, 40, C.grey, "The rival");
      var a = wtp.get(), b = Math.min(wts.get(), a);
      var diff = (a - b) - 60;
      bar(330, a, b, diff > 0 ? C.olive : diff < 0 ? C.terra : C.mustard, "Your firm", diff === 0 ? C.ink : "#fff");
      var msg;
      if (diff > 0) {
        var how = [];
        if (a > 100) how.push("customers value you more (WTP +" + (a - 100) + ")");
        if (b < 40) how.push("your inputs are cheaper to obtain (WTS −" + (40 - b) + ")");
        msg = "<b>Competitive advantage of " + diff + "</b>: you create " + (a - b) + " against the rival's 60" + (how.length ? ", because " + how.join(" and ") : "") + ".";
        verdict.className = "verdict good";
      } else if (diff < 0) {
        msg = "<b>Competitive disadvantage of " + (-diff) + "</b>: you create " + (a - b) + ", less than the rival's 60." + (a < 100 && b < 40 ? " Cheaper, but customers value you so much less that the stick is shorter." : "");
        verdict.className = "verdict bad";
      } else { msg = "<b>No advantage</b>: you create exactly as much value as the rival (60)."; verdict.className = "verdict"; }
      verdict.innerHTML = msg;
    }
    var presets = { same: [100, 40], diff: [120, 40], cost: [95, 15], stuck: [80, 30] };
    $$("[data-route]").forEach(function (b) { b.addEventListener("click", function () { var p = presets[b.dataset.route]; wtp.input.value = p[0]; wts.input.value = p[1]; wtp.refresh(); wts.refresh(); }); });
    wtp.refresh(); wts.refresh();
  })();

  /* ---------------- Part 2: three measures (reveal rows step by step) ---------------- */
  (function () {
    var steps = $("#ab-steps"), table = $("#ab-table"); if (!steps) return;
    steps.addEventListener("sb:step", function (e) {
      var n = e.detail;
      $$("tbody tr", table).forEach(function (tr) {
        var hide = +tr.dataset.row > n - 1;
        $$("td", tr).forEach(function (td, i) { if (i > 0) td.classList.toggle("hidden-cell", hide); });
      });
    });
  })();

  /* ---------------- Part 2: cost of capital ---------------- */
  (function () {
    var svg = $("#k-chart"); if (!svg) return;
    var verdict = $("#k-verdict");
    var firms = [["Alfa", 0.15, 1000], ["Beta", 0.12, 400]];
    var k = SB.slider("k-rate", draw);
    function draw(rate) {
      rate = rate / 100;
      clear(svg);
      var zero = 190, scale = 1.6;
      L(svg, 60, zero, 520, zero, C.ink, 1.5);
      T(svg, 52, zero + 5, "0", { anchor: "end", size: 14, fill: C.muted });
      firms.forEach(function (f, i) {
        var ep = (f[1] - rate) * f[2], x = 140 + i * 200, h = Math.min(170, Math.abs(ep) * scale);
        R(svg, x, ep >= 0 ? zero - h : zero, 110, h, ep >= 0 ? C.olive : C.terra, { rx: 3 });
        T(svg, x + 55, ep >= 0 ? zero - h - 10 : zero + h + 24, (ep >= 0 ? "+ " : "− ") + money(Math.abs(ep), 0) + "m", { anchor: "middle", bold: true, size: 18 });
        T(svg, x + 55, 372, f[0] + " · returns " + Math.round(f[1] * 100) + "%", { anchor: "middle", size: 16, bold: true });
      });
      var a = (0.15 - rate) * 1000, b = (0.12 - rate) * 400;
      var msg;
      if (a > 0 && b > 0) msg = "At " + SB.fmt(rate * 100, 1) + "%, <b>both</b> firms earn more than their owners could elsewhere.";
      else if (a > 0) msg = "At " + SB.fmt(rate * 100, 1) + "%, Alfa creates value and <b>Beta destroys it</b>, even though Beta reports a profit.";
      else if (a === 0) msg = "At exactly 15%, Alfa just covers its cost of capital: zero economic profit.";
      else msg = "At " + SB.fmt(rate * 100, 1) + "%, <b>both destroy value</b>: owners would do better in bonds. Both still report accounting profits.";
      verdict.className = "verdict " + (a > 0 && b > 0 ? "good" : (a <= 0 ? "bad" : ""));
      verdict.innerHTML = msg;
    }
    k.refresh();
  })();

  /* ---------------- Part 2: persistence of profits ---------------- */
  (function () {
    var svg = $("#persist"); if (!svg) return;
    var firms = [[26, 4], [21, 0], [17, 1.5], [13, 0], [7, -2.5], [3, 0], [-2, -1]];
    var X = function (t) { return 70 + t / 20 * 460; }, Y = function (r) { return 330 - (r + 5) / 35 * 300; };
    function path(r0, p, upto) {
      var d = "";
      for (var t = 0; t <= upto; t += 0.5) { var r = 10 + p + (r0 - 10 - p) * Math.pow(0.78, t); d += (t ? " L" : "M") + X(t).toFixed(1) + "," + Y(r).toFixed(1); }
      return d;
    }
    function draw(upto) {
      clear(svg);
      L(svg, 70, 330, 535, 330); L(svg, 70, 330, 70, 25);
      [0, 10, 20, 30].forEach(function (r) { L(svg, 66, Y(r), 535, Y(r), r === 10 ? C.accent : "#efe7d6", r === 10 ? 1.5 : 1, r === 10 ? "6 4" : null); T(svg, 60, Y(r) + 5, r + "%", { anchor: "end", size: 13, fill: C.muted }); });
      T(svg, 530, Y(10) - 8, "average", { anchor: "end", size: 13, fill: C.accent, italic: true });
      [0, 5, 10, 15, 20].forEach(function (t) { T(svg, X(t), 352, String(t), { anchor: "middle", size: 13, fill: C.muted }); });
      T(svg, 300, 374, "years", { anchor: "middle", size: 14 });
      T(svg, 18, 180, "return on capital", { anchor: "middle", size: 14, transform: "rotate(-90 18 180)" });
      firms.forEach(function (f) {
        var col = f[1] > 2 ? C.olive : f[1] < -1 ? C.terra : C.grey;
        S("path", { d: path(f[0], f[1], upto), fill: "none", stroke: col, "stroke-width": f[1] !== 0 && Math.abs(f[1]) > 1 ? 3.5 : 2 }, svg);
      });
      L(svg, X(upto), 30, X(upto), 330, C.ink, 1, "3 3");
    }
    $$("[data-years]").forEach(function (b) { b.addEventListener("click", function () { $$("[data-years]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); }); draw(+b.dataset.years); }); });
    draw(20);
  })();

  /* ---------------- Activity: results board ---------------- */
  (function () {
    var svg = $("#game-chart"); if (!svg) return;
    var r = [SB.slider("g-r1", draw), SB.slider("g-r2", draw), SB.slider("g-r3", draw)];
    var names = ["Balanced", "Scarcity", "Association"];
    function draw() {
      clear(svg);
      var Y = function (v) { return 280 - v / 100 * 250; };
      L(svg, 60, 280, 530, 280); L(svg, 60, Y(50), 530, Y(50), C.grey, 1, "5 5");
      T(svg, 526, Y(50) - 6, "even split", { anchor: "end", size: 13, fill: C.muted, italic: true });
      r.forEach(function (s, i) {
        var v = s.get(), x = 90 + i * 150;
        R(svg, x, Y(v), 100, 280 - Y(v), [C.grey, C.mustard, C.olive][i], { rx: 3 });
        T(svg, x + 50, Y(v) - 8, v + " pts", { anchor: "middle", bold: true, size: 17 });
        T(svg, x + 50, 304, names[i], { anchor: "middle", size: 15, bold: true });
      });
      T(svg, 60, 330, "Average points per deal kept by sellers (out of 100)", { size: 14, fill: C.muted });
    }
    r.forEach(function (s) { s.refresh(); });
  })();

  /* ---------------- Part 3: added value calculator ---------------- */
  (function () {
    var svg = $("#av-range"); if (!svg) return;
    var tbody = $("#av-table tbody"), verdict = $("#av-verdict");
    var B = SB.slider("a-wtp", draw), c1 = SB.slider("a-c1", draw), c2 = SB.slider("a-c2", draw);
    var k = function (v) { return "R$ " + SB.fmt(v) + "k"; };
    function draw() {
      var b = B.get(), s1 = c1.get(), s2 = c2.get();
      var pos = function (v) { return Math.max(0, v); };
      var V = pos(b - Math.min(s1, s2));
      var rows = [
        ["Restaurant (buyer)", 0, V],
        ["Seller 1", pos(b - s2), V - pos(b - s2)],
        ["Seller 2", pos(b - s1), V - pos(b - s1)]
      ];
      tbody.innerHTML = "<tr class='hl'><td><b>Everyone</b></td><td>—</td><td><b>Total value " + k(V) + "</b></td></tr>" +
        rows.map(function (r) { return "<tr><td>" + r[0] + "</td><td>" + k(r[1]) + "</td><td><b>" + k(r[2]) + "</b></td></tr>"; }).join("");
      clear(svg);
      var X = function (v) { return 40 + v / 150 * 480; };
      L(svg, 40, 200, 525, 200);
      [0, 50, 100, 150].forEach(function (v) { L(svg, X(v), 200, X(v), 206); T(svg, X(v), 224, k(v), { anchor: "middle", size: 13, fill: C.muted }); });
      T(svg, 282, 250, "price of the oven", { anchor: "middle", size: 14 });
      if (V > 0) {
        var lo = Math.min(s1, s2), hi = Math.min(b, Math.max(s1, s2));
        R(svg, X(lo), 150, Math.max(4, X(hi) - X(lo)), 40, C.mustard, { stroke: C.deep, rx: 4 });
        T(svg, (X(lo) + X(hi)) / 2, 140, "the price must fall here", { anchor: "middle", size: 15, bold: true, fill: C.deep });
      }
      var marks = [[s1, "Seller 1", C.olive, 60], [s2, "Seller 2", C.terra, 95], [b, "Buyer's WTP", C.accent, 25]];
      marks.forEach(function (m) {
        L(svg, X(m[0]), m[3] + 6, X(m[0]), 200, m[2], 2.5, "4 3");
        T(svg, X(m[0]), m[3], m[1] + " " + k(m[0]), { anchor: "middle", size: 14, bold: true, fill: m[2] });
      });
      var msg, cls = "";
      if (V === 0) { msg = "<b>No deal.</b> Both ovens cost more to make than the restaurant would pay. No value can be created."; cls = "bad"; }
      else if (s1 === s2) { msg = "<b>The two sellers are identical.</b> Each one's added value is zero: if one leaves, the other does the same deal. Competition pushes the price down to cost, " + k(s1) + ". The buyer captures everything."; }
      else {
        var w = s1 < s2 ? "Seller 1" : "Seller 2", l = s1 < s2 ? "Seller 2" : "Seller 1", lo2 = Math.min(s1, s2), hi2 = Math.min(b, Math.max(s1, s2));
        msg = "<b>" + w + "</b> wins the deal, but can capture at most <b>" + k(hi2 - lo2) + "</b>: the gap to its next-best rival" + (b < Math.max(s1, s2) ? " (here, the buyer's WTP sets the limit)" : "") + ". " + l + " captures nothing. The price lies between " + k(lo2) + " and " + k(hi2) + "; bargaining decides where.";
        cls = "good";
      }
      verdict.className = "verdict " + cls; verdict.innerHTML = msg;
    }
    B.refresh(); c1.refresh(); c2.refresh();
  })();

  /* ---------------- Part 3: value net ---------------- */
  (function () {
    var svg = $("#net"), info = $("#net-info"); if (!svg) return;
    var nodes = {
      cust: { x: 280, y: 55, name: "Customers", fill: "#efdfbd", txt: "They buy your product. The more they value it relative to alternatives, the higher their WTP. Powerful customers (few, large, able to switch) take a bigger slice.", ex: "Example for a café: office workers, tourists, delivery apps that order on behalf of customers." },
      sup: { x: 280, y: 365, name: "Suppliers", fill: "#efdfbd", txt: "They provide your inputs: materials, labour, capital, services. Employees are suppliers too. Scarce suppliers have high added value and take a bigger slice.", ex: "Example: coffee farms, the roaster, baristas, the landlord, the bank." },
      rival: { x: 85, y: 210, name: "Competitors", fill: "#f3d9cf", txt: "Any player whose product makes customers value <b>yours less</b> when they have it, or makes suppliers less keen to supply you. Not only firms in your industry.", ex: "Example: the café next door, but also a coffee machine at the office, or an energy drink." },
      comp: { x: 475, y: 210, name: "Complementors", fill: "#e6e5c8", txt: "Any player whose product makes customers value <b>yours more</b> when they have both. You cooperate to grow the pie, and compete over how it is split.", ex: "Example: the bakery next door (coffee and pão de queijo), a co-working space upstairs, a food-delivery app." }
    };
    function draw(on) {
      clear(svg);
      Object.keys(nodes).forEach(function (k) { L(svg, 280, 210, nodes[k].x, nodes[k].y, C.rule, 3); });
      T(svg, 292, 135, "value flows", { size: 13, fill: C.muted, italic: true });
      Object.keys(nodes).forEach(function (k) {
        var n = nodes[k], g = S("g", { class: "clickable" + (on === k ? " on" : ""), tabindex: 0, role: "button", "aria-label": n.name }, svg);
        R(g, n.x - 80, n.y - 28, 160, 56, n.fill, { stroke: on === k ? C.ink : C.accent, rx: 10, sw: on === k ? 3 : 1.5 });
        T(g, n.x, n.y + 6, n.name, { anchor: "middle", bold: true, size: 18 });
        g.addEventListener("click", function () { select(k); });
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(k); } });
      });
      R(svg, 215, 180, 130, 60, C.deep, { rx: 12 });
      T(svg, 280, 217, "Your firm", { anchor: "middle", bold: true, size: 19, fill: "#fff" });
    }
    function select(k) { var n = nodes[k]; info.innerHTML = "<span class='tag'>" + n.name + "</span><p>" + n.txt + "</p><p class='note'>" + n.ex + "</p>"; draw(k); }
    draw(null);
  })();

  /* ---------------- Part 4: Rota ---------------- */
  (function () {
    var svg = $("#rota"); if (!svg) return;
    var verdict = $("#rota-verdict");
    var sc = {
      A: { p: 500, c: 300, msg: "<b>Rota keeps the advantage:</b> its margin doubles to 200 (rival: 100). This is the case textbooks often assume.", cls: "good" },
      B: { p: 420, c: 300, msg: "<b>Clients keep most of it:</b> a few large clients push the price down to 420. Customer delight jumps to 180; Rota's margin is only 120.", cls: "" },
      C: { p: 500, c: 380, msg: "<b>The engineers keep most of it:</b> they know the algorithms are their work and could take them to a rival. Pay rises push cost to 380; Rota's margin is only 120.", cls: "bad" }
    };
    function draw(k) {
      window.__rotaK = k;
      clear(svg);
      var base = { top: 30, bot: 380, vmin: 150, vmax: 650, w: 100, compact: true, show: 5, brace: false, unit: function (v) { return SB.fmt(v); } };
      stick(svg, Object.assign({}, base, { x: 110, wtp: 500, p: 400, c: 300, wts: 200 }));
      stick(svg, Object.assign({}, base, { x: 370, wtp: 600, p: sc[k].p, c: sc[k].c, wts: 200 }));
      T(svg, 160, 410, "The rival · creates 300", { anchor: "middle", bold: true, size: 16 });
      T(svg, 420, 410, "Rota · creates 400", { anchor: "middle", bold: true, size: 16 });
      [[C.delight, "customers"], [C.margin, "the firm"], [C.supply, "employees, suppliers"]].forEach(function (l, i) {
        R(svg, 60 + i * 160, 424, 14, 14, l[0], { stroke: C.deep, sw: 1 }); T(svg, 80 + i * 160, 436, l[1], { size: 14, fill: C.ink2 });
      });
      verdict.className = "verdict " + sc[k].cls; verdict.innerHTML = sc[k].msg + " Rota's competitive advantage is the same 100 in every scenario.";
      $$("[data-rota]").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.rota === k ? "true" : "false"); });
    }
    $$("[data-rota]").forEach(function (b) { b.addEventListener("click", function () { draw(b.dataset.rota); }); });
    draw("A");
  })();

  /* ---------------- Part 4: levers ---------------- */
  $$("[data-lever]").forEach(function (b) {
    b.addEventListener("click", function () {
      var box = $(".reveal-box", b), on = !box.classList.contains("shown");
      box.classList.toggle("shown", on); b.setAttribute("aria-pressed", on ? "true" : "false");
    });
    b.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); b.click(); } });
  });

  /* ---------------- Part 5: stakeholder map ---------------- */
  (function () {
    var svg = $("#stake"), info = $("#stake-info"); if (!svg) return;
    var groups = [
      ["Owners", "Capital, and they bear the risk of losses.", "A return at least as good as they could get elsewhere.", "No money to invest; the firm shrinks or is sold."],
      ["Employees", "Time, skills, effort, ideas, firm-specific know-how.", "Pay, security, learning, respect, a good place to work.", "Know-how walks out of the door; hiring and training costs rise."],
      ["Customers", "Revenue, and information about what they value.", "Products worth more to them than the price.", "Sales fall; the stick's top end collapses."],
      ["Suppliers", "Inputs, often tailored to the firm; credit.", "Fair prices, prompt payment, predictable orders.", "Worse terms, less cooperation, no special effort."],
      ["Lenders", "Credit.", "Interest and repayment on time.", "Credit dries up or becomes more expensive."],
      ["Communities", "Infrastructure, workers, the licence to operate.", "Jobs, taxes, respect for local life.", "Opposition, protests, delays."],
      ["Government", "Rules, infrastructure, education, contract enforcement.", "Taxes, compliance with the law.", "Fines, stricter regulation, licences withdrawn."],
      ["Complementors", "Products that make yours more valuable.", "A share of the larger pie.", "Customers' WTP for your product falls."]
    ];
    var cx = 280, cy = 230, Rr = 175;
    function draw(on) {
      clear(svg);
      groups.forEach(function (g, i) { var a = -Math.PI / 2 + i * 2 * Math.PI / groups.length; g.x = cx + Rr * Math.cos(a); g.y = cy + Rr * Math.sin(a); L(svg, cx, cy, g.x, g.y, C.rule, 2.5); });
      groups.forEach(function (g, i) {
        var el = S("g", { class: "clickable" + (on === i ? " on" : ""), tabindex: 0, role: "button", "aria-label": g[0] }, svg);
        R(el, g.x - 68, g.y - 22, 136, 44, ["#efdfbd", "#f6ecd6", "#e6e5c8"][i % 3], { stroke: on === i ? C.ink : C.accent, rx: 10, sw: on === i ? 3 : 1.5 });
        T(el, g.x, g.y + 6, g[0], { anchor: "middle", bold: true, size: 16 });
        el.addEventListener("click", function () { select(i); });
        el.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); select(i); } });
      });
      S("circle", { cx: cx, cy: cy, r: 58, fill: C.deep }, svg);
      T(svg, cx, cy + 7, "The firm", { anchor: "middle", bold: true, size: 19, fill: "#fff" });
    }
    function select(i) {
      var g = groups[i];
      info.innerHTML = "<span class='tag'>" + g[0] + "</span><p><b>Gives the firm:</b> " + g[1] + "</p><p><b>Wants in return:</b> " + g[2] + "</p><p class='note terra'><b>If they walk away:</b> " + g[3] + "</p>";
      draw(i);
    }
    draw(null);
  })();

  /* ---------------- Part 5: where do you stand? ---------------- */
  (function () {
    var v = $("#stand-verdict"); if (!v) return;
    var out = $("#stand-out");
    var sl = SB.slider("stand", function (x) {
      out.textContent = x < 35 ? "closer to Friedman" : x > 65 ? "closer to Freeman" : "in between";
      var txt;
      if (x < 35) txt = "You lean towards <b>shareholder primacy</b>. Be ready to answer: what happens when contracts cannot protect what employees or suppliers invest in the firm?";
      else if (x > 65) txt = "You lean towards <b>managing for stakeholders</b>. Be ready to answer: if managers serve everyone, how do owners check that they serve anyone well?";
      else txt = "You see merit in both. Many scholars do: both sides agree the firm must create value (a long stick) and differ on how to think about <b>its division</b>.";
      v.innerHTML = txt + " <i>Now find someone who chose differently and explain your position in one minute each.</i>";
    });
    sl.refresh();
  })();

  /* ---------------- Part 6: four moves ---------------- */
  (function () {
    var svg = $("#moves"); if (!svg) return;
    var verdict = $("#moves-verdict"), base = { wtp: 12, p: 7, c: 4, wts: 3 }, v = Object.assign({}, base);
    window.__moves = function () { return v; };
    function draw(msg, cls) {
      clear(svg);
      stick(svg, Object.assign({ x: 260, w: 110, top: 30, bot: 440, vmin: 0, vmax: 16, show: 5 }, v));
      verdict.className = "verdict " + (cls || "");
      verdict.innerHTML = (msg ? msg + "<br>" : "") + "Value created now: <b>" + money(v.wtp - v.wts) + "</b> (espresso: R$ 9).";
    }
    var moves = {
      wtp: function () { if (v.wtp >= 16) return ["The stick cannot grow further in this picture.", ""]; v.wtp += 1; return ["<b>Value created +R$ 1.</b> All of it goes to the customer unless the price also rises.", "good"]; },
      price: function () { if (v.p + 1 > v.wtp) return ["<b>Careful:</b> the price would pass the customer's WTP and she would walk away.", "bad"]; v.p += 1; return ["<b>Value moved, not created:</b> R$ 1 from the customer to the café.", ""]; },
      cost: function () { if (v.c - 1 < v.wts) return ["<b>Careful:</b> you would pay less than suppliers accept. They would walk away.", "bad"]; v.c -= 1; return ["<b>Value moved, not created:</b> R$ 1 from suppliers to the café.", ""]; },
      wts: function () { if (v.wts <= 0) return ["Willingness to sell cannot fall below zero.", ""]; v.wts -= 1; return ["<b>Value created +R$ 1.</b> Suppliers now need less to take part. The café can keep it by paying a little less, or share it.", "good"]; },
      reset: function () { v = Object.assign({}, base); return ["Back to the espresso.", ""]; }
    };
    $$("[data-move]").forEach(function (b) { b.addEventListener("click", function () { var r = moves[b.dataset.move](); draw(r[0], r[1]); }); });
    draw();
  })();

  /* ---------------- Part 6: the pharmacy ---------------- */
  (function () {
    var svg = $("#ph"); if (!svg) return;
    var verdict = $("#ph-verdict");
    var w = SB.slider("ph-wtp", draw), c = SB.slider("ph-cost", draw);
    function draw() {
      var a = w.get(), b = c.get(), net = a - b;
      clear(svg);
      var zero = 200, sc = 6;
      L(svg, 50, zero, 530, zero);
      [[a, "Extra WTP", C.olive], [-b, "Extra cost", C.terra], [net, "Change in value created", net >= 0 ? C.accent : C.terra]].forEach(function (d, i) {
        var x = 80 + i * 160, h = Math.abs(d[0]) * sc;
        R(svg, x, d[0] >= 0 ? zero - h : zero, 110, Math.max(2, h), d[2], { rx: 3 });
        T(svg, x + 55, d[0] >= 0 ? zero - h - 8 : zero + h + 22, (d[0] > 0 ? "+" : d[0] < 0 ? "−" : "") + money(Math.abs(d[0])), { anchor: "middle", bold: true, size: 18 });
        T(svg, x + 55, 368, d[1], { anchor: "middle", size: 15, bold: i === 2 });
      });
      var msg, cls;
      if (net > 0) { msg = "The service makes the stick <b>" + money(net) + " longer</b> per basket for this customer. Worth offering."; cls = "good"; }
      else if (net < 0) { msg = "The service makes the stick <b>" + money(-net) + " shorter</b> for this customer: it costs more than it is worth to them. Don't offer it to everyone."; cls = "bad"; }
      else { msg = "The service adds exactly what it costs. No value is created."; cls = ""; }
      verdict.className = "verdict " + cls; verdict.innerHTML = msg;
    }
    $$("[data-seg]").forEach(function (b) {
      b.addEventListener("click", function () {
        $$("[data-seg]").forEach(function (x) { x.setAttribute("aria-pressed", x === b ? "true" : "false"); });
        if (b.dataset.seg === "reg") { w.input.value = 15; } else { w.input.value = 1; }
        c.input.value = 4; w.refresh(); c.refresh();
      });
    });
    w.refresh(); c.refresh();
  })();

  /* ---------------- Ready-made working for the instructor (the Σ button) ---------------- */
  (function () {
    var val = function (id) { var e = document.getElementById(id); return e ? +e.value : 0; };
    var f = function (v) { return SB.fmt(Math.round(v * 100) / 100, v % 1 ? 1 : 0); };
    var eq = function (s) { return '<div class="eq">' + s + "</div>"; };
    function stickWork(v, unit) {
      unit = unit || "R$ ";
      var bad = v.p > v.wtp ? "<p><b>Note:</b> price is above WTP, so in reality there is no sale.</p>" :
                v.c < v.wts ? "<p><b>Note:</b> cost is below WTS, so in reality suppliers walk away.</p>" : "";
      return "<table><tr><th>Number</th><th>Value</th></tr>" +
        "<tr><td>Willingness to pay (WTP)</td><td>" + unit + f(v.wtp) + "</td></tr>" +
        "<tr><td>Price (P)</td><td>" + unit + f(v.p) + "</td></tr>" +
        "<tr><td>Cost (C)</td><td>" + unit + f(v.c) + "</td></tr>" +
        "<tr><td>Willingness to sell (WTS)</td><td>" + unit + f(v.wts) + "</td></tr></table>" +
        eq("Value created = WTP − WTS = " + f(v.wtp) + " − " + f(v.wts) + " = <b>" + unit + f(v.wtp - v.wts) + "</b>") +
        eq("Customer delight = WTP − P = " + f(v.wtp) + " − " + f(v.p) + " = <b>" + unit + f(v.wtp - v.p) + "</b>") +
        eq("Firm margin = P − C = " + f(v.p) + " − " + f(v.c) + " = <b>" + unit + f(v.p - v.c) + "</b>") +
        eq("Supplier surplus = C − WTS = " + f(v.c) + " − " + f(v.wts) + " = <b>" + unit + f(v.c - v.wts) + "</b>") +
        eq("Check: " + f(v.wtp - v.p) + " + " + f(v.p - v.c) + " + " + f(v.c - v.wts) + " = " + f(v.wtp - v.wts)) + bad;
    }
    function ep(name, r, cap, k) {
      var e = (r - k) * cap;
      return eq(name + ": (" + f(r * 100) + "% − " + f(k * 100) + "%) × R$ " + SB.fmt(cap) + "m = <b>" + (e >= 0 ? "+" : "−") + " R$ " + f(Math.abs(e)) + "m</b>");
    }
    window.WORKING = {
      espresso: function () { return stickWork({ wtp: 12, p: 7, c: 4, wts: 3 }) + "<p>If the price rises to R$ 8: customer 4, café 4, suppliers 1. Total still 9.</p>"; },
      play: function () { return "<p>With the sliders as they are now:</p>" + stickWork({ wtp: val("v-wtp"), p: val("v-p"), c: val("v-c"), wts: val("v-wts") }); },
      moves: function () { return "<p>The stick as it is now (after the moves you clicked):</p>" + stickWork(window.__moves ? window.__moves() : { wtp: 12, p: 7, c: 4, wts: 3 }); },
      routes: function () {
        var w = val("r-wtp"), s = val("r-wts"), d = (w - s) - 60;
        return eq("Rival: 100 − 40 = <b>60</b>") + eq("Your firm: " + w + " − " + s + " = <b>" + (w - s) + "</b>") +
          eq("Competitive advantage = " + (w - s) + " − 60 = <b>" + (d >= 0 ? "+" : "−") + Math.abs(d) + "</b>") +
          "<p>" + (d > 0 ? "Positive: you create more value than the rival." : d < 0 ? "Negative: a competitive disadvantage." : "Zero: no advantage.") + "</p>";
      },
      ab: function () {
        return "<table><tr><th></th><th>Alfa</th><th>Beta</th></tr>" +
          "<tr><td>Margin = profit ÷ revenue</td><td>150 ÷ 5,000 = <b>3.0%</b></td><td>48 ÷ 800 = <b>6.0%</b></td></tr>" +
          "<tr><td>Return on capital = profit ÷ capital</td><td>150 ÷ 1,000 = <b>15.0%</b></td><td>48 ÷ 400 = <b>12.0%</b></td></tr>" +
          "<tr><td>Capital charge = 14% × capital</td><td>0.14 × 1,000 = 140</td><td>0.14 × 400 = 56</td></tr>" +
          "<tr><td>Economic profit = profit − charge</td><td>150 − 140 = <b>+10</b></td><td>48 − 56 = <b>−8</b></td></tr>" +
          "<tr><td>Same, as (return − 14%) × capital</td><td>(15% − 14%) × 1,000 = +10</td><td>(12% − 14%) × 400 = −8</td></tr>" +
          "<tr><td>Market value = market-to-book × capital</td><td>1.1 × 1,000 = 1,100</td><td>2.25 × 400 = 900</td></tr></table><p>R$ million. Fictional firms.</p>";
      },
      k: function () {
        var k = val("k-rate") / 100;
        return "<p>Cost of capital now: <b>" + f(k * 100) + "%</b></p>" + ep("Alfa", 0.15, 1000, k) + ep("Beta", 0.12, 400, k) +
          "<p>Break-even: Alfa destroys value when the cost of capital is above <b>15%</b>, Beta above <b>12%</b> (where return = cost of capital).</p>";
      },
      game: function () {
        return "<p><b>Round 1 (balanced).</b> Total = pairs × 100. If one seller leaves, one buyer is left without a partner: one deal (100) is lost. Same for a buyer. Each player's added value = 100, so bargaining is open; splits near 50–50 are common.</p>" +
          "<p><b>Round 2 (scarcity).</b> Say 26 buyers and 23 sellers: total = 23 × 100 = 2,300.</p>" +
          eq("Without one seller: 22 deals = 2,200 → seller's added value = 2,300 − 2,200 = <b>100</b>") +
          eq("Without one buyer: still 23 deals = 2,300 → buyer's added value = 2,300 − 2,300 = <b>0</b>") +
          "<p>No buyer can capture more than 0 in a competitive market: sellers can push towards 100. In practice, splits drift towards 70–90 for sellers.</p>" +
          "<p><b>Round 3 (association).</b> Added values are unchanged. Sellers can gain more only by agreeing not to undercut each other; any seller is tempted to cheat.</p>";
      },
      av: function () {
        var b = val("a-wtp"), s1 = val("a-c1"), s2 = val("a-c2"), pos = function (x) { return Math.max(0, x); };
        var V = pos(b - Math.min(s1, s2)), noR = 0, no1 = pos(b - s2), no2 = pos(b - s1);
        var k = function (x) { return "R$ " + SB.fmt(x) + "k"; };
        return eq("Total value = WTP − lowest cost = " + b + " − " + Math.min(s1, s2) + " = <b>" + k(V) + "</b>") +
          "<table><tr><th>Player</th><th>Value without it</th><th>Added value</th></tr>" +
          "<tr><td>Restaurant</td><td>" + k(noR) + " (no buyer)</td><td><b>" + k(V - noR) + "</b></td></tr>" +
          "<tr><td>Seller 1</td><td>" + b + " − " + s2 + " = " + k(no1) + "</td><td><b>" + k(V - no1) + "</b></td></tr>" +
          "<tr><td>Seller 2</td><td>" + b + " − " + s1 + " = " + k(no2) + "</td><td><b>" + k(V - no2) + "</b></td></tr></table>" +
          (s1 < s2 && b > s1 ? "<p>Seller 1 makes the deal. Its margin P − " + s1 + " ≤ its added value " + (V - no1) + ", so the price is at most <b>" + k(Math.min(b, s2)) + "</b>; it is at least " + k(s1) + " (its cost). Price range: " + k(s1) + " to " + k(Math.min(b, s2)) + ".</p>" : "<p>Check the order of the costs: the lower-cost seller makes the deal.</p>");
      },
      rota: function () {
        var k = window.__rotaK || "A", sc = { A: [500, 300], B: [420, 300], C: [500, 380] }[k];
        var p = sc[0], c = sc[1];
        return "<p>R$ thousand per client per year. Scenario <b>" + k + "</b>.</p><table><tr><th></th><th>Rival</th><th>Rota</th></tr>" +
          "<tr><td>Value created = WTP − WTS</td><td>500 − 200 = 300</td><td>600 − 200 = 400</td></tr>" +
          "<tr><td>Customer delight = WTP − P</td><td>500 − 400 = 100</td><td>600 − " + p + " = <b>" + (600 - p) + "</b></td></tr>" +
          "<tr><td>Firm margin = P − C</td><td>400 − 300 = 100</td><td>" + p + " − " + c + " = <b>" + (p - c) + "</b></td></tr>" +
          "<tr><td>Employees and suppliers = C − WTS</td><td>300 − 200 = 100</td><td>" + c + " − 200 = <b>" + (c - 200) + "</b></td></tr></table>" +
          eq("Competitive advantage = 400 − 300 = <b>100</b> in every scenario") +
          "<p>Scenarios: A: P 500, C 300 · B: P 420, C 300 · C: P 500, C 380.</p>";
      },
      ph: function () {
        var w = val("ph-wtp"), c = val("ph-cost");
        return eq("Change in value created = extra WTP − extra cost = " + w + " − " + c + " = <b>R$ " + (w - c) + "</b> per basket") +
          "<p>Regular customer: 15 − 4 = <b>+R$ 11</b>. Occasional shopper: 1 − 4 = <b>−R$ 3</b>.</p>";
      },
      q01: function () {
        return "<p><b>Question 1 · the running shoes</b> (WTP 200, P 150, C 90, WTS 70)</p>" + stickWork({ wtp: 200, p: 150, c: 90, wts: 70 }) +
          "<p>Value created R$ 130; the shop captures its margin, R$ 60.</p>";
      }
    };
  })();
})();
