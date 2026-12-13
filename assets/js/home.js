(function (global) {
  'use strict';

  /* --- Video Smooth Fade-In Over Poster --- */
  function setupVideos() {
    var videos = document.querySelectorAll('.hero-video, .try-video, .try-it-vid');
    videos.forEach(function (video) {
      function markReady() {
        video.classList.add('is-ready');
      }

      if (video.readyState >= 2) {
        markReady();
      } else {
        video.addEventListener('canplay', markReady, { once: true });
        video.addEventListener('loadeddata', markReady, { once: true });
      }
    });
  }

  /* --- Animated Counters --- */
  function easeOutQuart(t) {
    return 1 - Math.pow(1 - t, 4);
  }

  function formatValue(val, originalNumStr) {
    var isFloat = originalNumStr.indexOf('.') !== -1;
    var hasComma = originalNumStr.indexOf(',') !== -1;

    if (isFloat) {
      var parts = originalNumStr.split('.');
      var intLen = parts[0].length;
      var decLen = parts[1].length;

      var valStr = val.toFixed(decLen);
      var valParts = valStr.split('.');
      valParts[0] = valParts[0].padStart(intLen, '0');
      return valParts.join('.');
    }

    var cleanStr = originalNumStr.replace(/,/g, '');
    var intDigits = cleanStr.length;

    if (hasComma) {
      return Math.floor(val).toLocaleString('en-US', {
        minimumIntegerDigits: intDigits,
        useGrouping: true
      });
    }

    return Math.floor(val).toString().padStart(intDigits, '0');
  }

  function animateCounter(el, duration) {
    var originalText = el.textContent.trim();
    var match = originalText.match(/[\d.,]+/);
    if (!match) return;

    var originalNumStr = match[0];
    var endVal = parseFloat(originalNumStr.replace(/,/g, ''));
    if (!Number.isFinite(endVal)) return;

    var matchIdx = originalText.indexOf(originalNumStr);
    var prefix = originalText.slice(0, matchIdx);
    var suffix = originalText.slice(matchIdx + originalNumStr.length);
    var startTimestamp = null;

    function step(timestamp) {
      if (!startTimestamp) startTimestamp = timestamp;
      var progress = Math.min((timestamp - startTimestamp) / duration, 1);
      var current = endVal * easeOutQuart(progress);
      var displayValue = formatValue(current, originalNumStr);

      el.textContent = prefix + displayValue + suffix;

      if (progress < 1) {
        global.requestAnimationFrame(step);
      } else {
        el.textContent = originalText;
      }
    }

    global.requestAnimationFrame(step);
  }

  function setupCounters() {
    var counters = document.querySelectorAll('.stat-value, .stats-big, .blue-val');
    if (counters.length === 0) return;

    if (!('IntersectionObserver' in global)) {
      counters.forEach(function (el) {
        animateCounter(el, 1800);
      });
      return;
    }

    var bottomMargin = global.innerHeight < 700 ? '0px 0px -10% 0px' : '0px 0px -20% 0px';

    var numObserver = new IntersectionObserver(
      function (entries, observer) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !entry.target.dataset.suonAnimated) {
            entry.target.dataset.suonAnimated = '1';
            animateCounter(entry.target, 1800);
            observer.unobserve(entry.target);
          }
        });
      },
      { threshold: 0.45, rootMargin: bottomMargin }
    );

    counters.forEach(function (el) {
      numObserver.observe(el);
    });
  }

  /* --- Home Scroll Animations (Divider & All 4 Reviews) --- */
  function setupHomeAnimations() {
    var dividers = document.querySelectorAll('.product-divider-anim');
    var reviewsContainer = document.querySelector('.reviews-cards');
    var reviews = document.querySelectorAll('.review-card');
    var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var bottomMargin = global.innerHeight < 700 ? '0px 0px -10% 0px' : '0px 0px -20% 0px';

    if (!('IntersectionObserver' in global)) {
      dividers.forEach(function (el) {
        el.classList.add('animate-in', 'animated');
      });
      reviews.forEach(function (card) {
        card.classList.add('animate-in');
      });
      return;
    }

    if (dividers.length > 0) {
      var dividerObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('animate-in', 'animated');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.45, rootMargin: bottomMargin }
      );

      dividers.forEach(function (el) {
        dividerObserver.observe(el);
      });
    }

    if (reviews.length > 0) {
      if (!prefersReduced && reviewsContainer) {
        reviews.forEach(function (card) {
          card.classList.add('review-pending');
        });
        void reviewsContainer.offsetHeight;

        var reviewsMargin = global.innerHeight < 700 ? '0px 0px -8% 0px' : '0px 0px -12% 0px';
        var reviewsObserver = new IntersectionObserver(
          function (entries, observer) {
            entries.forEach(function (entry) {
              if (entry.isIntersecting) {
                reviews.forEach(function (card) {
                  card.classList.add('animate-in');
                });
                observer.unobserve(entry.target);
              }
            });
          },
          { threshold: 0.15, rootMargin: reviewsMargin }
        );

        reviewsObserver.observe(reviewsContainer);
      } else {
        reviews.forEach(function (card) {
          card.classList.add('animate-in');
        });
      }
    }
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupVideos();
    setupCounters();
    setupHomeAnimations();
  });
})(window);
