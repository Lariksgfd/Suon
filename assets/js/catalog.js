(function (global) {
  'use strict';

  var SUON = (global.SUON = global.SUON || {});

  function t(key) {
    return typeof SUON.t === 'function' ? SUON.t(key) : key;
  }

  function getLang() {
    return typeof SUON.getLang === 'function' ? SUON.getLang() : 'ru';
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function findProduct(id) {
    var list = SUON.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function getLocalizedField(field, lang) {
    if (!field) return '';
    if (typeof field === 'string') return field;
    return field[lang] || field.ru || '';
  }

  /* --- Catalog Rendering, Search & Sort --- */
  function getFilteredAndSortedProducts() {
    var products = (SUON.PRODUCTS || []).slice();
    var lang = getLang();

    var searchInput = document.getElementById('searchInput');
    var query = searchInput ? searchInput.value.toLowerCase().trim() : '';

    if (query) {
      products = products.filter(function (p) {
        var title = getLocalizedField(p.title, lang).toLowerCase();
        var subtitle = getLocalizedField(p.subtitle, lang).toLowerCase();
        var desc = getLocalizedField(p.description, lang).toLowerCase();
        var mineral = getLocalizedField(p.mineralization, lang).toLowerCase();
        var feats = getLocalizedField(p.features, lang);
        var featStr = Array.isArray(feats) ? feats.join(' ').toLowerCase() : '';

        return (
          title.indexOf(query) !== -1 ||
          subtitle.indexOf(query) !== -1 ||
          desc.indexOf(query) !== -1 ||
          mineral.indexOf(query) !== -1 ||
          featStr.indexOf(query) !== -1
        );
      });
    }

    var sortSelect = document.getElementById('sortSelect');
    var sortVal = sortSelect ? sortSelect.value : 'default';

    if (sortVal === 'price-asc') {
      products.sort(function (a, b) {
        return a.price - b.price;
      });
    } else if (sortVal === 'price-desc') {
      products.sort(function (a, b) {
        return b.price - a.price;
      });
    } else if (sortVal === 'name') {
      products.sort(function (a, b) {
        return getLocalizedField(a.title, lang).localeCompare(getLocalizedField(b.title, lang));
      });
    }

    return products;
  }

  function renderCatalog() {
    var listEl = document.getElementById('catalogList');
    if (!listEl) return;

    var emptyEl = document.getElementById('catalogEmpty');
    var lang = getLang();
    var currency = t('pm_currency');
    var items = getFilteredAndSortedProducts();

    listEl.innerHTML = '';

    if (items.length === 0) {
      if (emptyEl) {
        emptyEl.textContent = t('cat_empty');
        emptyEl.style.display = 'block';
        emptyEl.hidden = false;
      }
      return;
    }

    if (emptyEl) {
      emptyEl.style.display = 'none';
      emptyEl.hidden = true;
    }

    var html = items
      .map(function (product) {
        var title = getLocalizedField(product.title, lang);
        var subtitle = getLocalizedField(product.subtitle, lang);
        var vol = getLocalizedField(product.volume, lang);
        var mineral = getLocalizedField(product.mineralization, lang);
        var features = getLocalizedField(product.features, lang);
        var cardFeatures = Array.isArray(features) ? features.slice(0, 3) : [];

        var badgeHtml = product.badgeKey
          ? '<div class="cat-badge-wrap">' +
              '<div class="cat-exclusive">' +
                '<svg width="16" height="16" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">' +
                  '<path d="M5 16L3 5L8.5 10L12 4L15.5 10L21 5L19 16H5ZM19 19C19 19.6 18.6 20 18 20H6C5.4 20 5 19.6 5 19V18H19V19Z"/>' +
                '</svg>' +
                '<span>' + escapeHtml(t(product.badgeKey)) + '</span>' +
              '</div>' +
            '</div>'
          : '';

        var featsHtml = cardFeatures
          .map(function (feat) {
            return '<div class="cat-feat"><div class="feat-dot"></div>' + escapeHtml(feat) + '</div>';
          })
          .join('');

        return (
          '<article class="cat-item" data-product-id="' + escapeHtml(product.id) + '">' +
            '<div class="cat-img-box">' +
              '<img src="' + escapeHtml(product.image) + '" alt="' + escapeHtml(title) + '" loading="lazy">' +
            '</div>' +
            '<div class="cat-info">' +
              badgeHtml +
              '<div class="cat-text-group">' +
                '<h3>' + escapeHtml(title) + '</h3>' +
                '<p>' + escapeHtml(subtitle) + '</p>' +
              '</div>' +
              '<div class="cat-price-group">' +
                '<div class="cat-price">' +
                  '<span class="price-val">' + product.price + escapeHtml(currency) + '</span>' +
                  '<span class="price-vol">/ ' + escapeHtml(vol) + '</span>' +
                '</div>' +
                '<div class="cat-mineral">' + escapeHtml(mineral) + '</div>' +
              '</div>' +
            '</div>' +
            '<div class="cat-actions-group">' +
              '<div class="cat-features">' + featsHtml + '</div>' +
              '<div class="cat-btns">' +
                '<button type="button" class="btn-outline cat-btn-more cat-btn-info" data-product-id="' + escapeHtml(product.id) + '">' +
                  escapeHtml(t('cat_btn_details')) +
                '</button>' +
                '<button type="button" class="btn-primary cat-btn-cart" data-product-id="' + escapeHtml(product.id) + '">' +
                  '<span class="cat-btn-cart-label">' + escapeHtml(t('cat_btn_cart')) + '</span>' +
                  '<svg class="cat-cart-icon" width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
                    '<path d="M6 6H21L19.5 14H7.5L6 6ZM6 6L5 3H2M9 19C9 19.55 8.55 20 8 20C7.45 20 7 19.55 7 19C7 18.45 7.45 18 8 18C8.55 18 9 18.45 9 19ZM19 19C19 19.55 18.55 20 18 20C17.45 20 17 19.55 17 19C17 18.45 17.45 18 18 18C18.55 18 19 18.45 19 19Z" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/>' +
                  '</svg>' +
                '</button>' +
              '</div>' +
            '</div>' +
          '</article>'
        );
      })
      .join('');

    listEl.innerHTML = html;
  }

  /* --- Product Modal (#productModal) --- */
  var activeProductId = null;
  var currentModalQty = 1;

  function setModalQty(nextQty) {
    currentModalQty = Math.max(1, parseInt(nextQty, 10) || 1);
    var qtyEl = document.getElementById('pmQty');
    if (qtyEl) qtyEl.textContent = String(currentModalQty);

    var modal = document.getElementById('productModal');
    if (!modal) return;
    modal.querySelectorAll('.qty-minus, #pmQtyMinus').forEach(function (btn) {
      btn.classList.toggle('disabled', currentModalQty <= 1);
      if (btn.tagName === 'BUTTON') {
        btn.disabled = currentModalQty <= 1;
      }
    });
  }

  function populateProductModal(product) {
    var lang = getLang();
    var currency = t('pm_currency');

    var imgEl = document.getElementById('pmImg');
    var titleEl = document.getElementById('pmTitle');
    var subtitleEl = document.getElementById('pmSubtitle');
    var descEl = document.getElementById('pmDesc');
    var priceEl = document.getElementById('pmPrice');
    var volEl = document.getElementById('pmVol');
    var mineralEl = document.getElementById('pmMineral');
    var col1 = document.getElementById('pmFeatCol1');
    var col2 = document.getElementById('pmFeatCol2');
    var featuresWrap = document.getElementById('pmFeatures');

    var title = getLocalizedField(product.title, lang);
    var subtitle = getLocalizedField(product.subtitle, lang);
    var desc = getLocalizedField(product.description, lang);
    var vol = getLocalizedField(product.volume, lang);
    var mineral = getLocalizedField(product.mineralization, lang);
    var features = getLocalizedField(product.features, lang);
    if (!Array.isArray(features)) features = [];

    if (imgEl) {
      imgEl.src = product.image;
      imgEl.alt = title;
    }
    if (titleEl) titleEl.textContent = title;
    if (subtitleEl) subtitleEl.textContent = subtitle;
    if (descEl) descEl.textContent = desc;
    if (priceEl) priceEl.textContent = product.price + currency;
    if (volEl) volEl.textContent = '/ ' + vol;
    if (mineralEl) {
      mineralEl.textContent = mineral;
      mineralEl.style.display = mineral ? 'block' : 'none';
    }

    var renderFeatList = function (list) {
      return list
        .map(function (feat) {
          return '<div class="cat-feat"><div class="feat-dot"></div>' + escapeHtml(feat) + '</div>';
        })
        .join('');
    };

    if (col1 && col2) {
      col1.innerHTML = renderFeatList(features.slice(0, 3));
      col2.innerHTML = renderFeatList(features.slice(3, 6));
    } else if (featuresWrap) {
      featuresWrap.innerHTML = renderFeatList(features);
    }
  }

  function openProductModal(productId) {
    var product = findProduct(productId);
    var modal = document.getElementById('productModal');
    if (!product || !modal) return;

    activeProductId = product.id;
    populateProductModal(product);
    setModalQty(1);

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';

    global.requestAnimationFrame(function () {
      modal.querySelectorAll('.corner-frame').forEach(function (frame) {
        frame.classList.add('animated');
      });
    });
  }

  function closeProductModal() {
    var modal = document.getElementById('productModal');
    if (!modal) return;

    activeProductId = null;
    modal.classList.remove('active');
    modal.querySelectorAll('.corner-frame').forEach(function (frame) {
      frame.classList.remove('animated');
    });
    document.body.style.overflow = '';
  }

  function setupProductModal() {
    var modal = document.getElementById('productModal');
    if (!modal) return;

    var closeBtn = document.getElementById('pmCloseBtn') || modal.querySelector('.pm-close-btn');
    var minusBtn = document.getElementById('pmQtyMinus') || modal.querySelector('.qty-minus');
    var plusBtn = document.getElementById('pmQtyPlus') || modal.querySelector('.qty-plus');
    var addBtn = document.getElementById('pmAddToCart') || modal.querySelector('.pm-cart-btn');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeProductModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeProductModal();
      }
    });

    if (minusBtn) {
      minusBtn.addEventListener('click', function () {
        setModalQty(currentModalQty - 1);
      });
    }

    if (plusBtn) {
      plusBtn.addEventListener('click', function () {
        setModalQty(currentModalQty + 1);
      });
    }

    if (addBtn) {
      addBtn.addEventListener('click', function (e) {
        e.preventDefault();
        if (!activeProductId || !SUON.cart) return;
        var pid = activeProductId;
        var qty = currentModalQty;
        closeProductModal();
        SUON.cart.add(pid, qty);
      });
    }

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeProductModal();
      }
    });

    document.addEventListener('suon:langchange', function () {
      if (activeProductId && modal.classList.contains('active')) {
        var product = findProduct(activeProductId);
        if (product) populateProductModal(product);
      }
    });
  }

  /* --- Club Modal (#clubModal) --- */
  function setupClubModal() {
    var modal = document.getElementById('clubModal');
    if (!modal) return;

    var nameInput = document.getElementById('clubName');
    var emailInput = document.getElementById('clubEmail');
    var phoneInput = document.getElementById('clubPhone');
    var commentInput = document.getElementById('clubComment') || modal.querySelector('textarea');
    var submitBtn = document.getElementById('clubSubmitBtn');
    var form = document.getElementById('clubForm') || modal.querySelector('.modal-form');
    var textBlock = modal.querySelector('.modal-text-block');
    var errorEl = document.getElementById('clubError') || modal.querySelector('.club-error');
    var successView = document.getElementById('clubSuccessView');
    var closeBtn = document.getElementById('clubCloseBtn') || modal.querySelector('.club-close-btn');

    function showClubError(msg) {
      if (errorEl) {
        errorEl.textContent = msg;
        errorEl.style.display = 'block';
      }
      if (submitBtn) submitBtn.classList.add('error-state');
    }

    function clearClubError() {
      if (errorEl) {
        errorEl.textContent = '';
        errorEl.style.display = 'none';
      }
      if (submitBtn) submitBtn.classList.remove('error-state');
    }

    function resetClubModal() {
      clearClubError();
      [nameInput, emailInput, phoneInput].forEach(function (inp) {
        if (inp) inp.classList.remove('is-invalid');
      });
      if (form) form.style.display = '';
      if (textBlock) textBlock.style.display = '';
      if (successView) {
        successView.classList.remove('active');
        successView.style.display = 'none';
        successView.style.opacity = '0';
      }
    }

    function openClubModal() {
      resetClubModal();
      modal.classList.add('active');
      document.body.style.overflow = 'hidden';
    }

    function closeClubModal() {
      modal.classList.remove('active');
      document.body.style.overflow = '';
      setTimeout(resetClubModal, 250);
    }

    document.addEventListener('click', function (e) {
      var trigger = e.target.closest('#openClubModal, #footerClubLink, [data-open-club]');
      if (!trigger) return;
      e.preventDefault();
      openClubModal();
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', closeClubModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeClubModal();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && modal.classList.contains('active')) {
        closeClubModal();
      }
    });

    [nameInput, emailInput, phoneInput].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener('input', function () {
        inp.classList.remove('is-invalid');
        clearClubError();
      });
    });

    function handleClubSubmit(e) {
      if (e) e.preventDefault();

      var nameVal = nameInput ? nameInput.value.trim() : '';
      var phoneDigits = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';

      var nameOk = nameVal.length >= 2;
      var phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 15;
      var emailOk = !emailInput || /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal);

      if (nameInput) nameInput.classList.toggle('is-invalid', !nameOk);
      if (phoneInput) phoneInput.classList.toggle('is-invalid', !phoneOk);
      if (emailInput) emailInput.classList.toggle('is-invalid', !emailOk);

      if (!nameOk || !phoneOk) {
        showClubError(t('club_err_required'));
        return;
      }

      if (!emailOk) {
        showClubError(t('club_err_email'));
        return;
      }

      clearClubError();

      if (form) form.style.display = 'none';
      if (textBlock) textBlock.style.display = 'none';
      if (successView) {
        successView.classList.add('active');
        successView.style.display = 'flex';
        successView.style.opacity = '1';
        successView.style.transform = 'scale(1)';
      }

      if (nameInput) nameInput.value = '';
      if (emailInput) emailInput.value = '';
      if (phoneInput) phoneInput.value = '';
      if (commentInput) commentInput.value = '';
    }

    if (form) {
      form.addEventListener('submit', handleClubSubmit);
    }
    if (submitBtn) {
      submitBtn.addEventListener('click', handleClubSubmit);
    }

    if (global.location.hash === '#club') {
      openClubModal();
    }

    global.addEventListener('hashchange', function () {
      if (global.location.hash === '#club') {
        openClubModal();
      }
    });
  }

  /* --- Catalog Event Wiring & Deep Link --- */
  function swapButtonLabel(cartBtn, nextText, isAddedState) {
    if (!cartBtn) return;
    var labelEl = cartBtn.querySelector('.cat-btn-cart-label');
    if (!labelEl) return;

    clearTimeout(cartBtn._swapTimer);
    labelEl.classList.add('is-fading');

    cartBtn._swapTimer = setTimeout(function () {
      labelEl.textContent = nextText;
      cartBtn.classList.toggle('is-added', Boolean(isAddedState));
      void labelEl.offsetWidth;
      labelEl.classList.remove('is-fading');
    }, 180);
  }

  function setupCatalogInteractions() {
    var listEl = document.getElementById('catalogList');
    var searchInput = document.getElementById('searchInput');
    var searchBox = document.querySelector('.search-box');
    var sortSelect = document.getElementById('sortSelect');
    var sortDropdown = document.getElementById('sortDropdown');
    var sortTrigger = document.getElementById('sortTrigger');
    var sortCurrentLabel = document.getElementById('sortCurrentLabel');
    var sortOptions = sortDropdown ? sortDropdown.querySelectorAll('.dropdown-item[data-sort]') : [];

    function closeSortDropdown() {
      if (!sortDropdown) return;
      sortDropdown.classList.remove('open');
      if (sortTrigger) {
        sortTrigger.setAttribute('aria-expanded', 'false');
      }
    }

    function syncSortDropdown(val) {
      var targetVal = val || 'default';
      var activeOpt = null;

      sortOptions.forEach(function (opt) {
        var isActive = opt.getAttribute('data-sort') === targetVal;
        opt.classList.toggle('active', isActive);
        opt.setAttribute('aria-selected', isActive ? 'true' : 'false');
        if (isActive) {
          activeOpt = opt;
        }
      });

      if (!activeOpt && sortOptions.length > 0) {
        activeOpt = sortOptions[0];
        activeOpt.classList.add('active');
        activeOpt.setAttribute('aria-selected', 'true');
        targetVal = activeOpt.getAttribute('data-sort') || 'default';
      }

      if (sortSelect && sortSelect.value !== targetVal) {
        sortSelect.value = targetVal;
      }

      if (sortCurrentLabel && activeOpt) {
        var i18nKey = activeOpt.getAttribute('data-i18n');
        if (i18nKey) {
          sortCurrentLabel.setAttribute('data-i18n', i18nKey);
          sortCurrentLabel.textContent = t(i18nKey);
        } else {
          sortCurrentLabel.removeAttribute('data-i18n');
          sortCurrentLabel.textContent = activeOpt.textContent;
        }
      }
    }

    if (searchBox && searchInput) {
      searchBox.addEventListener('click', function () {
        searchInput.focus();
      });
    }

    if (searchInput) {
      searchInput.addEventListener('input', renderCatalog);
    }

    if (sortSelect) {
      syncSortDropdown(sortSelect.value);
      sortSelect.addEventListener('change', function () {
        syncSortDropdown(sortSelect.value);
        renderCatalog();
      });
    }

    if (sortDropdown && sortTrigger) {
      sortTrigger.addEventListener('click', function (e) {
        e.stopPropagation();
        var isOpen = sortDropdown.classList.toggle('open');
        sortTrigger.setAttribute('aria-expanded', isOpen ? 'true' : 'false');
      });

      sortOptions.forEach(function (opt) {
        opt.addEventListener('click', function () {
          var nextSort = opt.getAttribute('data-sort') || 'default';
          if (sortSelect) {
            sortSelect.value = nextSort;
          }
          syncSortDropdown(nextSort);
          closeSortDropdown();
          renderCatalog();
        });
      });

      document.addEventListener('click', function (e) {
        if (!sortDropdown.contains(e.target)) {
          closeSortDropdown();
        }
      });

      document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && sortDropdown.classList.contains('open')) {
          closeSortDropdown();
          sortTrigger.focus();
        }
      });
    }

    if (listEl) {
      listEl.addEventListener('click', function (e) {
        var cartBtn = e.target.closest('.cat-btn-cart');
        if (cartBtn) {
          e.preventDefault();
          e.stopPropagation();
          var addId = cartBtn.getAttribute('data-product-id');
          if (addId && SUON.cart) {
            SUON.cart.add(addId, 1);
            clearTimeout(cartBtn._addedTimer);
            clearTimeout(cartBtn._swapTimer);
            swapButtonLabel(cartBtn, t('cat_added'), true);
            cartBtn._addedTimer = setTimeout(function () {
              swapButtonLabel(cartBtn, t('cat_btn_cart'), false);
            }, 1600);
          }
          return;
        }

        var infoBtn = e.target.closest('.cat-btn-info, .cat-btn-more');
        var card = e.target.closest('.cat-item');
        var targetId = infoBtn
          ? infoBtn.getAttribute('data-product-id')
          : card
            ? card.getAttribute('data-product-id')
            : null;

        if (targetId) {
          e.preventDefault();
          openProductModal(targetId);
        }
      });
    }

    document.addEventListener('suon:langchange', function () {
      syncSortDropdown(sortSelect ? sortSelect.value : 'default');
      renderCatalog();
    });
  }

  function handleDeepLink() {
    var params = new URLSearchParams(global.location.search);
    var productId = params.get('product');
    if (!productId || !findProduct(productId)) return;

    var card = document.querySelector('.cat-item[data-product-id="' + productId + '"]');
    if (card) {
      card.scrollIntoView({ behavior: 'smooth', block: 'center' });
    }
    openProductModal(productId);
  }

  document.addEventListener('DOMContentLoaded', function () {
    renderCatalog();
    setupCatalogInteractions();
    setupProductModal();
    setupClubModal();
    handleDeepLink();
  });
})(window);
