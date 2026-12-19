(function () {
  'use strict';

  var nav = document.querySelector('[data-gg="nav"]');

  if (!nav) return;

  var menu = nav.querySelector('.gg-menu');
  var menuBtn = nav.querySelector('.gg-menu-btn');
  var menuLabel = nav.querySelector('.gg-menu-btn__t');

  var currencyBox = nav.querySelector('.gg-cy');
  var currencyBtn = nav.querySelector('.gg-cy__btn');
  var currencyList = nav.querySelector('.gg-cy__list');

  // Mobile menu
  if (menu && menuBtn) {

    function openMenu() {
      menu.classList.add('gg-open');
      document.documentElement.classList.add('gg-menu-open');

      menuBtn.setAttribute('aria-expanded', 'true');

      if (menuLabel) {
        menuLabel.textContent = 'Close';
      }
    }

    function closeMenu() {
      menu.classList.remove('gg-open');
      document.documentElement.classList.remove('gg-menu-open');

      menuBtn.setAttribute('aria-expanded', 'false');

      if (menuLabel) {
        menuLabel.textContent = 'Menu';
      }
    }

    menuBtn.addEventListener('click', function () {
      if (menu.classList.contains('gg-open')) {
        closeMenu();
      } else {
        openMenu();
      }
    });

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        closeMenu();
      }
    });

    menu.querySelectorAll('.gg-menu__row').forEach(function (link) {
      link.addEventListener('click', closeMenu);
    });

    window.addEventListener('resize', function () {
      if (window.innerWidth > 760) {
        closeMenu();
      }
    });
  }

  // Currency dropdown
  if (currencyBox && currencyBtn && currencyList) {

    function openCurrency() {
      currencyBox.classList.add('gg-open');
      currencyBtn.setAttribute('aria-expanded', 'true');
    }

    function closeCurrency() {
      currencyBox.classList.remove('gg-open');
      currencyBtn.setAttribute('aria-expanded', 'false');
    }

    currencyBtn.addEventListener('click', function (e) {
      e.stopPropagation();

      if (currencyBox.classList.contains('gg-open')) {
        closeCurrency();
      } else {
        openCurrency();
      }
    });

    currencyList.querySelectorAll('.gg-cy__opt').forEach(function (option) {
      option.addEventListener('click', function () {
        var code = option.getAttribute('data-code');

        setCurrency(code);
        closeCurrency();
      });
    });

    document.addEventListener('click', function (e) {
      if (!currencyBox.contains(e.target)) {
        closeCurrency();
      }
    });
  }

  // Set currency
  function setCurrency(code) {
    var allowed = ['GBP', 'USD', 'EUR'];

    if (allowed.indexOf(code) === -1) return;

    try {
      sessionStorage.setItem('gg-currency', code);
    } catch (e) {}

    nav.querySelectorAll('[data-gg="cy-code"]').forEach(function (el) {
      el.textContent = code;
    });

    nav.querySelectorAll('.gg-cy__opt').forEach(function (option) {
      option.setAttribute(
        'aria-selected',
        option.getAttribute('data-code') === code ? 'true' : 'false'
      );
    });

    nav.querySelectorAll('.gg-menu__cy button').forEach(function (btn) {
      btn.setAttribute(
        'aria-pressed',
        btn.getAttribute('data-code') === code ? 'true' : 'false'
      );
    });

    window.dispatchEvent(new CustomEvent('gg:currency', {
      detail: { currency: code }
    }));
  }

  // Restore saved currency
  try {
    var savedCurrency = sessionStorage.getItem('gg-currency');

    if (savedCurrency) {
      setCurrency(savedCurrency);
    }
  } catch (e) {}

})();