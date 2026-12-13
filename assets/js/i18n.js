(function (global) {
  'use strict';

  var SUON = (global.SUON = global.SUON || {});
  var STORAGE_KEY = 'suon_lang';
  var SUPPORTED_LANGS = ['ru', 'en', 'ua'];
  var DEFAULT_LANG = 'ru';

  function normalizeLang(lang) {
    if (!lang || typeof lang !== 'string') return DEFAULT_LANG;
    var clean = lang.trim().toLowerCase();
    return SUPPORTED_LANGS.indexOf(clean) !== -1 ? clean : DEFAULT_LANG;
  }

  function readStoredLang() {
    try {
      return normalizeLang(global.localStorage.getItem(STORAGE_KEY));
    } catch (e) {
      return DEFAULT_LANG;
    }
  }

  function writeStoredLang(lang) {
    try {
      global.localStorage.setItem(STORAGE_KEY, lang);
    } catch (e) {
      /* ignore storage restrictions */
    }
  }

  var currentLang = readStoredLang();

  SUON.getLang = function () {
    return currentLang;
  };

  SUON.t = function (key, langOverride) {
    var lang = langOverride ? normalizeLang(langOverride) : currentLang;
    var dict = SUON.I18N || {};
    if (dict[lang] && Object.prototype.hasOwnProperty.call(dict[lang], key)) {
      return dict[lang][key];
    }
    if (dict[DEFAULT_LANG] && Object.prototype.hasOwnProperty.call(dict[DEFAULT_LANG], key)) {
      return dict[DEFAULT_LANG][key];
    }
    return key;
  };

  SUON.applyI18n = function (root) {
    var scope = root || document;

    if (scope === document) {
      document.documentElement.setAttribute('lang', currentLang === 'ua' ? 'uk' : currentLang);
      var titleEl = document.querySelector('title[data-i18n-title]');
      if (titleEl) {
        var titleKey = titleEl.getAttribute('data-i18n-title');
        if (titleKey) {
          document.title = SUON.t(titleKey);
        }
      }
    }

    scope.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      if (key) {
        el.textContent = SUON.t(key);
      }
    });

    scope.querySelectorAll('[data-i18n-html]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-html');
      if (key) {
        el.innerHTML = SUON.t(key);
      }
    });

    scope.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      if (key) {
        el.setAttribute('placeholder', SUON.t(key));
      }
    });

    scope.querySelectorAll('[data-i18n-aria-label]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-aria-label');
      if (key) {
        el.setAttribute('aria-label', SUON.t(key));
      }
    });

    scope.querySelectorAll('[data-i18n-alt]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-alt');
      if (key) {
        el.setAttribute('alt', SUON.t(key));
      }
    });

    updateLangControls();
  };

  function updateLangControls() {
    var upper = currentLang.toUpperCase();

    document.querySelectorAll('.current-lang, .lang-switch > span').forEach(function (label) {
      label.textContent = upper;
    });

    document
      .querySelectorAll('.lang-dropdown .dropdown-item[data-lang], .lang-dropdown [data-lang], .mobile-lang-btn[data-lang]')
      .forEach(function (btn) {
        var itemLang = (btn.getAttribute('data-lang') || '').toLowerCase();
        var isActive = itemLang === currentLang;
        btn.classList.toggle('active', isActive);
        btn.setAttribute('aria-pressed', isActive ? 'true' : 'false');
      });
  }

  function closeAllLangDropdowns() {
    document.querySelectorAll('.lang-switch.open').forEach(function (sw) {
      sw.classList.remove('open');
      sw.setAttribute('aria-expanded', 'false');
    });
  }

  SUON.setLang = function (lang, options) {
    var next = normalizeLang(lang);
    var changed = next !== currentLang;
    currentLang = next;
    writeStoredLang(next);
    SUON.applyI18n(document);
    closeAllLangDropdowns();

    if (changed || (options && options.forceEvent)) {
      document.dispatchEvent(
        new CustomEvent('suon:langchange', {
          detail: { lang: currentLang }
        })
      );
    }
  };

  function bindLangControls() {
    document.querySelectorAll('.lang-switch').forEach(function (langSwitch) {
      langSwitch.setAttribute('aria-expanded', 'false');

      langSwitch.addEventListener('click', function (e) {
        var option = e.target.closest('.dropdown-item[data-lang], [data-lang]');
        if (option && langSwitch.contains(option)) {
          e.stopPropagation();
          SUON.setLang(option.getAttribute('data-lang'));
          return;
        }
        e.stopPropagation();
        var willOpen = !langSwitch.classList.contains('open');
        closeAllLangDropdowns();
        if (willOpen) {
          langSwitch.classList.add('open');
          langSwitch.setAttribute('aria-expanded', 'true');
        }
      });

      langSwitch.addEventListener('keydown', function (e) {
        if (e.key === 'Enter' || e.key === ' ') {
          if (document.activeElement === langSwitch) {
            e.preventDefault();
            langSwitch.click();
          }
        }
      });
    });

    document.querySelectorAll('.mobile-lang-btn[data-lang]').forEach(function (btn) {
      btn.addEventListener('click', function () {
        SUON.setLang(btn.getAttribute('data-lang'));
      });
    });

    document.addEventListener('click', function (e) {
      document.querySelectorAll('.lang-switch.open').forEach(function (langSwitch) {
        if (!langSwitch.contains(e.target)) {
          langSwitch.classList.remove('open');
          langSwitch.setAttribute('aria-expanded', 'false');
        }
      });
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeAllLangDropdowns();
      }
    });
  }

  document.addEventListener('DOMContentLoaded', function () {
    SUON.applyI18n(document);
    bindLangControls();
  });
})(window);
