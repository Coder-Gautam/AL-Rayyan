/**
 * Al Rayyan - Center-Focused Infinite Peek Testimonials Carousel
 * Keeps one active testimonial card centered with elevated shadow while neighbor cards peek on left & right.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", initTestimonialsSlider);

  function initTestimonialsSlider() {
    var slider = document.getElementById("testiSlider");
    var track = document.getElementById("testiTrack");
    var prevBtn = document.getElementById("testiPrevBtn");
    var nextBtn = document.getElementById("testiNextBtn");

    if (!slider || !track || !prevBtn || !nextBtn) return;

    var originals = Array.prototype.slice.call(track.querySelectorAll(".testimonial-card"));
    var realCount = originals.length;
    if (realCount < 2) return;

    var CLONES = Math.min(2, realCount);

    // Prepend trailing clones and append leading clones so both sides always peek
    for (var i = realCount - 1; i >= realCount - CLONES; i--) {
      var preClone = originals[i].cloneNode(true);
      preClone.classList.remove("is-active");
      preClone.setAttribute("aria-hidden", "true");
      track.insertBefore(preClone, track.firstChild);
    }

    for (var j = 0; j < CLONES; j++) {
      var postClone = originals[j].cloneNode(true);
      postClone.classList.remove("is-active");
      postClone.setAttribute("aria-hidden", "true");
      track.appendChild(postClone);
    }

    var allCards = Array.prototype.slice.call(track.querySelectorAll(".testimonial-card"));
    var domIndex = CLONES;
    var isTransitioning = false;
    var transitionTimer = null;

    function updateActiveCard(idx) {
      allCards.forEach(function (card, i) {
        card.classList.toggle("is-active", i === idx);
      });
    }

    function applyPosition(idx, instant) {
      var card = allCards[idx];
      if (!card) return;

      if (instant) {
        track.classList.add("no-transition");
      } else {
        track.classList.remove("no-transition");
      }

      var wrapWidth = slider.clientWidth;
      var offsetX = wrapWidth / 2 - (card.offsetLeft + card.offsetWidth / 2);
      track.style.transform = "translate3d(" + offsetX + "px, 0, 0)";
      updateActiveCard(idx);

      if (instant) {
        void track.offsetWidth;
        track.classList.remove("no-transition");
      }
    }

    function normalizeIfCloned() {
      var wrapped = false;
      if (domIndex < CLONES) {
        domIndex += realCount;
        wrapped = true;
      } else if (domIndex >= CLONES + realCount) {
        domIndex -= realCount;
        wrapped = true;
      }
      if (wrapped) {
        applyPosition(domIndex, true);
      }
      isTransitioning = false;
    }

    function goToDom(nextDomIdx) {
      if (isTransitioning) return;
      isTransitioning = true;
      domIndex = nextDomIdx;
      applyPosition(domIndex, false);

      clearTimeout(transitionTimer);
      transitionTimer = setTimeout(normalizeIfCloned, 620);
    }

    track.addEventListener("transitionend", function (e) {
      if (e.target === track && e.propertyName === "transform") {
        clearTimeout(transitionTimer);
        normalizeIfCloned();
      }
    });

    prevBtn.addEventListener("click", function () {
      goToDom(domIndex - 1);
      restartAutoPlay();
    });

    nextBtn.addEventListener("click", function () {
      goToDom(domIndex + 1);
      restartAutoPlay();
    });

    // Clicking a peeking side card centers it smoothly
    track.addEventListener("click", function (e) {
      var clickedCard = e.target.closest(".testimonial-card");
      if (!clickedCard) return;
      var idx = allCards.indexOf(clickedCard);
      if (idx > -1 && idx !== domIndex) {
        goToDom(idx);
        restartAutoPlay();
      }
    });

    // Touch swipe support
    var touchStartX = 0;
    slider.addEventListener("touchstart", function (e) {
      touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    slider.addEventListener("touchend", function (e) {
      var diff = touchStartX - e.changedTouches[0].screenX;
      if (Math.abs(diff) > 40) {
        goToDom(diff > 0 ? domIndex + 1 : domIndex - 1);
        restartAutoPlay();
      }
    }, { passive: true });

    // Keyboard navigation
    slider.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        goToDom(domIndex - 1);
        restartAutoPlay();
      } else if (e.key === "ArrowRight") {
        goToDom(domIndex + 1);
        restartAutoPlay();
      }
    });

    // Auto-slide one by one every 2 seconds (pause on hover/focus)
    var AUTO_INTERVAL = 3000;
    var autoTimer = null;
    var isPaused = false;
    var reduceMotion = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    function startAutoPlay() {
      if (reduceMotion || autoTimer) return;
      autoTimer = setInterval(function () {
        if (!isPaused && !isTransitioning && !document.hidden) {
          goToDom(domIndex + 1);
        }
      }, AUTO_INTERVAL);
    }

    function stopAutoPlay() {
      if (autoTimer) {
        clearInterval(autoTimer);
        autoTimer = null;
      }
    }

    function restartAutoPlay() {
      stopAutoPlay();
      startAutoPlay();
    }

    slider.addEventListener("mouseenter", function () { isPaused = true; });
    slider.addEventListener("mouseleave", function () { isPaused = false; });
    slider.addEventListener("focusin", function () { isPaused = true; });
    slider.addEventListener("focusout", function () { isPaused = false; });

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAutoPlay();
      } else {
        startAutoPlay();
      }
    });

    window.addEventListener("resize", function () {
      applyPosition(domIndex, true);
    });

    window.addEventListener("load", function () {
      applyPosition(domIndex, true);
    });

    applyPosition(domIndex, true);
    startAutoPlay();
  }
})();
