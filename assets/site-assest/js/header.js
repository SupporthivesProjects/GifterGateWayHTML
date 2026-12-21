/*
  GifterGateway header: nav, currency dropdown, cart count, account chip, mobile menu.
  The HTML comes from header.php. This file only wires it up.
  Load it AFTER the main js file (it uses window.gg).
*/
(function () {
  'use strict';

  var gg = window.gg;
  var doc = document, root = doc.documentElement, body = doc.body;
  var navEl = doc.querySelector('[data-gg="nav"]');
  if (!gg || !navEl) return;

  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOBILE = window.matchMedia('(max-width: 760px)');
  function $(sel, scope) { return (scope || navEl).querySelector(sel); }
  function $$(sel, scope) { return [].slice.call((scope || navEl).querySelectorAll(sel)); }

  var menuEl = $('.gg-menu');
  var cyEl = $('.gg-cy');

  if (navEl.hasAttribute('data-hold')) navEl.classList.add('gg-nav--held');

  /* ---------- Current page highlight ---------- */
  function pageName(url) {
    return url.split(/[?#]/)[0].split('/').pop().replace(/\.(php|html)$/i, '');
  }
  var current = body.hasAttribute('data-nav') ? body.getAttribute('data-nav')
    : (body.getAttribute('data-page') || pageName(location.pathname));
  if (current === 'gift-card' || current === 'gift-cards') current = 'store';

  $$('.gg-nav__link, .gg-menu__row').forEach(function (a) {
    if (pageName(a.getAttribute('href')) === current) a.setAttribute('aria-current', 'page');
  });

  // reduced motion: plain text in place of the rolling letters
  if (RM) {
    $$('.gg-nav__link').forEach(function (a) {
      a.firstElementChild.textContent = a.getAttribute('aria-label');
    });
  }

  /* ---------- Paint: cart count, account, currency ---------- */
  function paint(bump) {
    var state = gg.state();
    var n = state.cart.length;

    $$('[data-gg="cart-count"]').forEach(function (el) {
      el.textContent = String(n);
      el.setAttribute('aria-label', 'Cart, ' + n);
      if (bump && !RM) { el.classList.remove('gg-bump'); void el.offsetWidth; el.classList.add('gg-bump'); }
    });

    var label = state.auth ? 'Account' : 'Log in';
    var href = state.auth ? 'account.php' : 'login.php';
    var chip = $('[data-gg="account-chip"]');
    chip.textContent = label;
    chip.setAttribute('href', href);
    var menuAcct = $('[data-gg="menu-account"]');
    gg.btn.label(menuAcct, label);
    menuAcct.setAttribute('href', href);

    $('[data-gg="cy-code"]').textContent = state.currency;
    $('.gg-cy__btn').setAttribute('aria-label', 'Currency, ' + state.currency);
    $$('.gg-cy__opt').forEach(function (li) {
      li.setAttribute('aria-selected', String(li.getAttribute('data-code') === state.currency));
    });
    $$('.gg-menu__cy button').forEach(function (b) {
      b.setAttribute('aria-pressed', String(b.getAttribute('data-code') === state.currency));
    });
  }

  /* ---------- Currency dropdown ---------- */
  var btnCy = $('.gg-cy__btn'), list = $('.gg-cy__list'), opts = $$('.gg-cy__opt'), active = 0;
  opts.forEach(function (o) { o.id = 'gg-cy-' + o.getAttribute('data-code'); });

  function setActive(i) {
    active = (i + opts.length) % opts.length;
    opts.forEach(function (o, k) { o.classList.toggle('gg-act', k === active); });
    list.setAttribute('aria-activedescendant', opts[active].id);
  }
  function openCy() {
    if (cyEl.classList.contains('gg-open')) return;
    cyEl.classList.add('gg-open');
    btnCy.setAttribute('aria-expanded', 'true');
    var code = gg.currency();
    setActive(Math.max(0, opts.findIndex(function (o) { return o.getAttribute('data-code') === code; })));
    list.focus({ preventScroll: true });
  }
  function closeCy(refocus) {
    if (!cyEl.classList.contains('gg-open')) return;
    cyEl.classList.remove('gg-open');
    btnCy.setAttribute('aria-expanded', 'false');
    if (refocus) btnCy.focus({ preventScroll: true });
  }
  function pick(i) { gg.currency(opts[i].getAttribute('data-code')); closeCy(true); }

  btnCy.addEventListener('click', function (e) {
    e.stopPropagation();
    if (cyEl.classList.contains('gg-open')) closeCy(); else openCy();
  });
  btnCy.addEventListener('keydown', function (e) {
    if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); openCy(); }
  });
  opts.forEach(function (o, i) {
    o.addEventListener('click', function (e) { e.stopPropagation(); pick(i); });
    o.addEventListener('pointermove', function () { setActive(i); });
  });
  list.addEventListener('keydown', function (e) {
    var k = e.key;
    if (k === 'ArrowDown') setActive(active + 1);
    else if (k === 'ArrowUp') setActive(active - 1);
    else if (k === 'Home') setActive(0);
    else if (k === 'End') setActive(opts.length - 1);
    else if (k === 'Enter' || k === ' ') pick(active);
    else if (k === 'Escape') closeCy(true);
    else if (k === 'Tab') { closeCy(false); return; }
    else return;
    e.preventDefault();
    e.stopPropagation();
  });
  doc.addEventListener('click', function (e) { if (!cyEl.contains(e.target)) closeCy(false); });

  /* ---------- Mobile menu ---------- */
  var btnMenu = $('.gg-menu-btn'), menuText = $('.gg-menu-btn__t');
  var menuLayer = { trap: navEl, close: closeMenu };

  function openMenu() {
    if (menuEl.classList.contains('gg-open')) return;
    menuEl.classList.add('gg-open');
    root.classList.add('gg-menu-open');
    btnMenu.setAttribute('aria-expanded', 'true');
    menuText.textContent = 'Close';
    gg.layer.push(menuLayer);
    menuEl.focus({ preventScroll: true });
  }
  function closeMenu() {
    if (!menuEl.classList.contains('gg-open')) return;
    menuEl.classList.remove('gg-open');
    root.classList.remove('gg-menu-open');
    btnMenu.setAttribute('aria-expanded', 'false');
    menuText.textContent = 'Menu';
    gg.layer.pop(menuLayer);
    btnMenu.focus({ preventScroll: true });
  }
  btnMenu.addEventListener('click', function () {
    if (menuEl.classList.contains('gg-open')) closeMenu(); else openMenu();
  });
  $$('.gg-menu__cy button').forEach(function (b) {
    b.addEventListener('click', function () { gg.currency(b.getAttribute('data-code')); });
  });
  MOBILE.addEventListener('change', function (e) { if (!e.matches) closeMenu(); });

  /* ---------- Events from the main js ---------- */
  window.addEventListener('gg:cart', function (e) { paint(e.detail && e.detail.bump); });
  window.addEventListener('gg:currency', function () { paint(); });
  window.addEventListener('gg:auth', function () { paint(); });
  window.addEventListener('gg:samepage', closeMenu);

  /* ---------- Public ---------- */
  gg.nav = {
    hold: function () { navEl.classList.add('gg-nav--held'); },
    reveal: function () { void navEl.offsetWidth; navEl.classList.remove('gg-nav--held'); },
    refresh: paint
  };
  gg.register('menu', openMenu);
  gg.register('currency', openCy);

  paint();
})();