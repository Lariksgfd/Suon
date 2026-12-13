(function (global) {
  'use strict';

  var SUON = (global.SUON = global.SUON || {});

  function getLang() {
    return typeof SUON.getLang === 'function' ? SUON.getLang() : 'ru';
  }

  /* --- Mobile Burger Drawer --- */
  function setupMobileDrawer() {
    var burger = document.querySelector('.mobile-burger');
    var drawer = document.querySelector('.mobile-drawer');
    var backdrop = document.querySelector('.mobile-drawer-backdrop');
    var closeBtn = document.querySelector('.mobile-drawer-close');

    if (!burger || !drawer) return;

    function openDrawer() {
      drawer.classList.add('is-open');
      if (backdrop) backdrop.classList.add('is-open');
      burger.classList.add('is-active');
      burger.setAttribute('aria-expanded', 'true');
      drawer.setAttribute('aria-hidden', 'false');
      document.body.style.overflow = 'hidden';
    }

    function closeDrawer() {
      drawer.classList.remove('is-open');
      if (backdrop) backdrop.classList.remove('is-open');
      burger.classList.remove('is-active');
      burger.setAttribute('aria-expanded', 'false');
      drawer.setAttribute('aria-hidden', 'true');
      document.body.style.overflow = '';
    }

    burger.setAttribute('aria-expanded', 'false');
    drawer.setAttribute('aria-hidden', 'true');

    burger.addEventListener('click', function () {
      if (drawer.classList.contains('is-open')) {
        closeDrawer();
      } else {
        openDrawer();
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeDrawer);
    }

    if (backdrop) {
      backdrop.addEventListener('click', closeDrawer);
    }

    drawer.querySelectorAll('a').forEach(function (link) {
      link.addEventListener('click', function () {
        closeDrawer();
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && drawer.classList.contains('is-open')) {
        closeDrawer();
      }
    });

    SUON.closeMobileDrawer = closeDrawer;
  }

  /* --- Info Modal (#infoModal) --- */
  function setupInfoModal() {
    var modal = document.getElementById('infoModal');
    if (!modal) return;

    var titleEl = document.getElementById('infoModalTitle') || modal.querySelector('.info-modal-title');
    var bodyEl = document.getElementById('infoModalBody') || modal.querySelector('.info-modal-body');
    var closeBtn = document.getElementById('infoModalClose') || modal.querySelector('.info-modal-close');
    var activeKey = null;

    function populateInfoModal(key) {
      var pages = SUON.INFO_PAGES || {};
      var entry = pages[key];
      if (!entry) return false;
      var lang = getLang();
      var content = entry[lang] || entry.ru;
      if (!content) return false;

      if (titleEl) titleEl.textContent = content.title;
      if (bodyEl) bodyEl.innerHTML = content.html;
      return true;
    }

    function openInfoModal(key) {
      if (!populateInfoModal(key)) return;
      activeKey = key;
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeInfoModal() {
      activeKey = null;
      modal.classList.remove('active');
      document.body.style.overflow = '';
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('[data-info-modal]');
      if (!trigger) return;
      e.preventDefault();
      var key = trigger.getAttribute('data-info-modal');
      if (key) {
        if (typeof SUON.closeMobileDrawer === 'function') {
          SUON.closeMobileDrawer();
        }
        openInfoModal(key);
      }
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeInfoModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeInfoModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeInfoModal();
      }
    });

    document.addEventListener('suon:langchange', function () {
      if (activeKey && modal.classList.contains('active')) {
        populateInfoModal(activeKey);
      }
    });
  }

  /* --- Scroll Reveal & Corner Frames --- */
  function setupScrollReveal() {
    var reveals = document.querySelectorAll('.reveal');
    var corners = document.querySelectorAll('.corner-frame');

    if (!('IntersectionObserver' in global)) {
      reveals.forEach(function (el) {
        el.classList.add('is-visible');
      });
      corners.forEach(function (el) {
        el.classList.add('animated');
      });
      return;
    }

    if (reveals.length > 0) {
      var revealObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('is-visible');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.12, rootMargin: '0px 0px -40px 0px' }
      );

      reveals.forEach(function (el) {
        revealObserver.observe(el);
      });
    }

    if (corners.length > 0) {
      var cornersMargin = global.innerHeight < 700 ? '0px 0px -10% 0px' : '0px 0px -18% 0px';
      var cornersObserver = new IntersectionObserver(
        function (entries, observer) {
          entries.forEach(function (entry) {
            if (entry.isIntersecting) {
              entry.target.classList.add('animated');
              observer.unobserve(entry.target);
            }
          });
        },
        { threshold: 0.35, rootMargin: cornersMargin }
      );

      corners.forEach(function (el) {
        if (!el.closest('.modal-overlay')) {
          cornersObserver.observe(el);
        }
      });
    }
  }

  /* --- Sticky Header Scroll State --- */
  function setupStickyHeader() {
    var header = document.querySelector('.header');
    if (!header) return;

    function syncHeaderScroll() {
      header.classList.toggle('is-scrolled', global.scrollY > 12);
    }

    syncHeaderScroll();
    global.addEventListener('scroll', syncHeaderScroll, { passive: true });
  }

  /* --- Smooth Anchor Scroll --- */
  function setupSmoothAnchors() {
    function normalizePath(path) {
      return (path || '/').replace(/\/index\.html$/i, '/');
    }

    function scrollToTargetCentered(target) {
      var header = document.querySelector('.header');
      var headerH = header ? header.getBoundingClientRect().height : 0;
      var availH = global.innerHeight - headerH;
      var rect = target.getBoundingClientRect();
      var centerOffset = rect.height < availH ? (availH - rect.height) / 2 : 0;
      var targetY = Math.max(0, rect.top + global.scrollY - headerH - centerOffset);
      var prefersReduced =
        global.matchMedia && global.matchMedia('(prefers-reduced-motion: reduce)').matches;
      global.scrollTo({ top: targetY, behavior: prefersReduced ? 'auto' : 'smooth' });
    }

    document.addEventListener('click', function (e) {
      var link = e.target.closest('a[href*="#"]');
      if (!link) return;
      if (link.hasAttribute('data-info-modal') || link.hasAttribute('data-open-club')) return;

      var href = link.getAttribute('href') || '';
      var hashIndex = href.indexOf('#');
      if (hashIndex === -1) return;

      var hash = href.slice(hashIndex);
      if (!hash || hash === '#' || hash.length < 2) return;

      if (hashIndex > 0) {
        try {
          var resolved = new URL(link.href, global.location.href);
          if (
            resolved.origin !== global.location.origin ||
            normalizePath(resolved.pathname) !== normalizePath(global.location.pathname) ||
            (resolved.search && resolved.search !== global.location.search)
          ) {
            return;
          }
        } catch (err) {
          return;
        }
      }

      var target = document.getElementById(hash.slice(1));
      if (!target) return;

      e.preventDefault();
      if (typeof SUON.closeMobileDrawer === 'function') {
        SUON.closeMobileDrawer();
      }
      if (global.history && typeof global.history.replaceState === 'function') {
        try {
          global.history.replaceState(null, '', hash);
        } catch (err) {
          // Ignore replaceState restriction on file:// origins
        }
      }
      scrollToTargetCentered(target);
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    setupStickyHeader();
    setupMobileDrawer();
    setupInfoModal();
    setupScrollReveal();
    setupSmoothAnchors();
  });
})(window);
