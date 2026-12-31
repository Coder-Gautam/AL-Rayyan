/**
 * Al Rayyan - 4-Slide Centered Hero Banner Slider & Product Page Auto-Sliding Background
 * - Homepage: Auto-plays 4 slides with progress indicators, arrow controls, touch swipe,
 *   keyboard navigation, and hover/focus pause. Slides with multiple backgrounds
 *   (Slide 2 A/B & Slide 3 A/B) automatically crossfade through both images while active.
 * - Product Page: Keeps hero text static while continuously crossfading background images.
 */
(function () {
  "use strict";

  var SINGLE_SLIDE_DURATION = 5500;
  var SUB_BG_DURATION = 4000;
  var PAGE_HERO_BG_DURATION = 5000;

  function initHeroBannerSlider() {
    var hero = document.getElementById("heroBanner");
    if (!hero) return;

    var slides = Array.prototype.slice.call(hero.querySelectorAll(".hero-banner-slide"));
    var dots = Array.prototype.slice.call(hero.querySelectorAll(".hero-slider-dot"));
    var prevBtn = document.getElementById("heroPrevBtn");
    var nextBtn = document.getElementById("heroNextBtn");

    if (slides.length <= 1) return;

    var currentIndex = 0;
    var currentSubBg = 0;
    var timerId = null;
    var isPaused = false;
    var stepRemainingMs = SINGLE_SLIDE_DURATION;
    var stepStartedAt = Date.now();
    var touchStartX = 0;
    var touchStartY = 0;

    function getSubBgs(slide) {
      return Array.prototype.slice.call(
        slide.querySelectorAll(".hero-banner-bg.has-multi-bg .hero-banner-img")
      );
    }

    function setActiveSubBg(slide, bgIdx) {
      var bgs = getSubBgs(slide);
      if (bgs.length <= 1) return;
      bgs.forEach(function (img, idx) {
        img.classList.toggle("is-bg-active", idx === bgIdx);
      });
    }

    function getSlideStepDuration(slide) {
      var bgs = getSubBgs(slide);
      return bgs.length > 1 ? SUB_BG_DURATION : SINGLE_SLIDE_DURATION;
    }

    function getSlideTotalDuration(slide) {
      var bgs = getSubBgs(slide);
      return bgs.length > 1 ? SUB_BG_DURATION * bgs.length : SINGLE_SLIDE_DURATION;
    }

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
      var targetSlide = slides[target];
      var totalDuration = getSlideTotalDuration(targetSlide);

      hero.style.setProperty("--hero-slide-duration", totalDuration + "ms");

      slides.forEach(function (slide, idx) {
        var active = idx === target;
        slide.classList.toggle("is-active", active);
        slide.setAttribute("aria-hidden", String(!active));
        if (active) {
          setActiveSubBg(slide, 0);
        }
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
      currentSubBg = 0;
      stepRemainingMs = getSlideStepDuration(targetSlide);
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
      var activeSlide = slides[currentIndex];
      var delay = typeof waitMs === "number" ? waitMs : getSlideStepDuration(activeSlide);
      stepStartedAt = Date.now();
      timerId = setTimeout(function () {
        var bgs = getSubBgs(activeSlide);
        if (bgs.length > 1 && currentSubBg < bgs.length - 1) {
          currentSubBg += 1;
          setActiveSubBg(activeSlide, currentSubBg);
          stepRemainingMs = SUB_BG_DURATION;
          scheduleNext(SUB_BG_DURATION);
        } else {
          goToSlide(currentIndex + 1);
          scheduleNext(stepRemainingMs);
        }
      }, delay);
    }

    function pauseAutoPlay() {
      if (isPaused) return;
      isPaused = true;
      stepRemainingMs = Math.max(200, stepRemainingMs - (Date.now() - stepStartedAt));
      hero.classList.add("is-paused");
      stopAutoPlay();
    }

    function resumeAutoPlay() {
      if (!isPaused) return;
      isPaused = false;
      hero.classList.remove("is-paused");
      scheduleNext(stepRemainingMs);
    }

    function stepSlide(delta) {
      goToSlide(currentIndex + delta);
      scheduleNext(stepRemainingMs);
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
          var activeSlide = slides[currentIndex];
          currentSubBg = 0;
          setActiveSubBg(activeSlide, 0);
          stepRemainingMs = getSlideStepDuration(activeSlide);
          restartDotAnimation(dot);
        }
        scheduleNext(stepRemainingMs);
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
        stepRemainingMs = Math.max(200, stepRemainingMs - (Date.now() - stepStartedAt));
        stopAutoPlay();
      } else if (!isPaused) {
        scheduleNext(stepRemainingMs);
      }
    });

    goToSlide(0);
    scheduleNext(stepRemainingMs);
  }

  function initPageHeroBgSlider() {
    var sliders = Array.prototype.slice.call(document.querySelectorAll(".page-hero-bg-slider"));
    if (!sliders.length) return;

    sliders.forEach(function (slider) {
      var imgs = Array.prototype.slice.call(slider.querySelectorAll(".page-hero-bg-img"));
      if (imgs.length <= 1) return;

      var idx = 0;
      var timer = null;

      function show(nextIdx) {
        idx = nextIdx % imgs.length;
        imgs.forEach(function (img, i) {
          img.classList.toggle("is-active", i === idx);
        });
      }

      function start() {
        stop();
        if (document.hidden) return;
        timer = setInterval(function () {
          show(idx + 1);
        }, PAGE_HERO_BG_DURATION);
      }

      function stop() {
        if (timer) {
          clearInterval(timer);
          timer = null;
        }
      }

      document.addEventListener("visibilitychange", function () {
        if (document.hidden) {
          stop();
        } else {
          start();
        }
      });

      show(0);
      start();
    });
  }

  function initAll() {
    initHeroBannerSlider();
    initPageHeroBgSlider();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initAll);
  } else {
    initAll();
  }
})();
