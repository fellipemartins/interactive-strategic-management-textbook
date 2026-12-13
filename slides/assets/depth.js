/* =====================================================================
   Strategic Management · Slidebook · 3D helper (JS)
   Adapted from the PPGA Interativo engine (motor.js). Load after slidebook.js:
     <link rel="stylesheet" href="../assets/depth.css">
     <script src="../assets/depth.js"></script>
   window.Depth:
     box({w, d, h, x, y, z, c, label, top, cls, rot})  a box with five faces (+Z is up)
     stage(scene, w, d, {ay, rx, rz, floor, grid})     the tilted floor that holds boxes
     rotatable(scene, stage, base, amp)                drag to turn; gentle sway while visible
     fit()                                             scales [data-fit="WxH"] to its parent's width
     flat(stage, text, x, y, w, css)                   a label lying on the floor
   ===================================================================== */
(function () {
  "use strict";
  var reduce = !!(window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches);

  function box(o) {
    var s = document.createElement("div");
    s.className = "d3-box" + (o.cls ? " " + o.cls : "");
    s.style.width = o.w + "px"; s.style.height = o.d + "px";
    s.style.left = (o.x || 0) + "px"; s.style.top = (o.y || 0) + "px";
    s.style.setProperty("--z", (o.z || 0) + "px");
    s.style.setProperty("--h", o.h + "px");
    s.style.setProperty("--c", o.c);
    if (o.rot) s.style.setProperty("--rot", o.rot + "deg");
    s.innerHTML = '<i class="f-back"></i><i class="f-right"></i><i class="f-left"></i><i class="f-front">' +
      (o.label ? '<span class="face-label">' + o.label + "</span>" : "") + '</i><i class="f-top">' +
      (o.top ? '<span class="top-label">' + o.top + "</span>" : "") + "</i>";
    return s;
  }

  function stage(scene, w, d, opts) {
    opts = opts || {};
    var st = document.createElement("div");
    st.className = "d3-stage";
    st.style.width = w + "px"; st.style.height = d + "px";
    if (opts.ay) st.style.setProperty("--ay", opts.ay);
    if (opts.rx) st.style.setProperty("--rx", opts.rx);
    if (opts.floor !== false) { var f = document.createElement("div"); f.className = "d3-floor"; st.appendChild(f); }
    if (opts.grid) { var g = document.createElement("div"); g.className = "d3-grid"; st.appendChild(g); }
    scene.appendChild(st);
    return st;
  }

  function flat(st, text, x, y, w, css) {
    var l = document.createElement("div");
    l.className = "d3-flat";
    l.style.left = x + "px"; l.style.top = y + "px"; l.style.width = w + "px";
    if (css) l.style.cssText += css;
    l.innerHTML = text;
    st.appendChild(l);
    return l;
  }

  /* Drag turns the stage; until the first drag it sways gently while on screen.
     No setPointerCapture, so a click still lands on the face that was clicked. */
  var rotators = [];
  function rotatable(scene, st, base, amp) {
    var r = { scene: scene, stage: st, base: base, amp: amp === undefined ? 8 : amp, rz: base, auto: !reduce, visible: false, moved: false };
    rotators.push(r);
    st.style.setProperty("--rz", base + "deg");
    var drag = null;
    scene.addEventListener("pointerdown", function (e) { drag = { x: e.clientX, rz: r.rz }; r.moved = false; });
    window.addEventListener("pointermove", function (e) {
      if (!drag) return;
      var dx = e.clientX - drag.x;
      if (Math.abs(dx) > 4) { r.moved = true; r.auto = false; }
      if (r.moved) { r.rz = drag.rz + dx * 0.4; st.style.setProperty("--rz", r.rz + "deg"); }
    });
    window.addEventListener("pointerup", function () { drag = null; setTimeout(function () { r.moved = false; }, 0); });
    window.addEventListener("pointercancel", function () { drag = null; r.moved = false; });
    if ("IntersectionObserver" in window) new IntersectionObserver(function (es) { es.forEach(function (en) { r.visible = en.isIntersecting; }); }).observe(scene);
    r.wasDrag = function () { return r.moved; };
    r.reset = function () { r.auto = false; r.rz = base; st.style.setProperty("--rz", base + "deg"); };
    return r;
  }

  var t0 = performance.now(), ticking = false;
  function tick(now) {
    var t = (now - t0) / 1000;
    rotators.forEach(function (r) {
      if (r.auto && r.visible) { r.rz = r.base + Math.sin(t * 0.45) * r.amp; r.stage.style.setProperty("--rz", r.rz + "deg"); }
    });
    requestAnimationFrame(tick);
  }

  function fit() {
    document.querySelectorAll("[data-fit]").forEach(function (el) {
      var wh = el.dataset.fit.split("x").map(Number), w = wh[0], h = wh[1];
      var parent = el.parentElement, avail = parent.clientWidth || w;
      var maxH = Math.max(240, window.innerHeight - 230);
      var s = Math.min(1, avail / w, maxH / h);
      el.style.width = w + "px"; el.style.height = h + "px";
      el.style.transformOrigin = "top left";
      el.style.transform = "scale(" + s + ")";
      el.style.marginLeft = Math.max(0, (avail - w * s) / 2) + "px";
      parent.style.height = (h * s) + "px";
    });
  }
  window.addEventListener("resize", fit);
  if (!ticking) { ticking = true; requestAnimationFrame(tick); }

  window.Depth = { box: box, stage: stage, flat: flat, rotatable: rotatable, fit: fit, reduce: reduce };
})();
