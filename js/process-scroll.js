/**
 * Al Rayyan - Sticky Scroll Process Controller ("From Enquiry to Site")
 * Pins the 4-step workflow section while the user scrolls through steps 1 -> 2 -> 3 -> 4,
 * animating the connecting teal progress line and step circles sequentially.
 */
(function () {
  "use strict";

  document.addEventListener("DOMContentLoaded", initProcessScroll);

  function initProcessScroll() {
    var section = document.getElementById("process");
    var fillEl = document.getElementById("processLineFill");
    if (!section || !fillEl) return;

    var steps = Array.prototype.slice.call(section.querySelectorAll(".process-step"));
    if (!steps.length) return;

    var reduceMotion =
      window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    var ticking = false;

    function clamp(v) {
      return v < 0 ? 0 : v > 1 ? 1 : v;
    }

    function updateProcess() {
      ticking = false;

      if (reduceMotion) {
        fillEl.style.transform = "scaleX(1)";
        steps.forEach(function (step) {
          step.classList.add("is-active");
        });
        return;
      }

      var headerH =
        parseFloat(getComputedStyle(document.documentElement).getPropertyValue("--header-h")) || 78;
      var vh = window.innerHeight || 800;
      var isMobile = window.innerWidth <= 820;

      if (isMobile) {
        // Mobile vertical timeline progress based on section position in viewport
        var mr = section.getBoundingClientRect();
        var mProgress = clamp((vh * 0.72 - mr.top) / Math.max(1, mr.height * 0.72));
        fillEl.style.transform = "scaleY(" + mProgress + ")";
        steps.forEach(function (step, i) {
          var threshold = i === 0 ? 0.02 : i / 3.2;
          step.classList.toggle("is-active", mProgress >= threshold);
        });
        return;
      }

      var rect = section.getBoundingClientRect();
      var total = rect.height - (vh - headerH);
      var progress = total > 0 ? clamp((headerH - rect.top) / total) : 1;

      fillEl.style.transform = "scaleX(" + progress + ")";

      // Step thresholds aligned with the 4 equally spaced nodes (0, 1/3, 2/3, 1)
      var thresholds = [0, 0.33, 0.66, 0.96];
      steps.forEach(function (step, i) {
        var threshold = thresholds[i] !== undefined ? thresholds[i] : i / (steps.length - 1);
        step.classList.toggle("is-active", progress >= threshold);
      });
    }

    function requestUpdate() {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateProcess);
      }
    }

    window.addEventListener("scroll", requestUpdate, { passive: true });
    window.addEventListener("resize", requestUpdate, { passive: true });
    updateProcess();
  }
})();
