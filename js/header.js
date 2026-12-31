/**
 * Al Rayyan - Sticky Overlay Header Controller
 * Stays fixed at the top of the viewport at all times; transitions cleanly into a solid
 * dark frosted bar as soon as the user starts scrolling.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("siteHeader");
    var burger = document.getElementById("heroBurger");
    var mobileMenu = document.getElementById("heroMobileMenu");
    var searchToggle = document.getElementById("heroSearchToggle");
    var searchBar = document.getElementById("heroSearchBar");
    var searchInput = document.getElementById("heroSearchInput");
    var searchClose = document.getElementById("heroSearchClose");

    if (!header) return;

    var wasSticky = false;

    function updateHeaderSticky() {
      var isScrolled = window.scrollY > 20;

      if (isScrolled !== wasSticky) {
        wasSticky = isScrolled;
        header.classList.toggle("is-sticky", isScrolled);

        if (isScrolled) {
          setSearchBar(false);
        }
      }
    }

    function setMobileMenu(open) {
      if (!burger || !mobileMenu) return;
      mobileMenu.classList.toggle("is-open", open);
      burger.setAttribute("aria-expanded", String(open));
      mobileMenu.setAttribute("aria-hidden", String(!open));
    }

    if (burger && mobileMenu) {
      burger.addEventListener("click", function () {
        setMobileMenu(!mobileMenu.classList.contains("is-open"));
      });

      mobileMenu.addEventListener("click", function (e) {
        if (e.target.closest("a")) {
          setMobileMenu(false);
        }
      });
    }

    function setSearchBar(open) {
      if (!searchToggle || !searchBar) return;
      searchBar.classList.toggle("is-open", open);
      searchToggle.setAttribute("aria-expanded", String(open));
      searchBar.setAttribute("aria-hidden", String(!open));
      if (open && searchInput) {
        searchInput.focus();
      }
    }

    if (searchToggle && searchBar) {
      searchToggle.addEventListener("click", function () {
        setSearchBar(!searchBar.classList.contains("is-open"));
      });
    }

    if (searchClose) {
      searchClose.addEventListener("click", function () {
        setSearchBar(false);
      });
    }

    document.addEventListener("click", function (e) {
      if (searchBar && searchBar.classList.contains("is-open")) {
        if (!e.target.closest("#heroSearchBar") && !e.target.closest("#heroSearchToggle")) {
          setSearchBar(false);
        }
      }
    });

    document.addEventListener("keydown", function (e) {
      if (e.key === "Escape") {
        setSearchBar(false);
        setMobileMenu(false);
      }
    });

    updateHeaderSticky();
    window.addEventListener("scroll", updateHeaderSticky, { passive: true });
    window.addEventListener("resize", updateHeaderSticky, { passive: true });
  });
})();
