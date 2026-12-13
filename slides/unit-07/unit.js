/* =====================================================================
   Unit 7 slidebook · interactive visuals
   Uses window.SB (slidebook.js) and window.Depth (depth.js; 3D once, for
   the squeezed middle, where height is the gap between willingness to pay
   and cost).
   The class runs as team-based learning: a readiness test alone, the same
   test in teams with scratch cards, teaching only what the teams missed,
   then an application. Counts typed in class are kept in this browser
   (SB.store) so the "what to teach" chart can use them.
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
  function rs(n) { return (n < 0 ? "−R$ " : "R$ ") + num(Math.abs(n)); }
  function press(list, el) { list.forEach(function (b) { b.setAttribute("aria-pressed", b === el ? "true" : "false"); }); }
  function on(b) { return b.getAttribute("aria-pressed") === "true"; }
  function arrowDefs(svg, id, color) {
    var defs = S("defs", {}, svg);
    var m = S("marker", { id: id, viewBox: "0 0 10 10", refX: 8, refY: 5, markerWidth: 6, markerHeight: 6, orient: "auto-start-reverse" }, defs);
    S("path", { d: "M0,0 L10,5 L0,10 z", fill: color }, m);
    return "url(#" + id + ")";
  }
  function setRead(id, html, cls) { var el = $(id); if (!el) return; el.innerHTML = html; el.className = "verdict" + (cls ? " " + cls : ""); }
  function goId(id) { var all = $$(".screen"); for (var i = 0; i < all.length; i++) if (all[i].id === id) { SB.go(i); return; } }
  function onStep(id, fn) { var el = $(id); if (!el) return; el.addEventListener("sb:step", function (e) { fn(e.detail); }); fn(1); }
  window.WORKING = window.WORKING || {};

  /* ===== 01 · THE TEAM-BASED LEARNING STRIP ===== */
  var STAGES = ["Test alone", "Team test", "Teach what's missing", "Inside the firm", "Apply"];
  $$(".tbl-strip").forEach(function (el) {
    var at = +el.dataset.at;
    el.innerHTML = STAGES.map(function (m, i) { return '<span class="' + (i + 1 < at ? "done" : i + 1 === at ? "now" : "") + '">' + m + "</span>"; }).join("");
  });

  /* ===== 02 · TALLIES (kept in this browser) ===== */
  var tallyHooks = [];
  function tallyGet(key) { return SB.store.get("tally:" + key) || {}; }
  $$(".tally").forEach(function (t) {
    var key = t.dataset.key, v = tallyGet(key), btns = $$("button[data-t]", t);
    function draw() { btns.forEach(function (b) { $("b", b).textContent = v[b.dataset.t] || 0; }); }
    function changed() { tallyHooks.forEach(function (f) { f(); }); }
    btns.forEach(function (b) { b.addEventListener("click", function () { v[b.dataset.t] = (v[b.dataset.t] || 0) + 1; SB.store.set("tally:" + key, v); draw(); changed(); }); });
    $(".t-reset", t).addEventListener("click", function () { v = {}; SB.store.set("tally:" + key, v); draw(); changed(); });
    draw();
  });

  /* ===== 03 · FOUR SHOPPING MISSIONS ===== */
  (function () {
    var grid = $("#ms-grid"); if (!grid) return;
    var SHOPS = [["H", "Hyper­market"], ["C", "Cash-and-carry"], ["N", "Neigh­bourhood"], ["O", "Online or specialist"]];
    var MIS = [["Monthly stock-up for a family on a tight budget", { H: 4, C: 22, N: 1, O: 3 }],
      ["Milk and bread on a Tuesday evening", { H: 1, C: 2, N: 24, O: 3 }],
      ["A new television", { H: 5, C: 1, N: 0, O: 24 }],
      ["Wine, cheese and fresh fish for a dinner", { H: 6, C: 2, N: 4, O: 18 }]];
    var v = SB.store.get("missions") || MIS.map(function () { return {}; });
    var tools = $("#ms-tallies");
    tools.innerHTML = '<div class="chips" style="margin:0"><button type="button" class="chip" id="ms-demo">Fill with a typical class</button><button type="button" class="chip" id="ms-clear">Clear the counts</button></div><p class="cards-hint" style="margin:.4rem 0 0">Click a cell to add one hand; the winner of each mission is highlighted.</p>';
    function save() { SB.store.set("missions", v); }
    function draw() {
      var html = '<div class="ms-row ms-hd"><span></span>' + SHOPS.map(function (s) { return "<span>" + s[1] + "</span>"; }).join("") + "</div>", hyperWins = 0, any = false;
      MIS.forEach(function (m, i) {
        var best = null, bv = 0;
        SHOPS.forEach(function (s) { var n = v[i][s[0]] || 0; if (n > bv) { bv = n; best = s[0]; } if (n) any = true; });
        if (best === "H") hyperWins++;
        html += '<div class="ms-row"><span class="ms-m">' + m[0] + "</span>" + SHOPS.map(function (s) {
          var n = v[i][s[0]] || 0;
          return '<button type="button" class="ms-c' + (s[0] === best ? " win" : "") + (s[0] === "H" ? " h" : "") + '" data-i="' + i + '" data-s="' + s[0] + '" aria-label="Add one hand for ' + s[1] + '">' + n + "</button>";
        }).join("") + "</div>";
      });
      grid.innerHTML = html;
      $$(".ms-c", grid).forEach(function (b) { b.addEventListener("click", function () { var i = +b.dataset.i; v[i][b.dataset.s] = (v[i][b.dataset.s] || 0) + 1; save(); draw(); }); });
      if (!any) setRead("#ms-read", "Count the hands for each mission. Watch the <b>hypermarket</b> column.");
      else setRead("#ms-read", "The hypermarket is the first choice for <b>" + hyperWins + " of 4</b> missions." + (hyperWins === 0 ? " It is <b>acceptable for all</b> and <b>best for none</b>. Hold that thought: it has a name." : " Which of its rivals came close?"), hyperWins === 0 ? "bad" : "");
    }
    $("#ms-demo").addEventListener("click", function () { v = MIS.map(function (m) { return JSON.parse(JSON.stringify(m[1])); }); save(); draw(); });
    $("#ms-clear").addEventListener("click", function () { v = MIS.map(function () { return {}; }); save(); draw(); });
    draw();
  })();

  /* ===== 04 · READINESS TEST (team version, with scratch cards) ===== */
  var RAT = [
    { s: "A language school's website says: \"Our strategy is to be the best English school in the city, with excellent teachers and happy students.\" What is mainly missing?", o: ["A mission statement", "A growth target for the next five years", "Choices about which students, how it reaches them, what makes it different and how it makes money", "A list of strengths and weaknesses"], a: "C", go: "s-diamond", t: "The strategy diamond" },
    { s: "Two sofa makers earn the same R$ 850 per sofa. One has lower costs; the other gets a higher willingness to pay. Which statement is right?", o: ["The cost leader must charge the lowest price in the industry", "They create the same value by two different routes: a lower cost or a higher willingness to pay", "The differentiator must earn a lower margin than the cost leader", "A cost leader can ignore what customers are willing to pay"], a: "B", go: "s-sofas", t: "Two routes to the same gap" },
    { s: "Five hospital groups hire the same consultants to cut waiting times in their emergency rooms. Waiting falls in all five. What is the most likely result for their competitive advantage?", o: ["Each group gains a lasting advantage over the others", "All five become stuck in the middle", "The group that started first keeps the advantage for good", "Patients gain, but the positions of the five converge: none gains an advantage over the others"], a: "D", go: "s-frontier", t: "The productivity frontier" },
    { s: "What does it mean to say that a firm is \"stuck in the middle\"?", o: ["It is not the best choice for any group of customers: others offer a wider gap to each of them", "It sells products at medium prices", "It has a medium market share", "It combines low cost and differentiation"], a: "A", go: "s-middle", t: "Stuck in the middle, in 3D" },
    { s: "A firm cuts its prices by 10% without changing its product. Its costs are the same as its rivals'. What is the most likely result?", o: ["Its market share rises for good", "Customers start to see the product as better", "It becomes a differentiator", "Rivals match the cut; prices and margins fall for everyone"], a: "D", go: "s-clock", t: "The strategy clock" },
    { s: "Free Wi-Fi was once a reason to choose a hotel. Today guests simply expect it. In the language of section 7.4, free Wi-Fi has become:", o: ["An order winner", "An order qualifier", "A hybrid strategy", "A blue ocean"], a: "B", go: "s-clock", t: "The strategy clock" }
  ];
  var PTS = [4, 2, 1, 0];
  function ratState() { return SB.store.get("rat") || RAT.map(function () { return { tried: [], first: null }; }); }
  (function () {
    var chips = $("#rt-q"), card = $("#rt-card"); if (!chips) return;
    var st = ratState(), cur = 0;
    chips.innerHTML = RAT.map(function (q, i) { return '<button type="button" class="chip" data-i="' + i + '">Q' + (i + 1) + "</button>"; }).join("");
    var cbs = $$(".chip", chips);
    cbs.forEach(function (b) { b.addEventListener("click", function () { cur = +b.dataset.i; draw(); }); });
    function save() { SB.store.set("rat", st); }
    function draw() {
      press(cbs, cbs[cur]);
      var q = RAT[cur], s = st[cur], done = s.tried.indexOf(q.a) >= 0, pts = done ? PTS[Math.min(3, s.tried.length - 1)] : null;
      card.innerHTML = '<p class="stem"><b>Q' + (cur + 1) + ".</b> " + q.s + '</p><div class="scratch">' + q.o.map(function (t, i) {
        var k = "ABCD"[i], tried = s.tried.indexOf(k) >= 0, right = k === q.a;
        return '<button type="button" class="sc' + (tried ? (right ? " right" : " wrong") : "") + '" data-k="' + k + '"><span class="k">' + k + '</span><span class="t">' + t + '</span><span class="foil" aria-hidden="true">' + (tried ? (right ? "★" : "✗") : "scratch") + "</span></button>";
      }).join("") + '</div><p class="rt-pts">' + (done ? "Found in <b>" + s.tried.length + "</b> " + (s.tried.length === 1 ? "try" : "tries") + ": <b>" + pts + " points</b>." : s.tried.length ? "Not yet. Discuss again, then scratch another letter." : "Agree on one letter, then scratch it.") + "</p>";
      $$(".sc", card).forEach(function (b) {
        b.addEventListener("click", function () {
          if (s.tried.indexOf(b.dataset.k) >= 0 || done) return;
          s.tried.push(b.dataset.k); save(); draw(); drawFirst();
        });
      });
      cbs.forEach(function (b, i) { var x = st[i]; b.classList.toggle("done", x.tried.indexOf(RAT[i].a) >= 0); });
    }
    /* first-try counter for the room: how many teams found the answer on the first scratch */
    var nIn = $("#rt-n"), first = $("#rt-first");
    function drawFirst() {
      var s = st[cur], n = +nIn.value || 1;
      var f = s.first === null ? "–" : s.first;
      first.innerHTML = '<span>Teams right on the <b>first</b> scratch, Q' + (cur + 1) + ':</span><span class="ctr"><button type="button" data-d="-1" aria-label="One fewer">−</button><b>' + f + '</b><button type="button" data-d="1" aria-label="One more">+</button></span><span class="muted">of ' + n + "</span>";
      $$("button", first).forEach(function (b) { b.addEventListener("click", function () { var v = s.first === null ? 0 : s.first; v = Math.max(0, Math.min(n, v + +b.dataset.d)); s.first = v; save(); drawFirst(); }); });
    }
    nIn.value = SB.store.get("rat:n") || 8;
    nIn.addEventListener("input", function () { SB.store.set("rat:n", +nIn.value || 1); drawFirst(); });
    var oldDraw = draw; draw = function () { oldDraw(); drawFirst(); };
    draw();
  })();

  /* ===== 05 · WHAT TO TEACH NOW ===== */
  (function () {
    var svg = $("#gp-svg"), list = $("#gp-list"); if (!svg) return;
    function draw() {
      var st = ratState(), n = +SB.store.get("rat:n") || 8, x0 = 60, y0 = 250, H = 200, bw = 58, gap = 22, any = false;
      clear(svg);
      L(svg, x0, y0, 540, y0, C.ink, 1.5);
      [0, 50, 100].forEach(function (p) { var y = y0 - H * p / 100; T(svg, x0 - 8, y + 5, p + "%", { anchor: "end", size: 13, fill: C.muted }); L(svg, x0, y, 540, y, C.rule, 1); });
      var yl = y0 - H * 0.7; L(svg, x0, yl, 540, yl, C.terra, 1.5, "6 5"); T(svg, 538, yl - 6, "70%: below this, teach it", { anchor: "end", size: 12.5, fill: C.terra });
      var rows = [];
      RAT.forEach(function (q, i) {
        var s = st[i], has = s.first !== null, share = has ? s.first / n : 0, x = x0 + 18 + i * (bw + gap), teach = !has || share < 0.7;
        if (has) any = true;
        R(svg, x, y0 - H * share, bw, H * share, teach ? C.terra : C.olive, { rx: 3 });
        if (!has) R(svg, x, y0 - 6, bw, 6, C.rule);
        T(svg, x + bw / 2, y0 + 20, "Q" + (i + 1), { anchor: "middle", bold: true, size: 14 });
        T(svg, x + bw / 2, y0 - H * share - 8, has ? Math.round(share * 100) + "%" : "?", { anchor: "middle", size: 13, fill: C.ink2 });
        if (teach) rows.push([i, q, has]);
      });
      T(svg, x0, 24, "Share of teams right on the first scratch", { size: 14, bold: true });
      if (!any) T(svg, 300, 150, "No counts yet: enter them on the team-test screen", { anchor: "middle", size: 14, fill: C.muted, italic: true });
      list.innerHTML = rows.length ? "<h4>Teach now" + (any ? "" : " (no counts yet: all)") + "</h4>" + rows.map(function (r) { return '<button type="button" class="gp-go" data-go="' + r[1].go + '"><b>Q' + (r[0] + 1) + "</b> " + r[1].t + " →</button>"; }).join("") : '<p class="verdict good">Every question is above 70%. Skip to <b>Inside the firm</b>, or pick one for a quick check.</p><button type="button" class="gp-go" data-go="s-in1">Inside the firm →</button>';
      $$(".gp-go", list).forEach(function (b) { b.addEventListener("click", function () { goId(b.dataset.go); }); });
    }
    var sc = svg.closest(".screen");
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (e) { if (e.isIntersecting) draw(); }); }, { threshold: 0.3 }).observe(sc);
    draw();
  })();

  /* ===== 06 · THE STRATEGY DIAMOND ===== */
  (function () {
    var svg = $("#dm-svg"), panel = $("#dm-panel"); if (!svg) return;
    var E = [
      ["arenas", "Arenas", "Where will we be active?", 230, 46, "\"Everyone in the city who wants English.\"", "Working adults in two business districts who need spoken English for work. No children, no exam preparation."],
      ["vehicles", "Vehicles", "How will we get there?", 395, 170, null, "Own classrooms inside office buildings; later, contracts with companies that pay for their staff."],
      ["diff", "Differentiators", "How will we win?", 230, 294, "\"Excellent teachers.\" (Every school says this.)", "45-minute conversation classes at lunch and at 7 a.m., five minutes' walk from the office, in groups of four from the same profession."],
      ["staging", "Staging", "Speed and order of moves?", 65, 170, null, "Prove the model in one district for a year; open the second; then sell company contracts using the first two's results."],
      ["logic", "Economic logic", "How will we make money?", 230, 170, null, "Classrooms are full at hours when other schools are empty; teachers paid by the hour; busy adults pay a premium for time saved."]
    ];
    var ver = "web", sel = "logic", vb = $$("#dm-ver .chip");
    vb.forEach(function (b) { b.addEventListener("click", function () { ver = b.dataset.v; press(vb, b); draw(); }); });
    function draw() {
      clear(svg);
      P(svg, "M230,46 L395,170 L230,294 L65,170 Z", C.rule, 2, { fill: C.pale });
      E.forEach(function (e) {
        var has = ver === "full" || e[5], g = S("g", { "class": "dm-node" + (sel === e[0] ? " sel" : ""), tabindex: 0, role: "button", "aria-label": e[1] }, svg);
        var w = e[0] === "logic" ? 150 : 132;
        R(g, e[3] - w / 2, e[4] - 24, w, 48, has ? (sel === e[0] ? C.ink : "#fff") : C.terraSoft, { stroke: has ? C.olive : C.terra, rx: 10, dash: has ? null : "5 4" });
        T(g, e[3], e[4] - 3, e[1], { anchor: "middle", bold: true, size: 15, fill: sel === e[0] && has ? "#fff" : C.ink });
        T(g, e[3], e[4] + 15, has ? "✓ answered" : "? missing", { anchor: "middle", size: 12, fill: has ? (sel === e[0] ? "#e9dcc0" : C.olive) : C.terra });
        function pick() { sel = e[0]; draw(); }
        g.addEventListener("click", pick);
        g.addEventListener("keydown", function (ev) { if (ev.key === "Enter" || ev.key === " ") { ev.preventDefault(); pick(); } });
      });
      var e = E.filter(function (x) { return x[0] === sel; })[0], txt = ver === "full" ? e[6] : e[5];
      panel.innerHTML = "<h4>" + e[1] + ' <span class="muted">· ' + e[2] + "</span></h4><p>" + (txt || '<span class="miss">Nothing. The website does not say.</span>') + "</p>";
      var miss = ver === "full" ? 0 : E.filter(function (x) { return !x[5]; }).length;
      if (ver === "web") setRead("#dm-read", "<b>" + miss + " of 5</b> questions unanswered, and \"excellent teachers\" is not a difference anyone can see. That is a <b>goal</b>, not a strategy.", "bad");
      else setRead("#dm-read", "Now it can be <b>judged</b>: do the differentiators fit the arena? Does the logic hold if rooms are empty in the afternoon? What stops a big chain copying the lunch classes? (7.6)", "good");
    }
    draw();
  })();

  /* ===== 07 · TWO ROUTES TO THE SAME GAP (value sticks) ===== */
  (function () {
    var svg = $("#vs-svg"); if (!svg) return;
    var F = [["Typical rival", 3000, 2000, C.grey], ["Móveis Leve", 2900, 1600, C.olive], ["Ateliê Raiz", 3800, 2500, C.terra]];
    var ml = SB.slider("vs-ml", draw), ar = SB.slider("vs-ar", draw);
    function y(v) { return 300 - (v - 1200) * 0.098; }
    function draw() {
      var pr = [2600, ml.get(), ar.get()];
      clear(svg);
      [1500, 2000, 2500, 3000, 3500].forEach(function (v) { L(svg, 70, y(v), 545, y(v), C.rule, 1); T(svg, 64, y(v) + 5, num(v), { anchor: "end", size: 12.5, fill: C.muted }); });
      F.forEach(function (f, i) {
        var x = 110 + i * 145, w = 74, p = pr[i];
        R(svg, x, y(f[2]), w, y(1200) - y(f[2]), C.panel, { stroke: C.rule, sw: 1 });
        T(svg, x + w / 2, y(f[2]) + 18, "cost " + num(f[2]), { anchor: "middle", size: 12.5, fill: C.ink2 });
        R(svg, x, y(p), w, y(f[2]) - y(p), f[3], { op: 0.85 });
        R(svg, x, y(f[1]), w, y(p) - y(f[1]), C.mustard, { op: 0.7 });
        L(svg, x - 8, y(p), x + w + 8, y(p), C.ink, 2.5);
        T(svg, x + w + 10, y(p) + 5, num(p), { size: 13, bold: true });
        T(svg, x + w / 2, y(f[1]) - 7, "WTP " + num(f[1]), { anchor: "middle", size: 12.5, fill: C.ink2, bold: true });
        T(svg, x + w / 2, (y(p) + y(f[2])) / 2 + 5, "firm " + num(p - f[2]), { anchor: "middle", size: 12.5, fill: "#fff", bold: true });
        if (f[1] - p >= 120) T(svg, x + w / 2, (y(f[1]) + y(p)) / 2 + 5, "buyer " + num(f[1] - p), { anchor: "middle", size: 12, fill: C.ink });
        T(svg, x + w / 2, 322, f[0], { anchor: "middle", bold: true, size: 14 });
      });
      T(svg, 70, 16, "Per sofa, R$: yellow = customer keeps · colour = firm keeps", { size: 13, fill: C.muted });
      var sM = 2900 - pr[1], sA = 3800 - pr[2], mM = pr[1] - 1600, mA = pr[2] - 2500;
      $("output[for=vs-ml]").textContent = "R$ " + num(pr[1]); $("output[for=vs-ar]").textContent = "R$ " + num(pr[2]);
      var winM = sM > 400 && mM > 600, winA = sA > 400 && mA > 600;
      var msg = "Customers keep <b>" + num(sM) + "</b> with Leve and <b>" + num(sA) + "</b> with Raiz (rival: 400). The firms keep <b>" + num(mM) + "</b> and <b>" + num(mA) + "</b> (rival: 600).";
      if (winM && winA) setRead("#vs-read", msg + " Both beat the rival <b>for customers and for themselves</b>: the same gap of 1,300, opened by two routes.", "good");
      else if (sM <= 400 || sA <= 400) setRead("#vs-read", msg + " Where the customer keeps 400 or less, there is <b>no reason to switch</b> from the rival.", "bad");
      else setRead("#vs-read", msg + " Customers would switch, but the firm keeps less than the rival: you have <b>given the advantage away</b>.", "");
    }
    ml.refresh(); ar.refresh(); draw();
  })();

  /* ===== 08 · THE PRODUCTIVITY FRONTIER ===== */
  (function () {
    var svg = $("#pf-svg"); if (!svg) return;
    var mk = arrowDefs(svg, "pf-ar", C.ink2);
    function X(u) { return 70 + u * 450; } function Y(v) { return 295 - v * 250; }
    function arc(r) { var d = ""; for (var t = 0; t <= 90; t += 3) { var a = t * Math.PI / 180, u = Math.min(1.1, r * Math.cos(a)), v = Math.min(1.1, r * Math.sin(a)); d += (t ? "L" : "M") + X(u).toFixed(1) + "," + Y(v).toFixed(1); } return d; }
    function draw(n) {
      while (svg.childNodes.length > 1) svg.removeChild(svg.lastChild);
      L(svg, 70, 295, 545, 295, C.ink, 1.5); L(svg, 70, 295, 70, 20, C.ink, 1.5);
      T(svg, 545, 318, "Relative cost: high ← → low", { anchor: "end", size: 13, fill: C.muted });
      T(svg, 60, 30, "Value to buyers", { anchor: "end", size: 13, fill: C.muted, transform: "rotate(-90 60 30)" });
      P(svg, arc(1), C.ink, 2.5, { op: n >= 4 ? 0.35 : 1 });
      T(svg, X(0.8) + 10, Y(0.6) + 4, "the frontier today", { size: 12.5, fill: C.ink2, op: n >= 4 ? 0.5 : 1 });
      if (n >= 4) { P(svg, arc(1.22), C.olive, 2.5, { dash: "7 5" }); T(svg, X(0.12), Y(1.1) - 8, "the frontier after a new technology", { size: 13, fill: C.olive, bold: true }); }
      function firm(u, v, lab, col, r, o) { o = o || {}; Ci(svg, X(u), Y(v), r || 9, col, { stroke: "#fff", sw: 2 }); if (lab) T(svg, X(u) + (o.left ? -14 : 13), Y(v) + (o.dy || 5), lab, { size: 13.5, bold: true, fill: col, anchor: o.left ? "end" : "start" }); }
      if (n === 1) { firm(0.35, 0.4, "A: below best practice", C.terra); L(svg, X(0.37), Y(0.42), X(0.62), Y(0.67), C.ink2, 1.8, "5 4", { end: mk }); }
      if (n === 2) { firm(0.26, 0.96, "Differentiator", C.terra); firm(0.96, 0.27, "Cost leader", C.olive, 9, { left: true }); firm(0.6, 0.6, "Middle: inside, best at nothing", C.mustard, 9, { left: true, dy: 24 }); }
      if (n === 3) { [[0.69, 0.71], [0.72, 0.68], [0.7, 0.7], [0.74, 0.66], [0.67, 0.73]].forEach(function (p) { firm(p[0], p[1], null, C.grey, 8); }); T(svg, X(0.74) + 14, Y(0.66) + 22, "everyone at the same point", { size: 13, fill: C.ink2, bold: true }); }
      if (n >= 4) { [[0.69, 0.71], [0.72, 0.68], [0.67, 0.73]].forEach(function (p) { firm(p[0], p[1], null, C.grey, 7); }); firm(0.88, 0.86, "first to adopt: more for less", C.olive, 9, { left: true, dy: 26 }); }
    }
    onStep("#pf-steps", draw);
  })();

  /* ===== 09 · STUCK IN THE MIDDLE (3D) ===== */
  (function () {
    var scene = $("#md-scene"); if (!scene || !D) return;
    var FIRMS = [["Básica", C.olive], ["Meio-Termo", C.mustard], ["Alta", C.terra]];
    var SEG = [["Price buyers", [100, 115, 125]], ["Quality buyers", [100, 140, 180]], ["Cafés (middle)", [100, 135, 145]]];
    var CW = 122, CD = 100, BW = 70, HS = 3.4, st = D.stage(scene, CW * 3 + 30, CD * 3, { ay: "62%", rx: "58deg" }), boxes = [];
    SEG.forEach(function (s, r) {
      boxes.push([]);
      FIRMS.forEach(function (f, c) { var b = D.box({ w: BW, d: 50, h: 10, x: 30 + c * CW + (CW - BW) / 2, y: r * CD + 22, c: f[1] }); st.appendChild(b); boxes[r].push(b); });
      D.flat(st, s[0], -168, r * CD + 34, 176, "text-align:right;font-weight:bold;font-size:18px;white-space:nowrap");
    });
    FIRMS.forEach(function (f, c) { D.flat(st, f[0], 30 + c * CW, CD * 3 + 4, CW, "text-align:center;font-weight:bold;font-size:18px;color:" + f[1]); });
    D.rotatable(scene, st, -22, 6);
    var cs = SB.slider("md-c", draw), mid = $("#md-mid"), tbl = $("#md-table");
    mid.addEventListener("click", function () { mid.setAttribute("aria-pressed", on(mid) ? "false" : "true"); draw(); });
    function draw() {
      var cost = [60, cs.get(), 120], rows = on(mid) ? 3 : 2, wins = [0, 0, 0], html = "<tr><th>Gap = WTP − cost</th>" + FIRMS.map(function (f) { return '<th style="color:' + f[1] + '">' + f[0] + "</th>"; }).join("") + "</tr>";
      SEG.forEach(function (s, r) {
        var g = s[1].map(function (w, c) { return w - cost[c]; }), best = Math.max.apply(null, g), bi = g.indexOf(best);
        boxes[r].forEach(function (b, c) {
          b.style.display = r < rows ? "" : "none";
          b.style.setProperty("--h", Math.max(2, g[c] * HS) + "px");
          b.classList.toggle("active", c === bi); b.classList.toggle("glass", c !== bi);
        });
        if (r < rows) { wins[bi]++; html += "<tr><td>" + s[0] + "</td>" + g.map(function (v, c) { return "<td" + (c === bi ? ' class="win"' : "") + ">" + v + "</td>"; }).join("") + "</tr>"; }
      });
      $$(".d3-flat", st).forEach(function (l, i) { if (i === 2) l.style.display = rows === 3 ? "" : "none"; });
      tbl.innerHTML = html;
      var c = cs.get();
      if (wins[1] === 0) setRead("#md-read", "Meio-Termo's gap is <b>never the widest</b>: price buyers go to Básica, quality buyers to Alta. Its product is fine; it is simply <b>the best choice for no one</b>.", "bad");
      else if (c <= 70 && wins[1] === rows) setRead("#md-read", "At a cost of R$ " + c + ", Meio-Termo wins <b>every</b> segment: low cost <i>and</i> good quality. Possible only below the frontier or with a new technology, and only <b>until rivals copy it</b>.", "good");
      else if (rows === 3 && wins[1] === 1 && c >= 85) setRead("#md-read", "Cafés want <b>reliable, mid-range</b> equipment: for them Meio-Termo's gap is the widest. A middle product is fine <b>if a group of customers values exactly that</b>. Stuck in the middle is about gaps, not prices.", "good");
      else setRead("#md-read", "Meio-Termo is the best choice in <b>" + wins[1] + " of " + rows + "</b> segments. Which costs would it have to cut, and could rivals do the same?", "");
      $("output[for=md-c]").textContent = "R$ " + c;
    }
    cs.refresh(); D.fit();
  })();

  /* ===== 10 · THE STRATEGY CLOCK: SORVETES SERRA ===== */
  (function () {
    var svg = $("#cl-svg"); if (!svg) return;
    var mk = arrowDefs(svg, "cl-ar", C.ink2), routesBtn = $("#cl-routes"), mv = $$("#cl-move .chip[data-m]"), move = null, step = 1;
    var Y = {
      1: { s: [100, 100], r: [[98, 99], [102, 101], [100, 97]], sh: 25 },
      2: { s: [100, 115], r: [[98, 99], [102, 101], [100, 97]], sh: 33 },
      3: { s: [100, 115], r: [[100, 114], [102, 113], [100, 106]], sh: 28 },
      west: { s: [90, 115], r: [[91, 114], [92, 113], [100, 106]], sh: 29 },
      north: { s: [100, 124], r: [[100, 114], [102, 113], [100, 106]], sh: 32 }
    };
    function X(p) { return 60 + (p - 82) * 12.5; } function V(v) { return 300 - (v - 88) * 6.6; }
    mv.forEach(function (b) { b.addEventListener("click", function () { move = b.dataset.m; press(mv, b); draw(); }); });
    routesBtn.addEventListener("click", function () { routesBtn.setAttribute("aria-pressed", on(routesBtn) ? "false" : "true"); draw(); });
    function draw() {
      while (svg.childNodes.length > 1) svg.removeChild(svg.lastChild);
      var k = step >= 4 && move ? move : Math.min(step, 3), d = Y[k];
      L(svg, 60, 300, 440, 300, C.ink, 1.5); L(svg, 60, 300, 60, 20, C.ink, 1.5);
      T(svg, 440, 322, "Perceived price →", { anchor: "end", size: 13, fill: C.muted });
      T(svg, 50, 24, "Perceived use value →", { anchor: "end", size: 13, fill: C.muted, transform: "rotate(-90 50 24)" });
      var pts = [d.s].concat(d.r), ap = 0, av = 0; pts.forEach(function (p) { ap += p[0] / 4; av += p[1] / 4; });
      L(svg, 60, V(av), 440, V(av), C.mustard, 1.5, "6 5"); T(svg, 66, V(av) + 16, "market average value " + Math.round(av), { size: 12, fill: C.accent });
      L(svg, X(ap), 20, X(ap), 300, C.rule, 1.2, "6 5");
      if (on(routesBtn)) {
        var cx = 368, cy = 214, RT = [[1, 225, C.ink2], [2, 180, C.olive], [3, 135, C.olive], [4, 90, C.olive], [5, 45, C.olive], [6, 0, C.terra], [7, 315, C.terra], [8, 270, C.terra]];
        RT.forEach(function (r) { var a = r[1] * Math.PI / 180, x2 = cx + Math.cos(a) * 56, y2 = cy - Math.sin(a) * 56; L(svg, cx, cy, x2, y2, r[2], 1.6, null, { end: mk, op: 0.7 }); Ci(svg, cx + Math.cos(a) * 70, cy - Math.sin(a) * 70, 10, "#fff", { stroke: r[2] }); T(svg, cx + Math.cos(a) * 70, cy - Math.sin(a) * 70 + 5, r[0], { anchor: "middle", size: 13, bold: true, fill: r[2] }); });
      }
      d.r.forEach(function (p, i) { Ci(svg, X(p[0]), V(p[1]), 9, C.grey, { stroke: "#fff", sw: 2 }); });
      if (step >= 2) { var prev = Y[step >= 4 && move ? 3 : Math.max(1, Math.min(step, 3) - 1)].s; if (prev[0] !== d.s[0] || prev[1] !== d.s[1]) L(svg, X(prev[0]), V(prev[1]), X(d.s[0]), V(d.s[1]), C.terra, 1.8, "5 4", { end: mk }); }
      Ci(svg, X(d.s[0]), V(d.s[1]), 12, C.terra, { stroke: "#fff", sw: 2.5 });
      T(svg, X(d.s[0]) + 16, V(d.s[1]) - 8, "Serra", { size: 14, bold: true, fill: C.terra });
      T(svg, X(d.r[2][0]) + 14, V(d.r[2][1]) + 18, "rivals", { size: 12.5, fill: C.muted });
      /* share bar */
      R(svg, 478, 40, 46, 250, C.panel, { stroke: C.rule, sw: 1, rx: 4 });
      R(svg, 478, 290 - 250 * d.sh / 50, 46, 250 * d.sh / 50, C.terra, { rx: 4 });
      T(svg, 501, 290 - 250 * d.sh / 50 - 8, d.sh + "%", { anchor: "middle", bold: true, size: 15 });
      T(svg, 501, 310, "Serra's share", { anchor: "middle", size: 12, fill: C.muted });
      var txt = {
        1: "Watch the dashed line: the <b>market average</b> value. Four dots, one place.",
        2: "Serra is now <b>above the average</b>: more value at the same price. Route 4, differentiation.",
        3: "The average line has <b>risen</b> to 112. Serra did not move, yet its lead above the line has shrunk.",
        west: "Rivals with the same costs <b>match the cut within months</b>. Share barely moves; margins fall for everyone. Route 2 lasts only for the firm with the <b>lowest cost</b>.",
        north: "North again, with something harder to copy: cooperative contracts and seasonal flavours rest on <b>relationships that take years</b>. The lead returns, for a while.",
        pick: "Choose Serra's year-4 move below."
      };
      setRead("#cl-read", (step >= 4 ? (move ? txt[move] : txt.pick) : txt[step]) + (on(routesBtn) ? "<br><small>Routes: 1 low price, low value · 2 low price · 3 hybrid · 4 differentiation · 5 focused differentiation · <b>6–8 likely to fail</b> (more price, or less value, for nothing).</small>" : ""), step >= 4 && move ? (move === "north" ? "good" : "bad") : "");
    }
    onStep("#cl-steps", function (n) { step = n; draw(); });
  })();

  /* ===== 11 · THE VALUE CHAIN: LOJA VITRINE vs MODA RÁPIDA ===== */
  function chainCosts(d, k) {
    return [["Buying", 52, 50], ["Design", 3, d], ["Stores", 18, 17], ["Distribution", 4, 2 + k], ["Markdowns", 12, 5 + 2.5 * (4 - k) + 2 * (5 - d)], ["Marketing", 4, 3], ["Overheads", 4, 5]];
  }
  function f1(v) { return v % 1 ? num(v, 1) : num(v); }
  (function () {
    var svg = $("#vc-svg"); if (!svg) return;
    var ds = SB.slider("vc-d", draw), ks = SB.slider("vc-k", draw);
    $("#vc-plan").addEventListener("click", function () { ds.set(3); ks.set(2); });
    function draw() {
      var d = ds.get(), k = ks.get(), rows = chainCosts(d, k), tl = 0, tm = 0, sc = 7, x0 = 120;
      $("output[for=vc-d]").textContent = f1(d); $("output[for=vc-k]").textContent = k + (k === 1 ? " delivery" : " deliveries");
      clear(svg);
      T(svg, x0, 18, "Cost per R$ 100 of sales", { size: 13, fill: C.muted });
      R(svg, 330, 8, 12, 12, C.grey); T(svg, 346, 18, "Loja Vitrine", { size: 13 });
      R(svg, 440, 8, 12, 12, C.olive); T(svg, 456, 18, "Moda Rápida", { size: 13 });
      rows.forEach(function (r, i) {
        var y = 34 + i * 34, mark = r[0] === "Markdowns";
        tl += r[1]; tm += r[2];
        if (mark) R(svg, 0, y - 3, 560, 32, C.terraSoft, { op: 0.6, rx: 4 });
        T(svg, x0 - 10, y + 17, r[0], { anchor: "end", size: 14, bold: mark });
        R(svg, x0, y, r[1] * sc, 12, C.grey, { rx: 2 });
        R(svg, x0, y + 14, r[2] * sc, 12, C.olive, { rx: 2 });
        T(svg, x0 + r[1] * sc + 6, y + 10, f1(r[1]), { size: 11.5, fill: C.muted });
        T(svg, x0 + r[2] * sc + 6, y + 25, f1(r[2]), { size: 11.5, fill: C.olive, bold: true });
      });
      var y = 34 + 7 * 34 + 10;
      L(svg, 10, y - 6, 550, y - 6, C.ink, 1);
      T(svg, x0 - 10, y + 16, "Total cost", { anchor: "end", size: 14, bold: true });
      T(svg, x0, y + 16, "Vitrine " + f1(tl) + "   ·   Rápida " + f1(tm), { size: 15, bold: true });
      T(svg, x0 + 270, y + 16, "margin " + f1(100 - tl) + " vs " + f1(100 - tm), { size: 14, fill: 100 - tm >= 100 - tl ? C.olive : C.terra, bold: true });
      var plan = d < 5 || k < 4, saved = (5 - d) + (4 - k), lost = rows[4][2] - 5;
      if (!plan) setRead("#vc-read", "Moda Rápida spends <b>more</b> on design and distribution, and <b>7 points less</b> on markdowns: small lots, made close to the season, sell at full price. The advantage is in a <b>linkage</b> between activities.", "good");
      else setRead("#vc-read", "You saved <b>" + f1(saved) + "</b> on design and delivery, and markdowns rose by <b>" + f1(lost) + "</b>. Margin now <b>" + f1(100 - tm) + "</b>. Cutting each activity's cost on its own can <b>raise</b> the total.", tm > 91 ? "bad" : "");
    }
    ds.refresh(); ks.refresh();
  })();
  WORKING.chain = function () {
    return "<p>Moda Rápida's costs per R$ 100 of sales follow the book's table, with two activities linked to markdowns (our illustrative model):</p>" +
      "<p>Distribution = 2 + deliveries per month. Markdowns = 5 + 2.5 × (4 − deliveries) + 2 × (5 − design).</p>" +
      "<p>At the book's values (design 5, 4 deliveries): 50 + 5 + 17 + 6 + 5 + 3 + 5 = <b>91</b>. The new manager's plan (design 3, 2 deliveries): 50 + 3 + 17 + 4 + 14 + 3 + 5 = <b>96</b>.</p>" +
      "<p>The exact coefficients are invented; the point is that money spent in one activity (design, delivery) lowers cost in another (markdowns).</p>";
  };

  /* ===== 12 · COPY THE GYM, PIECE BY PIECE ===== */
  (function () {
    var svg = $("#am-svg"); if (!svg) return;
    var TH = [["t1", "Low monthly fee", 205, 140], ["t2", "Self-service", 357, 140], ["t3", "High volume", 205, 238], ["t4", "Standard large gyms", 357, 238]];
    /* id, label, x, y, themes, profit alone (for a traditional gym), generic? */
    var AC = [
      ["a1", "No trainers included", 150, 40, ["t1", "t2"], -6, false],
      ["a5", "Few staff", 290, 40, ["t1", "t2"], -8, false],
      ["a2", "Workout plans in the app", 432, 40, ["t2"], 1, true],
      ["a3", "Entry by app + turnstile", 488, 100, ["t2"], 1, true],
      ["a6", "Open long hours", 492, 189, ["t3"], -4, false],
      ["a9", "Identical layouts", 492, 278, ["t4"], -2, false],
      ["a8", "Central bulk buying", 458, 336, ["t1", "t4"], 2, true],
      ["a4", "Automatic card payment", 290, 336, ["t1", "t3"], 2, true],
      ["a7", "Sites near transport", 118, 336, ["t3"], -3, false],
      ["a10", "Extras sold separately", 82, 189, ["t1"], -3, false]
    ];
    var LINKS = [["a2", "a1"], ["a3", "a5"], ["a3", "a6"], ["a9", "a2"], ["a4", "a3"], ["a1", "a10"], ["a5", "a6"], ["a9", "a8"]], BONUS = 4;
    var copied = {}, gen = $("#am-gen");
    function pos(id) { var a = AC.filter(function (x) { return x[0] === id; })[0]; if (a) return [a[2], a[3]]; var t = TH.filter(function (x) { return x[0] === id; })[0]; return [t[2], t[3]]; }
    function score() { var s = 0, l = 0; AC.forEach(function (a) { if (copied[a[0]]) s += a[5]; }); LINKS.forEach(function (k) { if (copied[k[0]] && copied[k[1]]) { s += BONUS; l++; } }); return [s, l]; }
    function draw() {
      clear(svg);
      AC.forEach(function (a) { a[4].forEach(function (t) { var p = pos(t); L(svg, a[2], a[3], p[0], p[1], C.rule, 1.4); }); });
      LINKS.forEach(function (k) { var p = pos(k[0]), q = pos(k[1]), both = copied[k[0]] && copied[k[1]]; L(svg, p[0], p[1], q[0], q[1], both ? C.olive : C.mustard, both ? 4 : 2.2, both ? null : "6 4"); });
      TH.forEach(function (t) { S("ellipse", { cx: t[2], cy: t[3], rx: 74, ry: 26, fill: C.ink, stroke: "#fff", "stroke-width": 2 }, svg); T(svg, t[2], t[3] + 5, t[1], { anchor: "middle", size: 12.5, bold: true, fill: "#fff" }); });
      AC.forEach(function (a) {
        var g = S("g", { "class": "am-node", tabindex: 0, role: "button", "aria-pressed": copied[a[0]] ? "true" : "false", "aria-label": "Copy: " + a[1] }, svg), w = Math.round(a[1].length * 6.3 + 22), c = copied[a[0]];
        var stroke = on(gen) ? (a[6] ? C.terra : C.olive) : (c ? C.olive : C.accent);
        R(g, a[2] - w / 2, a[3] - 15, w, 30, c ? C.oliveSoft : "#fff", { stroke: stroke, sw: on(gen) ? 3 : 1.6, rx: 15 });
        T(g, a[2], a[3] + 5, (c ? "✓ " : "") + a[1], { anchor: "middle", size: 11.5, bold: c });
        function tog() { copied[a[0]] = !copied[a[0]]; draw(); }
        g.addEventListener("click", tog);
        g.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); tog(); } });
      });
      var sc = score(), n = Object.keys(copied).filter(function (k) { return copied[k]; }).length, bar = $("#am-bar i");
      $("#am-val").textContent = (sc[0] > 0 ? "+" : "") + sc[0];
      bar.style.left = sc[0] >= 0 ? "50%" : (50 + sc[0] * 2) + "%"; bar.style.width = Math.min(50, Math.abs(sc[0]) * 2) + "%";
      bar.style.background = sc[0] >= 0 ? C.olive : C.terra;
      var msg;
      if (!n) msg = "Click an activity to copy it into your traditional gym. Dashed yellow lines are links between activities.";
      else if (n === AC.length) msg = "You copied all ten: <b>" + (sc[0] > 0 ? "+" : "") + sc[0] + "</b>. You are now a second Pulso, facing the original with its head start, and you have left your own customers behind.";
      else if (sc[0] < 0) msg = "<b>" + n + "</b> " + (n === 1 ? "activity" : "activities") + " copied, <b>" + sc[1] + "</b> " + (sc[1] === 1 ? "link" : "links") + " complete: you are <b>worse off than before</b>. Without the activities around it, each piece hurts. A partial copy lands in a valley.";
      else msg = "<b>" + n + "</b> copied, <b>" + sc[1] + "</b> " + (sc[1] === 1 ? "link" : "links") + " complete. The gains come from the <b>links</b>, not from the pieces. How many more must you copy, and how fast?";
      if (on(gen)) msg += " <b>Red</b>: generic, useful alone. <b>Green</b>: only work with the others.";
      setRead("#am-read", msg, !n ? "" : sc[0] < 0 ? "bad" : n === AC.length ? "" : "good");
    }
    gen.addEventListener("click", function () { gen.setAttribute("aria-pressed", on(gen) ? "false" : "true"); draw(); });
    $("#am-all").addEventListener("click", function () { AC.forEach(function (a) { copied[a[0]] = true; }); draw(); });
    $("#am-reset").addEventListener("click", function () { copied = {}; draw(); });
    draw();
  })();

  /* ===== 13 · THE ODDS OF COPYING A SYSTEM ===== */
  (function () {
    var svg = $("#od-svg"); if (!svg) return;
    var ps = SB.slider("od-p", draw), ns = SB.slider("od-n", draw);
    function X(n) { return 70 + (n - 1) * 42; } function Y(v) { return 255 - v * 220; }
    function draw() {
      var p = ps.get() / 100, n = ns.get(), d = "", d8 = "";
      clear(svg);
      [0, 0.25, 0.5, 0.75, 1].forEach(function (v) { L(svg, 70, Y(v), 535, Y(v), C.rule, 1); T(svg, 62, Y(v) + 5, Math.round(v * 100) + "%", { anchor: "end", size: 12.5, fill: C.muted }); });
      for (var i = 1; i <= 12; i++) { T(svg, X(i), 276, i, { anchor: "middle", size: 12.5, fill: C.muted }); d += (i > 1 ? "L" : "M") + X(i) + "," + Y(Math.pow(p, i)).toFixed(1); d8 += (i > 1 ? "L" : "M") + X(i) + "," + Y(Math.pow(0.8, i)).toFixed(1); }
      T(svg, 535, 296, "activities that must all be copied", { anchor: "end", size: 12.5, fill: C.muted });
      if (Math.round(p * 100) !== 80) { P(svg, d8, C.grey, 1.5, { dash: "5 4" }); T(svg, X(12) + 4, Y(Math.pow(0.8, 12)) - 6, "p = 80%", { anchor: "end", size: 12, fill: C.muted }); }
      P(svg, d, C.terra, 3);
      var v = Math.pow(p, n);
      L(svg, X(n), Y(0), X(n), Y(v), C.ink2, 1.2, "4 4");
      Ci(svg, X(n), Y(v), 8, C.terra, { stroke: "#fff", sw: 2 });
      T(svg, X(n) + (n > 9 ? -12 : 12), Y(v) - 12, Math.round(v * 100) + "%", { anchor: n > 9 ? "end" : "start", size: 16, bold: true, fill: C.terra });
      setRead("#od-read", "Each activity has a <b>" + Math.round(p * 100) + "%</b> chance of being copied well. All <b>" + n + "</b> together: <b>" + Math.round(v * 100) + "%</b>." + (v < 0.3 ? " Easy pieces, a hard whole." : ""), v < 0.3 ? "good" : "");
    }
    ps.refresh(); ns.refresh();
  })();
  WORKING.odds = function () {
    return "<p>If each activity is copied well with probability p, independently, all n are copied with probability p × p × … × p = p<sup>n</sup>.</p>" +
      "<p>From the book: 0.9<sup>4</sup> = 0.66 · 0.9<sup>8</sup> = 0.43 · 0.9<sup>12</sup> = 0.28; 0.8<sup>4</sup> = 0.41 · 0.8<sup>8</sup> = 0.17 · 0.8<sup>12</sup> = 0.07.</p>" +
      "<p>Real activities are not independent, and a partial copy is not worthless: it can be worse. Treat this as Porter's intuition, not a forecast.</p>";
  };

  /* ===== 14 · FILLING A HOTEL (yield) ===== */
  var HOTEL = { rooms: 100, fixed: 15000, varc: 40, full: 300, biz: 55 };
  function hotel(p, fence, oneOnly) {
    var h = HOTEL;
    if (oneOnly) { var rev0 = h.biz * h.full, cost0 = h.fixed + h.biz * h.varc; return { biz: h.biz, sw: 0, lei: 0, rev: rev0, cost: cost0, profit: rev0 - cost0 }; }
    var f = { none: 0.78, weak: 0.3, strong: 0 }[fence], sw = p >= h.full ? 0 : Math.min(h.biz, Math.round(h.biz * f * (h.full - p) / h.full));
    var lei = Math.max(0, Math.round(25 + (160 - p) * 0.25)); lei = Math.min(lei, h.rooms - h.biz);
    var biz = h.biz - sw, rev = biz * h.full + (sw + lei) * Math.min(p, h.full), cost = h.fixed + (biz + sw + lei) * h.varc;
    return { biz: biz, sw: sw, lei: lei, rev: rev, cost: cost, profit: rev - cost };
  }
  (function () {
    var svg = $("#yd-svg"); if (!svg) return;
    var ps = SB.slider("yd-p", draw), fb = $$("#yd-f .chip"), fence = "strong", one = $("#yd-one");
    fb.forEach(function (b) { b.addEventListener("click", function () { fence = b.dataset.f; press(fb, b); draw(); }); });
    one.addEventListener("click", function () { one.setAttribute("aria-pressed", on(one) ? "false" : "true"); draw(); });
    function draw() {
      var p = ps.get(), r = hotel(p, fence, on(one)), base = hotel(p, fence, true);
      clear(svg);
      for (var i = 0; i < 100; i++) {
        var col = i < r.biz ? C.ink : i < r.biz + r.sw ? C.terra : i < r.biz + r.sw + r.lei ? C.mustard : "#fff";
        R(svg, 14 + (i % 10) * 26, 14 + Math.floor(i / 10) * 26, 22, 22, col, { stroke: col === "#fff" ? C.rule : null, sw: 1, rx: 3 });
      }
      var lg = [[C.ink, "business, R$ 300 (" + r.biz + ")"], [C.terra, "business who switched (" + r.sw + ")"], [C.mustard, "leisure, cheap rate (" + r.lei + ")"], ["#fff", "empty (" + (100 - r.biz - r.sw - r.lei) + ")"]];
      lg.forEach(function (l, i) { R(svg, 300, 20 + i * 24, 14, 14, l[0], { stroke: C.rule, sw: 1, rx: 2 }); T(svg, 320, 32 + i * 24, l[1], { size: 13 }); });
      var rows = [["Revenue", r.rev], ["Costs", -r.cost], ["Profit tonight", r.profit]];
      rows.forEach(function (x, i) { T(svg, 300, 150 + i * 28, x[0], { size: 14, bold: i === 2 }); T(svg, 548, 150 + i * 28, rs(x[1]), { anchor: "end", size: 15, bold: i === 2, fill: i === 2 ? (x[1] >= 0 ? C.olive : C.terra) : C.ink }); });
      L(svg, 300, 187, 548, 187, C.ink, 1);
      if (!on(one)) T(svg, 300, 245, "One price only: " + rs(base.profit), { size: 13, fill: C.muted });
      $("output[for=yd-p]").textContent = on(one) ? "not offered" : "R$ " + p;
      ps.input.disabled = on(one);
      if (on(one)) setRead("#yd-read", "One price, R$ 300: 55 rooms full, 45 empty. Fixed costs are almost all the cost: <b>" + rs(r.profit) + "</b> tonight.", "bad");
      else if (r.profit > base.profit + 1500) setRead("#yd-read", "<b>" + rs(r.profit) + "</b>, against " + rs(base.profit) + " with one price. Each extra guest costs only R$ 40. The <b>fence</b> keeps business guests at the full rate.", "good");
      else if (r.sw > 5) setRead("#yd-read", "<b>" + r.sw + "</b> business guests switched to the cheap rate: " + rs(r.sw * (300 - p)) + " lost. Without a <b>fence</b>, a second price eats the first.", "bad");
      else setRead("#yd-read", "<b>" + rs(r.profit) + "</b> tonight. Try a lower cheap rate, or remove the fence.", "");
    }
    ps.refresh();
  })();
  WORKING.yield = function () {
    return "<p>From the book: 100 rooms, fixed cost R$ 15,000 a night, R$ 40 per occupied room. 55 business guests pay R$ 300.</p>" +
      "<p>One price: 55 × 300 = 16,500 − (15,000 + 55 × 40) = <b>−700</b>. A second rate of R$ 160 that brings 25 leisure guests: 16,500 + 4,000 − (15,000 + 80 × 40) = <b>+2,300</b>. If 20 business guests switch: −20 × 140 = −2,800.</p>" +
      "<p>Our illustrative assumptions: leisure demand = 25 + (160 − price) / 4; business guests who switch = 55 × leak × (300 − price) / 300, with leak 0.78 (no fence), 0.3 (book ahead) or 0 (book ahead, no refunds).</p>";
  };

  /* ===== 15 · DRAW A VALUE CURVE (strategy canvas, ERRC) ===== */
  (function () {
    var svg = $("#cv-svg"); if (!svg) return;
    var F = ["Price", "Speed", "Range of specialties", "Reception comfort", "Same-day tests", "Clear prices", "Online booking", "Chronic-care packages"];
    var TRAD = [4, 2, 5, 4, 1, 1, 0, 0], PUB = [0, 1, 4, 1, 1, 2, 0, 0], JA = [2, 4, 2, 0, 4, 5, 4, 4];
    var mine = TRAD.slice();
    function X(i) { return 70 + i * 64; } function Y(v) { return 250 - v * 42; }
    function line(a, col, w, dash) { P(svg, a.map(function (v, i) { return (i ? "L" : "M") + X(i) + "," + Y(v); }).join(""), col, w, { dash: dash }); a.forEach(function (v, i) { Ci(svg, X(i), Y(v), dash ? 3.5 : 5, col); }); }
    function draw() {
      clear(svg);
      [0, 1, 2, 3, 4, 5].forEach(function (v) { L(svg, 50, Y(v), 540, Y(v), C.rule, 1); });
      T(svg, 40, Y(5) + 4, "high", { anchor: "end", size: 12, fill: C.muted }); T(svg, 40, Y(0) + 4, "low", { anchor: "end", size: 12, fill: C.muted });
      F.forEach(function (f, i) {
        var w = f.split(" "), half = Math.ceil(w.length / 2);
        T(svg, X(i), 278, w.slice(0, half).join(" "), { anchor: "middle", size: 12 });
        T(svg, X(i), 293, w.slice(half).join(" "), { anchor: "middle", size: 12 });
        for (var v = 0; v <= 5; v++) (function (i, v) {
          var hit = S("rect", { x: X(i) - 30, y: Y(v) - 21, width: 60, height: 42, fill: "transparent", "class": "cv-hit", tabindex: -1 }, svg);
          hit.addEventListener("click", function () { mine[i] = v; draw(); });
        })(i, v);
      });
      line(PUB, C.grey, 2, "5 4"); line(TRAD, C.ink2, 2, "2 3"); line(mine, C.terra, 3.5);
      mine.forEach(function (v, i) { Ci(svg, X(i), Y(v), 7, C.terra, { stroke: "#fff", sw: 2 }); });
      R(svg, 70, 6, 12, 3, C.ink2); T(svg, 86, 12, "traditional private clinic", { size: 12, fill: C.ink2 });
      R(svg, 250, 6, 12, 3, C.grey); T(svg, 266, 12, "public system", { size: 12, fill: C.muted });
      R(svg, 370, 6, 12, 4, C.terra); T(svg, 386, 12, "your clinic (click to change)", { size: 12, fill: C.terra, bold: true });
      var E = [], Rd = [], Ra = [], Cr = [];
      mine.forEach(function (v, i) { var t = TRAD[i]; if (t === 0 && v > 0) Cr.push(F[i]); else if (t > 0 && v === 0) E.push(F[i]); else if (v < t) Rd.push(F[i]); else if (v > t) Ra.push(F[i]); });
      function box(cls, h, a) { return '<div class="' + cls + '"><b>' + h + "</b>" + (a.length ? a.join(" · ") : '<span class="muted">nothing yet</span>') + "</div>"; }
      $("#cv-errc").innerHTML = box("e", "Eliminate", E) + box("r", "Reduce", Rd) + box("ra", "Raise", Ra) + box("c", "Create", Cr);
      var changed = E.length + Rd.length + Ra.length + Cr.length, down = E.length + Rd.length, up = Ra.length + Cr.length;
      if (!changed) setRead("#cv-read", "Your curve is the traditional clinic's. Click the canvas: what would you <b>stop</b> doing, and what would you <b>start</b>?");
      else if (!down) setRead("#cv-read", "You only <b>raised and created</b>. That is a better clinic at a higher cost, not a new curve. Value innovation needs the <b>reductions</b> that pay for the raises.", "bad");
      else if (!up) setRead("#cv-read", "You only <b>cut</b>. Cheaper, but why would anyone choose it? Add something that the target buyers value and nobody offers.", "bad");
      else setRead("#cv-read", "<b>" + down + "</b> cuts pay for <b>" + up + "</b> raises. Kim and Mauborgne's tests: is your curve <b>focused</b>, clearly <b>different</b>, and can you say it in one <b>tagline</b>?", "good");
    }
    $("#cv-ja").addEventListener("click", function () { mine = JA.slice(); draw(); });
    $("#cv-reset").addEventListener("click", function () { mine = TRAD.slice(); draw(); });
    draw();
  })();

  /* ===== 16 · ALL TEAMS REVEAL: AURORA ===== */
  (function () {
    var svg = $("#ap-svg"); if (!svg) return;
    function draw() {
      var t = tallyGet("aurora"), K = [["a", "A · aisle", C.terra], ["b", "B · separate", C.olive], ["c", "C · deepen", C.accent]], n = 0, mx = 1;
      K.forEach(function (k) { n += t[k[0]] || 0; mx = Math.max(mx, t[k[0]] || 0); });
      clear(svg);
      K.forEach(function (k, i) {
        var v = t[k[0]] || 0, h = 150 * v / mx, x = 40 + i * 130;
        R(svg, x, 180 - h, 90, h, k[2], { rx: 3 });
        T(svg, x + 45, 172 - h, v, { anchor: "middle", bold: true, size: 18 });
        T(svg, x + 45, 205, k[1], { anchor: "middle", size: 14, bold: true });
      });
      L(svg, 20, 180, 420, 180, C.ink, 1.5);
      if (!n) setRead("#ap-read", "Count the cards: one click per team.");
      else if ((t.a || 0) * 2 > n) setRead("#ap-read", "Most teams chose the <b>aisle</b>. Before the numbers: what does the aisle do to Aurora's <b>service customers</b>, and to its staff?", "");
      else setRead("#ap-read", "<b>" + n + "</b> teams. Ask the teams with the rarest letter to defend first: the room learns most from the disagreement.", "");
    }
    tallyHooks.push(draw); draw();
  })();

  /* ===== 17 · AURORA: THE ROUGH NUMBERS ===== */
  (function () {
    var svg = $("#an-svg"); if (!svg) return;
    var cs = SB.slider("an-c", draw), gs = SB.slider("an-g", draw);
    function Y(v) { return 160 - v * 0.62; }
    function draw() {
      var c = cs.get(), g = gs.get();
      var O = [["A · aisle", [["Invest", -20], ["New profit", g], ["Cannibal.", -c], ["Costs", -25]], C.terra],
        ["B · separate", [["Invest", -150], ["New profit", 260], ["Cannibal.", -20], ["Costs", -40]], C.olive],
        ["C · deepen", [["Invest", -40], ["New profit", 95], ["Lost buyers", -25], ["Costs", -10]], C.accent]];
      $("output[for=an-c]").textContent = "R$ " + c + " m"; $("output[for=an-g]").textContent = "R$ " + g + " m";
      clear(svg);
      L(svg, 10, Y(0), 550, Y(0), C.ink, 1.2);
      var nets = [];
      O.forEach(function (o, k) {
        var x0 = 14 + k * 184, run = 0, bw = 30;
        T(svg, x0 + 72, 18, o[0], { anchor: "middle", bold: true, size: 14, fill: o[2] });
        o[1].forEach(function (s, i) {
          var a = run, b = run + s[1], x = x0 + i * 34;
          R(svg, x, Y(Math.max(a, b)), bw, Math.abs(Y(a) - Y(b)), s[1] >= 0 ? C.olive : C.terra, { op: 0.75, rx: 2 });
          if (i) L(svg, x - 4, Y(a), x, Y(a), C.muted, 1);
          T(svg, x + bw / 2, i % 2 ? 296 : 281, s[0], { anchor: "middle", size: 11.5, fill: C.ink2 });
          run = b;
        });
        var xn = x0 + 4 * 34;
        R(svg, xn, Y(Math.max(0, run)), bw + 4, Math.abs(Y(run) - Y(0)), run >= 0 ? C.olive : C.terra, { rx: 2 });
        T(svg, xn + 15, run >= 0 ? Y(run) - 6 : Y(run) + 16, (run > 0 ? "+" : "") + run, { anchor: "middle", bold: true, size: 15, fill: run >= 0 ? C.olive : C.terra });
        T(svg, xn + 15, 281, "Net", { anchor: "middle", size: 12.5, bold: true });
        nets.push(run);
      });
      var a = nets[0];
      if (a < 0) setRead("#an-read", "The aisle: <b>" + a + "</b>. It is cheap to start, but it takes customers from Aurora's own shelves and adds complexity. Even if it broke even, it would <b>blur</b> the position the stores were built for.", "bad");
      else setRead("#an-read", "The aisle now nets <b>+" + a + "</b>. For that you need cannibalisation of " + c + " and new gross profit of " + g + ". Is that believable, next to cash-and-carry stores with <b>lower costs in every activity</b>?", "");
    }
    cs.refresh(); gs.refresh();
  })();

  /* ===== 18 · THE GROWTH TRAP, ONE DEPARTMENT AT A TIME ===== */
  (function () {
    var svg = $("#gt-svg"), box = $("#gt-adds"); if (!svg) return;
    var MIS = ["Stock-up", "Top-up", "Electronics", "Special food"], RIVAL = [30, 25, 28, 26], START = [34, 6, 0, 8], CPLX = 3;
    var ADDS = [["Electronics and appliances", [0, 0, 24, 0], 14], ["Bakery, butcher and deli", [0, 3, 0, 20], 10], ["Clothes, toys and bicycles", [0, 0, 0, 0], 9], ["Pharmacy and express tills", [0, 14, 0, 0], 6], ["Wine and imported food", [0, 0, 0, 8], 5], ["Garden and DIY", [0, 0, 0, 0], 7]];
    var added = {};
    box.innerHTML = ADDS.map(function (a, i) { return '<button type="button" class="chip" data-i="' + i + '" aria-pressed="false">+ ' + a[0] + "</button>"; }).join("");
    var bs = $$(".chip", box);
    bs.forEach(function (b) { b.addEventListener("click", function () { added[b.dataset.i] = !added[b.dataset.i]; b.setAttribute("aria-pressed", added[b.dataset.i] ? "true" : "false"); draw(); }); });
    $("#gt-reset").addEventListener("click", function () { added = {}; bs.forEach(function (b) { b.setAttribute("aria-pressed", "false"); }); draw(); });
    function Y(v) { return 230 - v * 5; }
    function draw() {
      var gap = START.slice(), rev = 100, n = 0;
      ADDS.forEach(function (a, i) { if (added[i]) { n++; rev += a[2]; a[1].forEach(function (v, m) { gap[m] += v; }); } });
      gap = gap.map(function (g) { return Math.max(0, g - CPLX * n); });
      clear(svg);
      L(svg, 30, Y(0), 400, Y(0), C.ink, 1.5);
      var best = 0;
      MIS.forEach(function (m, i) {
        var x = 50 + i * 88, win = gap[i] > RIVAL[i];
        if (win) best++;
        R(svg, x, Y(gap[i]), 52, Y(0) - Y(gap[i]), win ? C.olive : C.grey, { rx: 3 });
        L(svg, x - 8, Y(RIVAL[i]), x + 60, Y(RIVAL[i]), C.terra, 3);
        T(svg, x + 26, Y(0) + 20, m, { anchor: "middle", size: 13, bold: true });
        T(svg, x + 26, Y(gap[i]) - 6, gap[i], { anchor: "middle", size: 12.5, fill: C.ink2 });
      });
      T(svg, 30, 20, "Store's value gap by mission · red line = best specialist rival", { size: 12.5, fill: C.muted });
      /* revenue meter */
      R(svg, 450, 40, 50, 190, C.panel, { stroke: C.rule, sw: 1, rx: 4 });
      var h = 190 * Math.min(1, rev / 160);
      R(svg, 450, 230 - h, 50, h, C.mustard, { rx: 4 });
      T(svg, 475, 230 - h - 8, rev, { anchor: "middle", bold: true, size: 15 });
      T(svg, 475, 252, "Sales index", { anchor: "middle", size: 12, fill: C.muted });
      if (!n) setRead("#gt-read", "A supermarket that was the <b>best stock-up choice</b> in town. Sales 100. Add departments to grow.", "good");
      else setRead("#gt-read", "Sales <b>" + rev + "</b>, " + n + " department" + (n > 1 ? "s" : "") + " added. Best choice for <b>" + best + " of 4</b> missions." + (best === 0 ? " Every step made sense; together they made a store that is <b>second best at everything</b>. Then the specialists arrived." : " Each new department adds sales, and a little complexity <b>to every aisle</b>."), best === 0 ? "bad" : "");
    }
    draw();
  })();

  /* ===== 19 · HOW POSITIONS LAST (board) ===== */
  (function () {
    var board = $("#ls-board"), st = $("#ls-steps"); if (!board || !st) return;
    var V = [["Trade-offs", "To copy, a rival must give something up"], ["Fit", "Many linked activities"], ["Commitments", "Hard to reverse, so credible"], ["Resources", "Rivals cannot buy them (Unit 8)"], ["Clarity", "Improve activities; rarely the position"]];
    board.innerHTML = V.map(function (v, i) { return '<div class="rp"><span class="n">Condition ' + (i + 1) + "</span><b>" + v[0] + '</b><span class="g">' + v[1] + "</span></div>"; }).join("");
    var tiles = $$(".rp", board);
    onStep("#ls-steps", function (n) { tiles.forEach(function (t, i) { t.classList.toggle("on", i < n); t.classList.toggle("now", i === n - 1); }); });
  })();
})();
