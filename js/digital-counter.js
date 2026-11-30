/**
 * Al Rayyan - Stylish Vertical Odometer Drum Counter
 * Builds mechanical-style rolling digit reels that spin smoothly when entering the viewport
 * or when clicked/tapped by the user.
 */
(function () {
  "use strict";

  var reduceMotion =
    window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;

  function buildOdometer(el, targetStr) {
    el.setAttribute("aria-label", targetStr);
    el.innerHTML = "";

    var digits = targetStr.split("");
    var reels = [];

    digits.forEach(function (ch, digitIdx) {
      if (!/\d/.test(ch)) {
        var staticSpan = document.createElement("span");
        staticSpan.textContent = ch;
        staticSpan.setAttribute("aria-hidden", "true");
        el.appendChild(staticSpan);
        return;
      }

      var targetDigit = parseInt(ch, 10);
      var wrap = document.createElement("span");
      wrap.className = "odometer-digit";
      wrap.setAttribute("aria-hidden", "true");

      var reel = document.createElement("span");
      reel.className = "odometer-reel";
      reel.style.transitionDuration = (1.35 + digitIdx * 0.22) + "s";

      // One full 0-9 loop + final target digit so even single-digit values roll dramatically
      var totalSteps = 10 + targetDigit;
      for (var n = 0; n <= totalSteps; n++) {
        var cell = document.createElement("span");
        cell.className = "odometer-cell";
        cell.textContent = String(n % 10);
        reel.appendChild(cell);
      }

      wrap.appendChild(reel);
      el.appendChild(wrap);

      reels.push({
        reel: reel,
        steps: totalSteps,
        durationMs: (1.35 + digitIdx * 0.22) * 1000
      });
    });

    return reels;
  }

  function initDigitalCounters() {
    var statItems = document.querySelectorAll("[data-counter]");
    if (!statItems.length) return;

    var entries = [];

    statItems.forEach(function (el) {
      var target = String(parseInt(el.getAttribute("data-counter"), 10) || 0);
      var suffix = el.getAttribute("data-suffix") || "";
      var fullStr = target + suffix;
      var card = el.closest(".stats-band-item") || el.parentElement;

      // Ensure accent underline exists inside each card
      if (card && !card.querySelector(".stats-band-accent")) {
        var accent = document.createElement("span");
        accent.className = "stats-band-accent";
        accent.setAttribute("aria-hidden", "true");
        el.insertAdjacentElement("afterend", accent);
      }

      if (reduceMotion) {
        el.textContent = fullStr;
        if (card) card.classList.add("is-done");
        return;
      }

      var reels = buildOdometer(el, fullStr);
      entries.push({ el: el, card: card, reels: reels, timer: null });
    });

    if (reduceMotion || !entries.length) return;

    function playEntry(entry, delayMs) {
      if (entry.timer) clearTimeout(entry.timer);
      if (entry.card) {
        entry.card.classList.remove("is-done", "is-counting");
      }

      // Snap reels back to 0 without transition before rolling
      entry.reels.forEach(function (r) {
        r.reel.style.transitionProperty = "none";
        r.reel.style.transform = "translate3d(0, 0, 0)";
      });

      void entry.el.offsetWidth;

      entry.timer = setTimeout(function () {
        if (entry.card) entry.card.classList.add("is-counting");

        var maxDuration = 0;
        entry.reels.forEach(function (r) {
          r.reel.style.transitionProperty = "transform";
          r.reel.style.transform = "translate3d(0, -" + r.steps + "em, 0)";
          if (r.durationMs > maxDuration) maxDuration = r.durationMs;
        });

        entry.timer = setTimeout(function () {
          if (entry.card) {
            entry.card.classList.remove("is-counting");
            entry.card.classList.add("is-done");
          }
        }, maxDuration);
      }, delayMs || 0);
    }

    var hasTriggered = false;

    function triggerAll() {
      if (hasTriggered) return;
      hasTriggered = true;
      entries.forEach(function (entry, idx) {
        playEntry(entry, idx * 140);
      });
    }

    // Allow user click/tap on any counter card to replay its spin cleanly
    entries.forEach(function (entry) {
      if (!entry.card) return;
      entry.card.addEventListener("click", function () {
        hasTriggered = true;
        playEntry(entry, 20);
      });
    });

    var targetSection =
      document.getElementById("statsBand") ||
      statItems[0].closest("section") ||
      statItems[0];

    if ("IntersectionObserver" in window) {
      var observer = new IntersectionObserver(
        function (obsEntries) {
          obsEntries.forEach(function (obs) {
            if (obs.isIntersecting) {
              triggerAll();
              observer.disconnect();
            }
          });
        },
        {
          threshold: 0.25,
          rootMargin: "0px 0px -30px 0px"
        }
      );
      observer.observe(targetSection);
    } else {
      triggerAll();
    }
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initDigitalCounters);
  } else {
    initDigitalCounters();
  }
})();
