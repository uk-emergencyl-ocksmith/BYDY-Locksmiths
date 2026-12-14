/* BYDY Locksmiths: site behaviour. No libraries, no tracking. */
(function () {
  "use strict";

  var root = document.documentElement;
  root.classList.remove("no-js");

  /* ---------- Photographs ----------
     Photos listed in window.BYDY_PHOTOS (see js/photos.js) are inserted into any
     element carrying data-photo. Until a photo exists, the navy icon panel shows. */
  var available = window.BYDY_PHOTOS || [];
  document.querySelectorAll("[data-photo]").forEach(function (box) {
    var name = box.getAttribute("data-photo");
    if (available.indexOf(name) === -1) return;
    var img = new Image();
    img.className = "photo";
    img.alt = box.getAttribute("data-alt") || "";
    img.decoding = "async";
    if (box.hasAttribute("data-eager")) {
      img.fetchPriority = "high";
    } else {
      img.loading = "lazy";
    }
    img.width = box.hasAttribute("data-hero") ? 1200 : 800;
    img.height = box.hasAttribute("data-hero") ? 900 : 500;
    img.src = "images/" + name + ".webp";
    var fallback = box.querySelector(".fallback");
    img.addEventListener("load", function () { if (fallback) fallback.hidden = true; });
    img.addEventListener("error", function () { img.remove(); });
    box.insertBefore(img, box.firstChild);
  });

  /* ---------- Mobile menu ---------- */
  var menuBtn = document.getElementById("menu-btn");
  var mobileNav = document.getElementById("mobile-nav");
  function setMenu(open) {
    if (open) {
      var header = document.querySelector(".site-header");
      mobileNav.style.setProperty("--nav-top", header.getBoundingClientRect().bottom + "px");
    }
    menuBtn.setAttribute("aria-expanded", open ? "true" : "false");
    menuBtn.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    mobileNav.classList.toggle("open", open);
    document.body.style.overflow = open ? "hidden" : "";
  }
  if (menuBtn && mobileNav) {
    menuBtn.addEventListener("click", function () {
      setMenu(menuBtn.getAttribute("aria-expanded") !== "true");
    });
    mobileNav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setMenu(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && mobileNav.classList.contains("open")) {
        setMenu(false);
        menuBtn.focus();
      }
    });
    window.matchMedia("(min-width: 1100px)").addEventListener("change", function (m) {
      if (m.matches) setMenu(false);
    });
  }

  /* ---------- Highlight current section in the desktop nav ---------- */
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".nav a[href^='#']"));
  if ("IntersectionObserver" in window && navLinks.length) {
    var map = {};
    navLinks.forEach(function (a) { map[a.getAttribute("href").slice(1)] = a; });
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (en) {
        if (en.isIntersecting && map[en.target.id]) {
          navLinks.forEach(function (a) { a.removeAttribute("aria-current"); });
          map[en.target.id].setAttribute("aria-current", "true");
        }
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) io.observe(el);
    });
  }

  /* ---------- Service filter ---------- */
  var filterButtons = document.querySelectorAll(".filters button");
  var cards = document.querySelectorAll(".service-card");
  var countEl = document.getElementById("filter-count");
  filterButtons.forEach(function (btn) {
    btn.addEventListener("click", function () {
      var group = btn.getAttribute("data-filter");
      var shown = 0;
      filterButtons.forEach(function (b) { b.setAttribute("aria-pressed", b === btn ? "true" : "false"); });
      cards.forEach(function (card) {
        var match = group === "all" || card.getAttribute("data-group") === group;
        card.hidden = !match;
        if (match) shown++;
      });
      if (countEl) countEl.textContent = "Showing " + shown + " of " + cards.length + " services";
    });
  });

  /* Links to a specific service card clear any active filter first */
  document.querySelectorAll("a[href^='#svc-']").forEach(function (a) {
    a.addEventListener("click", function () {
      var all = document.querySelector(".filters button[data-filter='all']");
      if (all && all.getAttribute("aria-pressed") !== "true") all.click();
    });
  });

  /* ---------- Enquiry buttons pre-select the service in the form ---------- */
  var serviceSelect = document.getElementById("f-service");
  document.querySelectorAll("[data-enquire]").forEach(function (link) {
    link.addEventListener("click", function () {
      if (serviceSelect) serviceSelect.value = link.getAttribute("data-enquire");
    });
  });

  /* ---------- Click-to-load map (no Google cookies until you ask for it) ---------- */
  var mapBtn = document.getElementById("load-map");
  var mapBox = document.getElementById("map-box");
  if (mapBtn && mapBox) {
    mapBtn.addEventListener("click", function () {
      var frame = document.createElement("iframe");
      frame.title = "Map showing BYDY Locksmiths, 430 Stratford Road, Birmingham B11 4AD";
      frame.loading = "lazy";
      frame.referrerPolicy = "no-referrer-when-downgrade";
      frame.src = "https://maps.google.com/maps?q=" + encodeURIComponent("430 Stratford Road, Birmingham B11 4AD, United Kingdom") + "&output=embed";
      mapBox.innerHTML = "";
      mapBox.appendChild(frame);
    });
  }

  /* ---------- Enquiry form ----------
     The form only reports success when a real form service accepts it.
     Set the service address in the form's data-endpoint attribute (see README). */
  var form = document.getElementById("enquiry-form");
  if (form) {
    var status = document.getElementById("form-status");
    var submitBtn = form.querySelector("button[type=submit]");
    var phoneLink = '<a href="tel:+441214000471">0121 400 0471</a>';

    var show = function (kind, html) {
      status.className = "form-status show " + kind;
      status.innerHTML = html;
      status.setAttribute("tabindex", "-1");
      status.focus();
    };
    var setInvalid = function (id, bad) {
      var field = document.getElementById(id).closest(".field");
      field.classList.toggle("invalid", bad);
      document.getElementById(id).setAttribute("aria-invalid", bad ? "true" : "false");
      return bad;
    };

    form.addEventListener("submit", function (e) {
      e.preventDefault();
      var name = form.elements["name"].value.trim();
      var phone = form.elements["phone"].value.trim();
      var email = form.elements["email"].value.trim();
      var message = form.elements["message"].value.trim();

      var bad = false;
      bad = setInvalid("f-name", !name) || bad;
      bad = setInvalid("f-phone", !/^[\d\s+()\-]{9,18}$/.test(phone)) || bad;
      bad = setInvalid("f-email", email !== "" && !/^\S+@\S+\.\S+$/.test(email)) || bad;
      bad = setInvalid("f-message", !message) || bad;
      if (bad) {
        var first = form.querySelector(".invalid input, .invalid select, .invalid textarea");
        if (first) first.focus();
        status.className = "form-status";
        return;
      }

      if (form.elements["company"] && form.elements["company"].value) return; // honeypot

      var endpoint = (form.getAttribute("data-endpoint") || "").trim();
      if (!endpoint) {
        show("warn", "<strong>Online enquiries are not switched on yet.</strong> Your message has not been sent. Please call us on " + phoneLink + ", day or night.");
        return;
      }

      submitBtn.disabled = true;
      submitBtn.textContent = "Sending…";
      fetch(endpoint, {
        method: "POST",
        body: new FormData(form),
        headers: { Accept: "application/json" }
      }).then(function (res) {
        if (!res.ok) throw new Error("Request failed: " + res.status);
        form.reset();
        show("ok", "<strong>Thank you, " + name.replace(/[<>&"]/g, "") + ".</strong> We have received your enquiry and will get back to you. If it is urgent, please call " + phoneLink + ".");
      }).catch(function () {
        show("bad", "<strong>Sorry, your message could not be sent.</strong> Please call us on " + phoneLink + " and we will help straight away.");
      }).then(function () {
        submitBtn.disabled = false;
        submitBtn.textContent = "Send enquiry";
      });
    });
  }

  /* ---------- Footer year ---------- */
  var year = document.getElementById("year");
  if (year) year.textContent = new Date().getFullYear();
})();
