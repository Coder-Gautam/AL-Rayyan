/**
 * Al Rayyan - 4-Slide Centered Hero Banner Slider
 * Auto-plays cleanly with progress indicators, arrow controls, touch swipe,
 * keyboard navigation, and hover/focus pause.
 */
(function () {
  "use strict";

  var SLIDE_DURATION = 6000;

  function initHeroBannerSlider() {
    var hero = document.getElementById("heroBanner");
    if (!hero) return;

    var slides = Array.prototype.slice.call(hero.querySelectorAll(".hero-banner-slide"));
    var dots = Array.prototype.slice.call(hero.querySelectorAll(".hero-slider-dot"));
    var prevBtn = document.getElementById("heroPrevBtn");
    var nextBtn = document.getElementById("heroNextBtn");

    if (slides.length <= 1) return;

    hero.style.setProperty("--hero-slide-duration", SLIDE_DURATION + "ms");

    var currentIndex = 0;
    var timerId = null;
    var isPaused = false;
    var remainingMs = SLIDE_DURATION;
    var slideStartedAt = Date.now();
    var touchStartX = 0;
    var touchStartY = 0;

    function restartDotAnimation(dot) {
      var fill = dot.querySelector(".hero-slider-dot-fill");
      if (!fill) return;
      fill.style.animation = "none";
      void fill.offsetWidth;
      fill.style.animation = "";
    }

    function goToSlide(nextIndex) {
      var total = slides.length;
      var target = ((nextIndex % total) + total) % total;

      slides.forEach(function (slide, idx) {
        var active = idx === target;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
      });

      dots.forEach(function (dot, idx) {
        var active = idx === target;
        dot.classList.toggle("is-active", active);
        dot.setAttribute("aria-selected", String(active));
        if (active) {
          restartDotAnimation(dot);
        }
      });

      currentIndex = target;
      remainingMs = SLIDE_DURATION;
    }

    function stopAutoPlay() {
      if (timerId) {
        clearTimeout(timerId);
        timerId = null;
      }
    }

    function scheduleNext(waitMs) {
      stopAutoPlay();
      if (isPaused || document.hidden) return;
      var delay = typeof waitMs === "number" ? waitMs : SLIDE_DURATION;
      slideStartedAt = Date.now();
      timerId = setTimeout(function () {
        goToSlide(currentIndex + 1);
        scheduleNext(SLIDE_DURATION);
      }, delay);
    }

    function pauseAutoPlay() {
      if (isPaused) return;
      isPaused = true;
      remainingMs = Math.max(200, remainingMs - (Date.now() - slideStartedAt));
      hero.classList.add("is-paused");
      stopAutoPlay();
    }

    function resumeAutoPlay() {
      if (!isPaused) return;
      isPaused = false;
      hero.classList.remove("is-paused");
      scheduleNext(remainingMs);
    }

    function stepSlide(delta) {
      goToSlide(currentIndex + delta);
      scheduleNext(SLIDE_DURATION);
    }

    if (prevBtn) {
      prevBtn.addEventListener("click", function () {
        stepSlide(-1);
      });
    }

    if (nextBtn) {
      nextBtn.addEventListener("click", function () {
        stepSlide(1);
      });
    }

    dots.forEach(function (dot, idx) {
      dot.addEventListener("click", function () {
        var target = parseInt(dot.getAttribute("data-slide-to"), 10);
        if (isNaN(target)) target = idx;
        if (target !== currentIndex) {
          goToSlide(target);
        } else {
          remainingMs = SLIDE_DURATION;
          restartDotAnimation(dot);
        }
        scheduleNext(SLIDE_DURATION);
      });
    });

    hero.addEventListener("mouseenter", pauseAutoPlay);
    hero.addEventListener("mouseleave", resumeAutoPlay);
    hero.addEventListener("focusin", pauseAutoPlay);

    hero.addEventListener("focusout", function (e) {
      if (!hero.contains(e.relatedTarget)) {
        resumeAutoPlay();
      }
    });

    hero.addEventListener("keydown", function (e) {
      if (e.key === "ArrowLeft") {
        e.preventDefault();
        stepSlide(-1);
      } else if (e.key === "ArrowRight") {
        e.preventDefault();
        stepSlide(1);
      }
    });

    hero.addEventListener(
      "touchstart",
      function (e) {
        if (!e.touches || !e.touches.length) return;
        touchStartX = e.touches[0].clientX;
        touchStartY = e.touches[0].clientY;
      },
      { passive: true }
    );

    hero.addEventListener(
      "touchend",
      function (e) {
        if (!e.changedTouches || !e.changedTouches.length) return;
        var dx = e.changedTouches[0].clientX - touchStartX;
        var dy = e.changedTouches[0].clientY - touchStartY;
        if (Math.abs(dx) > 45 && Math.abs(dx) > Math.abs(dy)) {
          stepSlide(dx < 0 ? 1 : -1);
        }
      },
      { passive: true }
    );

    document.addEventListener("visibilitychange", function () {
      if (document.hidden) {
        stopAutoPlay();
      } else if (!isPaused) {
        scheduleNext(remainingMs);
      }
    });

    goToSlide(0);
    scheduleNext(SLIDE_DURATION);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initHeroBannerSlider);
  } else {
    initHeroBannerSlider();
  }
})();
