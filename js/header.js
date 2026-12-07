/**
 * Al Rayyan - Overlay Header Controller
 * Stays transparent over the hero banner; slides down smoothly as a compact sticky bar
 * (without the top utility strip) once the user scrolls past the hero section.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", function () {
    var header = document.getElementById("siteHeader");
    var hero =
      document.getElementById("heroBanner") ||
      document.getElementById("productHero") ||
      document.getElementById("contactHero");
    var isSolidHeader = header ? header.classList.contains("hero-header--solid") : false;
    var burger = document.getElementById("heroBurger");
    var mobileMenu = document.getElementById("heroMobileMenu");
    var searchToggle = document.getElementById("heroSearchToggle");
    var searchBar = document.getElementById("heroSearchBar");
    var searchInput = document.getElementById("heroSearchInput");
    var searchClose = document.getElementById("heroSearchClose");

    if (!header) return;

    var wasSticky = false;

    function updateHeaderSticky() {
      var passedHero = isSolidHeader
        ? window.scrollY > 40
        : hero
          ? hero.getBoundingClientRect().bottom <= 0
          : window.scrollY > 120;

      if (passedHero !== wasSticky) {
        wasSticky = passedHero;
        header.classList.toggle("is-sticky", passedHero);

        if (passedHero) {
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
