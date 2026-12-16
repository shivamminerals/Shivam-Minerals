
/* ===== Shivam Minerals - main.js ===== */

document.addEventListener("DOMContentLoaded", function () {

  /* 1. Mobile menu toggle */
  var toggle = document.getElementById("navToggle");
  var nav = document.getElementById("mainNav");

  if (toggle && nav) {
    toggle.addEventListener("click", function () {
      var open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", open ? "true" : "false");
      toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    });
  }

  /* 2. Auto footer year */
  var y = document.getElementById("year");

  if (y) {
    y.textContent = new Date().getFullYear();
  }

  /* 3. Scroll reveal animation */
  var items = document.querySelectorAll(".reveal");

  if ("IntersectionObserver" in window) {
    var io = new IntersectionObserver(function (entries) {
      entries.forEach(function (e) {
        if (e.isIntersecting) {
          e.target.classList.add("show");
          io.unobserve(e.target);
        }
      });
    }, { threshold: 0.12 });

    items.forEach(function (el) {
      io.observe(el);
    });
  } else {
    items.forEach(function (el) {
      el.classList.add("show");
    });
  }

  /* Failsafe: never leave content hidden */
  setTimeout(function () {
    document.querySelectorAll(".reveal").forEach(function (el) {
      el.classList.add("show");
    });
  }, 1800);

  /* 4. Product tabs filter (products.html) */
  var tabs = document.querySelectorAll(".tab");
  var blocks = document.querySelectorAll(".table-block");

  tabs.forEach(function (tab) {
    tab.addEventListener("click", function () {
      tabs.forEach(function (t) {
        t.classList.remove("active");
      });

      tabs.forEach(function (t) { t.setAttribute("aria-selected", "false"); });
      tab.classList.add("active");
      tab.setAttribute("aria-selected", "true");

      var f = tab.getAttribute("data-filter");

      blocks.forEach(function (b) {
        var show = (f === "all" || b.getAttribute("data-type") === f);
        b.classList.toggle("hide", !show);
      });
    });
  });

  /* 5b. Escape closes mobile menu */
  document.addEventListener("keydown", function (e) {
    if (e.key === "Escape" && nav && nav.classList.contains("open")) {
      nav.classList.remove("open");
      if (toggle) { toggle.setAttribute("aria-expanded", "false"); toggle.setAttribute("aria-label", "Open menu"); toggle.focus(); }
    }
  });

  /* 5. Close mobile menu when a link is clicked */
  document.querySelectorAll("#mainNav a").forEach(function (a) {
    a.addEventListener("click", function () {
      if (nav) {
        nav.classList.remove("open");
        if (toggle) {
          toggle.setAttribute("aria-expanded", "false");
        }
      }
    });
  });

});
