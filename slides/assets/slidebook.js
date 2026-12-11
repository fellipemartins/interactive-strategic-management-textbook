/* =====================================================================
   Strategic Management · Slidebook engine (JS)
   Load after the page's markup:  <script src="../assets/slidebook.js"></script>
   Then the unit's own script (unit.js), which can use window.SB helpers.

   Markup conventions (see slides/unit-03/index.html for examples):
   - <section class="screen" data-title="Short name">   one screen; add class "part" for a part opener
   - .bet[data-bet="id"][data-answer="B"]               a prediction; options are .opt[data-k]
   - .bet-recall[data-bet="id"]                         later shows what the student predicted
   - .check[data-answer="C"]                            a quick check; .opt[data-k], button.reveal, .why
   - [data-reveal="id"] button  →  #id.reveal-box       show hidden content
   - .steps  with .step children and a .steps-bar       build an idea one click at a time
   - .sort  with .pool .item[data-bin] and .bins .bin[data-bin]
   - .enade[data-ids="u03-q01,u03-q05"]                 ENADE items from window.QUESTIONS
   ===================================================================== */
(function () {
  "use strict";
  var $ = function (s, r) { return (r || document).querySelector(s); };
  var $$ = function (s, r) { return Array.prototype.slice.call((r || document).querySelectorAll(s)); };
  var unitKey = (document.body.dataset.unit || "unit") + ":";
  var store = {
    get: function (k) { try { return JSON.parse(localStorage.getItem(unitKey + k)); } catch (e) { return null; } },
    set: function (k, v) { try { localStorage.setItem(unitKey + k, JSON.stringify(v)); } catch (e) {} }
  };

  /* ---------- Starting again ----------
     Answers live only in this browser. A "Start again" button clears this unit's answers,
     and they also clear on their own after IDLE ms without activity (one class session). */
  var IDLE = 2.5 * 60 * 60 * 1000, seenKey = unitKey + "seen";
  function answerKeys() {
    var ks = [];
    try { for (var i = 0; i < localStorage.length; i++) { var k = localStorage.key(i); if (k && k.indexOf(unitKey) === 0) ks.push(k); } } catch (e) {}
    return ks;
  }
  function clearAnswers() { answerKeys().forEach(function (k) { try { localStorage.removeItem(k); } catch (e) {} }); }
  function startOver() {
    clearAnswers();
    try { history.replaceState(null, "", location.pathname + location.search); } catch (e) {}
    window.scrollTo(0, 0);
    location.reload();
  }
  function touch() { try { localStorage.setItem(seenKey, String(Date.now())); } catch (e) {} }
  function stale() {
    var t = 0; try { t = +localStorage.getItem(seenKey) || 0; } catch (e) {}
    return t > 0 && Date.now() - t > IDLE;
  }
  function idleReset() {
    if (stale()) clearAnswers();
    touch();
    var last = 0;
    ["pointerdown", "keydown", "scroll", "input"].forEach(function (ev) {
      window.addEventListener(ev, function () { var n = Date.now(); if (n - last > 60000) { last = n; touch(); } }, { passive: true, capture: true });
    });
    /* a page left open for a whole session starts again when someone comes back to it */
    setInterval(function () { if (stale() && answerKeys().length > 1) startOver(); }, 60000);
    document.addEventListener("visibilitychange", function () { if (!document.hidden && stale()) startOver(); });
  }
  function resetButton() {
    var head = $(".sb-head"); if (!head) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "sb-index-btn sb-reset-btn";
    btn.innerHTML = '↺ <span lang="en">Start again</span><span lang="pt">Recomeçar</span>';
    btn.title = "Clear your answers in this slidebook and start again (answers also clear after 2.5 hours without activity)";
    head.insertBefore(btn, $(".sb-book", head) || $(".sb-lang", head));
    btn.addEventListener("click", function () {
      var msg = lang() === "pt" ? "Apagar suas respostas desta unidade e começar de novo?" : "Clear your answers in this unit and start again?";
      if (window.confirm(msg)) startOver();
    });
  }

  /* ---------- Language ---------- */
  function setLang(l) {
    document.documentElement.dataset.lang = l;
    document.documentElement.lang = l === "pt" ? "pt-BR" : "en";
    $$(".sb-lang button").forEach(function (b) { b.setAttribute("aria-pressed", b.dataset.l === l ? "true" : "false"); });
    try { localStorage.setItem("sb:lang", l); } catch (e) {}
    document.dispatchEvent(new CustomEvent("sb:lang", { detail: l }));
  }
  function lang() { return document.documentElement.dataset.lang || "en"; }
  function fmt(n, d) {
    var s = Number(n).toLocaleString(lang() === "pt" ? "pt-BR" : "en-US", { minimumFractionDigits: d || 0, maximumFractionDigits: d || 0 });
    return s;
  }

  /* ---------- Navigation ---------- */
  var screens = [];
  function go(i) {
    i = Math.max(0, Math.min(screens.length - 1, i));
    screens[i].scrollIntoView({ behavior: "smooth", block: "start" });
  }
  function current() {
    var mid = window.innerHeight * 0.4, best = 0;
    screens.forEach(function (s, i) { if (s.getBoundingClientRect().top <= mid) best = i; });
    return best;
  }
  /* a screen that opens a part: the classic .part screen or any other opener format */
  function isStart(s) { return s.classList.contains("part") || s.classList.contains("opener") || s.classList.contains("title-screen"); }
  /* ---------- Index: every screen, grouped by part ---------- */
  function index() {
    var head = $(".sb-head"); if (!head) return;
    var btn = document.createElement("button");
    btn.type = "button"; btn.className = "sb-index-btn"; btn.innerHTML = "☰ <span>Index</span>";
    btn.title = "Index of this slidebook";
    var anchor = $(".sb-book", head) || $(".sb-lang", head);
    head.insertBefore(btn, anchor);
    var dlg = document.createElement("dialog");
    dlg.className = "sb-index";
    var html = '<div class="ix-head"><b>' + ($(".sb-brand small") ? $(".sb-brand small").textContent.replace(/^\s*·\s*/, "") : "Index") + '</b><a href="../">All slidebooks</a><button type="button" class="ix-close" aria-label="Close">×</button></div><div class="ix-body">';
    var open = false;
    screens.forEach(function (s, i) {
      if (isStart(s) || !open) { if (open) html += "</ol>"; html += '<h4><button type="button" data-i="' + i + '">' + (s.dataset.title || "Start") + "</button></h4><ol>"; open = true; if (isStart(s)) return; }
      html += '<li><button type="button" data-i="' + i + '">' + (s.dataset.title || "Screen " + (i + 1)) + "</button></li>";
    });
    html += "</ol></div>";
    dlg.innerHTML = html;
    document.body.appendChild(dlg);
    btn.addEventListener("click", function () {
      var c = current();
      $$("[data-i]", dlg).forEach(function (b) { b.classList.toggle("here", +b.dataset.i === c); });
      dlg.showModal();
      var h = $(".here", dlg); if (h) h.scrollIntoView({ block: "center" });
    });
    $(".ix-close", dlg).addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) {
      if (e.target === dlg) { dlg.close(); return; }
      var b = e.target.closest("[data-i]"); if (!b) return;
      dlg.close();
      var h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = "auto";
      screens[+b.dataset.i].scrollIntoView({ block: "start" }); h.style.scrollBehavior = sb;
    });
  }
  function navigation() {
    screens = $$(".screen");
    var dots = document.createElement("nav");
    dots.className = "sb-dots";
    dots.setAttribute("aria-label", "Screens");
    screens.forEach(function (s, i) {
      var b = document.createElement("button");
      b.type = "button";
      b.dataset.label = (i + 1) + " · " + (s.dataset.title || "");
      b.setAttribute("aria-label", b.dataset.label);
      if (isStart(s)) b.classList.add("part");
      b.addEventListener("click", function () { go(i); });
      dots.appendChild(b);
    });
    document.body.appendChild(dots);
    var count = $(".sb-count"), headBook = $(".sb-book"), base = document.body.dataset.bookBase || "";
    var lastHash = null;
    function update() {
      var c = current();
      $$("button", dots).forEach(function (b, i) { b.setAttribute("aria-current", i === c ? "true" : "false"); });
      if (count) count.textContent = (c + 1) + " / " + screens.length;
      var sc = screens[c];
      if (headBook && sc.dataset.book !== undefined) headBook.href = bookHref(sc.dataset.book);
      /* remember the position in the address, so Back, reload and shared links return here */
      if (sc.id && lastHash !== sc.id) { lastHash = sc.id; try { history.replaceState(null, "", "#" + sc.id); } catch (e) {} }
    }
    function bookHref(ref) {
      var parts = (ref || "").split("#");
      return base + (parts[0] ? parts[0] + "/" : "") + (parts[1] ? "#" + parts[1] : "");
    }
    /* a discreet link in each screen to the matching part of the book */
    screens.forEach(function (sc) {
      if (sc.dataset.book === undefined) return;
      var a = document.createElement("a");
      a.className = "sb-booklink"; a.target = "_blank"; a.rel = "noopener";
      a.href = bookHref(sc.dataset.book);
      a.title = "Open this part of the book in a new tab";
      a.textContent = "Book: " + (sc.dataset.bookLabel || "this unit");
      sc.appendChild(a);
    });
    /* on load, go to the screen named in the address (e.g. coming back from the book or the printables) */
    var target = location.hash && document.getElementById(location.hash.slice(1));
    if (target && target.classList.contains("screen")) {
      lastHash = target.id;
      var jump = function () { var h = document.documentElement, sb = h.style.scrollBehavior; h.style.scrollBehavior = "auto"; target.scrollIntoView({ block: "start" }); h.style.scrollBehavior = sb; };
      jump(); window.addEventListener("load", jump);
    }
    window.addEventListener("scroll", function () { window.requestAnimationFrame(update); }, { passive: true });
    update();
    var prev = $(".sb-prev"), next = $(".sb-next");
    if (prev) prev.addEventListener("click", function () { go(current() - 1); });
    if (next) next.addEventListener("click", function () { go(current() + 1); });
    document.addEventListener("keydown", function (e) {
      var t = e.target;
      if (t && (t.tagName === "INPUT" || t.tagName === "TEXTAREA" || t.isContentEditable)) return;
      if (["ArrowDown", "PageDown", "ArrowRight"].indexOf(e.key) >= 0 || (e.key === " " && !e.shiftKey)) { e.preventDefault(); go(current() + 1); }
      else if (["ArrowUp", "PageUp", "ArrowLeft"].indexOf(e.key) >= 0 || (e.key === " " && e.shiftKey)) { e.preventDefault(); go(current() - 1); }
      else if (e.key === "Home") { e.preventDefault(); go(0); }
      else if (e.key === "End") { e.preventDefault(); go(screens.length - 1); }
    });
  }

  /* ---------- Predictions ---------- */
  function bets() {
    $$(".bet").forEach(function (bet) {
      var id = bet.dataset.bet, saved = store.get("bet:" + id);
      var opts = $$(".opt", bet), msg = $(".saved", bet);
      function mark(k) {
        opts.forEach(function (o) { o.setAttribute("aria-pressed", o.dataset.k === k ? "true" : "false"); });
        if (msg) msg.textContent = k ? "Saved: we come back to this at the end of the class." : "";
      }
      opts.forEach(function (o) {
        o.addEventListener("click", function () { store.set("bet:" + id, o.dataset.k); mark(o.dataset.k); recalls(); });
      });
      mark(saved);
    });
  }
  function recalls() {
    $$(".bet-recall").forEach(function (r) {
      var id = r.dataset.bet, bet = $('.bet[data-bet="' + id + '"]');
      if (!bet) return;
      var k = store.get("bet:" + id), ans = bet.dataset.answer;
      var opt = k ? $('.opt[data-k="' + k + '"]', bet) : null;
      var you = $(".you", r);
      if (you) you.innerHTML = opt ? ("You predicted: <b>" + opt.querySelector(".t").innerHTML + "</b>" + (ans ? (k === ans ? " ✓" : "") : "")) : "You did not place a prediction.";
    });
  }

  /* ---------- Checks (A–E answer cards) ---------- */
  function check(el) {
    var opts = $$(".opt", el);
    opts.forEach(function (o) {
      o.addEventListener("click", function () {
        if (el.classList.contains("revealed")) return;
        opts.forEach(function (x) { x.setAttribute("aria-pressed", x === o ? "true" : "false"); });
      });
    });
    var btn = $("button.reveal", el);
    opts.forEach(function (o) {
      if (o.dataset.why && !$(".optwhy", o)) {
        var w = document.createElement("span"); w.className = "optwhy"; w.textContent = o.dataset.why; o.appendChild(w);
      }
    });
    if (btn) btn.addEventListener("click", function () {
      var show = !el.classList.contains("revealed");
      el.classList.toggle("revealed", show);
      opts.forEach(function (o) {
        o.classList.toggle("correct", show && o.dataset.k === el.dataset.answer);
        o.classList.toggle("wrong", show && o.getAttribute("aria-pressed") === "true" && o.dataset.k !== el.dataset.answer);
      });
      btn.textContent = show ? "Hide answer" : "Reveal answer";
    });
  }

  /* ---------- Reveal boxes ---------- */
  function reveals() {
    $$("[data-reveal]").forEach(function (b) {
      var box = document.getElementById(b.dataset.reveal);
      if (!box) return;
      var label = b.textContent;
      b.addEventListener("click", function () {
        var on = !box.classList.contains("shown");
        box.classList.toggle("shown", on);
        b.textContent = on ? (b.dataset.hide || "Hide") : label;
        box.dispatchEvent(new CustomEvent("sb:reveal", { detail: on }));
      });
    });
  }

  /* ---------- Steps ---------- */
  function steps() {
    $$(".steps").forEach(function (box) {
      var items = $$(":scope > .step", box), bar = box.nextElementSibling;
      if (!bar || !bar.classList.contains("steps-bar")) return;
      var nextB = $(".next-step", bar), backB = $(".prev-step", bar), pos = $(".pos", bar);
      var n = 1;
      function show() {
        items.forEach(function (s, i) { s.classList.toggle("shown", i < n); s.classList.toggle("current", i === n - 1); });
        if (pos) pos.textContent = n + " / " + items.length;
        if (nextB) nextB.disabled = n >= items.length;
        if (backB) backB.disabled = n <= 1;
        box.dispatchEvent(new CustomEvent("sb:step", { detail: n }));
      }
      if (nextB) nextB.addEventListener("click", function () { n = Math.min(items.length, n + 1); show(); });
      if (backB) backB.addEventListener("click", function () { n = Math.max(1, n - 1); show(); });
      show();
    });
  }

  /* ---------- Sorting ---------- */
  function sorts() {
    $$(".sort").forEach(function (box) {
      var picked = null, pool = $(".pool", box), res = $(".result", box);
      function pick(it) {
        if (picked) picked.classList.remove("picked");
        picked = picked === it ? null : it;
        if (picked) picked.classList.add("picked");
        $$(".bin", box).forEach(function (b) { b.classList.toggle("target", !!picked); });
      }
      $$(".item", box).forEach(function (it) {
        it.addEventListener("click", function (e) { e.stopPropagation(); it.classList.remove("ok", "no"); pick(it); });
      });
      $$(".bin", box).forEach(function (bin) {
        bin.addEventListener("click", function () { if (!picked) return; bin.appendChild(picked); pick(picked); });
      });
      pool.addEventListener("click", function () { if (picked) { pool.appendChild(picked); pick(picked); } });
      var chk = $(".check-sort", box), rst = $(".reset-sort", box);
      if (chk) chk.addEventListener("click", function () {
        var ok = 0, total = 0;
        $$(".bin .item", box).forEach(function (it) {
          total++;
          var good = it.dataset.bin === it.parentElement.dataset.bin;
          it.classList.toggle("ok", good); it.classList.toggle("no", !good);
          if (good) ok++;
        });
        var all = $$(".item", box).length;
        if (res) res.textContent = ok + " of " + all + " in the right place" + (total < all ? " (" + (all - total) + " still to place)" : "") + ".";
        if (ok === all && res) res.textContent = "All " + all + " correct.";
        box.dispatchEvent(new CustomEvent("sb:sorted", { detail: { ok: ok, all: all } }));
      });
      if (rst) rst.addEventListener("click", function () {
        $$(".item", box).forEach(function (it) { it.classList.remove("ok", "no", "picked"); pool.appendChild(it); });
        picked = null; if (res) res.textContent = "";
      });
    });
  }

  /* ---------- ENADE items from the shared bank ---------- */
  var AR_OPTS = {
    A: "Both propositions are true, and the second correctly justifies the first.",
    B: "Both propositions are true, but the second does not justify the first.",
    C: "The first proposition is true, and the second is false.",
    D: "The first proposition is false, and the second is true.",
    E: "Both propositions are false."
  };
  function esc(s) { return String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;"); }
  function enade() {
    var bank = window.QUESTIONS || [];
    $$(".enade").forEach(function (box) {
      (box.dataset.ids || "").split(",").forEach(function (id) {
        var q = bank.filter(function (x) { return x.id === id.trim(); })[0];
        if (!q) return;
        var t = q.en, h = '<div class="check" data-answer="' + (q.answer || "") + '">';
        h += '<span class="tag">ENADE-style · ' + esc(q.format.replace("_", "–")) + "</span><h3>" + esc(t.title) + "</h3>";
        if (t.context) h += '<p class="ctx">' + esc(t.context) + "</p>";
        if (q.format === "assertion_reason") {
          h += '<div class="ar"><div><b>I.</b> ' + esc(t.assertion) + '</div><div style="text-align:center">BECAUSE</div><div><b>II.</b> ' + esc(t.reason) + "</div></div>";
          h += '<p class="stem">About these propositions:</p>';
        } else {
          if (t.statements) h += '<ol class="statements">' + t.statements.map(function (s) { return "<li>" + esc(s) + "</li>"; }).join("") + "</ol>";
          h += '<p class="stem">' + esc(t.stem) + "</p>";
        }
        var opts = q.format === "assertion_reason" ? AR_OPTS : (t.options || {});
        if (q.format !== "essay") {
          h += '<div class="opts">' + Object.keys(opts).map(function (k) {
            var why = (t.distractors || {})[k];
            return '<button type="button" class="opt" data-k="' + k + '"' + (why ? ' data-why="Why not: ' + esc(why).replace(/"/g, "&quot;") + '"' : "") + '><span class="k">' + k + '</span><span class="t">' + esc(opts[k]) + "</span></button>";
          }).join("") + "</div>";
        }
        h += '<div class="tools"><button type="button" class="btn ghost reveal">Reveal answer</button><span class="cards-hint">Vote with your fingers first: 1 = A · 2 = B · 3 = C · 4 = D · 5 = E</span></div>';
        h += '<div class="why note olive">';
        if (q.format === "essay") h += "<b>What a good answer covers:</b><ul>" + (t.guide || []).map(function (g) { return "<li>" + esc(g) + "</li>"; }).join("") + "</ul>";
        else h += "<b>Answer: " + q.answer + ".</b> " + esc(t.explanation || "") + (t.distractors ? "<br><small>Each wrong option now shows why it is wrong.</small>" : "");
        h += "</div></div>";
        var wrap = document.createElement("div");
        wrap.innerHTML = h;
        var el = wrap.firstChild;
        box.appendChild(el);
        check(el);
      });
    });
  }

  /* ---------- Think-time timers: <button class="timer" data-seconds="120">Think alone · 2 min</button> ---------- */
  function timers() {
    $$(".timer").forEach(function (b) {
      var label = b.textContent, id = null;
      b.addEventListener("click", function () {
        if (id) { clearInterval(id); id = null; b.classList.remove("running"); b.textContent = label; return; }
        var left = +b.dataset.seconds || 60;
        b.classList.remove("done"); b.classList.add("running");
        var show = function () { b.textContent = Math.floor(left / 60) + ":" + ("0" + (left % 60)).slice(-2) + " · click to stop"; };
        show();
        id = setInterval(function () {
          left--;
          if (left <= 0) { clearInterval(id); id = null; b.classList.remove("running"); b.classList.add("done"); b.textContent = "Time · " + label; return; }
          show();
        }, 1000);
      });
    });
  }

  /* ---------- Ready-made working for the instructor ----------
     <div class="working" data-fn="name" hidden>static HTML</div> inside a screen adds a discreet "Σ" button.
     If window.WORKING[name] exists it is called when opened, so the working matches the current slider values. */
  function working() {
    var dlg = document.createElement("dialog");
    dlg.className = "sb-working";
    dlg.innerHTML = '<div class="wk-head"><b>The working</b><button type="button" class="wk-close" aria-label="Close">×</button></div><div class="wk-body"></div>';
    document.body.appendChild(dlg);
    $(".wk-close", dlg).addEventListener("click", function () { dlg.close(); });
    dlg.addEventListener("click", function (e) { if (e.target === dlg) dlg.close(); });
    $$(".working").forEach(function (w) {
      var sc = w.closest(".screen"); if (!sc) return;
      var b = document.createElement("button");
      b.type = "button"; b.className = "sb-calc"; b.textContent = "Σ"; b.title = "Show the working";
      b.setAttribute("aria-label", "Show the working");
      b.addEventListener("click", function () {
        var fn = w.dataset.fn && window.WORKING && window.WORKING[w.dataset.fn];
        $(".wk-body", dlg).innerHTML = fn ? fn() : w.innerHTML;
        dlg.showModal();
      });
      sc.appendChild(b);
    });
  }

  /* ---------- Small helpers for unit scripts ---------- */
  function svgEl(name, attrs, parent) {
    var e = document.createElementNS("http://www.w3.org/2000/svg", name);
    for (var k in attrs) if (attrs[k] !== undefined && attrs[k] !== null) e.setAttribute(k, attrs[k]);
    if (parent) parent.appendChild(e);
    return e;
  }
  function slider(id, onInput) {
    var input = document.getElementById(id), out = document.querySelector('output[for="' + id + '"]');
    function upd() { if (out) out.textContent = (input.dataset.prefix || "") + fmt(+input.value) + (input.dataset.suffix || ""); onInput && onInput(+input.value); }
    input.addEventListener("input", upd);
    return { input: input, get: function () { return +input.value; }, set: function (v) { input.value = v; upd(); }, refresh: upd };
  }

  function init() {
    var l = "en";
    try { l = localStorage.getItem("sb:lang") || "en"; } catch (e) {}
    $$(".sb-lang button").forEach(function (b) { b.addEventListener("click", function () { setLang(b.dataset.l); }); });
    setLang(l);
    idleReset();
    navigation(); index(); resetButton(); bets(); recalls(); reveals(); steps(); sorts(); timers(); working();
    $$(".check[data-answer]").forEach(check);
    enade();
  }

  window.SB = { $: $, $$: $$, svg: svgEl, slider: slider, fmt: fmt, lang: lang, store: store, go: go, init: init };
  if (document.readyState === "loading") document.addEventListener("DOMContentLoaded", init); else init();
})();
