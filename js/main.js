/* AI in Healthcare — small progressive enhancements.
   The page is fully readable without JavaScript; this file only adds
   the mobile menu, the active-section highlight, the registration
   status line and the footer year. */
(function () {
  "use strict";
  document.documentElement.classList.remove("no-js");

  /* ---- Mobile navigation ---- */
  var toggle = document.querySelector(".nav-toggle");
  var nav = document.getElementById("site-nav");
  if (toggle && nav) {
    var setOpen = function (open) {
      toggle.setAttribute("aria-expanded", String(open));
      nav.classList.toggle("is-open", open);
    };
    toggle.addEventListener("click", function () {
      setOpen(toggle.getAttribute("aria-expanded") !== "true");
    });
    nav.addEventListener("click", function (e) {
      if (e.target.closest("a")) setOpen(false);
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape" && toggle.getAttribute("aria-expanded") === "true") {
        setOpen(false);
        toggle.focus();
      }
    });
    window.matchMedia("(min-width: 1021px)").addEventListener("change", function (mq) {
      if (mq.matches) setOpen(false);
    });
  }

  /* ---- Highlight the nav link for the section in view ---- */
  var links = Array.prototype.slice.call(document.querySelectorAll('.site-nav a[href^="#"]'));
  var sections = links
    .map(function (a) { return document.getElementById(a.getAttribute("href").slice(1)); })
    .filter(Boolean);
  if ("IntersectionObserver" in window && sections.length) {
    var observer = new IntersectionObserver(function (entries) {
      entries.forEach(function (entry) {
        if (!entry.isIntersecting) return;
        links.forEach(function (a) {
          if (a.getAttribute("href") === "#" + entry.target.id) a.setAttribute("aria-current", "true");
          else a.removeAttribute("aria-current");
        });
      });
    }, { rootMargin: "-45% 0px -50% 0px" });
    sections.forEach(function (s) { observer.observe(s); });
  }

  /* ---- Registration status (reads data-deadline on #reg-status) ---- */
  var status = document.getElementById("reg-status");
  if (status && status.dataset.deadline) {
    var deadline = new Date(status.dataset.deadline);
    var text = status.querySelector(".reg-status-text");
    var label = status.dataset.deadlineLabel || "";
    if (!isNaN(deadline) && text) {
      var msLeft = deadline - new Date();
      if (msLeft <= 0) {
        status.classList.add("is-closed");
        text.textContent = "Registration closed on " + label;
      } else {
        var days = Math.ceil(msLeft / 86400000);
        text.textContent = days <= 1
          ? "Registration closes today, " + label
          : "Registration open \u2014 closes " + label + " (" + days + " days left)";
      }
    }
  }

  /* ---- Footer year ---- */
  var year = document.getElementById("current-year");
  if (year) year.textContent = String(new Date().getFullYear());
})();
