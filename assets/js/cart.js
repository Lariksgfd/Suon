(function (global) {
  'use strict';

  var SUON = (global.SUON = global.SUON || {});
  var STORAGE_KEY = 'suon_cart';

  function t(key) {
    return typeof SUON.t === 'function' ? SUON.t(key) : key;
  }

  function getLang() {
    return typeof SUON.getLang === 'function' ? SUON.getLang() : 'ru';
  }

  function findProduct(id) {
    var list = SUON.PRODUCTS || [];
    for (var i = 0; i < list.length; i++) {
      if (list[i].id === id) return list[i];
    }
    return null;
  }

  function sanitizeCart(raw) {
    if (!Array.isArray(raw)) return [];
    var merged = {};
    var order = [];

    raw.forEach(function (entry) {
      if (!entry || typeof entry.id !== 'string') return;
      if (!findProduct(entry.id)) return;
      var qty = parseInt(entry.qty, 10);
      if (!Number.isFinite(qty) || qty < 1) qty = 1;
      if (!merged[entry.id]) {
        merged[entry.id] = qty;
        order.push(entry.id);
      } else {
        merged[entry.id] += qty;
      }
    });

    return order.map(function (id) {
      return { id: id, qty: merged[id] };
    });
  }

  function readCart() {
    try {
      var raw = global.localStorage.getItem(STORAGE_KEY);
      if (!raw) return [];
      return sanitizeCart(JSON.parse(raw));
    } catch (e) {
      return [];
    }
  }

  function writeCart(items) {
    try {
      global.localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    } catch (e) {
      /* ignore storage errors */
    }
  }

  var state = readCart();

  function getResolvedItems() {
    var lang = getLang();
    var currency = t('pm_currency');
    return state
      .map(function (entry) {
        var product = findProduct(entry.id);
        if (!product) return null;
        return {
          id: product.id,
          qty: entry.qty,
          price: product.price,
          currency: currency,
          title: (product.title && (product.title[lang] || product.title.ru)) || product.id,
          volume: (product.volume && (product.volume[lang] || product.volume.ru)) || '',
          image: product.image || ''
        };
      })
      .filter(Boolean);
  }

  function getTotalCount() {
    return state.reduce(function (sum, item) {
      return sum + item.qty;
    }, 0);
  }

  function getTotalPrice() {
    return getResolvedItems().reduce(function (sum, item) {
      return sum + item.price * item.qty;
    }, 0);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;');
  }

  function renderCart() {
    var wrapper = document.getElementById('cartItemsWrapper');
    var countEl = document.getElementById('cartCount');
    var totalEl = document.getElementById('cartTotalPrice');
    var emptyEl = document.querySelector('.cart-empty');
    var checkoutBtn = document.querySelector('.cf-checkout-btn');
    var totalCount = getTotalCount();
    var totalPrice = getTotalPrice();
    var currency = t('pm_currency');

    document.querySelectorAll('.cart-badge, #headerCartBadge').forEach(function (badge) {
      if (totalCount > 0) {
        badge.textContent = String(totalCount);
        badge.style.display = 'flex';
      } else {
        badge.textContent = '0';
        badge.style.display = 'none';
      }
    });

    if (countEl) {
      countEl.textContent = String(totalCount);
    }
    if (totalEl) {
      totalEl.textContent = totalPrice + currency;
    }

    if (!wrapper) return;

    var items = getResolvedItems();
    wrapper.innerHTML = '';

    if (items.length === 0) {
      if (emptyEl) {
        emptyEl.textContent = t('cart_empty');
        emptyEl.style.display = 'block';
      } else {
        var emptyDiv = document.createElement('div');
        emptyDiv.className = 'cart-empty';
        emptyDiv.textContent = t('cart_empty');
        wrapper.appendChild(emptyDiv);
      }
      if (checkoutBtn) {
        checkoutBtn.disabled = true;
        checkoutBtn.classList.add('is-disabled');
      }
      return;
    }

    if (emptyEl) {
      emptyEl.style.display = 'none';
    }
    if (checkoutBtn) {
      checkoutBtn.disabled = false;
      checkoutBtn.classList.remove('is-disabled');
    }

    var fragmentHtml = items
      .map(function (item) {
        var itemTotal = item.price * item.qty;
        var minusDisabled = item.qty <= 1 ? 'disabled' : '';
        return (
          '<div class="cart-item" data-cart-id="' + escapeHtml(item.id) + '">' +
            '<div class="ci-block-top">' +
              '<div class="ci-row-1">' +
                '<h4 class="ci-title">' + escapeHtml(item.title) + '</h4>' +
                '<button type="button" class="ci-delete remove-btn" data-remove-id="' + escapeHtml(item.id) + '" aria-label="' + escapeHtml(t('cart_delete_alt')) + '">' +
                  '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" aria-hidden="true">' +
                    '<path d="M4 7H20M10 11V17M14 11V17M6 7L7 19C7 20.1 7.9 21 9 21H15C16.1 21 17 20.1 17 19L18 7M9 7V4C9 3.45 9.45 3 10 3H14C14.55 3 15 3.45 15 4V7" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>' +
                  '</svg>' +
                '</button>' +
              '</div>' +
              '<div class="ci-vol">' + escapeHtml(item.volume) + '</div>' +
              '<div class="ci-price-unit">' + item.price + escapeHtml(item.currency) + '</div>' +
            '</div>' +
            '<div class="ci-row-last">' +
              '<div class="ci-qty">' +
                '<button type="button" class="qty-btn qty-minus ' + minusDisabled + '" data-qty-id="' + escapeHtml(item.id) + '" data-qty-delta="-1" aria-label="-">−</button>' +
                '<span>' + item.qty + '</span>' +
                '<button type="button" class="qty-btn qty-plus" data-qty-id="' + escapeHtml(item.id) + '" data-qty-delta="1" aria-label="+">+</button>' +
              '</div>' +
              '<div class="ci-price-total">' + itemTotal + escapeHtml(item.currency) + '</div>' +
            '</div>' +
          '</div>'
        );
      })
      .join('');

    wrapper.innerHTML = fragmentHtml;
  }

  function openCartDropdown() {
    var dropdown = document.getElementById('cartDropdown');
    if (dropdown) {
      dropdown.classList.add('active');
    }
    document.querySelectorAll('.cart-btn').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'true');
    });
  }

  function closeCartDropdown() {
    var dropdown = document.getElementById('cartDropdown');
    if (dropdown) {
      dropdown.classList.remove('active');
    }
    document.querySelectorAll('.cart-btn').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
    });
  }

  function bumpCartBadge() {
    var badge = document.getElementById('headerCartBadge');
    if (!badge) return;
    badge.classList.remove('is-bumping');
    void badge.offsetWidth;
    badge.classList.add('is-bumping');
  }

  function hideCartToast() {
    var toast = document.getElementById('suonToast');
    if (!toast) return;
    clearTimeout(toast._hideTimer);
    toast.classList.remove('is-visible');
  }

  function getOrCreateToast() {
    var toast = document.getElementById('suonToast');
    if (toast) return toast;

    toast = document.createElement('div');
    toast.id = 'suonToast';
    toast.className = 'suon-toast';
    toast.setAttribute('role', 'status');
    toast.setAttribute('aria-live', 'polite');

    var info = document.createElement('div');
    info.className = 'suon-toast-info';

    var titleEl = document.createElement('div');
    titleEl.className = 'suon-toast-title';

    var subtitleEl = document.createElement('div');
    subtitleEl.className = 'suon-toast-subtitle';

    info.appendChild(titleEl);
    info.appendChild(subtitleEl);

    var openBtn = document.createElement('button');
    openBtn.type = 'button';
    openBtn.className = 'suon-toast-btn';
    openBtn.addEventListener('click', function (e) {
      e.stopPropagation();
      openCartDropdown();
      hideCartToast();
    });

    toast.appendChild(info);
    toast.appendChild(openBtn);
    document.body.appendChild(toast);
    return toast;
  }

  function showCartToast(product) {
    if (!product || !document.body) return;
    var toast = getOrCreateToast();
    var lang = getLang();
    var titleText = (product.title && (product.title[lang] || product.title.ru)) || product.id;

    var titleEl = toast.querySelector('.suon-toast-title');
    var subtitleEl = toast.querySelector('.suon-toast-subtitle');
    var openBtn = toast.querySelector('.suon-toast-btn');

    if (titleEl) titleEl.textContent = titleText;
    if (subtitleEl) subtitleEl.textContent = t('toast_added');
    if (openBtn) openBtn.textContent = t('toast_open_cart');

    clearTimeout(toast._hideTimer);
    if (!toast.classList.contains('is-visible')) {
      global.requestAnimationFrame(function () {
        toast.classList.add('is-visible');
      });
    } else {
      toast.classList.add('is-visible');
    }

    toast._hideTimer = setTimeout(hideCartToast, 3000);
  }

  SUON.cart = {
    add: function (id, qty, options) {
      var product = findProduct(id);
      if (!product) return;
      var amount = parseInt(qty, 10);
      if (!Number.isFinite(amount) || amount < 1) amount = 1;

      var existing = null;
      for (var i = 0; i < state.length; i++) {
        if (state[i].id === id) {
          existing = state[i];
          break;
        }
      }

      if (existing) {
        existing.qty += amount;
      } else {
        state.push({ id: id, qty: amount });
      }

      writeCart(state);
      renderCart();
      bumpCartBadge();
      showCartToast(product);

      if (options && options.openDropdown === true) {
        openCartDropdown();
      }
    },

    remove: function (id) {
      state = state.filter(function (item) {
        return item.id !== id;
      });
      writeCart(state);
      renderCart();
    },

    setQty: function (id, qty) {
      var nextQty = parseInt(qty, 10);
      if (!Number.isFinite(nextQty) || nextQty < 1) {
        nextQty = 1;
      }
      for (var i = 0; i < state.length; i++) {
        if (state[i].id === id) {
          state[i].qty = nextQty;
          break;
        }
      }
      writeCart(state);
      renderCart();
    },

    clear: function () {
      state = [];
      writeCart(state);
      renderCart();
    },

    getItems: getResolvedItems,
    getTotalCount: getTotalCount,
    getTotalPrice: getTotalPrice,
    render: renderCart,
    open: openCartDropdown,
    close: closeCartDropdown
  };

  /* --- Checkout Modal --- */
  function renderCheckoutSummary() {
    var modal = document.getElementById('checkoutModal');
    if (!modal) return;

    var listEl = document.getElementById('coItemsList') || modal.querySelector('.co-items-list');
    var totalEl = document.getElementById('coTotalPrice') || modal.querySelector('.co-total-price');
    var items = getResolvedItems();
    var currency = t('pm_currency');

    if (listEl) {
      if (items.length === 0) {
        listEl.innerHTML = '<div class="co-empty-note">' + escapeHtml(t('cart_empty')) + '</div>';
      } else {
        listEl.innerHTML = items
          .map(function (item) {
            return (
              '<div class="co-summary-item">' +
                '<span class="co-item-name">' + escapeHtml(item.title) + ' (' + escapeHtml(item.volume) + ') × ' + item.qty + '</span>' +
                '<span class="co-item-sum">' + (item.price * item.qty) + escapeHtml(currency) + '</span>' +
              '</div>'
            );
          })
          .join('');
      }
    }

    if (totalEl) {
      totalEl.textContent = getTotalPrice() + currency;
    }
  }

  function resetCheckoutModal() {
    var modal = document.getElementById('checkoutModal');
    if (!modal) return;

    var formView = document.getElementById('coFormView') || modal.querySelector('.co-form-view');
    var successView = document.getElementById('coSuccessView') || modal.querySelector('.co-success-view');
    var errorEl = document.getElementById('coError') || modal.querySelector('.co-error');
    var form = document.getElementById('checkoutForm');

    if (formView) formView.style.display = '';
    if (successView) {
      successView.classList.remove('active');
      successView.style.display = 'none';
    }
    if (errorEl) {
      errorEl.textContent = '';
      errorEl.style.display = 'none';
    }
    if (form) {
      form.querySelectorAll('.is-invalid').forEach(function (el) {
        el.classList.remove('is-invalid');
      });
    }
  }

  function openCheckoutModal() {
    var modal = document.getElementById('checkoutModal');
    if (!modal) return;
    closeCartDropdown();
    resetCheckoutModal();
    renderCheckoutSummary();
    modal.classList.add('active');
    document.body.classList.add('modal-open');
  }

  function closeCheckoutModal() {
    var modal = document.getElementById('checkoutModal');
    if (!modal) return;
    modal.classList.remove('active');
    document.body.classList.remove('modal-open');
    setTimeout(resetCheckoutModal, 250);
  }

  function setupCheckoutModal() {
    var modal = document.getElementById('checkoutModal');
    if (!modal) return;

    var form = document.getElementById('checkoutForm');
    var closeBtn = document.getElementById('coCloseBtn') || modal.querySelector('.co-close-btn');
    var doneCloseBtn = document.getElementById('coDoneCloseBtn');

    if (closeBtn) {
      closeBtn.addEventListener('click', closeCheckoutModal);
    }
    if (doneCloseBtn) {
      doneCloseBtn.addEventListener('click', closeCheckoutModal);
    }

    modal.addEventListener('click', function (e) {
      if (e.target === modal) {
        closeCheckoutModal();
      }
    });

    if (!form) return;

    var nameInput = document.getElementById('coName');
    var phoneInput = document.getElementById('coPhone');
    var emailInput = document.getElementById('coEmail');
    var addressInput = document.getElementById('coAddress');
    var errorEl = document.getElementById('coError') || modal.querySelector('.co-error');

    [nameInput, phoneInput, emailInput, addressInput].forEach(function (inp) {
      if (!inp) return;
      inp.addEventListener('input', function () {
        inp.classList.remove('is-invalid');
        if (errorEl) {
          errorEl.textContent = '';
          errorEl.style.display = 'none';
        }
      });
    });

    form.addEventListener('submit', function (e) {
      e.preventDefault();

      if (getTotalCount() === 0) {
        if (errorEl) {
          errorEl.textContent = t('co_err_empty');
          errorEl.style.display = 'block';
        }
        return;
      }

      var nameVal = nameInput ? nameInput.value.trim() : '';
      var phoneDigits = phoneInput ? phoneInput.value.replace(/\D/g, '') : '';
      var emailVal = emailInput ? emailInput.value.trim() : '';
      var addressVal = addressInput ? addressInput.value.trim() : '';

      var nameOk = nameVal.length >= 2;
      var phoneOk = phoneDigits.length >= 10 && phoneDigits.length <= 15;
      var emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailVal);
      var addressOk = addressVal.length >= 5;

      if (nameInput) nameInput.classList.toggle('is-invalid', !nameOk);
      if (phoneInput) phoneInput.classList.toggle('is-invalid', !phoneOk);
      if (emailInput) emailInput.classList.toggle('is-invalid', !emailOk);
      if (addressInput) addressInput.classList.toggle('is-invalid', !addressOk);

      if (!nameOk || !phoneOk || !emailOk || !addressOk) {
        if (errorEl) {
          errorEl.textContent = t('co_err_fields');
          errorEl.style.display = 'block';
        }
        return;
      }

      var orderCode = '#SUON-' + String(Math.floor(1000 + Math.random() * 9000));
      SUON.cart.clear();

      var formView = document.getElementById('coFormView') || modal.querySelector('.co-form-view');
      var successView = document.getElementById('coSuccessView') || modal.querySelector('.co-success-view');
      var orderNumEl = document.getElementById('coOrderNum');

      if (orderNumEl) orderNumEl.textContent = orderCode;
      if (formView) formView.style.display = 'none';
      if (successView) {
        successView.classList.add('active');
        successView.style.display = 'flex';
      }
      form.reset();
    });
  }

  function bindCartControls() {
    var cartDropdown = document.getElementById('cartDropdown');
    var closeBtn = document.getElementById('cartCloseBtn');
    var wrapper = document.getElementById('cartItemsWrapper');

    document.querySelectorAll('.cart-btn').forEach(function (btn) {
      btn.setAttribute('aria-expanded', 'false');
      btn.addEventListener('click', function (e) {
        e.stopPropagation();
        if (!cartDropdown) return;
        if (cartDropdown.classList.contains('active')) {
          closeCartDropdown();
        } else {
          openCartDropdown();
        }
      });
    });

    if (closeBtn) {
      closeBtn.addEventListener('click', function () {
        closeCartDropdown();
      });
    }

    if (cartDropdown) {
      cartDropdown.addEventListener('click', function (e) {
        e.stopPropagation();
      });
    }

    if (wrapper) {
      wrapper.addEventListener('click', function (e) {
        var removeBtn = e.target.closest('.remove-btn, .ci-delete');
        if (removeBtn) {
          var removeId = removeBtn.getAttribute('data-remove-id');
          if (removeId) SUON.cart.remove(removeId);
          return;
        }

        var qtyBtn = e.target.closest('.qty-btn');
        if (qtyBtn) {
          var id = qtyBtn.getAttribute('data-qty-id');
          var delta = parseInt(qtyBtn.getAttribute('data-qty-delta'), 10);
          if (!id || !Number.isFinite(delta)) return;
          for (var i = 0; i < state.length; i++) {
            if (state[i].id === id) {
              SUON.cart.setQty(id, state[i].qty + delta);
              break;
            }
          }
        }
      });
    }

    document.querySelectorAll('.cf-checkout-btn').forEach(function (btn) {
      btn.addEventListener('click', function (e) {
        e.preventDefault();
        if (getTotalCount() === 0) return;
        SUON.cart.close();
        openCheckoutModal();
      });
    });

    document.addEventListener('click', function (e) {
      if (cartDropdown && cartDropdown.classList.contains('active')) {
        if (!cartDropdown.contains(e.target) && !e.target.closest('.cart-btn')) {
          closeCartDropdown();
        }
      }

      var quickAddBtn = e.target.closest('[data-add-to-cart]');
      if (quickAddBtn) {
        e.preventDefault();
        var pid = quickAddBtn.getAttribute('data-add-to-cart');
        if (pid) SUON.cart.add(pid, 1);
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeCartDropdown();
        var modal = document.getElementById('checkoutModal');
        if (modal && modal.classList.contains('active')) {
          closeCheckoutModal();
        }
      }
    });
  }

  document.addEventListener('suon:langchange', function () {
    renderCart();
    var modal = document.getElementById('checkoutModal');
    if (modal && modal.classList.contains('active')) {
      renderCheckoutSummary();
    }
  });

  document.addEventListener('DOMContentLoaded', function () {
    renderCart();
    bindCartControls();
    setupCheckoutModal();
  });
})(window);
