/* =====================================================================
   Unit 4 slidebook · interactive visuals
   Uses window.SB (slidebook.js) and window.Depth (depth.js, 3D only where
   depth explains something: the layers and the strategic-group map).
   All numbers are illustrative unless the screen says otherwise.
   ===================================================================== */
(function () {
  "use strict";
  var $ = SB.$, $$ = SB.$$, S = SB.svg, D = window.Depth;
  var C = {
    ink: "#2b2620", ink2: "#4a4136", muted: "#7a6e5e", rule: "#d9cfbc", pale: "#f6ecd6", panel: "#f4eedf",
    accent: "#9a6512", deep: "#7d5009", mustard: "#d4a03a", olive: "#6e6c2c", oliveSoft: "#e6e5c8",
    terra: "#b8573a", terraSoft: "#f3d9cf", grey: "#a89c88", sea: "#c9c79a"
  };
  var reduce = D ? D.reduce : false;
  function clear(svg) { while (svg.firstChild) svg.removeChild(svg.firstChild); return svg; }
  function T(p, x, y, s, o) {
    o = o || {};
    var t = S("text", { x: x, y: y, "font-size": o.size || 15, fill: o.fill || C.ink, "text-anchor": o.anchor || "start",
      "font-weight": o.bold ? "bold" : "normal", "font-style": o.italic ? "italic" : "normal", transform: o.transform }, p);
    t.textContent = s;
    return t;
  }
  function L(p, x1, y1, x2, y2, stroke, w, dash) { return S("line", { x1: x1, y1: y1, x2: x2, y2: y2, stroke: stroke || C.ink, "stroke-width": w || 1.5, "stroke-dasharray": dash }, p); }
  function R(p, x, y, w, h, fill, o) { o = o || {}; return S("rect", { x: x, y: y, width: Math.max(0, w), height: Math.max(0, h), fill: fill, stroke: o.stroke, "stroke-width": o.sw || 1.5, rx: o.rx || 0, opacity: o.op }, p); }
  function num(n) { return Math.round(n).toLocaleString("en-US"); }
  function press(list, el) { list.forEach(function (b) { b.setAttribute("aria-pressed", b === el ? "true" : "false"); }); }
  function arrowDefs(svg, id, color) {
    var defs = S("defs", {}, svg);
    var m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    S("path", { d: "M0,0 L10,5 L0,10 z", fill: color }, m);
    return "url(#" + id + ")";
  }
  /* run fn every frame only while el is on screen */
  function whileVisible(el, fn) {
    var on = false, raf = 0, t0 = performance.now();
    function loop(now) { fn((now - t0) / 1000); raf = requestAnimationFrame(loop); }
    if (!("IntersectionObserver" in window)) { requestAnimationFrame(loop); return; }
    new IntersectionObserver(function (es) {
      es.forEach(function (e) {
        if (e.isIntersecting && !on) { on = true; raf = requestAnimationFrame(loop); }
        else if (!e.isIntersecting && on) { on = false; cancelAnimationFrame(raf); }
      });
    }).observe(el);
  }
  window.WORKING = window.WORKING || {};

  /* ===== 01 · THE COMMITTEE'S FUND ===== */
  var IND = [
    { k: "air", n: "Domestic airlines", d: "Millions of passengers; the market grew for most of two decades; three big carriers." },
    { k: "b3", n: "Stock exchange (B3)", d: "Runs Brazil's stock exchange and the systems behind it. Not a household name." },
    { k: "pha", n: "Pharmacy chains", d: "Big chains keep opening stores; an ageing population buys more medicines." },
    { k: "cem", n: "Cement", d: "Heavy plants, a few producers in each region; sales rise and fall with construction." },
    { k: "del", n: "Food-delivery apps", d: "Used by millions every week; one app has led the market for years." }
  ];
  function fundGet(key) {
    var v = SB.store.get(key);
    if (!v && key === "fund2") v = SB.store.get("fund1");
    if (!v) v = { air: 20, b3: 20, pha: 20, cem: 20, del: 20 };
    return v;
  }
  function fund(el) {
    var key = el.dataset.key, rows = $(".fund-rows", el), tot = $(".fund-total", el), v = fundGet(key);
    IND.forEach(function (it) {
      var r = document.createElement("div");
      r.className = "fund-row";
      r.innerHTML = '<span class="nm">' + it.n + '</span><span class="ctl"><button type="button" class="mi" aria-label="Less for ' + it.n + '">−</button><output></output><button type="button" class="pl" aria-label="More for ' + it.n + '">+</button></span><span class="ds">' + it.d + '</span><span class="bar"><i></i></span>';
      rows.appendChild(r);
      $(".mi", r).addEventListener("click", function () { if (v[it.k] > 0) { v[it.k] -= 10; save(); } });
      $(".pl", r).addEventListener("click", function () { if (sum() < 100) { v[it.k] += 10; save(); } });
      it["row_" + key] = r;
    });
    function sum() { return IND.reduce(function (a, it) { return a + v[it.k]; }, 0); }
    function save() { SB.store.set(key, v); draw(); drawCompare(); }
    function draw() {
      var s = sum();
      IND.forEach(function (it) {
        var r = it["row_" + key];
        $("output", r).textContent = "R$ " + v[it.k] + " m";
        $(".bar i", r).style.width = v[it.k] + "%";
        $(".mi", r).disabled = v[it.k] <= 0;
        $(".pl", r).disabled = s >= 100;
      });
      tot.textContent = s === 100 ? "Total: R$ 100 million ✓" : "Total: R$ " + s + " million · R$ " + (100 - s) + " million still to place";
      tot.className = "fund-total " + (s === 100 ? "ok" : "no");
    }
    draw();
  }
  function drawCompare() {
    var svg = $("#fund-compare"); if (!svg) return;
    clear(svg);
    var a = fundGet("fund1"), b = fundGet("fund2"), x0 = 170, W = 300;
    var M = Math.max(50, Math.ceil(Math.max.apply(null, IND.map(function (it) { return Math.max(a[it.k], b[it.k]); })) / 10) * 10);
    L(svg, x0, 20, x0, 300, C.rule, 1);
    [0, M / 2, M].forEach(function (v) { var x = x0 + v / M * W; L(svg, x, 20, x, 300, C.rule, 1, v ? "3 4" : null); T(svg, x, 318, "R$ " + v + " m", { size: 12, anchor: "middle", fill: C.muted }); });
    IND.forEach(function (it, i) {
      var y = 30 + i * 54;
      T(svg, x0 - 10, y + 20, it.n, { anchor: "end", size: 14, bold: true });
      var wa = a[it.k] / M * W, wb = b[it.k] / M * W;
      R(svg, x0, y, wa, 16, C.accent, { op: 0.3 });
      R(svg, x0, y + 20, wb, 16, C.accent);
      T(svg, x0 + wa + 5, y + 13, String(a[it.k]), { size: 12, fill: C.muted });
      var d = b[it.k] - a[it.k];
      T(svg, x0 + wb + 5, y + 33, b[it.k] + (d ? "  (" + (d > 0 ? "+" : "") + d + ")" : ""), { size: 12, bold: true, fill: d > 0 ? C.olive : d < 0 ? C.terra : C.ink });
    });
  }
  $$(".fund").forEach(fund);
  drawCompare();

  /* ===== 02 · LAYERS (3D) ===== */
  (function () {
    var scene = $("#layers-scene"); if (!scene || !D) return;
    var st = D.stage(scene, 360, 360, { ay: "70%", rx: "62deg" });
    var LAY = [
      { n: "Common environment", w: 360, c: C.grey },
      { n: "Industry", w: 280, c: C.mustard },
      { n: "Strategic group", w: 200, c: C.olive },
      { n: "Your airline", w: 120, c: C.accent }
    ];
    var H = 12, gap = 64, apart = true;
    LAY.forEach(function (l, i) {
      l.el = D.box({ w: l.w, d: l.w, h: H, x: (360 - l.w) / 2, y: (360 - l.w) / 2, z: i * gap, c: l.c, top: l.n, cls: "glass layer" });
      st.appendChild(l.el);
    });
    var pulse = D.box({ w: 20, d: 20, h: 20, x: 170, y: 170, z: 0, c: C.terra, cls: "pulse" });
    pulse.style.opacity = 0;
    st.appendChild(pulse);
    var rot = D.rotatable(scene, st, -32, 7);
    function zOf(i) { return i * (apart ? gap : 14); }
    function place() { LAY.forEach(function (l, i) { l.el.style.setProperty("--z", zOf(i) + "px"); }); }
    var EV = {
      fx: [[0, "<b>Common environment.</b> The real loses value against the dollar (an economic factor)."],
        [1, "<b>Industry.</b> Fuel, aircraft leases and maintenance are priced in dollars: supplier power bites and costs rise for every carrier."],
        [2, "<b>Strategic group.</b> Carriers with more dollar debt and little dollar revenue (few international routes) are hit hardest."],
        [3, "<b>Your airline.</b> Costs rise, and fares are hard to raise because rivals face the same squeeze: the margin shrinks."]],
      slots: [[0, "<b>Common environment.</b> The regulator changes how slots at congested airports are allocated (a political and legal factor)."],
        [1, "<b>Industry.</b> A barrier to entry at the busiest airports falls; more rivals can fly the most profitable routes."],
        [2, "<b>Strategic group.</b> Carriers built around hubs like Congonhas lose part of their protection; others gain access."],
        [3, "<b>Your airline.</b> Fares on your best routes come under pressure, or rise if you win new slots."]],
      entrant: [[1, "<b>Industry.</b> A new low-fare airline adds capacity. The event starts here: nothing changed in the wider economy."],
        [2, "<b>Strategic group.</b> Carriers focused on leisure travellers feel it first; those focused on corporate clients, less."],
        [3, "<b>Your airline.</b> Fares fall on the routes the entrant chooses to fly."]],
      loyal: [[2, "<b>Strategic group.</b> A rival in your own group partners with a bank card to give miles on everyday spending."],
        [3, "<b>Your airline.</b> Your frequent flyers' switching costs fall unless you respond. Some events start close to home."]]
    };
    var timers = [], list = $("#layers-path");
    function run(key) {
      timers.forEach(clearTimeout); timers = [];
      var steps = EV[key];
      list.innerHTML = steps.map(function (s) { return "<li>" + s[1] + "</li>"; }).join("") + '<li class="end"><i>Outer layers reach the firm through the inner ones. That is why analysis starts close to the firm.</i></li>';
      var lis = $$("li", list);
      LAY.forEach(function (l) { l.el.classList.remove("active"); l.el.classList.add("off"); });
      pulse.style.transition = "none";
      pulse.style.setProperty("--z", (zOf(steps[0][0]) + H) + "px");
      pulse.style.opacity = 1;
      void pulse.offsetWidth; pulse.style.transition = "";
      steps.forEach(function (s, i) {
        timers.push(setTimeout(function () {
          LAY.forEach(function (l, j) { l.el.classList.toggle("active", j === s[0]); if (j === s[0]) l.el.classList.remove("off"); });
          pulse.style.setProperty("--z", (zOf(s[0]) + H) + "px");
          lis[i].classList.add("shown");
          if (i === steps.length - 1) timers.push(setTimeout(function () { lis[lis.length - 1].classList.add("shown"); LAY.forEach(function (l) { l.el.classList.remove("off"); }); }, 900));
        }, reduce ? 0 : 200 + i * 1100));
      });
    }
    var chips = $$("#layers-chips .chip");
    chips.forEach(function (b) { b.addEventListener("click", function () { press(chips, b); run(b.dataset.ev); }); });
    $("#layers-split").addEventListener("click", function () {
      apart = !apart; this.setAttribute("aria-pressed", apart); this.textContent = apart ? "Stack the layers" : "Pull the layers apart";
      place(); pulse.style.opacity = 0;
    });
    place();
    D.fit();
  })();

  /* ===== 03 · HHI AS AN AREA ===== */
  (function () {
    var svg = $("#hhi-svg"); if (!svg) return;
    var base = [25, 25, 25, 25], firms, sel = [], merged = null, before = 0;
    var NAMES = "ABCDEFGHIJ".split("");
    var X0 = 30, Y0 = 34, SZ = 340, k = SZ / 100;
    function hhi(list) { return list.reduce(function (a, f) { return a + f.s * f.s; }, 0); }
    function cr4(list) { return list.map(function (f) { return f.s; }).sort(function (a, b) { return b - a; }).slice(0, 4).reduce(function (a, b) { return a + b; }, 0); }
    function load(p) { base = p; firms = p.map(function (s, i) { return { n: NAMES[i], s: s }; }); sel = []; merged = null; draw(); }
    function shade(i) { return i % 2 ? C.olive : C.mustard; }
    function draw() {
      clear(svg);
      R(svg, X0, Y0, SZ, SZ, "#fff", { stroke: C.muted, sw: 1.5 });
      T(svg, X0, Y0 - 12, "The whole square = 10,000: one firm with 100% of the market", { size: 13, fill: C.muted, italic: true });
      var cum = 0;
      firms.forEach(function (f, i) {
        var x = X0 + cum * k, w = f.s * k, g = S("g", { style: "cursor:pointer" }, svg), on = sel.indexOf(i) >= 0;
        if (f.parts) {
          var a = f.parts[0], b = f.parts[1];
          R(g, x, x - X0 + Y0, w, w, C.terra, { op: 0.85 });
          R(g, x, x - X0 + Y0, a * k, a * k, C.mustard, { stroke: "#fff", sw: 1 });
          R(g, x + a * k, x - X0 + Y0 + a * k, b * k, b * k, C.olive, { stroke: "#fff", sw: 1 });
          if (b * k > 40) {
            T(g, x + a * k + b * k / 2, x - X0 + Y0 + a * k / 2 + 5, a + "×" + b, { anchor: "middle", fill: "#fff", bold: true, size: 13 });
            T(g, x + a * k / 2, x - X0 + Y0 + a * k + b * k / 2 + 5, a + "×" + b, { anchor: "middle", fill: "#fff", bold: true, size: 13 });
          }
        } else {
          R(g, x, x - X0 + Y0, w, w, shade(i), { stroke: on ? C.ink : "#fff", sw: on ? 3 : 1 });
        }
        if (w > 26) T(g, x + w / 2, x - X0 + Y0 + w / 2 + 5, f.n, { anchor: "middle", fill: "#fff", bold: true, size: w > 60 ? 16 : 12 });
        g.addEventListener("click", function () { toggle(i); });
        cum += f.s;
      });
      // the HHI bar
      var bx = 420, H = hhi(firms), h = H / 10000 * SZ;
      R(svg, bx, Y0, 46, SZ, "#fff", { stroke: C.muted, sw: 1 });
      if (merged) {
        var hb = before / 10000 * SZ;
        R(svg, bx, Y0 + SZ - h, 46, h - hb, C.terra);
        R(svg, bx, Y0 + SZ - hb, 46, hb, C.accent);
      } else R(svg, bx, Y0 + SZ - h, 46, h, C.accent);
      T(svg, bx + 23, Y0 - 12, "HHI", { anchor: "middle", bold: true, size: 14 });
      T(svg, bx + 56, Y0 + SZ - h + 5, num(H), { bold: true, size: 16 });
      if (merged) T(svg, bx + 56, Y0 + SZ - before / 10000 * SZ + 18, "was " + num(before), { size: 12, fill: C.muted });
      [0, 2500, 5000, 7500, 10000].forEach(function (v) { var y = Y0 + SZ - v / 10000 * SZ; L(svg, bx - 5, y, bx, y, C.muted, 1); T(svg, bx - 8, y + 4, num(v), { size: 10, anchor: "end", fill: C.muted }); });
      // chips
      var box = $("#hhi-firms"); box.innerHTML = "";
      firms.forEach(function (f, i) {
        var b = document.createElement("button");
        b.type = "button"; b.className = "chip firm-chip"; b.textContent = f.n + " · " + f.s + "%";
        b.setAttribute("aria-pressed", sel.indexOf(i) >= 0 ? "true" : "false");
        b.disabled = !!merged;
        b.addEventListener("click", function () { toggle(i); });
        box.appendChild(b);
      });
      $("#hhi-merge").disabled = sel.length !== 2 || !!merged;
      var eq = H ? 10000 / H : 0;
      var txt = "<b>CR4 = " + cr4(firms) + "%</b> · <b>HHI = " + num(H) + "</b>, the same as " + SB.fmt(eq, eq % 1 ? 1 : 0) + " equal-sized firms.";
      if (merged) txt += "<br>Before the merger: " + num(before) + ". After: " + num(H) + ". <b>Increase = " + num(H - before) + " = 2 × " + merged[0] + " × " + merged[1] + "</b>: exactly the two red rectangles.";
      else txt += "<br>Squares on the diagonal: each firm's area is its share². Big firms count far more.";
      $("#hhi-read").innerHTML = txt;
    }
    function toggle(i) {
      if (merged) return;
      var p = sel.indexOf(i);
      if (p >= 0) sel.splice(p, 1); else { sel.push(i); if (sel.length > 2) sel.shift(); }
      draw();
    }
    $("#hhi-merge").addEventListener("click", function () {
      if (sel.length !== 2) return;
      before = hhi(firms);
      var a = firms[sel[0]], b = firms[sel[1]];
      var rest = firms.filter(function (f, i) { return sel.indexOf(i) < 0; });
      firms = [{ n: a.n + "+" + b.n, s: a.s + b.s, parts: [a.s, b.s] }].concat(rest);
      merged = [a.s, b.s]; sel = []; draw();
    });
    $("#hhi-undo").addEventListener("click", function () { load(base); });
    var pre = $$("#hhi-presets .chip");
    pre.forEach(function (b) { b.addEventListener("click", function () { press(pre, b); load(b.dataset.p.split(",").map(Number)); }); });
    press(pre, pre[0]);
    load(base);
    window.WORKING.hhi = function () {
      var rows = firms.map(function (f) { return f.s + "² = " + num(f.s * f.s); }).join("<br>");
      return "<p><b>HHI</b> = sum of squared shares (in %).</p><p>" + rows + "</p><p><b>Total = " + num(hhi(firms)) + "</b></p>" +
        (merged ? "<p>Merger of " + merged[0] + "% and " + merged[1] + "%: (a + b)² = a² + b² + 2ab, so the HHI rises by 2 × " + merged[0] + " × " + merged[1] + " = <b>" + num(2 * merged[0] * merged[1]) + "</b>.</p>" : "<p>A merger of firms with shares a and b raises the HHI by 2ab, because (a + b)² = a² + b² + 2ab.</p>");
    };
  })();

  /* ===== 04 · SCP FLOW WITH FEEDBACK ===== */
  (function () {
    var svg = $("#scp-svg"); if (!svg) return;
    var mk = arrowDefs(svg, "scp-ah", C.accent), mkb = arrowDefs(svg, "scp-ahb", C.terra);
    var BOX = { basic: [195, 14, 250, 56, "Basic conditions", "demand · technology"], s: [20, 120, 150, 74, "Structure", "sellers · barriers"], c: [245, 120, 150, 74, "Conduct", "prices · ads · R&D"], p: [470, 120, 150, 74, "Performance", "profits · efficiency"] };
    var fwd = [S("path", { d: "M320,70 C320,95 95,90 95,120", fill: "none", stroke: C.accent, "stroke-width": 2.5, "marker-end": mk }, svg),
      S("path", { d: "M170,157 L245,157", fill: "none", stroke: C.accent, "stroke-width": 2.5, "marker-end": mk }, svg),
      S("path", { d: "M395,157 L470,157", fill: "none", stroke: C.accent, "stroke-width": 2.5, "marker-end": mk }, svg)];
    var fbG = S("g", { opacity: 0, style: "transition:opacity .5s" }, svg);
    var back = [S("path", { d: "M300,194 C300,268 110,268 110,194", fill: "none", stroke: C.terra, "stroke-width": 2.5, "stroke-dasharray": "7 5", "marker-end": mkb }, fbG),
      S("path", { d: "M545,194 C545,290 345,290 345,194", fill: "none", stroke: C.terra, "stroke-width": 2.5, "stroke-dasharray": "7 5", "marker-end": mkb }, fbG)];
    T(fbG, 205, 280, "mergers · capacity · innovation · lobbying", { anchor: "middle", size: 12, fill: C.terra, italic: true });
    T(fbG, 445, 312, "profits pay for ads, R&D, acquisitions", { anchor: "middle", size: 12, fill: C.terra, italic: true });
    var TXT = {
      basic: "<b>Basic conditions</b>: demand (growth, how price-sensitive buyers are) and supply (technology, raw materials). They shape the structure.",
      s: "<b>Structure</b>: number and size of sellers and buyers, concentration (the HHI you just drew), barriers to entry, product differentiation, cost structure.",
      c: "<b>Conduct</b>: how firms behave: pricing, advertising, R&D, capacity, mergers, and sometimes collusion.",
      p: "<b>Performance</b>: profitability, efficiency, progress. For economists: is society well served? For strategists: does the firm earn more than its cost of capital?"
    };
    Object.keys(BOX).forEach(function (k) {
      var b = BOX[k], g = S("g", { style: "cursor:pointer" }, svg);
      R(g, b[0], b[1], b[2], b[3], k === "basic" ? C.panel : "#fff", { stroke: k === "basic" ? C.grey : C.accent, sw: 2, rx: 10 });
      T(g, b[0] + b[2] / 2, b[1] + (k === "basic" ? 26 : 32), b[4], { anchor: "middle", bold: true, size: 17 });
      T(g, b[0] + b[2] / 2, b[1] + (k === "basic" ? 45 : 54), b[5], { anchor: "middle", size: 12, fill: C.muted, italic: true });
      g.addEventListener("click", function () { $("#scp-read").innerHTML = TXT[k]; });
    });
    var dots = S("g", {}, svg), fb = false;
    var parts = [];
    fwd.forEach(function (p) { for (var i = 0; i < 3; i++) parts.push({ p: p, o: i / 3, c: C.accent, back: false }); });
    back.forEach(function (p) { for (var i = 0; i < 3; i++) parts.push({ p: p, o: i / 3, c: C.terra, back: true }); });
    parts.forEach(function (q) { q.el = S("circle", { r: 5, fill: q.c }, dots); q.len = q.p.getTotalLength(); });
    whileVisible(svg, function (t) {
      parts.forEach(function (q) {
        if (q.back && !fb) { q.el.setAttribute("opacity", 0); return; }
        var f = (t * 0.35 + q.o) % 1, pt = q.p.getPointAtLength(f * q.len);
        q.el.setAttribute("cx", pt.x); q.el.setAttribute("cy", pt.y); q.el.setAttribute("opacity", reduce ? 0 : 0.9);
      });
    });
    $("#scp-fb").addEventListener("click", function () {
      fb = !fb; this.setAttribute("aria-pressed", fb);
      this.textContent = fb ? "Switch off the feedback loops" : "Switch on the feedback loops";
      fbG.setAttribute("opacity", fb ? 1 : 0);
      $("#scp-read").innerHTML = fb ? "<b>Feedback.</b> Conduct can change structure: a merger removes a rival, extra capacity deters entry, an innovation makes old plants obsolete, lobbying wins a tariff. Profits pay for advertising, R&D and acquisitions. Structure is partly the <b>result</b> of strategy, so strategy can aim to change it (Scherer &amp; Ross; Pitkethly)." :
        "The classic chain runs one way: <b>structure decides</b>. It assumes firms differ only in size, with full information: McGee calls it structural determinism.";
    });
  })();

  /* ===== 05 · FIVE FORCES ON THE VALUE STICK ===== */
  (function () {
    var svg = $("#forces-svg"); if (!svg) return;
    var F = [
      { k: "riv", n: "Rivalry", sub: "rivals", side: "price" },
      { k: "ent", n: "Threat of entry", sub: "newcomers", side: "price" },
      { k: "sub", n: "Substitutes", sub: "other ways to meet the need", side: "price" },
      { k: "buy", n: "Buyer power", sub: "customers", side: "price" },
      { k: "sup", n: "Supplier power", sub: "inputs, labour", side: "cost" }
    ];
    var LV = ["Weak", "Moderate", "Strong", "Very strong"];
    var PRE = { air: { riv: 3, ent: 1, sub: 1, buy: 2, sup: 2 }, b3: { riv: 0, ent: 0, sub: 1, buy: 1, sup: 0 }, mid: { riv: 1, ent: 1, sub: 1, buy: 1, sup: 1 } };
    var v = { riv: 1, ent: 1, sub: 1, buy: 1, sup: 1 };
    var grid = $("#forces-grid");
    F.forEach(function (f) {
      var row = document.createElement("div");
      row.className = "force-row";
      row.innerHTML = '<span class="fn">' + f.n + '<small>' + (f.side === "price" ? "presses the price ↓" : "pushes the cost ↑") + '</small></span><span class="seg' + (f.side === "cost" ? " cost" : "") + '" role="group" aria-label="' + f.n + '">' +
        LV.map(function (l, i) { return '<button type="button" data-l="' + i + '">' + l + "</button>"; }).join("") + "</span>";
      grid.appendChild(row);
      f.btns = $$("button", row);
      f.btns.forEach(function (b) { b.addEventListener("click", function () { v[f.k] = +b.dataset.l; clearPre(); draw(); }); });
    });
    var pres = $$("#forces-presets .chip");
    function clearPre() { pres.forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); }
    pres.forEach(function (b) { b.addEventListener("click", function () { v = Object.assign({}, PRE[b.dataset.p]); draw(); press(pres, b); }); });
    function Y(val) { return 375 - val * 3.3; }
    function model() { return { wtp: 100, wts: 20, price: 95 - 4 * (2 * v.riv + v.ent + v.sub + v.buy), cost: 38 + 8 * v.sup }; }
    function draw() {
      F.forEach(function (f) { f.btns.forEach(function (b) { b.setAttribute("aria-pressed", +b.dataset.l === v[f.k] ? "true" : "false"); }); });
      clear(svg);
      arrowDefs(svg, "f-ah", C.ink); arrowDefs(svg, "f-ahc", C.terra);
      var m = model(), sx = 268, sw = 64;
      R(svg, sx, Y(m.wtp), sw, Y(Math.max(m.price, m.cost)) - Y(m.wtp), C.pale, { stroke: C.rule, sw: 1 });
      if (m.price >= m.cost) R(svg, sx, Y(m.price), sw, Y(m.cost) - Y(m.price), C.mustard);
      else R(svg, sx, Y(m.cost), sw, Y(m.price) - Y(m.cost), C.terra, { op: 0.85 });
      R(svg, sx, Y(Math.min(m.cost, m.price)), sw, Y(m.wts) - Y(Math.min(m.cost, m.price)), C.sea);
      [["WTP", m.wtp], ["Price", m.price], ["Cost", m.cost], ["WTS", m.wts]].forEach(function (r, i) {
        var y = Y(r[1]), dy = (i === 1 && Math.abs(m.price - m.cost) < 5) ? -7 : (i === 2 && Math.abs(m.price - m.cost) < 5 ? 9 : 0);
        L(svg, sx - 6, y, sx + sw + 6, y, C.ink, i === 1 || i === 2 ? 2.5 : 1.5);
        T(svg, sx + sw + 12, y + 5 + dy, r[0], { bold: i === 1 || i === 2, size: 14 });
      });
      var mg = m.price - m.cost, my = (Y(m.price) + Y(m.cost)) / 2;
      if (Math.abs(Y(m.price) - Y(m.cost)) > 18) T(svg, sx + sw / 2, my + 5, mg >= 0 ? "margin" : "loss", { anchor: "middle", bold: true, size: 13, fill: mg >= 0 ? C.ink : "#fff" });
      T(svg, sx + sw / 2, Y(m.wtp) + (Y(Math.max(m.price, m.cost)) - Y(m.wtp)) / 2 + 4, "customers", { anchor: "middle", size: 11, fill: C.muted });
      // price forces from above, on the left
      var yp = Y(m.price);
      L(svg, 30, yp, sx, yp, C.ink, 1, "4 4");
      F.slice(0, 4).forEach(function (f, i) {
        var x = 50 + i * 54, lv = v[f.k], len = 26 + lv * 22;
        if (f.k === "riv") len += 10 * lv;
        S("line", { x1: x, y1: yp - len - 6, x2: x, y2: yp - 4, stroke: lv ? C.ink : C.grey, "stroke-width": 1.5 + lv * 2.2, "stroke-dasharray": lv ? null : "3 3", "marker-end": "url(#f-ah)" }, svg);
        T(svg, x + 4, yp - len - 12, f.sub === "rivals" ? "Rivals" : f.k === "ent" ? "Entrants" : f.k === "sub" ? "Substitutes" : "Buyers", { size: 12, transform: "rotate(-35 " + (x + 4) + " " + (yp - len - 12) + ")", bold: lv >= 2 });
      });
      // supplier force from below, on the right
      var yc = Y(m.cost), xs = 440, ls = 26 + v.sup * 26;
      L(svg, sx + sw, yc, xs, yc, C.terra, 1, "4 4");
      S("line", { x1: xs, y1: yc + ls + 6, x2: xs, y2: yc + 4, stroke: v.sup ? C.terra : C.grey, "stroke-width": 1.5 + v.sup * 2.2, "stroke-dasharray": v.sup ? null : "3 3", "marker-end": "url(#f-ahc)" }, svg);
      T(svg, xs, Math.min(392, yc + ls + 22), "Suppliers", { anchor: "middle", size: 12, bold: v.sup >= 2, fill: C.terra });
      var msg;
      if (mg > 25) msg = "<b>Plenty of room for profit.</b> Weak forces leave the industry most of the value it creates: an attractive structure.";
      else if (mg > 8) msg = "<b>A modest margin.</b> The forces take a good part of the value; firms need a position that escapes them.";
      else if (mg >= 0) msg = "<b>A thin margin.</b> In a bad year (a weaker real, a price war) it turns into losses.";
      else msg = "<b>Price below cost.</b> On average, firms in this industry destroy value; only the best-placed survive.";
      $("#forces-read").innerHTML = msg + " <span class='muted'>Margin on this illustrative scale: " + mg + ".</span>";
    }
    press(pres, pres[2]);
    draw();
    window.WORKING.forces = function () {
      var m = model();
      return "<p>A toy model to show <b>direction</b>, not to measure anything.</p><p>Levels: weak 0, moderate 1, strong 2, very strong 3.</p>" +
        "<p>Price = 95 − 4 × (2 × rivalry + entry + substitutes + buyers) = 95 − 4 × (" + (2 * v.riv) + " + " + v.ent + " + " + v.sub + " + " + v.buy + ") = <b>" + m.price + "</b></p>" +
        "<p>Cost = 38 + 8 × suppliers = <b>" + m.cost + "</b></p><p>Margin = price − cost = <b>" + (m.price - m.cost) + "</b></p>" +
        "<p class='muted'>Rivalry counts double here because it acts on price every day; the weights are a teaching choice, not a finding.</p>";
    };
  })();

  /* ===== 06 · THE ENTRANT'S PLANT ===== */
  (function () {
    var svg = $("#entry-svg"); if (!svg) return;
    var size = 0, growth = 0;
    var COST = { 0: null, 50: 470, 100: 430, 200: 400 };
    function calc() {
      var demand = 1000 * (1 + growth / 100), cap = 1000 + size, excess = Math.max(0, cap - demand);
      var drop = excess <= 50 ? 0 : Math.min(120, 80 * (excess - 50) / 150);
      var price = Math.round(460 - drop);
      return { demand: demand, cap: cap, excess: excess, price: price, ec: COST[size], im: price - 400, em: COST[size] ? price - COST[size] : null };
    }
    function X(kt) { return 40 + kt * 0.4; }
    function draw() {
      var r = calc(); clear(svg);
      T(svg, 40, 24, "Capacity and demand (thousand tonnes a year)", { size: 13, fill: C.muted, italic: true });
      for (var i = 0; i < 5; i++) { R(svg, X(i * 200) + 1, 40, 80 - 2, 54, C.olive, { rx: 3 }); T(svg, X(i * 200) + 40, 72, "200", { anchor: "middle", fill: "#fff", bold: true, size: 13 }); }
      if (size) { R(svg, X(1000) + 1, 40, size * 0.4 - 2, 54, C.terra, { rx: 3 }); if (size >= 100) T(svg, X(1000) + size * 0.2, 72, "you", { anchor: "middle", fill: "#fff", bold: true, size: 13 }); }
      if (r.excess > 0) {
        var pat = S("pattern", { id: "ex-h", width: 8, height: 8, patternUnits: "userSpaceOnUse", patternTransform: "rotate(45)" }, S("defs", {}, svg));
        S("line", { x1: 0, y1: 0, x2: 0, y2: 8, stroke: C.terra, "stroke-width": 3 }, pat);
        R(svg, X(r.demand), 100, r.excess * 0.4, 12, "url(#ex-h)");
        T(svg, X(r.demand) + r.excess * 0.2, 128, "spare capacity " + num(r.excess) + "k", { anchor: "middle", size: 12, fill: C.terra });
      }
      L(svg, X(r.demand), 32, X(r.demand), 118, C.ink, 2.5);
      T(svg, X(r.demand) + 5, 112, "demand " + num(r.demand) + "k", { size: 12, bold: true });
      [0, 400, 800, 1200].forEach(function (v) { T(svg, X(v), 150, v ? num(v) : "0", { size: 11, fill: C.muted, anchor: "middle" }); });
      // price panel
      function PY(p) { return 300 - (p - 360) * 1.05; }
      T(svg, 40, 182, "R$ per tonne", { size: 13, fill: C.muted, italic: true });
      [380, 400, 420, 440, 460, 480].forEach(function (p) { L(svg, 90, PY(p), 600, PY(p), C.rule, 1); T(svg, 84, PY(p) + 4, String(p), { anchor: "end", size: 11, fill: C.muted }); });
      L(svg, 90, PY(400), 600, PY(400), C.olive, 2.5, "8 5"); T(svg, 596, PY(400) - 6, "incumbents' cost 400", { anchor: "end", size: 12, fill: C.olive, bold: true });
      if (r.ec) { L(svg, 90, PY(r.ec), 600, PY(r.ec), C.terra, 2.5, "8 5"); T(svg, 596, PY(r.ec) + (r.ec === 400 ? 16 : -6), "your cost " + r.ec, { anchor: "end", size: 12, fill: C.terra, bold: true }); }
      L(svg, 90, PY(r.price), 600, PY(r.price), C.ink, 4); T(svg, 100, PY(r.price) - 8, "price " + r.price, { size: 14, bold: true });
      var msg, cls = "";
      if (!size) msg = "Incumbents earn <b>R$ 60 a tonne</b>. Choose a plant size and see whether that margin survives your arrival.";
      else {
        msg = "Price <b>R$ " + r.price + "</b>; your cost <b>R$ " + r.ec + "</b>: you " + (r.em >= 0 ? "earn <b>R$ " + r.em + "</b>" : "lose <b>R$ " + (-r.em) + "</b>") + " a tonne. Incumbents " + (r.im >= 0 ? "earn R$ " + r.im : "lose R$ " + (-r.im)) + ".";
        if (r.em < 0 && size === 200) msg += " <b>Your own capacity destroyed the margin you came for.</b>";
        else if (r.em < 0) msg += " At this scale your unit cost is too high: <b>small is not efficient</b>.";
        else msg += growth ? " Growth absorbs your capacity: <b>this is why fast-growing industries attract entrants.</b>" : "";
        cls = r.em >= 0 ? "good" : "bad";
      }
      var el = $("#entry-read"); el.innerHTML = msg; el.className = "verdict " + cls;
    }
    var sz = $$("#entry-size .chip"), gr = $$("#entry-growth .chip");
    sz.forEach(function (b) { b.addEventListener("click", function () { size = +b.dataset.s; press(sz, b); draw(); }); });
    gr.forEach(function (b) { b.addEventListener("click", function () { growth = +b.dataset.g; press(gr, b); draw(); }); });
    press(sz, sz[0]); press(gr, gr[0]); draw();
    window.WORKING.entry = function () {
      var r = calc();
      return "<p>Demand " + num(r.demand) + "k t; capacity " + num(r.cap) + "k t; spare capacity " + num(r.excess) + "k t.</p>" +
        "<p>In this illustration, up to 50k t of spare capacity leaves the price at R$ 460; beyond that the price falls in a straight line, reaching R$ 380 with 200k t spare (the book's example).</p>" +
        "<p>Price = <b>R$ " + r.price + "</b>. Unit cost by plant size: 50k t → R$ 470; 100k t → R$ 430; 200k t (efficient) → R$ 400.</p>" +
        (r.ec ? "<p>Your margin = " + r.price + " − " + r.ec + " = <b>" + r.em + "</b> per tonne.</p>" : "") +
        "<p class='muted'>Illustrative numbers (book section 4.3).</p>";
    };
  })();

  /* ===== 07 · LIFE CYCLE ===== */
  (function () {
    var svg = $("#cycle-svg"); if (!svg) return;
    var N = 46, perm = [];
    for (var i = 0; i < N; i++) perm.push((i * 17 + 5) % N);
    function logi(t, m, s) { return 1 / (1 + Math.exp(-(t - m) / s)); }
    function sales(t) { var s = logi(t, 30, 7); if (t > 74) s *= 1 - (t - 74) / 60; return s; }
    function entered(t) { return Math.min(N, Math.round(N * logi(t, 22, 5))); }
    function alive(t) {
      var e = entered(t);
      if (t < 34) return e;
      var e34 = entered(34);
      if (t < 56) { var u = (t - 34) / 22, sm = u * u * (3 - 2 * u); return Math.round(e34 + (8 - e34) * sm); }
      return Math.round(8 - 3 * Math.min(1, (t - 56) / 44));
    }
    var ST = [
      [12, "Introduction", "Few firms, many competing designs, buyers unsure what they want. Rivalry is low; the risk is that the technology fails.", "Mobile in Brazil: a few operators before privatisation."],
      [34, "Growth", "Demand grows fast and many firms enter. Everyone can grow without taking rivals' customers: rivalry is moderate, the threat of entry high.", "Mobile in Brazil: the 2000s, when lines grew at extraordinary rates."],
      [56, "Shakeout", "A <b>dominant design</b> emerges; competition shifts to cost and scale; growth slows and weaker firms exit or are bought. Rivalry rises sharply.", "Mobile in Brazil: regional operators were merged into a few national groups."],
      [80, "Maturity", "The market is saturated; growth comes only from rivals' customers; buyers are experienced and price-sensitive. Rivalry is intense; consolidation follows.", "Mobile in Brazil: the 2010s, more lines than people; Oi's sale to its rivals in 2022."],
      [101, "Decline", "Sales fall and capacity is left over. Exit barriers decide whether decline is orderly or a price war.", "Some services within telecoms (fixed lines, for example) are already here."]
    ];
    var t = SB.slider("cy-t", draw);
    function draw(tt) {
      tt = tt === undefined ? t.get() : tt;
      clear(svg);
      var X = function (v) { return 50 + v * 5.7; }, Y = function (s) { return 190 - s * 150; };
      ST.forEach(function (s, i) {
        var a = i ? ST[i - 1][0] : 0, b = Math.min(100, s[0]);
        R(svg, X(a), 22, X(b) - X(a), 170, i % 2 ? C.panel : "#fff", { op: 0.9 });
        T(svg, X((a + b) / 2), 38, s[1], { anchor: "middle", size: 12, fill: tt >= a && tt < s[0] ? C.deep : C.muted, bold: tt >= a && tt < s[0] });
      });
      var d = "";
      for (var v = 0; v <= 100; v++) d += (v ? "L" : "M") + X(v).toFixed(1) + "," + Y(sales(v)).toFixed(1);
      S("path", { d: d, fill: "none", stroke: C.rule, "stroke-width": 3 }, svg);
      var d2 = "";
      for (v = 0; v <= tt; v++) d2 += (v ? "L" : "M") + X(v).toFixed(1) + "," + Y(sales(v)).toFixed(1);
      S("path", { d: d2, fill: "none", stroke: C.accent, "stroke-width": 3.5 }, svg);
      S("circle", { cx: X(tt), cy: Y(sales(tt)), r: 6, fill: C.accent }, svg);
      T(svg, 46, 120, "industry sales", { size: 12, fill: C.muted, transform: "rotate(-90 46 120)", anchor: "middle" });
      L(svg, X(38), 50, X(38), 190, C.olive, 1.5, "4 4");
      T(svg, X(38) + 4, 186, "dominant design", { size: 11, fill: C.olive, italic: true });
      L(svg, X(tt), 22, X(tt), 192, C.ink, 1.2);
      // firms
      var e = entered(tt), a2 = alive(tt), ex = e - a2;
      T(svg, 50, 222, "Firms in the industry: " + a2 + (ex > 0 ? " (" + ex + " have left)" : ""), { size: 14, bold: true });
      for (i = 0; i < N; i++) {
        var cx = 62 + (i % 23) * 24.5, cy = 246 + Math.floor(i / 23) * 30;
        if (i >= e) continue;
        var gone = perm[i] < ex;
        S("circle", { cx: cx, cy: cy, r: 9, fill: gone ? "none" : C.olive, stroke: gone ? C.grey : C.olive, "stroke-width": 1.5, "stroke-dasharray": gone ? "2 2" : null }, svg);
      }
      var stg = ST.filter(function (s) { return tt < s[0]; })[0];
      $("#cycle-read").innerHTML = "<b>" + stg[1] + ".</b> " + stg[2] + "<br><span class='muted'>" + stg[3] + "</span>";
    }
    draw();
  })();

  /* ===== 08 · STRATEGIC GROUPS WITH MOBILITY BARRIERS (3D) ===== */
  (function () {
    var scene = $("#groups-scene"); if (!scene || !D) return;
    var st = D.stage(scene, 400, 400, { ay: "53%", rx: "54deg", grid: true });
    function P(br, bd) { return [br * 40, (10 - bd) * 40]; }
    var G = [
      { k: "big", n: "Large multiservice banks", s: "national branch networks, widest range", at: [7.8, 7.8], r: [1.7, 1.3], c: C.accent },
      { k: "dig", n: "Digital banks", s: "app first, range widening", at: [2.2, 6.1], r: [1.5, 1.4], c: C.olive },
      { k: "coop", n: "Credit cooperatives", s: "regional, member-owned", at: [5.6, 4.2], r: [1.4, 1.1], c: "#8a6d3b" },
      { k: "spec", n: "Specialist platforms", s: "investments, payments", at: [2.3, 2.4], r: [1.5, 1.0], c: C.terra }
    ];
    var empty = document.createElement("div");
    empty.className = "d3-flat";
    empty.style.cssText = "transform:translateZ(1px);left:282px;top:282px;width:116px;height:116px;border:2px dashed " + C.grey + ";border-radius:6px;transition:background .4s,border-color .4s";
    st.appendChild(empty);
    G.forEach(function (g) {
      var w = g.r[0] * 48, d = g.r[1] * 48, p = P(g.at[0], g.at[1]);
      g.el = D.box({ w: w, d: d, h: 34, x: p[0] - w / 2, y: p[1] - d / 2, z: 0, c: g.c, top: g.n.replace(" multiservice", "").replace("Credit ", "").replace("Specialist ", "Specialist<br>") });
      g.el.querySelector(".top-label").style.color = "#fff";
      g.el.style.cursor = "pointer";
      st.appendChild(g.el);
      g.el.addEventListener("click", function () { if (rot.wasDrag()) return; read("<b>" + g.n + "</b>: " + g.s + "."); });
    });
    // the wall: from (4.0, 9.6) to (4.6, 0.6)
    var a = P(4.0, 9.6), b = P(4.6, 0.6), len = Math.hypot(b[0] - a[0], b[1] - a[1]);
    var ang = -Math.atan2(b[0] - a[0], b[1] - a[1]) * 180 / Math.PI;
    var wall = D.box({ w: 8, d: len, h: 74, x: (a[0] + b[0]) / 2 - 4, y: (a[1] + b[1]) / 2 - len / 2, z: 0, c: C.terra, rot: ang, cls: "glass" });
    st.appendChild(wall);
    D.flat(st, "Reliance on physical branches →", 0, 408, 400, "font-size:15px");
    D.flat(st, "Breadth of products →", -232, 190, 420, "font-size:15px;transform:translateZ(1px) rotate(-90deg)");
    D.flat(st, "mobility barrier", 190, -24, 140, "font-size:14px;color:" + C.terra + ";font-style:italic;text-align:left");
    var rot = D.rotatable(scene, st, -12, 6);
    var list = $("#groups-list");
    list.innerHTML = G.map(function (g) { return '<li><span class="sw" style="background:' + g.c + '"></span><span><b>' + g.n + "</b> · " + g.s + "</span></li>"; }).join("") +
      '<li><span class="sw" style="background:' + C.terraSoft + ";border:1.5px solid " + C.terra + '"></span><span><b>Mobility barrier</b> · between branch-light and branch-heavy groups</span></li>';
    function read(h) { $("#groups-read").innerHTML = h; }
    function move(g, br, bd) { var p0 = P(g.at[0], g.at[1]), p1 = P(br, bd); g.el.style.setProperty("--ox", (p1[0] - p0[0]) + "px"); g.el.style.setProperty("--oy", (p1[1] - p0[1]) + "px"); }
    function reset() { G.forEach(function (g) { g.el.style.setProperty("--ox", "0px"); g.el.style.setProperty("--oy", "0px"); g.el.classList.remove("off", "active"); }); wall.classList.remove("active"); empty.style.background = "transparent"; empty.style.borderColor = C.grey; }
    var big = G[0], dig = G[1], tm = [];
    var moves = $$("#groups-moves .chip");
    moves.forEach(function (btn) {
      btn.addEventListener("click", function () {
        tm.forEach(clearTimeout); tm = []; reset(); press(moves, btn);
        var m = btn.dataset.m;
        if (m === "widen") {
          move(dig, 2.5, 8.6); dig.el.classList.add("active");
          read("<b>Allowed.</b> Widening the range from an app needs licences, capital and credit-risk skills, but no branches. Digital banks have been doing exactly this, and they stay on their side of the wall.");
        } else if (m === "copy") {
          move(dig, 3.3, 7.0); dig.el.classList.add("active");
          tm.push(setTimeout(function () { wall.classList.add("active"); move(dig, 2.8, 6.8); }, 750));
          read("<b>Blocked.</b> Becoming a branch bank needs a national branch network: <b>costly</b>, <b>slow</b> to build, <b>uncertain</b> to pay off and almost impossible to sell if it fails (<b>irreversible</b>). Those four marks make a mobility barrier (McGee &amp; Thomas). The same wall protects the big banks' profits.");
        } else if (m === "bigdig") {
          move(big, 5.4, 8.0); big.el.classList.add("active");
          read("<b>Partly possible.</b> Closing branches is easier than building them, and big banks have launched digital brands. What slows them is less the wall than their own systems, habits and dominant logic (section 4.9). Mobility barriers are <b>not symmetric</b>.");
        } else if (m === "empty") {
          empty.style.background = "rgb(184 87 58 / .16)"; empty.style.borderColor = C.terra;
          G.forEach(function (g) { g.el.classList.add("off"); });
          read("<b>Many branches, narrow range: nobody is here.</b> Probably not viable: a branch network is too costly to carry only one or two products. McGee: an empty space is either <b>not viable</b> or <b>never tried</b>. The second kind is where strategy gets interesting.");
        } else read("Four groups compete in different ways. Choose a move to see what stands in its way.");
      });
    });
    D.fit();
  })();

  /* ===== 09 · FROM PESTEL FACTOR TO PROFIT ===== */
  (function () {
    var svg = $("#chain-svg"); if (!svg) return;
    var TR = [
      { k: "fies", n: "Student-loan (FIES) changes", l: "P / L", f: ["buy"], t: "Fewer subsidised students → buyers more <b>price-sensitive</b> → <b>price ↓</b>.", u: "a critical uncertainty: it depends on government decisions" },
      { k: "dist", n: "More distance learning allowed", l: "L", f: ["ent", "riv"], t: "Online programmes need fewer campuses → <b>lower entry barriers</b> and <b>more capacity</b> → <b>price ↓</b>.", u: "partly decided already; its pace is uncertain" },
      { k: "demo", n: "Fewer young people, more adults", l: "S", f: ["buy", "riv"], t: "The core market shrinks (<b>rivalry ↑</b>) while adults want different courses → <b>price ↓</b> in the core.", u: "a <b>predetermined element</b>: the people who will be 25 in 2040 are already born" },
      { k: "tech", n: "AI tutors, free online courses", l: "T", f: ["sub", "ent"], t: "New <b>substitutes</b> for some courses; technology firms as possible <b>entrants</b> → <b>price ↓</b>.", u: "a critical uncertainty: how good, how fast, how trusted?" },
      { k: "econ", n: "Unemployment and household debt", l: "E", f: ["buy"], t: "More dropout and default; <b>price-sensitive</b> demand → <b>price ↓</b>.", u: "cyclical: it will move, and nobody knows when" }
    ];
    var FO = [["riv", "Rivalry"], ["ent", "Entry"], ["sub", "Substitutes"], ["buy", "Buyers"], ["sup", "Suppliers"]];
    var paths = S("g", {}, svg), nodes = S("g", {}, svg);
    var TY = function (i) { return 40 + i * 68; }, FY = function (i) { return 40 + i * 68; };
    var links = [];
    TR.forEach(function (tr, i) {
      tr.f.forEach(function (fk) {
        var j = FO.map(function (x) { return x[0]; }).indexOf(fk);
        links.push({ tr: tr.k, el: S("path", { d: "M214," + TY(i) + " C270," + TY(i) + " 250," + FY(j) + " 312," + FY(j), fill: "none", stroke: C.rule, "stroke-width": 2 }, paths), f: fk });
      });
    });
    FO.forEach(function (fo, j) {
      if (fo[0] === "sup") return;
      links.push({ f2: fo[0], el: S("path", { d: "M432," + FY(j) + " C480," + FY(j) + " 470,140 520,140", fill: "none", stroke: C.rule, "stroke-width": 2 }, paths) });
    });
    TR.forEach(function (tr, i) {
      R(nodes, 10, TY(i) - 22, 204, 44, "#fff", { stroke: C.grey, rx: 8 });
      T(nodes, 20, TY(i) - 3, tr.n, { size: 13, bold: true });
      T(nodes, 20, TY(i) + 14, "PESTEL: " + tr.l, { size: 11, fill: C.muted });
    });
    FO.forEach(function (fo, j) {
      R(nodes, 312, FY(j) - 18, 120, 36, fo[0] === "sup" ? C.panel : "#fff", { stroke: fo[0] === "sup" ? C.rule : C.accent, rx: 18 });
      T(nodes, 372, FY(j) + 5, fo[1], { anchor: "middle", size: 14, bold: true, fill: fo[0] === "sup" ? C.muted : C.ink });
    });
    R(nodes, 520, 110, 126, 60, C.terraSoft, { stroke: C.terra, rx: 10 });
    T(nodes, 583, 137, "Price ↓", { anchor: "middle", size: 17, bold: true, fill: C.terra });
    T(nodes, 583, 156, "industry profits", { anchor: "middle", size: 11, fill: C.muted });
    R(nodes, 520, 230, 126, 60, C.panel, { stroke: C.rule, rx: 10 });
    T(nodes, 583, 257, "Cost ↑", { anchor: "middle", size: 17, bold: true, fill: C.muted });
    T(nodes, 583, 276, "no chain here", { anchor: "middle", size: 11, fill: C.muted });
    function light(keys) {
      var fs = {};
      links.forEach(function (l) {
        var on = l.tr && keys.indexOf(l.tr) >= 0;
        if (on) fs[l.f] = 1;
        l.on = on;
      });
      links.forEach(function (l) { if (l.f2) l.on = !!fs[l.f2]; });
      links.forEach(function (l) {
        l.el.setAttribute("stroke", l.on ? C.accent : C.rule);
        l.el.setAttribute("stroke-width", l.on ? 3.5 : 2);
        l.el.setAttribute("class", l.on && !reduce ? "flow" : "");
        l.el.setAttribute("stroke-dasharray", l.on ? "10 6" : null);
      });
    }
    var off = 0;
    whileVisible(svg, function (t) { off = -t * 30; links.forEach(function (l) { if (l.on) l.el.setAttribute("stroke-dashoffset", reduce ? 0 : off); }); });
    var box = $("#chain-chips");
    TR.forEach(function (tr) {
      var b = document.createElement("button"); b.type = "button"; b.className = "chip"; b.textContent = tr.n; box.appendChild(b);
      b.addEventListener("click", function () {
        press($$(".chip", box), b); light([tr.k]);
        $("#chain-read").innerHTML = "<b>" + tr.n + "</b> (" + tr.l + ") → " + tr.t + "<br><span class='muted'>Is it certain? " + tr.u + ".</span>";
      });
    });
    $("#chain-all").addEventListener("click", function () {
      press($$(".chip", box), null); light(TR.map(function (x) { return x.k; }));
      $("#chain-read").innerHTML = "<b>Almost every chain ends at price ↓.</b> More entry, more substitutes, more price-sensitive buyers: average profits are likely to fall, most in mass-market programmes. Positions protected by reputation, accreditation or scarce licences (medicine) are much less exposed. <span class='muted'>No trend here reaches supplier power, so you leave it out: follow only the chains that exist.</span>";
    });
  })();

  /* ===== 10 · SCENARIOS: FOUR FUTURES ===== */
  (function () {
    var svg = $("#scen-svg"); if (!svg) return;
    var Q = [["Walled garden"], ["Fast lane"], ["Stuck"], ["Slow and open"]];
    var OPT = {
      push: { n: "Large lending push", v: [1, 2, -2, -1], c: C.terra, t: "<b>A bet.</b> The best result of all in the Fast lane, and the worst if the economy stalls." },
      pilot: { n: "Small pilot", v: [1, 1, 0, 1], c: C.olive, t: "<b>Robust.</b> Never the best, never a disaster, and it keeps the option to scale if growth comes." },
      pay: { n: "Payments only", v: [0, -1, 0, 1], c: C.accent, t: "<b>Safe, not robust.</b> Fine in a stagnant economy, but it loses ground if growth comes and gives up an option." }
    };
    var SYM = { "2": "++", "1": "+", "0": "0", "-1": "−", "-2": "−−" };
    var cur = null;
    function draw() {
      clear(svg);
      var x0 = 70, y0 = 40, w = 240, h = 172;
      Q.forEach(function (q, i) {
        var cx = x0 + (i % 2) * w, cy = y0 + Math.floor(i / 2) * h;
        R(svg, cx, cy, w, h, i % 3 === 0 ? C.pale : "#fff", { stroke: C.rule, sw: 1.5 });
        T(svg, cx + w / 2, cy + 22, q[0], { anchor: "middle", bold: true, size: 16 });
        var base = cy + 100;
        L(svg, cx + 20, base, cx + w - 20, base, C.ink, 1.5);
        var keys = cur === "all" ? ["push", "pilot", "pay"] : cur ? [cur] : [];
        keys.forEach(function (k, j) {
          var o = OPT[k], val = o.v[i], bw = keys.length > 1 ? 40 : 70, bx = cx + w / 2 - (keys.length * (bw + 10) - 10) / 2 + j * (bw + 10), bh = Math.abs(val) * 26;
          if (val === 0) R(svg, bx, base - 2, bw, 4, o.c);
          else R(svg, bx, val > 0 ? base - bh : base, bw, bh, o.c, { op: val > 0 ? 1 : 0.75 });
          T(svg, bx + bw / 2, val >= 0 ? base - bh - 6 : base + bh + 16, SYM[String(val)], { anchor: "middle", bold: true, size: 15, fill: o.c });
        });
      });
      T(svg, x0 + w / 2, 26, "← regulation closes", { anchor: "middle", bold: true, size: 13, fill: C.deep });
      T(svg, x0 + 1.5 * w, 26, "regulation opens →", { anchor: "middle", bold: true, size: 13, fill: C.deep });
      T(svg, 52, y0 + h / 2, "growth: fast", { anchor: "middle", bold: true, size: 13, fill: C.deep, transform: "rotate(-90 52 " + (y0 + h / 2) + ")" });
      T(svg, 52, y0 + 1.5 * h, "growth: stagnant", { anchor: "middle", bold: true, size: 13, fill: C.deep, transform: "rotate(-90 52 " + (y0 + 1.5 * h) + ")" });
    }
    var btns = $$("#scen-opts .chip");
    btns.forEach(function (b) {
      b.addEventListener("click", function () {
        cur = b.dataset.o; press(btns, b); draw();
        $("#scen-read").innerHTML = cur === "all" ? "<span style='color:" + C.terra + "'>■</span> push · <span style='color:" + C.olive + "'>■</span> pilot · <span style='color:" + C.accent + "'>■</span> payments. Which option never falls below the line?" : OPT[cur].t;
      });
    });
    $("#scen-read").innerHTML = "Choose an option. Bars above the line: the option does well in that future; below: it does badly.";
    draw();
    window.WORKING.scen = function () {
      return "<table class='data'><thead><tr><th>Option</th>" + Q.map(function (q) { return "<th>" + q[0] + "</th>"; }).join("") + "</tr></thead><tbody>" +
        Object.keys(OPT).map(function (k) { return "<tr><td>" + OPT[k].n + "</td>" + OPT[k].v.map(function (x) { return "<td>" + SYM[String(x)] + "</td>"; }).join("") + "</tr>"; }).join("") +
        "</tbody></table><p class='muted'>Fictional example from book section 4.8, in the style of van der Heijden's scenario–option matrix (Coyle, 2006).</p>";
    };
  })();

  /* ===== 11 · RED PEN ===== */
  (function () {
    var box = $("#redpen"); if (!box) return;
    var WHY = {
      growth: "<b>Growth is not attractiveness.</b> A growing market draws entrants and new capacity; it says nothing about who will capture the value.",
      list: "<b>Evidence without a verdict.</b> Many gyms: so is rivalry strong? Does it push prices down? Why (fixed costs, low switching costs, empty off-peak hours)?",
      entry: "<b>This one is fine</b> as reasoning: evidence and what it means for barriers. It still needs a source, and its effect on price.",
      subs: "<b>This one is fine</b> as evidence. The next step is the effect: do these substitutes cap what gyms can charge?",
      buyers: "<b>Wrong reasoning.</b> Individual buyers have little leverage, but they are price-sensitive and switch easily. That is real power over price.",
      stat: "<b>No source, suspiciously precise, probably invented.</b> AI tools can produce plausible statistics that do not exist. Every number needs a source.",
      avg: "<b>Averaging scores hides what matters.</b> One very strong force can wipe out profits; forces are not added up and divided.",
      firm: "<b>One successful firm is not an attractive industry.</b> The leader may profit from its own position (scale, group), not from the industry."
    };
    var spans = $$(".rp", box), flaws = spans.filter(function (s) { return !s.classList.contains("ok"); }).length;
    function score() {
      var f = spans.filter(function (s) { return s.classList.contains("marked") && !s.classList.contains("ok"); }).length;
      $("#rp-score").textContent = "Problems found: " + f + " of " + flaws;
    }
    spans.forEach(function (s) {
      s.setAttribute("role", "button"); s.tabIndex = 0;
      function go() { s.classList.toggle("marked"); $("#rp-read").innerHTML = WHY[s.dataset.k]; $("#rp-read").className = "verdict " + (s.classList.contains("ok") ? "good" : "bad"); score(); }
      s.addEventListener("click", go);
      s.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); go(); } });
    });
    $("#rp-missing").addEventListener("click", function () {
      $("#rp-read").className = "verdict";
      $("#rp-read").innerHTML = "<b>Missing altogether:</b> (1) no definition of the industry (low-cost chains? premium studios? which cities?); (2) supplier power gets a score but no evidence; (3) no check against the industry's actual profits; (4) nothing on how the forces are changing.";
    });
    $("#rp-all").addEventListener("click", function () { spans.forEach(function (s) { if (!s.classList.contains("ok")) s.classList.add("marked"); }); score(); $("#rp-read").className = "verdict"; $("#rp-read").innerHTML = "All six marked. Tap any sentence to read why."; });
    score();
  })();

  /* ===== 12 · LENSES ON THE SAME SIGNALS ===== */
  (function () {
    var box = $("#signals"); if (!box) return;
    var SIG = [
      ["Delivery apps bring medicines home within the hour", "app ai"],
      ["The population is ageing quickly", "vet plan ai"],
      ["Big chains keep opening stores in mid-sized cities", "vet ai"],
      ["Customers compare medicine prices on their phones", "app"],
      ["Generic drugs keep gaining share", "vet plan ai"],
      ["Supermarkets want permission to sell non-prescription medicines", ""],
      ["More prescriptions come from video consultations", "app plan"],
      ["Demand for new weight-loss drugs is rising", "plan"],
      ["Health plans open their own pharmacies for chronic patients", "plan"],
      ["Chatbots answer questions people used to ask the pharmacist", "app"],
      ["Rents on busy streets keep rising", "vet"],
      ["Pharmacists are hard to hire in some regions", "vet"],
      ["Electronic prescriptions are spreading", "app plan ai"],
      ["Beauty and personal care are a growing share of sales", "vet"],
      ["Marketplaces sell cosmetics and supplements online", "app"],
      ["Independent pharmacies join buying networks for better prices", ""],
      ["Discounts tied to the customer's CPF are everywhere", "vet ai"],
      ["Monthly medicine subscriptions are being tested", "app plan"]
    ];
    var READ = {
      vet: "<b>The veteran</b> sees stores, rents, staff, generics and loyalty: the world that made the chains successful. Apps, chatbots and health plans barely register.",
      app: "<b>The founder</b> sees phones, apps, e-prescriptions and marketplaces. Rents, staff and the older customers who still walk in barely register.",
      plan: "<b>The health-plan executive</b> sees patients, prescriptions, chronic disease and costs, and sees the pharmacy as a supplier to squeeze.",
      ai: "<b>The AI</b> sees what was written about most in the text it learned from: ageing, generics, store openings, delivery. What is new, or rarely written about, is missing."
    };
    SIG.forEach(function (s, i) {
      var d = document.createElement("div"); d.className = "sig"; d.dataset.l = s[1];
      d.innerHTML = s[0] + '<span class="n"></span>';
      box.appendChild(d); s.el = d;
    });
    var chips = $$("#lens-chips .chip");
    chips.forEach(function (b) {
      b.addEventListener("click", function () {
        press(chips, b);
        var l = b.dataset.l;
        box.classList.toggle("lensed", l !== "all");
        box.classList.toggle("overlay", l === "all");
        SIG.forEach(function (s) {
          var ls = s[1] ? s[1].split(" ") : [];
          s.el.classList.toggle("seen", ls.indexOf(l) >= 0);
          s.el.classList.toggle("blind", l === "all" && !ls.length);
          s.el.style.setProperty("--k", ls.length);
          $(".n", s.el).textContent = l === "all" ? (ls.length ? ls.length + "/4" : "0/4") : "";
        });
        $("#lens-read").innerHTML = l === "all" ? "<b>Darker: noticed by more lenses.</b> Dashed red: signals <b>no lens</b> noticed. Supermarkets selling medicines would be a new rival from outside the industry; buying networks would give independents more power over suppliers. Nobody in the room was looking." : READ[l];
      });
    });
  })();

})();
