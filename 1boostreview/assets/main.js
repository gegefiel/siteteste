(function () {
  "use strict";

  // 1) Auto-hide / show sticky header on scroll
  var headerWrap = document.querySelector(".nw-topfix");
  if (headerWrap) {
    var lastScrollY = window.scrollY || 0;
    window.addEventListener("scroll", function () {
      var y = window.scrollY || 0;
      var diff = y - lastScrollY;
      if (y < 140) headerWrap.classList.remove("is-hidden");
      else if (diff > 6) headerWrap.classList.add("is-hidden");
      else if (diff < -6) headerWrap.classList.remove("is-hidden");
      if (Math.abs(diff) > 6) lastScrollY = y;
    }, { passive: true });
    document.addEventListener("focusin", function (e) {
      if (headerWrap.contains(e.target)) headerWrap.classList.remove("is-hidden");
    });
  }

  // 2) Product dropdown menu in header
  var menuTrigger = document.querySelector(".product-menu-trigger");
  var menuDropdown = document.querySelector(".product-menu-dropdown");
  if (menuTrigger && menuDropdown) {
    menuTrigger.addEventListener("click", function (e) {
      e.stopPropagation();
      var open = menuDropdown.classList.toggle("open");
      menuTrigger.setAttribute("aria-expanded", String(open));
    });
    document.addEventListener("click", function () {
      menuDropdown.classList.remove("open");
      menuTrigger.setAttribute("aria-expanded", "false");
    });
    menuDropdown.querySelectorAll("a").forEach(function (link) {
      link.addEventListener("click", function () {
        menuDropdown.classList.remove("open");
        menuTrigger.setAttribute("aria-expanded", "false");
      });
    });
  }

  // 3) VSL 18+ play gate (keeps video hosted on original MediaDelivery URL, zero tracking)
  var vslFrame = document.getElementById("vsl-embed-player");
  var vslPlayBtn = document.getElementById("vsl-embed-play");
  var vslCta = document.getElementById("vsl-embed-cta");
  if (vslFrame && vslPlayBtn) {
    vslPlayBtn.addEventListener("click", function () {
      var src = vslFrame.getAttribute("data-src");
      if (src) {
        vslFrame.src = src;
      }
      vslFrame.removeAttribute("hidden");
      vslFrame.style.display = "block";
      vslPlayBtn.style.display = "none";
      if (vslCta) {
        vslCta.hidden = false;
        vslCta.style.display = "block";
      }
    });
  }

  // 4) Rail placement, collapsible Mini-TOC, and FAQ accordion
  var grid = document.querySelector(".rl-rail-grid");
  if (grid) {
    var toc = grid.querySelector(".mini-toc");
    var rail = grid.querySelector(".rl-rail");
    var mobileMq = window.matchMedia("(max-width: 1099px)");

    var placeRail = function () {
      if (!rail || !toc) return;
      if (mobileMq.matches) {
        if (toc.nextElementSibling !== rail) toc.after(rail);
      } else {
        if (rail.parentElement !== grid) grid.appendChild(rail);
      }
    };

    var alignRail = function () {
      if (!rail) return;
      var anchor = grid.querySelector("#overview") || grid.querySelector(".nw-body h2, .markdown-prose h2");
      if (!anchor || mobileMq.matches) {
        rail.style.marginTop = "";
        return;
      }
      var offset = anchor.getBoundingClientRect().top - grid.getBoundingClientRect().top;
      rail.style.marginTop = Math.max(0, Math.round(offset)) + "px";
    };

    var syncLayout = function () {
      placeRail();
      alignRail();
    };

    syncLayout();
    mobileMq.addEventListener("change", syncLayout);
    window.addEventListener("resize", syncLayout);
    if (document.fonts && document.fonts.ready) {
      document.fonts.ready.then(alignRail);
    }

    var tocTitle = toc ? toc.querySelector(".mini-toc-title") : null;
    if (toc && tocTitle) {
      var startClosed = window.matchMedia("(max-width: 860px)").matches;
      toc.classList.toggle("is-closed", startClosed);
      tocTitle.setAttribute("role", "button");
      tocTitle.setAttribute("tabindex", "0");
      tocTitle.setAttribute("aria-expanded", String(!startClosed));
      var toggleToc = function () {
        var closed = toc.classList.toggle("is-closed");
        tocTitle.setAttribute("aria-expanded", String(!closed));
        alignRail();
      };
      tocTitle.addEventListener("click", toggleToc);
      tocTitle.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleToc();
        }
      });
    }

    grid.querySelectorAll(".faq-item").forEach(function (item) {
      var heading = item.querySelector("h3");
      if (!heading) return;
      item.classList.add("is-collapsible");
      heading.setAttribute("role", "button");
      heading.setAttribute("tabindex", "0");
      heading.setAttribute("aria-expanded", "false");
      var toggleFaq = function () {
        var open = item.classList.toggle("is-open");
        heading.setAttribute("aria-expanded", String(open));
      };
      heading.addEventListener("click", toggleFaq);
      heading.addEventListener("keydown", function (e) {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          toggleFaq();
        }
      });
    });

    var openAllFaqs = function () {
      grid.querySelectorAll(".faq-item").forEach(function (item) {
        item.classList.add("is-open");
        var h = item.querySelector("h3");
        if (h) h.setAttribute("aria-expanded", "true");
      });
    };

    grid.querySelectorAll('a[href="#faqs"]').forEach(function (a) {
      a.addEventListener("click", openAllFaqs);
    });
    if (location.hash === "#faqs") openAllFaqs();
  }

  // 5) Image lightbox modal for .zoomable images
  var modal = document.getElementById("imgModal");
  var modalSrc = document.getElementById("imgModalSrc");
  if (modal && modalSrc) {
    document.querySelectorAll(".zoomable").forEach(function (img) {
      img.style.cursor = "zoom-in";
      img.addEventListener("click", function (e) {
        e.preventDefault();
        modalSrc.src = img.src;
        modalSrc.alt = img.alt || "Enlarged image";
        modal.style.display = "flex";
        modal.setAttribute("aria-hidden", "false");
      });
    });
    modal.addEventListener("click", function () {
      modal.style.display = "none";
      modal.setAttribute("aria-hidden", "true");
    });
    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        modal.style.display = "none";
        modal.setAttribute("aria-hidden", "true");
      }
    });
  }
})();
