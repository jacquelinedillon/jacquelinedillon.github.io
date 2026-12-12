// Jacqueline Dillon — portfolio interactions (vanilla JS, no tracking).
(function () {
  "use strict";

  // Footer year
  var yearEl = document.getElementById("year");
  if (yearEl) yearEl.textContent = new Date().getFullYear();

  // Mobile nav toggle
  var toggle = document.querySelector(".nav-toggle");
  var navList = document.getElementById("nav-list");
  if (toggle && navList) {
    toggle.addEventListener("click", function () {
      var open = navList.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    navList.addEventListener("click", function (e) {
      if (e.target.closest("a")) {
        navList.classList.remove("open");
        toggle.setAttribute("aria-expanded", "false");
      }
    });
  }

  // Gallery lightbox — only opens for slots whose real photo has loaded.
  var buttons = Array.prototype.slice.call(document.querySelectorAll(".slot-btn"));
  var lightbox = document.getElementById("lightbox");
  var img = document.getElementById("lightbox-img");
  var caption = document.getElementById("lightbox-caption");
  var current = -1;
  var lastFocus = null;

  function available() {
    return buttons.filter(function (b) {
      var im = b.querySelector("img");
      return im && !im.classList.contains("missing") && im.complete && im.naturalWidth > 0;
    });
  }

  function show(btn) {
    var list = available();
    current = list.indexOf(btn);
    img.src = btn.getAttribute("data-full");
    img.alt = btn.querySelector("img").alt;
    caption.textContent = btn.getAttribute("data-caption") || "";
  }

  function open(btn) {
    lastFocus = document.activeElement;
    show(btn);
    lightbox.hidden = false;
    document.body.style.overflow = "hidden";
    document.getElementById("lightbox-close").focus();
  }

  function close() {
    lightbox.hidden = true;
    img.src = "";
    document.body.style.overflow = "";
    if (lastFocus) lastFocus.focus();
  }

  function step(dir) {
    var list = available();
    if (!list.length) return;
    current = (current + dir + list.length) % list.length;
    show(list[current]);
  }

  buttons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var im = btn.querySelector("img");
      if (im && !im.classList.contains("missing")) open(btn);
    });
  });

  document.getElementById("lightbox-close").addEventListener("click", close);
  document.getElementById("lightbox-prev").addEventListener("click", function () { step(-1); });
  document.getElementById("lightbox-next").addEventListener("click", function () { step(1); });
  lightbox.addEventListener("click", function (e) { if (e.target === lightbox) close(); });
  document.addEventListener("keydown", function (e) {
    if (lightbox.hidden) return;
    if (e.key === "Escape") close();
    if (e.key === "ArrowLeft") step(-1);
    if (e.key === "ArrowRight") step(1);
  });
})();
