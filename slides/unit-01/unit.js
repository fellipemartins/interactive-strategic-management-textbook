/* =====================================================================
   Unit 1 slidebook · interactive visuals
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
  window.WORKING = window.WORKING || {};

  /* ---------------- 1.1 Narrow or broad definition ---------------- */
  (function () {
    var svg = $("#def-svg"); if (!svg) return;
    var verdict = $("#def-verdict"), mk = arrowDef(svg, "ar-def", C.deep);
    function draw(k) {
      clear(svg); mk = arrowDef(svg, "ar-def", C.deep);
      var broad = k === "broad";
      R(svg, broad ? 150 : 150, broad ? 30 : 160, 380, broad ? 340 : 210, C.pale, { stroke: C.accent, rx: 14 });
      T(svg, 340, broad ? 58 : 188, "STRATEGY", { anchor: "middle", bold: true, fill: C.accent, size: 15 });
      box(svg, 230, 80, 220, 60, broad ? C.soft : "#eee", "Goals\nwhat the firm is for", { size: 15 });
      box(svg, 230, 210, 220, 60, C.soft, "Means\nhow to reach the goals", { size: 15 });
      box(svg, 230, 300, 220, 50, C.oliveSoft, "Resources and actions", { size: 15 });
      L(svg, 340, 140, 340, 206, C.deep, 2, null, mk); L(svg, 340, 270, 340, 296, C.deep, 2, null, mk);
      if (!broad) {
        box(svg, 10, 80, 160, 60, "#fff", "Owners, board,\nfounder", { size: 14 });
        L(svg, 170, 110, 226, 110, C.deep, 2, null, mk);
        T(svg, 90, 165, "set the goals first", { anchor: "middle", italic: true, size: 14, fill: C.muted });
      } else {
        T(svg, 80, 110, "Choosing the", { anchor: "middle", italic: true, size: 14, fill: C.muted });
        T(svg, 80, 128, "goals is itself", { anchor: "middle", italic: true, size: 14, fill: C.muted });
        T(svg, 80, 146, "a strategic act", { anchor: "middle", italic: true, size: 14, fill: C.muted });
      }
      verdict.className = "verdict";
      verdict.innerHTML = broad ?
        "<b>Broad (Andrews, 1971):</b> deciding what the firm is <i>for</i> is part of strategy. Strategists also choose the purpose and the kind of company to be." :
        "<b>Narrow (Ansoff, 1965):</b> someone else sets the goals; strategists work out the means. Strategy starts after the purpose is decided.";
      press("[data-def]", $('[data-def="' + k + '"]'));
    }
    $$("[data-def]").forEach(function (b) { b.addEventListener("click", function () { draw(b.dataset.def); }); });
    draw("narrow");
  })();

  /* ---------------- 1.2 Deliberate and emergent ---------------- */
  (function () {
    var svg = $("#e-svg"); if (!svg) return;
    var verdict = $("#e-verdict");
    var real = SB.slider("e-real", draw), emer = SB.slider("e-emer", draw);
    function draw() {
      var r = real.get() / 100, e = emer.get() / 100;
      clear(svg);
      var mk = arrowDef(svg, "ar-e", C.deep);
      var H = 220, top = 60;              // height of the intended block = 100%
      var hDel = H * r, hUnr = H * (1 - r), hEm = H * e;
      // intended
      R(svg, 20, top, 110, H, C.soft, { stroke: C.deep, rx: 6 });
      T(svg, 75, top - 12, "Intended", { anchor: "middle", bold: true });
      T(svg, 75, top + H / 2 + 5, "100%", { anchor: "middle", size: 15 });
      // deliberate (flows right)
      if (hDel > 0) {
        R(svg, 200, top, 120, hDel, C.mustard, { stroke: C.deep, rx: 6 });
        T(svg, 260, top + hDel / 2 + 5, hDel > 30 ? "Deliberate " + Math.round(r * 100) + "%" : "", { anchor: "middle", size: 14, bold: true });
        L(svg, 132, top + hDel / 2, 196, top + hDel / 2, C.deep, 2, null, mk);
      }
      // unrealised (falls down)
      if (hUnr > 0) {
        R(svg, 200, top + H + 30, 120, Math.max(hUnr * .3, 4), "#e9e4da", { stroke: C.grey, rx: 6 });
        T(svg, 260, top + H + 30 + Math.max(hUnr * .3, 4) + 18, "Unrealised " + Math.round((1 - r) * 100) + "%", { anchor: "middle", size: 14, fill: C.muted });
        L(svg, 75, top + H + 2, 75, top + H + 30 + 10, C.grey, 1.5, "4 4");
        L(svg, 75, top + H + 40, 196, top + H + 40, C.grey, 1.5, "4 4", mk);
      }
      // emergent (comes from below/right into realised)
      var rx = 410, rTop = top + 10, realH = hDel + hEm;
      if (hEm > 0) {
        T(svg, 470, 22, "Emergent " + Math.round(e * 100) + "%", { anchor: "middle", size: 14, bold: true, fill: C.olive });
        L(svg, 470, 28, 470, rTop - 2, C.olive, 2, "5 4", mk);
      }
      if (realH > 0) {
        if (hDel > 0) R(svg, rx, rTop + hEm, 120, hDel, C.mustard, { stroke: C.deep, rx: 0 });
        if (hEm > 0) R(svg, rx, rTop, 120, hEm, C.oliveSoft, { stroke: C.olive, rx: 0 });
        R(svg, rx, rTop, 120, realH, "none", { stroke: C.deep, rx: 6 });
        if (hDel > 0) L(svg, 322, top + hDel / 2, 406, rTop + hEm + hDel / 2, C.deep, 2, null, mk);
      }
      T(svg, rx + 60, Math.min(rTop + realH + 24, 392), "Realised", { anchor: "middle", bold: true });
      var shareEm = realH > 0 ? Math.round(hEm / realH * 100) : 0;
      var msg, cls = "";
      if (r >= .95 && e <= .05) { msg = "<b>Purely deliberate:</b> everything intended happened and nothing unexpected did. Mintzberg: almost never seen in practice."; }
      else if (r <= .05 && e > 0) { msg = "<b>Purely emergent:</b> nothing intended happened, yet a pattern formed. The firm still has a strategy: the pattern."; cls = "bad"; }
      else if (realH === 0) { msg = "Nothing intended happened and no pattern formed: hard to imagine a real organisation like this."; cls = "bad"; }
      else { msg = "Realised strategy is <b>" + (100 - shareEm) + "% deliberate</b> and <b>" + shareEm + "% emergent</b>. " + Math.round((1 - r) * 100) + "% of the plan never happened."; cls = "good"; }
      verdict.className = "verdict " + cls; verdict.innerHTML = msg;
    }
    var presets = { planner: [100, 0], drift: [0, 80], real: [60, 40] };
    $$("[data-emer]").forEach(function (b) {
      b.addEventListener("click", function () { var v = presets[b.dataset.emer]; real.input.value = v[0]; emer.input.value = v[1]; real.refresh(); emer.refresh(); press("[data-emer]", b); });
    });
    real.refresh(); emer.refresh();
  })();

  /* ---------------- 1.3 Six elements ---------------- */
  (function () {
    var info = $("#six-info"); if (!info) return;
    var E = [
      ["Major intended and emergent initiatives", "Big choices, planned (acquisitions, entry, diversification) and unplanned (learning, innovation). Note that the field's own language includes <b>emergent</b> initiatives, as Mintzberg argued.", "strategy, acquisition, diversification, entry, alliances, innovation, learning", "Units 1, 6, 9, 11, 12"],
      ["Taken by general managers on behalf of owners", "<b>Who</b> decides, and <b>for whom</b>.", "CEO, top management, board, directors, incentives, agency, ownership", "Units 6, 10"],
      ["Involving use of resources", "What firms decide <b>with</b>.", "capabilities, assets, knowledge, technology, competence, slack", "Unit 8"],
      ["To enhance performance", "<b>Why</b> it matters.", "growth, advantage, returns, decline", "Unit 3"],
      ["Of firms", "The <b>unit of analysis</b>.", "firm, company, business unit, multibusiness, subsidiary", "Units 2, 10, 11"],
      ["In their external environments", "What firms <b>face</b>.", "industry, competition, market, uncertainty, risk", "Units 4, 5, 12"]
    ];
    $$("[data-six]").forEach(function (b) {
      b.addEventListener("click", function () {
        var e = E[+b.dataset.six];
        info.innerHTML = "<h3>" + e[0] + "</h3><p>" + e[1] + "</p><p><b>Typical words in strategy research:</b> <i>" + e[2] + "</i></p><p><b>Developed in:</b> " + e[3] + "</p>";
        press("[data-six]", b);
      });
    });
  })();

  /* ---------------- 1.4 Four views ---------------- */
  (function () {
    var svg = $("#views-svg"); if (!svg) return;
    var verdict = $("#view-verdict");
    var V = [["Consequentiality", "important effects"], ["Nominalist", "called strategic"], ["Role-based", "done by strategists"], ["Pattern", "an important pattern"]];
    var A = {
      ceo: [[1, 1, 1, 1], "<b>All four.</b> A strategist (role) holds a strategy meeting (label) as part of a habit of consulting clients (pattern), and it leads to a new product (consequence)."],
      retreat: [[0, 1, 1, 0], "<b>Nominalist</b>, and role-based if the top team runs it. It is <i>labelled</i> strategic and still serves purposes (coordination, legitimacy, symbolism), but it changes nothing: not strategic by its consequences."],
      intern: [[1, 0, 0, 0], "<b>Only consequentiality.</b> Nobody called it strategy and no strategist did it, but it changed a major decision. We could tell only <b>afterwards</b>."],
      greet: [[0, 0, 0, 1], "<b>Only the pattern view.</b> Repeated thousands of times, the greeting quietly <i>is</i> the firm's service position. (If it clearly changes results, consequentiality too.)"],
      board: [[1, 1, 1, 0], "<b>Consequentiality, nominalist and role-based.</b> Big effects, labelled strategic, done by the board. Not a recurring pattern: it happens once."]
    };
    function draw(k) {
      clear(svg);
      var on = k ? A[k][0] : [0, 0, 0, 0];
      V.forEach(function (v, i) {
        var x = 20 + (i % 2) * 270, y = 20 + Math.floor(i / 2) * 185;
        R(svg, x, y, 250, 165, on[i] ? C.mustard : "#f3efe6", { stroke: on[i] ? C.deep : C.rule, rx: 14 });
        T(svg, x + 125, y + 70, v[0], { anchor: "middle", bold: true, size: 20, fill: on[i] ? C.ink : C.muted });
        T(svg, x + 125, y + 98, "strategic because " , { anchor: "middle", size: 14, fill: on[i] ? C.ink2 : C.muted });
        T(svg, x + 125, y + 118, v[1], { anchor: "middle", size: 14, italic: true, fill: on[i] ? C.ink2 : C.muted });
        if (k) T(svg, x + 125, y + 148, on[i] ? "✓ strategic" : "– not under this view", { anchor: "middle", size: 14, bold: !!on[i], fill: on[i] ? C.deep : C.muted });
      });
      if (k) { verdict.className = "verdict"; verdict.innerHTML = A[k][1]; }
    }
    $$("[data-act]").forEach(function (b) { b.addEventListener("click", function () { draw(b.dataset.act); press("[data-act]", b); }); });
    draw(null);
  })();

  /* ---------------- 1.5 A stubborn fact ---------------- */
  (function () {
    var svg = $("#world-svg"); if (!svg) return;
    var firms = [[24, 21], [18, 6], [14, 17], [6, 9], [3, 2]];  // start, level reached in reality
    function draw(k) {
      clear(svg);
      var X = function (t) { return 60 + t / 10 * 470; }, Y = function (v) { return 320 - v / 26 * 280; };
      L(svg, 60, 30, 60, 320, C.ink, 1.5); L(svg, 60, 320, 540, 320, C.ink, 1.5);
      T(svg, 300, 355, "years", { anchor: "middle", size: 15, fill: C.muted });
      T(svg, 22, 175, "return on capital (%)", { anchor: "middle", size: 14, fill: C.muted, transform: "rotate(-90 22 175)" });
      L(svg, 60, Y(10), 540, Y(10), C.grey, 1.2, "5 5"); T(svg, 536, Y(10) - 8, "normal return", { anchor: "end", size: 13, fill: C.muted });
      var cols = [C.deep, C.terra, C.accent, C.olive, C.grey];
      firms.forEach(function (f, i) {
        var pts = [];
        for (var t = 0; t <= 10; t++) {
          var target = k === "theory" ? 10 : f[1];
          var v = target + (f[0] - target) * Math.exp(-t / (k === "theory" ? 2.2 : 1.6));
          pts.push(X(t) + "," + Y(v));
        }
        S("polyline", { points: pts.join(" "), fill: "none", stroke: cols[i], "stroke-width": 2.5 }, svg);
      });
      T(svg, 300, 22, k === "theory" ? "Perfect competition: everyone converges to normal" : "Observed: some firms stay above (or below) for years", { anchor: "middle", bold: true, size: 15 });
      press("[data-world]", $('[data-world="' + k + '"]'));
    }
    $$("[data-world]").forEach(function (b) { b.addEventListener("click", function () { draw(b.dataset.world); }); });
    draw("theory");
  })();

  /* ---------------- 1.5 Case: two supermarket chains ---------------- */
  (function () {
    var info = $("#ev-info"); if (!info) return;
    var E = {
      price: ["Compare prices for the same basket", "<b>If A charges clearly more</b> than B for the same goods, that supports the consumer group: high profits from <b>market power</b> (SCP).<br><b>If A charges the same or less</b>, its higher return must come from somewhere else: lower costs (Demsetz)."],
      cost: ["Compare costs per sale", "<b>If A's costs are much lower</b> (logistics, waste, turnover), that supports A: profits from <b>superior efficiency</b>.<br><b>If costs are similar</b>, the extra return must come from higher prices: back to market power."],
      towns: ["Margins where A faces strong rivals", "<b>If A's margins collapse</b> where it has strong competitors, its profits elsewhere probably depend on <b>dominance</b>.<br><b>If A stays more profitable</b> even against strong rivals, efficiency is the better explanation. And both can be true at once: an efficient firm can also have market power in some towns."]
    };
    $$("[data-ev]").forEach(function (b) {
      b.addEventListener("click", function () { var e = E[b.dataset.ev]; info.innerHTML = "<h3>" + e[0] + "</h3><p>" + e[1] + "</p>"; press("[data-ev]", b); });
    });
  })();

  /* ---------------- 1.5 Ricardian rents ---------------- */
  (function () {
    var svg = $("#ri-svg"); if (!svg) return;
    var verdict = $("#ri-verdict");
    var cost = [20, 28, 36, 46, 58, 72];   // cost per sack on plots ranked from most to least fertile
    var n = SB.slider("ri-n", draw);
    function draw() {
      var k = n.get(), price = cost[k - 1];
      clear(svg);
      var X = function (i) { return 70 + i * 78; }, Y = function (v) { return 340 - v / 80 * 300; };
      L(svg, 60, 30, 60, 340, C.ink, 1.5); L(svg, 60, 340, 545, 340, C.ink, 1.5);
      T(svg, 22, 185, "R$ per sack", { anchor: "middle", size: 14, fill: C.muted, transform: "rotate(-90 22 185)" });
      cost.forEach(function (c, i) {
        var used = i < k;
        if (used && price > c) R(svg, X(i), Y(price), 66, Y(c) - Y(price), C.mustard, { stroke: C.deep, sw: 1 });
        R(svg, X(i), Y(c), 66, 340 - Y(c), used ? C.oliveSoft : "#eee", { stroke: used ? C.olive : C.rule, sw: 1 });
        T(svg, X(i) + 33, Y(c) + 18, String(c), { anchor: "middle", size: 14, fill: used ? C.ink : C.muted });
        T(svg, X(i) + 33, 360, "Plot " + (i + 1), { anchor: "middle", size: 13, fill: used ? C.ink : C.muted });
        if (used && price > c) T(svg, X(i) + 33, (Y(price) + Y(c)) / 2 + 5, "+" + (price - c), { anchor: "middle", size: 14, bold: true });
      });
      L(svg, 60, Y(price), 545, Y(price), C.terra, 2.5, "7 5");
      T(svg, 540, Y(price) - 8, "price R$ " + price + " (cost on plot " + k + ")", { anchor: "end", size: 14, bold: true, fill: C.terra });
      T(svg, 300, 385, "most fertile  →  least fertile", { anchor: "middle", size: 13, fill: C.muted });
      var total = 0; for (var i = 0; i < k; i++) total += price - cost[i];
      verdict.className = "verdict" + (k > 1 ? " good" : "");
      verdict.innerHTML = k === 1 ? "Only the best plot is farmed: price = its cost, so <b>no rent</b> yet." :
        "Price is set by plot " + k + ", the worst in use. Plot 1 earns a rent of <b>R$ " + (price - cost[0]) + "</b> per sack; all plots together, R$ " + total + ". The marginal plot earns <b>no rent</b>.";
    }
    window.WORKING.ricardo = function () {
      var k = n.get(), price = cost[k - 1], rows = "", total = 0;
      for (var i = 0; i < cost.length; i++) {
        var used = i < k, r = used ? price - cost[i] : 0; total += r;
        rows += "<tr><td>Plot " + (i + 1) + "</td><td>R$ " + cost[i] + "</td><td>" + (used ? "farmed" : "not farmed") + "</td><td>" + (used ? price + " − " + cost[i] + " = <b>R$ " + r + "</b>" : "–") + "</td></tr>";
      }
      return "<p>Plots needed: <b>" + k + "</b>. The price must cover the cost on the worst plot in use, so <b>price = R$ " + price + "</b>.</p>" +
        "<table><tr><th>Plot</th><th>Cost per sack</th><th>In use?</th><th>Rent per sack = price − cost</th></tr>" + rows + "</table>" +
        '<div class="eq">Rent per sack, all farmed plots together = <b>R$ ' + total + "</b></div><p>Raise demand by one plot and every farmed plot's rent rises by the cost gap between the old and the new marginal plot.</p>";
    };
    n.refresh();
  })();

  /* ---------------- 1.5 Map of the rival answers ---------------- */
  (function () {
    var svg = $("#map-svg"); if (!svg) return;
    var info = $("#map-info");
    // x: 0 = outside the firm, 1 = inside; y: 0 = fully rational (top), 1 = boundedly rational (bottom)
    var M = [
      ["Industry structure", .14, .14, "Industry structure and position", "Rational, optimising", "Choose and shape attractive industries; position well", "4, 5, 7"],
      ["Institutional", .14, .78, "Conformity, legitimacy, national systems", "Norm-following", "Read the institutional rules of the game", "12"],
      ["Efficiency and luck", .5, .26, "Superior efficiency, luck, costly imitation", "Rational, under uncertainty", "Be better, and recognise the role of luck", "3, 8"],
      ["Resources", .8, .2, "Scarce, hard-to-copy resources", "Mostly rational", "Build and protect distinctive resources", "8"],
      ["Boundaries & governance", .66, .5, "Efficient boundaries; aligned incentives", "Self-interested; bounded (TCE)", "Make or buy wisely; govern well", "10"],
      ["General management", .86, .4, "Better judgement at the top", "Skilled, purposeful", "Hire and develop excellent general managers", "1, 6"],
      ["Behavioral", .76, .82, "How firms search, learn and decide", "Boundedly rational", "Design better decision processes", "6"],
      ["Evolutionary", .46, .9, "Fit between routines and the environment", "Boundedly rational, routine-driven", "Build routines for change; expect selection", "6, 8"],
      ["Stakeholder", .4, .62, "Value created with and for stakeholders", "Relational, ethical", "Manage for stakeholders, not only shareholders", "3, 10"]
    ];
    var sel = null;
    function draw() {
      clear(svg);
      var x0 = 70, y0 = 30, W = 470, H = 360;
      R(svg, x0, y0, W, H, "#fffdf8", { stroke: C.rule, rx: 6 });
      L(svg, x0 + W / 2, y0, x0 + W / 2, y0 + H, C.rule, 1.5, "5 5"); L(svg, x0, y0 + H / 2, x0 + W, y0 + H / 2, C.rule, 1.5, "5 5");
      T(svg, x0 + W * .25, y0 + H + 26, "← outside the firm", { anchor: "middle", size: 14, fill: C.muted });
      T(svg, x0 + W * .75, y0 + H + 26, "inside the firm →", { anchor: "middle", size: 14, fill: C.muted });
      T(svg, x0 + W / 2, y0 + H + 46, "Where does the advantage come from?", { anchor: "middle", size: 14, bold: true, fill: C.ink2 });
      T(svg, 24, y0 + H * .25, "fully rational", { anchor: "middle", size: 13, fill: C.muted, transform: "rotate(-90 24 " + (y0 + H * .25) + ")" });
      T(svg, 24, y0 + H * .75, "boundedly rational", { anchor: "middle", size: 13, fill: C.muted, transform: "rotate(-90 24 " + (y0 + H * .75) + ")" });
      T(svg, 48, y0 + H / 2, "Managers are…", { anchor: "middle", size: 13, bold: true, fill: C.ink2, transform: "rotate(-90 48 " + (y0 + H / 2) + ")" });
      M.forEach(function (m, i) {
        var cx = x0 + m[1] * W, cy = y0 + m[2] * H, on = sel === i;
        var g = S("g", { style: "cursor:pointer", tabindex: 0, role: "button", "aria-label": m[0] }, svg);
        var w = m[0].length * 7.6 + 20;
        R(g, cx - w / 2, cy - 15, w, 30, on ? C.mustard : C.soft, { stroke: on ? C.deep : C.accent, rx: 15 });
        T(g, cx, cy + 5, m[0], { anchor: "middle", size: 14, bold: on });
        var go = function () { sel = i; draw(); info.innerHTML = "<h3>" + m[0] + "</h3><p><b>What causes persistent differences?</b> " + m[3] + "</p><p><b>Assumption about managers:</b> " + m[4] + "</p><p><b>What it tells managers to do:</b> " + m[5] + "</p><p><b>Studied in:</b> Unit " + m[6] + "</p>"; };
        g.addEventListener("click", go);
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
      });
    }
    draw();
  })();

  /* ---------------- 1.6 Timeline of eras ---------------- */
  (function () {
    var svg = $("#tl-svg"); if (!svg) return;
    var info = $("#tl-info");
    var E = [
      ["Planning", "1960s", "How do we prepare the firm's future?", "Budgets projected years ahead, forecasts, economic models, Shell's scenarios.", "Plans gathered dust while managers decided as before. <b>Planning is not strategy.</b>", "GE 1969: strategic business units, each with a strategic plan."],
      ["Portfolio", "1970s", "How should a company with many businesses allocate money among them?", "BCG growth–share matrix (stars, cash cows, question marks, dogs); product life cycle; corporate vs business strategy.", "Many unrelated conglomerates added little value; the fashion turned to the core business.", "GE 1977: six sectors to manage the portfolio."],
      ["Positioning", "late 1970s–1980s", "How do we win against competitors?", "Porter's Five Forces and generic strategies; market share, quality, the experience curve.", "The rationalist sequence (analyse → formulate → implement) led to wish-driven strategy.", "GE 1981: only #1 or #2 in each world market."],
      ["Resources", "1980s–1990s", "What is distinctive about this firm?", "Resource-based view; distinctive capabilities.", "If no recipe works for everyone, advantage must rest on something distinctive. Formulation and implementation merge.", ""],
      ["Learning", "1990s onwards", "How do we keep renewing the firm in a turbulent world?", "Organisational learning; dynamic capabilities (sense, seize, reconfigure); complexity theory.", "Open question: evolution at the margin, or a revolution that drops the idea that the future can be planned?", ""]
    ];
    var sel = null;
    function draw() {
      clear(svg);
      L(svg, 20, 80, 980, 80, C.deep, 3);
      E.forEach(function (e, i) {
        var x = 30 + i * 192, on = sel === i;
        var g = S("g", { style: "cursor:pointer", tabindex: 0, role: "button", "aria-label": e[0] + " era" }, svg);
        R(g, x, 40, 175, 80, on ? C.mustard : C.soft, { stroke: on ? C.deep : C.accent, rx: 10 });
        T(g, x + 87, 74, e[0], { anchor: "middle", bold: true, size: 20 });
        T(g, x + 87, 100, e[1], { anchor: "middle", size: 15, fill: C.ink2 });
        var go = function () {
          sel = i; draw();
          info.innerHTML = "<h3>" + e[0] + " · " + e[1] + "</h3><p><b>Question:</b> " + e[2] + "</p><p><b>Tools:</b> " + e[3] + "</p><p><b>What went wrong / what it taught:</b> " + e[4] + "</p>" + (e[5] ? "<p><b>At GE:</b> " + e[5] + "</p>" : "");
        };
        g.addEventListener("click", go);
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); go(); } });
      });
    }
    draw();
  })();

  /* ---------------- 1.7 Market share and profit ---------------- */
  (function () {
    var svg = $("#share-svg"); if (!svg) return;
    var verdict = $("#share-verdict"), story = "a", bought = false;
    var base = { share: 20, profit: 12 };
    function outcome() {
      if (!bought) return base;
      return story === "a" ? { share: 30, profit: 15 } : { share: 30, profit: 4 };
    }
    function draw() {
      clear(svg);
      var mk = arrowDef(svg, "ar-s", C.deep), o = outcome();
      if (story === "a") {
        box(svg, 40, 60, 190, 70, C.soft, "Market share\n(scale economies)");
        box(svg, 330, 60, 190, 70, C.oliveSoft, "Profitability");
        L(svg, 232, 95, 326, 95, C.deep, 3, null, mk);
        T(svg, 280, 84, "causes", { anchor: "middle", size: 14, italic: true, fill: C.muted });
      } else {
        box(svg, 185, 20, 190, 60, C.mustard, "Underlying\ncompetitive advantage");
        box(svg, 40, 120, 190, 60, C.soft, "Market share");
        box(svg, 330, 120, 190, 60, C.oliveSoft, "Profitability");
        L(svg, 240, 82, 150, 116, C.deep, 3, null, mk); L(svg, 320, 82, 410, 116, C.deep, 3, null, mk);
        L(svg, 232, 150, 326, 150, C.grey, 1.5, "5 5"); T(svg, 280, 142, "no arrow", { anchor: "middle", size: 13, italic: true, fill: C.muted });
      }
      // bars
      var Y = function (v, max) { return 350 - v / max * 120; };
      R(svg, 120, Y(o.share, 40), 70, 350 - Y(o.share, 40), C.accent, { stroke: C.deep, sw: 1 });
      R(svg, 370, Y(o.profit, 20), 70, 350 - Y(o.profit, 20), o.profit < base.profit ? C.terra : C.olive, { stroke: C.deep, sw: 1 });
      L(svg, 80, 350, 480, 350, C.ink, 1.5);
      T(svg, 155, 372, "Market share " + o.share + "%", { anchor: "middle", size: 14, bold: true });
      T(svg, 405, 372, "Return on capital " + o.profit + "%", { anchor: "middle", size: 14, bold: true });
      press("[data-story]", $('[data-story="' + story + '"]'));
      if (!bought) { verdict.className = "verdict"; verdict.innerHTML = "Today: share " + base.share + "%, return " + base.profit + "%. Pick a story, then follow the consultant's advice."; }
      else if (story === "a") { verdict.className = "verdict good"; verdict.innerHTML = "<b>If (a) is true:</b> more volume brings scale economies that more than pay for the price cut. Share 30%, return 15%. The advice works."; }
      else { verdict.className = "verdict bad"; verdict.innerHTML = "<b>If (b) is true:</b> share rises, but the firm has no new advantage. The price cut just lowers its margin. Share 30%, return 4%. The advice <b>destroys</b> profit. Same correlation, opposite advice: evidence needs a <b>model</b>."; }
    }
    $$("[data-story]").forEach(function (b) { b.addEventListener("click", function () { story = b.dataset.story; draw(); }); });
    $("#buy-share").addEventListener("click", function () { bought = true; draw(); });
    $("#buy-reset").addEventListener("click", function () { bought = false; draw(); });
    window.WORKING.share = function () {
      return "<p>Illustrative firm: revenue R$ 100m at today's prices, capital R$ 50m, share 20%, operating profit R$ 6m.</p>" +
        '<div class="eq">Today: return = 6 ÷ 50 = <b>12%</b></div>' +
        "<p><b>Cut prices 10%; share rises to 30%</b> (volume × 1.5): revenue = 100 × 0.9 × 1.5 = R$ 135m.</p>" +
        "<p><b>Story (a), scale economies:</b> cost per unit falls enough that operating profit reaches R$ 7.5m.</p>" +
        '<div class="eq">Return = 7.5 ÷ 50 = <b>15%</b></div>' +
        "<p><b>Story (b), no new advantage:</b> cost per unit does not fall; the margin shrinks and profit falls to R$ 2m.</p>" +
        '<div class="eq">Return = 2 ÷ 50 = <b>4%</b></div><p>Numbers are illustrative, to show the logic, not estimates.</p>';
    };
    draw();
  })();

  /* ---------------- 1.9 The kernel ---------------- */
  (function () {
    var svg = $("#kernel-svg"), steps = $("#kernel-steps"); if (!svg || !steps) return;
    function draw(n) {
      clear(svg);
      var mk = arrowDef(svg, "ar-k", C.deep);
      var B = [[30, 120, "Diagnosis", "what is critical?"], [210, 120, "Guiding policy", "the overall approach"], [390, 120, "Coherent actions", "that reinforce each other"]];
      B.forEach(function (b, i) {
        var on = n >= i + 2;
        R(svg, b[0], b[1], 150, 90, on ? (i === 0 ? C.mustard : i === 1 ? C.soft : C.oliveSoft) : "#f3efe6", { stroke: on ? C.deep : C.rule, rx: 10 });
        T(svg, b[0] + 75, b[1] + 42, b[2], { anchor: "middle", bold: true, size: 17, fill: on ? C.ink : C.muted });
        T(svg, b[0] + 75, b[1] + 66, b[3], { anchor: "middle", size: 13, italic: true, fill: on ? C.ink2 : C.muted });
        if (i < 2 && n >= i + 3) L(svg, b[0] + 152, 165, b[0] + 176, 165, C.deep, 2.5, null, mk);
      });
      if (n >= 5) {
        S("path", { d: "M465,212 C465,320 105,320 105,214", fill: "none", stroke: C.olive, "stroke-width": 2.5, "stroke-dasharray": "6 5", "marker-end": mk }, svg);
        T(svg, 285, 312, "what the firm learns from acting", { anchor: "middle", size: 14, italic: true, fill: C.olive });
      }
      T(svg, 285, 70, n === 1 ? "The kernel: three parts" : "", { anchor: "middle", size: 18, bold: true, fill: C.accent });
    }
    steps.addEventListener("sb:step", function (e) { draw(e.detail); });
  })();

  /* ---------------- 1.9 Mission: swap the name ---------------- */
  (function () {
    var text = $("#mis-text"); if (!text) return;
    var verdict = $("#mis-verdict"), btn = $("#mis-swap");
    var M = [
      ["Transportadora Rápida", "Transportes Veloz", "To be the best logistics company, exceeding customer expectations and creating value for all our stakeholders.", true,
        "<b>Still makes sense with the rival's name.</b> It names no customer, no challenge, no choice. Fluff: at most a label (nominalist view), not a strategy."],
      ["Café Serra Alta", "Torrefação Boa Vista", "To bring Brazil's small mountain farms to the best cafés in the country, buying lot by lot from the farmers we know.", false,
        "<b>It no longer fits.</b> The rival does not buy lot by lot from those farmers. The statement points to a real choice and a real capability; it can inform a guiding policy."],
      ["Farmácia Vila Nova", "Drogaria Central", "To be our neighbourhood's trusted pharmacy: the pharmacist who knows each regular customer, and delivery within the hour.", false,
        "<b>It mostly no longer fits</b>, unless the rival also built that service. It describes a position and how to hold it. Still not a full strategy: there is no diagnosis."]
    ];
    var cur = null, swapped = false;
    function show() {
      if (cur === null) return;
      var m = M[cur], name = swapped ? m[1] : m[0];
      text.innerHTML = "<h3>" + name + "</h3><p><i>“" + m[2] + "”</i></p>";
      verdict.className = "verdict" + (swapped ? (m[3] ? " bad" : " good") : "");
      verdict.innerHTML = swapped ? m[4] : "Predict: would it still make sense for a rival?";
      btn.textContent = swapped ? "Back to the original name" : "Swap in a rival's name";
    }
    $$("[data-mis]").forEach(function (b) { b.addEventListener("click", function () { cur = +b.dataset.mis; swapped = false; press("[data-mis]", b); show(); }); });
    btn.addEventListener("click", function () { if (cur === null) return; swapped = !swapped; show(); });
  })();
})();
