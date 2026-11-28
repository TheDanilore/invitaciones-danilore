(function () {
  var WA_BASE = "https://wa.me/51936081881";

  document.querySelectorAll("[data-wa]").forEach(function (link) {
    var msg = link.getAttribute("data-wa");
    if (msg) {
      link.href = WA_BASE + "?text=" + encodeURIComponent(msg);
    }
  });

  // Mobile navigation with Escape, outside click, and background inert handling
  var menuToggle = document.getElementById("menu-toggle");
  var siteNav = document.getElementById("site-nav");
  var siteHeader = document.querySelector(".site-header");
  var mainContent = document.getElementById("main-content");
  var siteFooter = document.getElementById("site-footer");

  function setMenuOpen(open) {
    if (!menuToggle || !siteNav) return;
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.setAttribute("aria-label", open ? "Cerrar menú" : "Abrir menú");
    siteNav.classList.toggle("is-open", open);
    if (mainContent) mainContent.inert = open;
    if (siteFooter) siteFooter.inert = open;
  }

  if (menuToggle && siteNav) {
    menuToggle.addEventListener("click", function () {
      var isOpen = menuToggle.getAttribute("aria-expanded") === "true";
      setMenuOpen(!isOpen);
    });

    siteNav.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener("keydown", function (event) {
      if (event.key === "Escape" && siteNav.classList.contains("is-open")) {
        setMenuOpen(false);
        menuToggle.focus();
      }
    });

    document.addEventListener("click", function (event) {
      if (
        siteNav.classList.contains("is-open") &&
        siteHeader &&
        !siteHeader.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });
  }

  // Accessible 3-tab showcase for live demo views
  var tabs = Array.prototype.slice.call(document.querySelectorAll(".demo-tab"));
  var panels = Array.prototype.slice.call(document.querySelectorAll(".demo-panel"));

  function activateTab(tab, moveFocus) {
    var targetId = tab.getAttribute("aria-controls");
    tabs.forEach(function (t) {
      var selected = t === tab;
      t.classList.toggle("is-active", selected);
      t.setAttribute("aria-selected", selected ? "true" : "false");
      t.setAttribute("tabindex", selected ? "0" : "-1");
    });

    panels.forEach(function (panel) {
      panel.hidden = panel.id !== targetId;
    });

    if (moveFocus) {
      tab.focus();
    }
  }

  tabs.forEach(function (tab, index) {
    tab.addEventListener("click", function () {
      activateTab(tab, false);
    });

    tab.addEventListener("keydown", function (event) {
      var nextIndex = null;
      if (event.key === "ArrowRight") {
        nextIndex = (index + 1) % tabs.length;
      } else if (event.key === "ArrowLeft") {
        nextIndex = (index - 1 + tabs.length) % tabs.length;
      } else if (event.key === "Home") {
        nextIndex = 0;
      } else if (event.key === "End") {
        nextIndex = tabs.length - 1;
      }

      if (nextIndex !== null) {
        event.preventDefault();
        activateTab(tabs[nextIndex], true);
      }
    });
  });

  // Scroll-spy for sticky navigation
  var navLinks = Array.prototype.slice.call(document.querySelectorAll(".site-nav a[href^='#']"));
  var observedSections = navLinks
    .map(function (link) {
      return document.querySelector(link.getAttribute("href"));
    })
    .filter(Boolean);

  function setActiveNav(id) {
    navLinks.forEach(function (link) {
      var match = link.getAttribute("href") === "#" + id;
      link.classList.toggle("is-current", match);
      if (match) {
        link.setAttribute("aria-current", "location");
      } else {
        link.removeAttribute("aria-current");
      }
    });
  }

  if ("IntersectionObserver" in window && observedSections.length > 0) {
    var navObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            setActiveNav(entry.target.id);
          }
        });
      },
      { rootMargin: "-35% 0px -55% 0px", threshold: 0 }
    );

    observedSections.forEach(function (sec) {
      navObserver.observe(sec);
    });
  }

  // Lightbox dialog for zooming demo captures
  var lightbox = document.getElementById("demo-lightbox");
  var lightboxImg = document.getElementById("lightbox-img");
  var lightboxCaption = document.getElementById("lightbox-caption");
  var lightboxClose = document.getElementById("lightbox-close");
  var lastFocusedTrigger = null;

  document.querySelectorAll("[data-zoom-src]").forEach(function (trigger) {
    trigger.addEventListener("click", function () {
      if (!lightbox || !lightboxImg || !lightboxCaption) return;
      lastFocusedTrigger = trigger;
      lightboxImg.src = trigger.getAttribute("data-zoom-src");
      lightboxImg.alt = trigger.getAttribute("data-zoom-alt") || "";
      lightboxCaption.textContent = trigger.getAttribute("data-zoom-caption") || "";
      lightbox.showModal();
    });
  });

  if (lightbox && lightboxClose) {
    lightboxClose.addEventListener("click", function () {
      lightbox.close();
    });

    lightbox.addEventListener("click", function (event) {
      if (event.target === lightbox) {
        lightbox.close();
      }
    });

    lightbox.addEventListener("close", function () {
      if (lastFocusedTrigger) {
        lastFocusedTrigger.focus();
      }
    });
  }
})();
