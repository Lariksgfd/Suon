(function (global) {
  'use strict';

  /* --- Video Lazy Load, Mobile Variant & Visibility Playback --- */
  function setupVideos() {
    var videos = document.querySelectorAll('.hero-video, .try-video, .try-it-vid');
    if (videos.length === 0) return;

    var prefersReduced = global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
    var saveData = !!(global.navigator && global.navigator.connection && global.navigator.connection.saveData);
    if (prefersReduced || saveData) return;

    var isMobile = global.matchMedia ? global.matchMedia('(max-width: 768px)').matches : global.innerWidth <= 768;
    var hasObserver = 'IntersectionObserver' in global;

    function loadVideoSource(video) {
      if (video.dataset.suonLoaded === '1') return;

      var src = isMobile
        ? (video.dataset.srcMobile || video.dataset.srcDesktop)
        : (video.dataset.srcDesktop || video.dataset.srcMobile);
      if (!src) return;

      function markReady() {
        video.classList.add('is-ready');
      }

      video.dataset.suonLoaded = '1';
      video.muted = true;
      video.playsInline = true;

      if (video.readyState >= 2) {
        markReady();
      } else {
        video.addEventListener('canplay', markReady, { once: true });
        video.addEventListener('loadeddata', markReady, { once: true });
      }

      video.src = src;
      video.load();
    }

    function safePlay(video) {
      var p = video.play();
      if (p && typeof p.catch === 'function') {
        p.catch(function () {});
      }
    }

    videos.forEach(function (video) {
      if (video.dataset.eager === 'true') {
        loadVideoSource(video);
        safePlay(video);
      }
    });

    if (hasObserver) {
      var videoObserver = new IntersectionObserver(
        function (entries) {
          entries.forEach(function (entry) {
            var video = entry.target;
            if (entry.isIntersecting) {
              video.dataset.suonInView = '1';
              loadVideoSource(video);
              if (!document.hidden) {
                safePlay(video);
              }
            } else {
              video.dataset.suonInView = '0';
              if (!video.paused) {
                video.pause();
              }
            }
          });
        },
        { rootMargin: '250px 0px', threshold: 0.01 }
      );

      videos.forEach(function (video) {
        videoObserver.observe(video);
      });
    } else {
      videos.forEach(function (video) {
        loadVideoSource(video);
        safePlay(video);
      });
    }

    document.addEventListener('visibilitychange', function () {
      if (document.hidden) {
        videos.forEach(function (video) {
          if (!video.paused) {
            video.pause();
          }
        });
      } else {
        videos.forEach(function (video) {
          if (video.dataset.suonInView === '1' || (video.dataset.eager === 'true' && !hasObserver)) {
            safePlay(video);
          }
        });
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
