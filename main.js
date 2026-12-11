/* ==========================================================================
   Site behaviour — you normally don't need to edit this file.
   Shared details (name, menu, links) live in js/config.js.
   ========================================================================== */
(function () {
  "use strict";

  var SITE = window.SITE || {};
  var page = document.body.getAttribute("data-page") || "";

  function esc(str) {
    return String(str == null ? "" : str).replace(/[&<>"']/g, function (c) {
      return { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c];
    });
  }

  function navItems() {
    return (SITE.nav || []).map(function (item) {
      var current = item.id === page ? ' aria-current="page"' : "";
      return '<li><a href="' + esc(item.href) + '"' + current + ">" + esc(item.label) + "</a></li>";
    }).join("");
  }

  function socialItems() {
    return (SITE.socials || []).map(function (s) {
      if (s.url) {
        return '<li><a href="' + esc(s.url) + '" target="_blank" rel="noopener">' + esc(s.label) + "</a></li>";
      }
      return '<li><a href="#" class="is-placeholder" title="Placeholder: add this link in js/config.js">' + esc(s.label) + " (add link)</a></li>";
    }).join("");
  }

  /* ---------- Header ---------- */
  var header = document.getElementById("site-header");
  if (header) {
    header.innerHTML =
      '<div class="container header-inner">' +
        '<a class="brand" href="index.html" aria-label="' + esc(SITE.name) + ', home">' +
          '<span class="brand-mark" aria-hidden="true">' + esc(SITE.monogram || "J") + "</span>" +
          '<span class="brand-name">' + esc(SITE.name) + "</span>" +
        "</a>" +
        '<button class="nav-toggle" type="button" aria-controls="site-nav" aria-expanded="false" aria-label="Open menu">' +
          "<span></span><span></span><span></span>" +
        "</button>" +
        '<nav class="site-nav" id="site-nav" aria-label="Main">' +
          "<ul>" + navItems() + "</ul>" +
          '<span class="nav-footnote">' + esc(SITE.program) + ", " + esc(SITE.school) + "</span>" +
        "</nav>" +
      "</div>";

    var toggle = header.querySelector(".nav-toggle");
    var nav = header.querySelector(".site-nav");

    var setOpen = function (open) {
      document.body.classList.toggle("nav-open", open);
      toggle.setAttribute("aria-expanded", String(open));
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    };

    toggle.addEventListener("click", function () {
      setOpen(!document.body.classList.contains("nav-open"));
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && document.body.classList.contains("nav-open")) {
        setOpen(false);
        toggle.focus();
      }
    });
    window.addEventListener("resize", function () {
      if (window.innerWidth >= 1280) setOpen(false);
    });

    var onScroll = function () { header.classList.toggle("is-scrolled", window.scrollY > 8); };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
  }

  /* ---------- Footer ---------- */
  var footer = document.getElementById("site-footer");
  if (footer) {
    var blurb = SITE.footerBlurb
      ? "<p>" + esc(SITE.footerBlurb) + "</p>"
      : '<p><span class="ph-inline">Placeholder: one short line about you (edit in js/config.js)</span></p>';
    var email = SITE.email
      ? '<li><a href="mailto:' + esc(SITE.email) + '">' + esc(SITE.email) + "</a></li>"
      : '<li><a href="#" class="is-placeholder" title="Placeholder: add your email in js/config.js">Placeholder: email address</a></li>';

    footer.innerHTML =
      '<div class="container">' +
        '<div class="footer-grid">' +
          "<div>" +
            '<p class="footer-name">' + esc(SITE.name) + "</p>" +
            "<p>" + esc(SITE.program) + "<br>" + esc(SITE.school) + "</p>" +
            blurb +
          "</div>" +
          "<div>" +
            "<h2>Pages</h2>" +
            '<ul class="footer-links footer-links--cols">' + navItems() + "</ul>" +
          "</div>" +
          "<div>" +
            "<h2>Connect</h2>" +
            '<ul class="footer-links">' + email + socialItems() + "</ul>" +
          "</div>" +
        "</div>" +
        '<div class="footer-bottom">' +
          "<span>&copy; " + new Date().getFullYear() + " " + esc(SITE.name) + "</span>" +
          '<a href="#main">Back to top</a>' +
        "</div>" +
      "</div>";
  }

  /* ---------- Fill shared contact details anywhere on a page ---------- */
  document.querySelectorAll("[data-site]").forEach(function (el) {
    var key = el.getAttribute("data-site");
    var value = SITE[key];
    if (!value) return; // keep the placeholder
    if (key === "email") {
      el.innerHTML = '<a href="mailto:' + esc(value) + '">' + esc(value) + "</a>";
    } else {
      el.textContent = value;
    }
  });

  /* ---------- Project filters ---------- */
  document.querySelectorAll("[data-filter-group]").forEach(function (group) {
    var targetSel = group.getAttribute("data-filter-group");
    var items = document.querySelectorAll(targetSel + " [data-category]");
    var buttons = group.querySelectorAll("[data-filter]");
    buttons.forEach(function (btn) {
      btn.addEventListener("click", function () {
        var f = btn.getAttribute("data-filter");
        buttons.forEach(function (b) {
          b.classList.toggle("is-active", b === btn);
          b.setAttribute("aria-pressed", String(b === btn));
        });
        items.forEach(function (item) {
          var cats = item.getAttribute("data-category").split(" ");
          item.hidden = !(f === "all" || cats.indexOf(f) !== -1);
        });
      });
    });
  });

  /* ---------- Lightbox (certificates & gallery) ----------
     Works automatically for any real <img> inside an element with data-lightbox. */
  var lightboxTargets = document.querySelectorAll("[data-lightbox] img");
  if (lightboxTargets.length) {
    var lb = document.createElement("div");
    lb.className = "lightbox";
    lb.setAttribute("role", "dialog");
    lb.setAttribute("aria-modal", "true");
    lb.setAttribute("aria-label", "Image viewer");
    lb.innerHTML = '<button class="lightbox__close" type="button" aria-label="Close image">&times;</button><figure><img alt=""><figcaption></figcaption></figure>';
    document.body.appendChild(lb);
    var lbImg = lb.querySelector("img");
    var lbCap = lb.querySelector("figcaption");
    var lbClose = lb.querySelector(".lightbox__close");
    var lastFocus = null;

    var closeLb = function () {
      lb.classList.remove("is-open");
      document.body.style.overflow = "";
      if (lastFocus) lastFocus.focus();
    };

    lightboxTargets.forEach(function (img) {
      img.setAttribute("tabindex", "0");
      var open = function () {
        lastFocus = img;
        lbImg.src = img.currentSrc || img.src;
        lbImg.alt = img.alt;
        var fig = img.closest("figure");
        var cap = fig && fig.querySelector("figcaption");
        lbCap.textContent = cap ? cap.textContent : img.alt;
        lb.classList.add("is-open");
        document.body.style.overflow = "hidden";
        lbClose.focus();
      };
      img.addEventListener("click", open);
      img.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") { e.preventDefault(); open(); }
      });
    });
    lbClose.addEventListener("click", closeLb);
    lb.addEventListener("click", function (e) { if (e.target === lb) closeLb(); });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && lb.classList.contains("is-open")) closeLb();
    });
  }

  /* ---------- Contact form (optional) ----------
     Not used on any page right now. If you add a form with the attribute
     data-contact-form, create a free form at https://formspree.io and put its
     address in the form's action (replacing YOUR_FORM_ID). */
  var form = document.querySelector("[data-contact-form]");
  if (form) {
    var status = form.querySelector(".form-status");
    form.addEventListener("submit", function (e) {
      e.preventDefault();
      if (form.action.indexOf("YOUR_FORM_ID") !== -1) {
        status.textContent = "This form isn't connected yet. Please reach out by email for now.";
        return;
      }
      status.textContent = "Sending…";
      fetch(form.action, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) {
        if (res.ok) {
          form.reset();
          status.textContent = "Message sent. Thank you for reaching out.";
        } else {
          status.textContent = "Your message wasn't sent. Check your connection and try again.";
        }
      }).catch(function () {
        status.textContent = "Your message wasn't sent. Check your connection and try again.";
      });
    });
  }
})();
