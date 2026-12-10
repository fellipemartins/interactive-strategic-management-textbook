/* The site's top bar, the same on every page: the AI + Strategy Lab, the course name,
   the main links and the language switch.

   Load it with   <script src="<path to site root>/topbar.js" data-root="<path to site root>/"></script>
   Optional attributes on the script tag:
     data-i18n="page"         the page has .en/.pt text, and the flag switches it (course home, slides home)
     data-title-en / -pt      the page title in each language, for pages with data-i18n
   On a slidebook (a page with header.sb-head) the bar is built into the slidebook's own header,
   so its controls (Index, Book, screen count, arrows) stay. The book sets window.SITE_TOPBAR_ROOT
   instead of data-root (see book/build.sh). */
(function () {
  var me = document.currentScript || document.querySelector('script[src$="topbar.js"]');
  var root = me && me.dataset.root != null ? me.dataset.root : (window.SITE_TOPBAR_ROOT || "/");
  var i18n = me && me.dataset.i18n === "page";
  var html = document.documentElement;
  var inBook = !!window.SITE_TOPBAR_ROOT;

  var css = [
    ":root{--tb-h:64px;--tb-sans:'Helvetica Neue',Helvetica,Arial,sans-serif;--tb-ink:#2b2620;--tb-accent:#9a6512;--tb-deep:#7d5009;--tb-rule:#d9cfbc}",
    ".topbar{position:fixed;inset:0 0 auto 0;height:var(--tb-h);z-index:60;display:flex;align-items:center;gap:1.6rem;padding:0 clamp(1rem,3.5vw,3.5rem);background:rgba(255,255,255,.97);box-shadow:inset 0 -3px 0 var(--tb-accent);border:0;font-family:var(--tb-sans);font-size:15px;color:var(--tb-ink);backdrop-filter:none;box-sizing:border-box}",
    ".topbar,.topbar *{font-family:var(--tb-sans)!important}",
    ".topbar a{text-decoration:none!important;border:0!important;color:inherit}",
    ".topbar a::before{content:none!important}",
    ".topbar .tb-lab{display:flex;align-items:center;gap:10px;flex:none}",
    ".topbar .tb-lab img{width:36px;height:36px;display:block}",
    ".topbar .tb-lab .t{line-height:1.05;font-weight:700;color:var(--tb-ink)}",
    ".topbar .tb-lab .t small{display:block;font-size:11px}",
    ".topbar .tb-lab .t b{display:block;font-size:15.5px}",
    ".topbar .tb-proj{font-size:19px;font-weight:300;padding-left:1.1rem;border-left:1px solid var(--tb-rule)!important;white-space:nowrap;color:var(--tb-deep)}",
    ".topbar .tb-proj b{font-weight:700}",
    "@media (max-width:1180px){.topbar .tb-sub{display:none}}",
    ".sb-head.topbar .tb-sub{display:none}",
    "@media (min-width:1500px){.sb-head.topbar .tb-sub{display:inline}}",
    ".topbar .tb-unit{font-size:14px;color:#7a6e5e;white-space:nowrap;overflow:hidden;text-overflow:ellipsis;min-width:0}",
    ".topbar nav.tb-nav{display:flex;gap:1.5rem;margin-left:auto;font-size:14.5px;white-space:nowrap}",
    ".topbar nav.tb-nav a:hover,.topbar .tb-search:hover{color:var(--tb-deep)}",
    ".topbar .tb-search{font:inherit;font-size:14.5px;background:none;border:0;padding:0;cursor:pointer;color:inherit}",
    ".topbar .tb-flag{display:inline-flex;align-items:center;gap:8px;flex:none;padding:6px 13px 6px 9px;border-radius:999px;background:#f3f3f3;border:1px solid #d6d6d6;font:700 12px var(--tb-sans);letter-spacing:.12em;cursor:pointer;color:var(--tb-ink)}",
    ".topbar .tb-flag:hover:not(:disabled){border-color:var(--tb-accent);background:#fff}",
    ".topbar .tb-flag:disabled{cursor:default;opacity:.55}",
    ".topbar .tb-flag img{width:21px;height:14px;border-radius:2px;box-shadow:0 0 0 1px rgba(0,0,0,.12)}",
    ".topbar .sb-spacer{flex:1}",
    ".topbar .sb-index-btn,.topbar a.sb-book,.topbar .sb-count{font-family:var(--tb-sans);font-size:14px}",
    "html.has-topbar body{padding-top:var(--tb-h)}",
    "html.has-topbar{scroll-padding-top:calc(var(--tb-h) + 20px)}",
    "@media (max-width:1100px){.topbar .tb-unit{display:none}}",
    "@media (max-width:900px){.topbar nav.tb-nav a.tb-opt{display:none}.topbar{gap:1rem}}",
    "@media (max-width:640px){.topbar{gap:.7rem}.topbar .tb-lab .t{display:none}.topbar .tb-proj{font-size:16px;padding-left:.8rem}.topbar .tb-flag{padding:6px 8px}.topbar .tb-flag span{display:none}.topbar nav.tb-nav{gap:.9rem}.topbar nav.tb-nav a{display:none}.sb-head.topbar .tb-proj,html.in-book .topbar .tb-proj{display:none}.sb-head.topbar .sb-count{min-width:0}.sb-head.topbar{gap:.4rem;padding:0 .6rem}}",
    "html.in-book body{padding-top:4px}",
    "html.in-book .myst-top-nav{visibility:hidden}",
    ".topbar .tb-chapters{display:none}",
    "@media (max-width:1279px){.topbar .tb-chapters{display:inline}}",
    "@media print{.topbar{display:none!important}html.has-topbar body{padding-top:0}}"
  ].join("\n");
  var st = document.createElement("style");
  st.textContent = css;
  document.head.appendChild(st);

  function el(tag, cls, inner) { var e = document.createElement(tag); if (cls) e.className = cls; if (inner != null) e.innerHTML = inner; return e; }
  function both(en, pt) { return i18n ? '<span class="en">' + en + '</span><span class="pt">' + pt + "</span>" : en; }

  var lab = el("a", "tb-lab", '<img src="' + root + 'lab-logo.svg" alt="">' + (i18n
    ? '<span class="t en"><small>Laboratory of</small><b>AI + Strategy</b></span><span class="t pt"><small>Laboratório de</small><b>IA + Estratégia</b></span>'
    : '<span class="t"><small>Laboratory of</small><b>AI + Strategy</b></span>'));
  lab.href = "https://ai-lab-mackenzie.github.io/"; lab.target = "_blank"; lab.rel = "noopener";
  lab.setAttribute("aria-label", "AI + Strategy Lab, Mackenzie");

  var proj = el("a", "tb-proj", both("<b>Strategic Management</b><span class=\"tb-sub\">: An interactive textbook</span>", "<b>Gestão Estratégica</b><span class=\"tb-sub\">: Um livro-texto interativo</span>"));
  proj.href = root;
  proj.title = "Course home";

  /* the language switch */
  var flag = el("button", "tb-flag");
  flag.type = "button";
  function paintFlag() {
    var pt = html.dataset.lang === "pt";
    flag.innerHTML = '<img src="' + root + (pt ? "bandeira-gb.svg" : "bandeira-br.svg") + '" alt=""><span>' + (pt ? "EN" : "PT") + "</span>";
    flag.setAttribute("aria-label", pt ? "Switch to English" : "Mudar para português");
  }

  var head = document.querySelector("header.sb-head");
  if (head) {
    /* a slidebook: keep its controls, put the lab and the course name in front */
    head.classList.add("topbar");
    var brand = head.querySelector(".sb-brand");
    var unit = el("a", "tb-unit");
    if (brand) { unit.href = brand.getAttribute("href") || "#"; unit.innerHTML = brand.innerHTML; unit.querySelector && unit.querySelector("small") && (unit.innerHTML = unit.querySelector("small").innerHTML.replace(/^\s*·\s*/, "")); brand.style.display = "none"; }
    head.insertBefore(unit, head.firstChild);
    head.insertBefore(proj, unit);
    head.insertBefore(lab, proj);
    var group = head.querySelector(".sb-lang");
    if (group) {
      group.style.display = "none";
      var other = function () { return group.querySelector('button[data-l="' + (html.dataset.lang === "pt" ? "en" : "pt") + '"]'); };
      var sync = function () { paintFlag(); var b = other(); flag.disabled = !!(b && b.disabled); flag.title = flag.disabled ? (b.title || "Versão em português em breve") : ""; };
      flag.addEventListener("click", function () { var b = other(); if (b && !b.disabled) { b.click(); sync(); } });
      document.addEventListener("sb:lang", sync);
      group.parentNode.insertBefore(flag, group);
      sync();
    }
    html.style.setProperty("--head", "64px");
    return;
  }

  /* any other page: a bar of its own */
  var bar = el("header", "topbar");
  bar.setAttribute("role", "banner");
  var nav = el("nav", "tb-nav");
  var links = [
    [root + "book/", "Textbook", "Livro", ""],
    [root + "slides/", "Slides", "Slides", ""],
    [root + "#contents", "Units", "Unidades", "tb-opt"],
    [root + "#about", "About", "Sobre", "tb-opt"]
  ];
  links.forEach(function (l) { var a = el("a", l[3], both(l[1], l[2])); a.href = l[0]; nav.appendChild(a); });
  if (inBook) {
    /* the book's search (the theme's own, opened with its keyboard shortcut) */
    var s = el("button", "tb-search", "Search");
    s.type = "button";
    s.addEventListener("click", function () {
      var mac = /Mac|iP/.test(navigator.platform);
      document.dispatchEvent(new KeyboardEvent("keydown", { key: "k", code: "KeyK", metaKey: mac, ctrlKey: !mac, bubbles: true }));
    });
    nav.insertBefore(s, nav.firstChild);
    /* below 1280px the theme hides the chapter list behind its menu button, which the bar covers */
    var c = el("button", "tb-search tb-chapters", "☰ Chapters");
    c.type = "button";
    c.addEventListener("click", function () { var m = document.querySelector(".myst-top-nav-menu-button"); if (m) m.click(); });
    nav.insertBefore(c, nav.firstChild);
  }
  bar.appendChild(lab); bar.appendChild(proj); bar.appendChild(nav); bar.appendChild(flag);

  if (i18n) {
    paintFlag();
    flag.addEventListener("click", function () {
      var l = html.dataset.lang === "pt" ? "en" : "pt";
      html.dataset.lang = l; html.lang = l === "pt" ? "pt-BR" : "en";
      if (me.dataset["title" + (l === "pt" ? "Pt" : "En")]) document.title = me.dataset["title" + (l === "pt" ? "Pt" : "En")];
      paintFlag();
    });
    if (/[?&]lang=pt/.test(location.search)) flag.click();
  } else {
    paintFlag();
    flag.disabled = true;
    flag.title = "Versão em português em preparação · Portuguese edition in preparation";
  }

  html.classList.add("has-topbar");
  if (inBook) {
    /* the book's page is a React app: add the bar once it has loaded, and put it back if a re-render drops it */
    html.classList.add("in-book");
    var mount = function () { if (!bar.isConnected) document.body.appendChild(bar); };
    if (document.readyState === "complete") mount(); else window.addEventListener("load", mount);
    new MutationObserver(mount).observe(document.body, { childList: true });
  }
  else if (me && me.parentNode === document.body) document.body.insertBefore(bar, me);
  else document.body.insertBefore(bar, document.body.firstChild);
})();
