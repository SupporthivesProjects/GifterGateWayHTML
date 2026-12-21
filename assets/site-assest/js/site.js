/*
  GifterGateway shared behaviour. The version is VERSION below.
  Plain JavaScript, no libraries. Everything public lives on window.gg
  (see Console in README.md). Every class it adds or reads is prefixed gg so it can run
  beside the homepage's own script.
*/
(function () {
  'use strict';

  var VERSION = '2.1';
  var doc = document;
  var root = doc.documentElement;
  var body = doc.body;
  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var MOBILE = window.matchMedia('(max-width: 760px)');
  var FINE = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
  var KIT_PAGE = body.classList.contains('gg-page');
  // cookie banner and tray: on every kit page unless data-cookie="off"; a page without gg-page opts in with data-cookie="on" or "manual"
  var COOKIE_MODE = body.getAttribute('data-cookie') || '';
  var COOKIE_UI = KIT_PAGE ? COOKIE_MODE !== 'off' : (COOKIE_MODE === 'on' || COOKIE_MODE === 'manual');

  root.classList.add('gg-js');

  /* ------------------------------------------------------------------ */
  /* Small helpers                                                       */
  /* ------------------------------------------------------------------ */
  function $(sel, scope) { return (scope || doc).querySelector(sel); }
  function $$(sel, scope) { return [].slice.call((scope || doc).querySelectorAll(sel)); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function clone(o) { return o == null ? o : JSON.parse(JSON.stringify(o)); }
  function clamp(v, a, b) { return Math.max(a, Math.min(b, v)); }
  function emit(name, detail) { window.dispatchEvent(new CustomEvent(name, { detail: detail })); }
  function round2(n) { return Math.round(n * 100) / 100; }
  function closest(el, sel) { return el && el.closest ? el.closest(sel) : null; }

  /* ------------------------------------------------------------------ */
  /* Storage: sessionStorage with a memory fallback                      */
  /* ------------------------------------------------------------------ */
  var memory = {};
  function readKey(key) {
    try {
      var raw = sessionStorage.getItem(key);
      if (raw != null) return JSON.parse(raw);
    } catch (e) { /* storage blocked: fall back to memory */ }
    return key in memory ? clone(memory[key]) : null;
  }
  function writeKey(key, value) {
    memory[key] = clone(value);
    try { sessionStorage.setItem(key, JSON.stringify(value)); } catch (e) { /* memory only */ }
  }

  var STATE_KEY = 'gg-state';
  var CONSENT_KEY = 'ggConsent';

  /* State carried in the address between pages: #ggs=<json> (other hash parts are kept) */
  function readCarry() {
    var hash = location.hash.slice(1);
    if (hash.indexOf('ggs=') < 0) return;
    var keep = [], found = null;
    hash.split('&').forEach(function (part) {
      if (part.indexOf('ggs=') === 0) found = part.slice(4);
      else if (part) keep.push(part);
    });
    try {
      var carried = JSON.parse(decodeURIComponent(found));
      if (carried && carried.s) writeKey(STATE_KEY, carried.s);
      if (carried && carried.c) writeKey(CONSENT_KEY, shapeConsent(carried.c));
    } catch (e) { /* ignore a damaged carry */ }
    var clean = location.pathname + location.search + (keep.length ? '#' + keep.join('&') : '');
    try { history.replaceState(history.state, '', clean); } catch (e) { /* refused on some file: setups, harmless */ }
  }
  readCarry();
  // safety net: a carry that lands on this page by a hash change is read and wiped too, so it never stays in the address
  window.addEventListener('hashchange', function () { if (location.hash.indexOf('ggs=') > -1) readCarry(); });

  /* ------------------------------------------------------------------ */
  /* Demo data (job money model)                                         */
  /* ------------------------------------------------------------------ */
  var MESSAGE = 'For all the lifts to the station. Treat yourself.';
  var DEMO_CART = [
    { id: 'c-amazon-80', brand: 'amazon', name: 'Amazon', value: 80, pay: 72.80, currency: 'USD', gift: true,
      to: { name: 'Maya Collins', email: 'maya@example.com', message: MESSAGE } },
    { id: 'c-adidas-75', brand: 'adidas', name: 'Adidas', value: 75, pay: 62.25, currency: 'GBP', gift: false, to: null }
  ];
  var DATA = {
    customer: { name: 'John Smith', first: 'John', last: 'Smith', email: 'john@example.com', phone: '+44 7700 900123', dob: '12 / 05 / 1990',
      address: '27 Cedar Road', city: 'Bath', postcode: 'BA1 2LP', country: 'United Kingdom' },
    company: { name: 'GifterGateway', address: '14 Birch Lane, Bristol, BS1 4DJ, United Kingdom', phone: '+44 117 496 0123', email: 'hello@giftergateway.com' },
    recipient: { name: 'Maya Collins', email: 'maya@example.com', message: MESSAGE },
    code: { code: 'PICKUP10', amount: 10, currency: 'USD' },
    order: { id: 'GG20517', date: '13 Dec 2026', items: clone(DEMO_CART), value: 138.20, save: 18.44, subtotal: 119.76, discount: 7.90, total: 111.86, currency: 'GBP', receipt: 'ready' },
    orders: [
      { id: 'GG20517', date: '13 Dec 2026', brand: 'amazon', items: clone(DEMO_CART), value: 138.20, paid: 111.86, currency: 'GBP', receipt: 'ready' },
      { id: 'GG20509', brand: 'starbucks', items: [{ brand: 'starbucks', name: 'Starbucks', value: 25, pay: 23.25, currency: 'USD', gift: false }], value: 25, paid: 23.25, currency: 'USD', receipt: 'pending' },
      { id: 'GG20462', brand: 'pandora', items: [{ brand: 'pandora', name: 'Pandora', value: 50, pay: 41.00, currency: 'USD', gift: false }], value: 50, paid: 41.00, currency: 'USD', receipt: 'ready' }
    ],
    orderTotals: { value: 197.45, paid: 162.62, save: 34.83, currency: 'GBP' },
    sellRequests: [
      { id: 'SR2071', brand: 'apple', name: 'Apple', value: 100, asked: 80, currency: 'EUR', status: 'pending' },
      { id: 'SR2064', brand: 'hm', name: 'H&M', value: 25, asked: 20, currency: 'GBP', status: 'accepted' },
      { id: 'SR2059', brand: 'argos', name: 'Argos', value: 20, asked: 17, currency: 'EUR', status: 'declined' }
    ]
  };

  /* ------------------------------------------------------------------ */
  /* State: { auth, currency, cart, paid }                               */
  /* ------------------------------------------------------------------ */
  function freshState() { return { auth: false, currency: 'GBP', cart: clone(DEMO_CART), paid: false }; }
  var state = readKey(STATE_KEY);
  if (!state || typeof state !== 'object') state = freshState();
  if (typeof state.auth !== 'boolean') state.auth = !!state.auth;
  if (['GBP', 'USD', 'EUR'].indexOf(state.currency) < 0) state.currency = 'GBP';
  if (!Array.isArray(state.cart)) state.cart = clone(DEMO_CART);
  if (typeof state.paid !== 'boolean') state.paid = false;
  function save() { writeKey(STATE_KEY, state); }
  save();

  /* ------------------------------------------------------------------ */
  /* Money and currency                                                  */
  /* A card is fixed in value and in currency: a £75 card is a £75 card  */
  /* whatever the nav says. The nav currency is what the visitor pays    */
  /* in, so prices, savings, the code and every total convert to it. A   */
  /* saving is the converted value less the converted price.             */
  /* Demo rates, fixed: 1 USD = 0.92 EUR = 0.79 GBP = 1.54 AUD = 1.38 CAD */
  /* ------------------------------------------------------------------ */
  var RATES = { USD: 1, EUR: 0.92, GBP: 0.79, AUD: 1.54, CAD: 1.38 };
  var SYMBOL = { USD: '$', EUR: '€', GBP: '£', AUD: 'A$', CAD: 'C$' };
  // what a visitor can pay in; cards are also issued in AUD and CAD
  var CURRENCIES = [
    { code: 'GBP', name: 'Pound sterling', symbol: '£' },
    { code: 'USD', name: 'US dollar', symbol: '$' },
    { code: 'EUR', name: 'Euro', symbol: '€' }
  ];

  function money(amount, currency, opts) {
    var n = Number(amount) || 0;
    var sym = SYMBOL[currency || 'USD'] || '';
    if (opts && opts.whole && Math.round(n * 100) % 100 === 0) return sym + String(Math.round(n)).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
    return sym + n.toFixed(2).replace(/\B(?=(\d{3})+(?!\d))/g, ',');
  }
  // an amount in a card's own currency, in the currency paid in (or in the one asked for)
  function convert(amount, currency, to) {
    currency = RATES[currency] ? currency : 'USD';
    var shown = to || state.currency;
    if (currency === shown) return Number(amount);
    return round2(Number(amount) * RATES[shown] / RATES[currency]);
  }
  function price(amount, currency) {
    return { amount: convert(amount, currency), currency: state.currency };
  }
  function priceText(amount, currency, opts) {
    var p = price(amount, currency);
    return money(p.amount, p.currency, opts);
  }
  // the saving on a card: its converted value less its converted price
  function saving(value, pay, currency) { return round2(convert(value, currency) - convert(pay, currency)); }
  function saveText(value, pay, currency) { return money(saving(value, pay, currency), state.currency); }
  // a face value names the card, so it stays in the currency the card is issued in
  function faceText(value, currency) { return money(value, currency, { whole: true }); }
  function paintPrices(scope) {
    $$('[data-price]', scope).forEach(function (el) {
      var cur = el.getAttribute('data-currency') || 'USD';
      var amount = parseFloat(el.getAttribute('data-price'));
      var less = el.getAttribute('data-less');
      amount = less != null ? saving(amount, parseFloat(less), cur) : convert(amount, cur);
      el.textContent = money(amount, state.currency, { whole: el.getAttribute('data-format') === 'whole' });
    });
  }
  function currency(code) {
    if (code === undefined) return state.currency;
    code = String(code).toUpperCase();
    if (!CURRENCIES.some(function (c) { return c.code === code; })) return state.currency;
    if (code !== state.currency) {
      state.currency = code;
      save();
      paintPrices();
      paintNav();
      emit('gg:currency', { currency: code });
    }
    return code;
  }

  /* ------------------------------------------------------------------ */
  /* Cart                                                                */
  /* ------------------------------------------------------------------ */
  function catalogueItem(brandId, value, currency) {
    return window.GG && window.GG.catalogue ? window.GG.catalogue.item(brandId, value, currency) : null;
  }
  var cart = {
    list: function () { return clone(state.cart); },
    count: function () { return state.cart.length; },
    // record: { brand, value, currency?, pay?, gift, to: { name, email, message } }
    add: function (record) {
      var rec = Object.assign({}, record);
      var b = window.GG ? window.GG.brand(rec.brand) : null;
      if (b) { rec.brand = b.id; rec.name = rec.name || b.n; rec.currency = rec.currency || b.cur; }
      var it = catalogueItem(rec.brand, rec.value, rec.currency);
      if (rec.pay == null && it) rec.pay = it.pay;
      rec.value = Number(rec.value);
      rec.pay = Number(rec.pay);
      rec.currency = rec.currency || 'USD';
      rec.gift = !!rec.gift;
      rec.to = rec.gift ? (rec.to || null) : null;
      if (!rec.id) rec.id = 'c-' + rec.brand + '-' + Date.now().toString(36);
      state.cart.push(rec);
      state.paid = false;
      save();
      cartChanged(true);
      return clone(rec);
    },
    // change a card already in the cart, in place: update(id, { value, pay, currency, gift, to })
    update: function (id, changes) {
      var at = state.cart.map(function (r) { return r.id; }).indexOf(id);
      if (at < 0) return null;
      var rec = Object.assign({}, state.cart[at], changes, { id: id });
      rec.to = rec.gift ? (rec.to || null) : null;
      state.cart[at] = rec;
      save();
      cartChanged(false);
      return clone(rec);
    },
    remove: function (id) {
      state.cart = state.cart.filter(function (r) { return r.id !== id; });
      save();
      cartChanged(false);
    },
    clear: function () { state.cart = []; save(); cartChanged(false); },
    // a record from the catalogue: gg.cart.make('amazon', 80, { gift: true, to: {...} })
    make: function (brandId, value, extra) {
      var b = window.GG ? window.GG.brand(brandId) : null;
      var it = catalogueItem(brandId, value, extra && extra.currency);
      return Object.assign({ brand: b ? b.id : brandId, name: b ? b.n : brandId, value: Number(value), pay: it ? it.pay : Number(value), currency: b ? b.cur : 'USD', gift: false, to: null }, extra || {});
    },
    // discount code check: only PICKUP10 works in the demo ($10.00 off, converted to the display currency)
    code: function (code) {
      var ok = String(code || '').trim().toUpperCase() === DATA.code.code;
      return { ok: ok, code: ok ? DATA.code.code : null, amount: ok ? convert(DATA.code.amount, DATA.code.currency) : 0 };
    },
    // totals(code?): { currency, count, value, pay, save, subtotal, discount, total }, all in the display
    // currency and summed from the converted figures each row shows, so the rows and the totals agree
    totals: function (code) {
      var list = state.cart;
      var value = 0, pay = 0;
      list.forEach(function (r) {
        value += convert(r.value, r.currency);
        pay += convert(r.pay, r.currency);
      });
      value = round2(value);
      pay = round2(pay);
      var d = code ? cart.code(code) : { ok: false, amount: 0 };
      var discount = d.ok && list.length ? d.amount : 0;
      return { currency: state.currency, count: list.length, value: value, pay: pay, save: round2(value - pay), subtotal: pay, discount: discount, code: d.ok ? d.code : null, total: round2(Math.max(0, pay - discount)) };
    },
    // the checkout hand off: a snapshot of what checkout showed, kept in the state so it travels to the result page
    // handoff(snapshot) stores it, handoff() reads it, handoff(null) clears it
    handoff: function (snap) {
      if (arguments.length) { state.handoff = snap ? clone(snap) : null; save(); return null; }
      return state.handoff ? clone(state.handoff) : null;
    },
    // payment complete: the cart empties, and the paid order is kept as it was paid, in its currency, for order history
    complete: function () {
      if (state.handoff && state.handoff.order) state.order = clone(state.handoff.order);
      state.cart = []; state.paid = true; state.handoff = null; save(); cartChanged(false);
    },
    // the last paid order as order history shows it, or null before any payment
    order: function () { return state.order ? clone(state.order) : null; }
  };
  function cartChanged(bump) {
    paintNav(bump);
    emit('gg:cart', { count: state.cart.length });
  }

  /* ------------------------------------------------------------------ */
  /* Navigation between pages, carrying state in the address             */
  /* ------------------------------------------------------------------ */
  // a page of this site: store.php as the files are written, or /store and / as a host with short addresses writes them
  var INTERNAL = /^(?![a-z][a-z0-9+.\-]*:|\/\/|#)(?:[^?#]*\.php|\/[\w\-]*)(?:[?#].*)?$/i;
  // /store and /store.php are the same page, and so are / and /index.php
  function pagePath(path) { return path.replace(/\.php$/i, '').replace(/\/index$/i, '/'); }
  // a link to the page already open (with or without a hash) needs no carry: the state is already here
  function samePage(url) {
    try {
      var u = new URL(url, location.href);
      return u.protocol === location.protocol && u.host === location.host && pagePath(u.pathname) === pagePath(location.pathname) && u.search === location.search;
    } catch (e) { return false; }
  }
  function withCarry(url) {
    if (!INTERNAL.test(url) || samePage(url)) return url;
    var i = url.indexOf('#');
    var base = i < 0 ? url : url.slice(0, i);
    var hash = i < 0 ? '' : url.slice(i + 1);
    var carry = 'ggs=' + encodeURIComponent(JSON.stringify({ s: state, c: readConsent() }));
    return base + '#' + (hash ? hash + '&' : '') + carry;
  }
  function go(url) { leave(withCarry(url)); }

  /* Page change: the page fades to warm white while the G mark fades in (0.35s), the mark holds (0.2s),
     then the next page loads and fades in under it (0.45s, drawn by site.css from the first paint).
     Reduced motion goes straight there. */
  var PC_OUT = 350, PC_HOLD = 200, leaving = null;
  function leave(url) {
    if (RM || leaving) { if (!leaving) location.href = url; return; }
    leaving = doc.createElement('div');
    leaving.className = 'gg-pc';
    leaving.setAttribute('aria-hidden', 'true');
    leaving.innerHTML = '<span class="gg-pc__mark"></span>';
    body.appendChild(leaving);
    leaving.getBoundingClientRect();
    leaving.classList.add('gg-on');
    setTimeout(function () { location.href = url; }, PC_OUT + PC_HOLD);
  }
  // back and forward: a page restored from the back forward cache drops the cover it left with
  window.addEventListener('pageshow', function (e) {
    if (!e.persisted || !leaving) return;
    var el = leaving;
    leaving = null;
    el.classList.remove('gg-on');
    setTimeout(function () { if (el.parentNode) el.parentNode.removeChild(el); }, 500);
  });
  if (KIT_PAGE) root.classList.add(RM ? 'gg-pc-none' : 'gg-pc-in');
  function nextUrl(fallback) {
    var m = /[?&]next=([^&#]+)/.exec(location.search);
    var next = m ? decodeURIComponent(m[1]) : '';
    next = next.replace(/^([\w\-]+)(?=[?#]|$)/, '$1.php'); // the guard sends "checkout" from /checkout
    return /^[\w.\-]+\.php(?:[?#][^\s]*)?$/.test(next) ? next : (fallback || 'account.php');
  }
  doc.addEventListener('click', function (e) {
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    var a = closest(e.target, 'a[href]');
    if (!a || (a.target && a.target !== '_self') || a.hasAttribute('download')) return;
    var href = a.getAttribute('href');
    if (href.charAt(0) === '#') {
      var target = href.length > 1 ? doc.getElementById(href.slice(1)) : null;
      if (target) { e.preventDefault(); scrollToEl(target); try { history.replaceState(history.state, '', href); } catch (err) { /* ignore */ } }
      return;
    }
    if (!INTERNAL.test(href)) return;
    e.preventDefault();
    if (samePage(href)) { samePageLink(href); return; }
    go(href);
  });
  // same page: scroll to the hash target (or the top), keep the address clean, let page scripts hear the hash change
  function samePageLink(href) {
    if (typeof menuLayer !== 'undefined' && menuLayer && menuLayer.close) menuLayer.close();
    var i = href.indexOf('#');
    var hash = i < 0 ? '' : href.slice(i + 1);
    var target = hash ? doc.getElementById(hash.split('&')[0]) : null;
    if (hash) {
      var before = location.href;
      try { history.replaceState(history.state, '', location.pathname + location.search + '#' + hash); } catch (err) { /* ignore */ }
      if (target) scrollToEl(target);
      if (location.href !== before) {
        var ev;
        try { ev = new HashChangeEvent('hashchange', { oldURL: before, newURL: location.href }); } catch (err) { ev = doc.createEvent('Event'); ev.initEvent('hashchange', false, false); }
        window.dispatchEvent(ev);
      }
    } else if (scrollTarget) {
      scrollTarget(0);
    } else {
      window.scrollTo({ top: 0, behavior: RM ? 'auto' : 'smooth' });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Auth                                                                */
  /* ------------------------------------------------------------------ */
  var PAGE = body.getAttribute('data-page') || '';
  var AUTH = body.getAttribute('data-auth') || 'any';
  if (AUTH === 'required' && !state.auth) {
    var file = location.pathname.split('/').pop() || 'index.php';
    body.style.visibility = 'hidden';
    location.replace(withCarry('login.php?next=' + encodeURIComponent(file + location.search + location.hash)));
  }
  // log in and sign up are for guests: a signed in visitor goes on to where they were heading, or to their account
  if (AUTH === 'guest' && state.auth) {
    body.style.visibility = 'hidden';
    location.replace(withCarry(nextUrl('account.php')));
  }
  function signIn(next) {
    state.auth = true;
    save();
    paintNav();
    emit('gg:auth', { auth: true });
    if (next === true) go(nextUrl('account.php'));
    else if (typeof next === 'string') go(next);
  }
  function signOut(url) {
    state.auth = false;
    save();
    paintNav();
    emit('gg:auth', { auth: false });
    if (url !== false) go(url || 'index.php');
  }

  /* ------------------------------------------------------------------ */
  /* Layers: scroll lock, Escape and the focus trap                      */
  /* ------------------------------------------------------------------ */
  var layers = [];
  var FOCUSABLE = 'a[href], button:not([disabled]), input:not([disabled]):not([type="hidden"]), select:not([disabled]), textarea:not([disabled]), [tabindex]:not([tabindex="-1"])';
  function pushLayer(layer) {
    layers.push(layer);
    root.classList.add('gg-lock');
  }
  function popLayer(layer) {
    layers = layers.filter(function (l) { return l !== layer; });
    if (!layers.some(function (l) { return l.lock !== false; })) root.classList.remove('gg-lock');
  }
  function visible(el) { return !!(el.offsetWidth || el.offsetHeight || el.getClientRects().length); }
  doc.addEventListener('keydown', function (e) {
    var top = layers[layers.length - 1];
    if (!top) return;
    if (e.key === 'Escape') { e.preventDefault(); top.close(); return; }
    if (e.key !== 'Tab') return;
    var items = $$(FOCUSABLE, top.trap).filter(visible);
    if (!items.length) { e.preventDefault(); return; }
    var first = items[0], last = items[items.length - 1];
    if (!top.trap.contains(doc.activeElement)) { e.preventDefault(); first.focus(); }
    else if (e.shiftKey && doc.activeElement === first) { e.preventDefault(); last.focus(); }
    else if (!e.shiftKey && doc.activeElement === last) { e.preventDefault(); first.focus(); }
  });

  /* ------------------------------------------------------------------ */
  /* Icons and the logo                                                  */
  /* ------------------------------------------------------------------ */
  var LOGO = '<svg class="gg-logo__svg" aria-hidden="true" focusable="false" viewBox="0 0 326 64" fill="none" xmlns="http://www.w3.org/2000/svg"><path d="M55.7498 46.84C52.5275 51.9957 47.7145 55.9625 42.0383 58.141C36.3621 60.3194 30.131 60.5911 24.2867 58.915C18.4424 57.2388 13.3025 53.706 9.64366 48.8503C5.98481 43.9946 4.00586 38.0799 4.00586 32C4.00586 25.9201 5.98481 20.0054 9.64366 15.1497C13.3025 10.294 18.4424 6.76116 24.2867 5.08504C30.131 3.40891 36.3621 3.6806 42.0383 5.85903C47.7145 8.03746 52.5275 12.0043 55.7498 17.16" stroke-width="7" stroke-linecap="round" stroke="currentColor"/><path d="M60.5 28.5H37.5C35.567 28.5 34 30.067 34 32C34 33.933 35.567 35.5 37.5 35.5H60.5C62.433 35.5 64 33.933 64 32C64 30.067 62.433 28.5 60.5 28.5Z" fill="#FF6A3D"/><path d="M91.3223 43.2998C88.3906 43.2998 85.9352 42.7122 83.9561 41.5371C81.9893 40.362 80.5049 38.7415 79.5029 36.6758C78.501 34.5977 78 32.2165 78 29.5322C78 26.7985 78.501 24.3926 79.5029 22.3145C80.5049 20.2363 81.9521 18.6097 83.8447 17.4346C85.7497 16.2471 88.0381 15.6533 90.71 15.6533C92.516 15.6533 94.1797 15.9564 95.7012 16.5625C97.235 17.1562 98.54 18.0592 99.6162 19.2715C100.692 20.4714 101.453 21.999 101.898 23.8545L97.668 24.8379C97.2598 22.8092 96.431 21.3249 95.1816 20.3848C93.9447 19.4447 92.4541 18.9746 90.71 18.9746C88.9411 18.9746 87.4258 19.4199 86.1641 20.3105C84.9023 21.2012 83.9375 22.4505 83.2695 24.0586C82.6016 25.6543 82.2676 27.5283 82.2676 29.6807C82.2676 31.5856 82.5583 33.3174 83.1396 34.876C83.7334 36.4346 84.6735 37.6777 85.96 38.6055C87.2588 39.5208 88.9782 39.9785 91.1182 39.9785C92.3799 39.9785 93.6354 39.7868 94.8848 39.4033C96.1341 39.0075 97.2103 38.2591 98.1133 37.1582V31.1465L99.375 32.2412H89.4854V28.9199H101.861V38.5869C100.872 39.9352 99.7461 40.9495 98.4844 41.6299C97.235 42.2979 95.9795 42.7432 94.7178 42.9658C93.4684 43.1885 92.3366 43.2998 91.3223 43.2998Z" fill="currentColor"/><path d="M106.167 42.8359V22.7969H109.933V42.8359H106.167ZM108.059 19.6982C107.231 19.6982 106.538 19.4261 105.981 18.8818C105.437 18.3252 105.165 17.6387 105.165 16.8223C105.165 15.9811 105.437 15.2884 105.981 14.7441C106.538 14.1999 107.231 13.9277 108.059 13.9277C108.888 13.9277 109.575 14.1999 110.119 14.7441C110.676 15.2884 110.954 15.9811 110.954 16.8223C110.954 17.6387 110.676 18.3252 110.119 18.8818C109.575 19.4261 108.888 19.6982 108.059 19.6982Z" fill="currentColor"/><path d="M116.261 42.8359V19.3457C116.261 17.7995 116.632 16.6924 117.375 16.0244C118.117 15.3441 119.348 15.0039 121.067 15.0039H123.961V17.9912H121.048C120.677 17.9912 120.411 18.0716 120.251 18.2324C120.102 18.3932 120.028 18.6592 120.028 19.0303V42.8359H116.261ZM113.367 25.7842V22.7969H124.333V25.7842H113.367Z" fill="currentColor"/><path d="M132.423 42.8359C131.434 42.8359 130.617 42.5452 129.974 41.9639C129.331 41.3825 129.009 40.6156 129.009 39.6631V25.7842H125.873V22.7969H129.009V18.6777L132.776 17.8242V22.7969H136.672V25.7842H132.776V38.8281C132.776 39.2363 132.831 39.5085 132.943 39.6445C133.066 39.7806 133.32 39.8486 133.703 39.8486H136.765V42.8359H132.423Z" fill="currentColor"/><path d="M148.047 43.2998C146.117 43.2998 144.435 42.873 143 42.0195C141.565 41.1536 140.446 39.9414 139.642 38.3828C138.85 36.8118 138.454 34.9564 138.454 32.8164C138.454 30.6764 138.85 28.8271 139.642 27.2686C140.433 25.6976 141.54 24.4854 142.963 23.6318C144.385 22.766 146.043 22.333 147.936 22.333C149.012 22.333 150.094 22.5062 151.183 22.8525C152.271 23.1865 153.267 23.7741 154.17 24.6152C155.073 25.4564 155.797 26.613 156.341 28.085C156.885 29.5446 157.157 31.4001 157.157 33.6514H140.885V30.9609H153.855L153.038 32.0742C152.976 30.4414 152.704 29.1302 152.222 28.1406C151.752 27.1387 151.133 26.415 150.366 25.9697C149.612 25.512 148.777 25.2832 147.861 25.2832C146.736 25.2832 145.771 25.5863 144.967 26.1924C144.175 26.7861 143.569 27.6458 143.148 28.7715C142.728 29.8971 142.518 31.2578 142.518 32.8535C142.518 35.2038 142.988 37.0345 143.928 38.3457C144.88 39.6445 146.247 40.2939 148.028 40.2939C149.29 40.2939 150.354 39.9785 151.22 39.3477C152.086 38.7044 152.729 37.7705 153.149 36.5459L156.731 37.6406C156.248 38.8652 155.586 39.8981 154.745 40.7393C153.904 41.5804 152.914 42.2174 151.776 42.6504C150.638 43.0833 149.395 43.2998 148.047 43.2998Z" fill="currentColor"/><path d="M160.925 42.8359V22.7969H164.506V27.1201L164.376 26.6006C164.982 25.1904 165.873 24.1266 167.048 23.4092C168.235 22.6917 169.46 22.333 170.721 22.333C171.08 22.333 171.439 22.3639 171.798 22.4258C172.156 22.4876 172.497 22.5928 172.818 22.7412L172.391 26.1738C171.686 25.9512 170.987 25.8398 170.295 25.8398C169.825 25.8398 169.268 25.9326 168.625 26.1182C167.994 26.2913 167.382 26.6315 166.788 27.1387C166.194 27.6458 165.693 28.3942 165.285 29.3838C164.889 30.361 164.691 31.6475 164.691 33.2432V42.8359H160.925Z" fill="currentColor"/><path d="M187.7 43.2998C184.768 43.2998 182.313 42.7122 180.334 41.5371C178.367 40.362 176.882 38.7415 175.88 36.6758C174.878 34.5977 174.378 32.2165 174.378 29.5322C174.378 26.7985 174.878 24.3926 175.88 22.3145C176.882 20.2363 178.33 18.6097 180.222 17.4346C182.127 16.2471 184.416 15.6533 187.087 15.6533C188.893 15.6533 190.557 15.9564 192.079 16.5625C193.613 17.1562 194.918 18.0592 195.994 19.2715C197.07 20.4714 197.831 21.999 198.276 23.8545L194.045 24.8379C193.637 22.8092 192.808 21.3249 191.559 20.3848C190.322 19.4447 188.832 18.9746 187.087 18.9746C185.319 18.9746 183.803 19.4199 182.542 20.3105C181.28 21.2012 180.315 22.4505 179.647 24.0586C178.979 25.6543 178.645 27.5283 178.645 29.6807C178.645 31.5856 178.936 33.3174 179.517 34.876C180.111 36.4346 181.051 37.6777 182.337 38.6055C183.636 39.5208 185.356 39.9785 187.496 39.9785C188.757 39.9785 190.013 39.7868 191.262 39.4033C192.512 39.0075 193.588 38.2591 194.491 37.1582V31.1465L195.753 32.2412H185.863V28.9199H198.239V38.5869C197.249 39.9352 196.124 40.9495 194.862 41.6299C193.613 42.2979 192.357 42.7432 191.095 42.9658C189.846 43.1885 188.714 43.2998 187.7 43.2998Z" fill="currentColor"/><path d="M208.111 43.2812C206.787 43.2812 205.618 43.0339 204.604 42.5391C203.602 42.0443 202.816 41.3516 202.247 40.4609C201.691 39.5703 201.412 38.5374 201.412 37.3623C201.412 36.0882 201.784 34.9502 202.526 33.9482C203.268 32.9339 204.387 32.1361 205.884 31.5547C207.393 30.9609 209.292 30.6641 211.58 30.6641H214.79L214.456 31.0352V29.9219C214.456 28.4004 214.153 27.2376 213.547 26.4336C212.953 25.6296 211.958 25.2275 210.56 25.2275C209.224 25.2275 208.197 25.5739 207.48 26.2666C206.775 26.9469 206.391 27.8809 206.329 29.0684L202.247 28.2148C202.383 27.1387 202.81 26.1553 203.528 25.2646C204.245 24.374 205.216 23.6628 206.441 23.1309C207.678 22.599 209.131 22.333 210.801 22.333C212.459 22.333 213.826 22.6361 214.902 23.2422C215.978 23.8359 216.776 24.7266 217.295 25.9141C217.827 27.0892 218.093 28.555 218.093 30.3115V38.8281C218.093 39.2363 218.149 39.5085 218.26 39.6445C218.384 39.7806 218.637 39.8486 219.021 39.8486H220.097V42.8359H217.926C216.924 42.8359 216.114 42.5452 215.495 41.9639C214.877 41.3825 214.568 40.6156 214.568 39.6631V38.3828L215.161 38.4756C214.976 39.0075 214.704 39.5518 214.345 40.1084C213.999 40.665 213.541 41.1846 212.972 41.667C212.415 42.1494 211.735 42.5391 210.931 42.8359C210.127 43.1328 209.187 43.2812 208.111 43.2812ZM209.057 40.3682C210.034 40.3682 210.931 40.1331 211.747 39.6631C212.576 39.1807 213.238 38.4385 213.733 37.4365C214.228 36.4346 214.475 35.1419 214.475 33.5586V33.3174H211.562C210.003 33.3174 208.779 33.5215 207.888 33.9297C206.997 34.3379 206.367 34.8451 205.995 35.4512C205.637 36.0449 205.457 36.6325 205.457 37.2139C205.457 37.7829 205.581 38.3086 205.828 38.791C206.088 39.2611 206.484 39.6445 207.016 39.9414C207.548 40.2259 208.228 40.3682 209.057 40.3682Z" fill="currentColor"/><path d="M227.482 42.8359C226.493 42.8359 225.677 42.5452 225.033 41.9639C224.39 41.3825 224.068 40.6156 224.068 39.6631V25.7842H220.933V22.7969H224.068V18.6777L227.835 17.8242V22.7969H231.732V25.7842H227.835V38.8281C227.835 39.2363 227.891 39.5085 228.002 39.6445C228.126 39.7806 228.379 39.8486 228.763 39.8486H231.824V42.8359H227.482Z" fill="currentColor"/><path d="M243.106 43.2998C241.177 43.2998 239.494 42.873 238.059 42.0195C236.625 41.1536 235.505 39.9414 234.701 38.3828C233.909 36.8118 233.514 34.9564 233.514 32.8164C233.514 30.6764 233.909 28.8271 234.701 27.2686C235.493 25.6976 236.6 24.4854 238.022 23.6318C239.445 22.766 241.102 22.333 242.995 22.333C244.071 22.333 245.153 22.5062 246.242 22.8525C247.331 23.1865 248.326 23.7741 249.229 24.6152C250.132 25.4564 250.856 26.613 251.4 28.085C251.945 29.5446 252.217 31.4001 252.217 33.6514H235.944V30.9609H248.914L248.098 32.0742C248.036 30.4414 247.764 29.1302 247.281 28.1406C246.811 27.1387 246.193 26.415 245.426 25.9697C244.671 25.512 243.836 25.2832 242.921 25.2832C241.795 25.2832 240.83 25.5863 240.026 26.1924C239.235 26.7861 238.628 27.6458 238.208 28.7715C237.787 29.8971 237.577 31.2578 237.577 32.8535C237.577 35.2038 238.047 37.0345 238.987 38.3457C239.94 39.6445 241.306 40.2939 243.088 40.2939C244.349 40.2939 245.413 39.9785 246.279 39.3477C247.145 38.7044 247.788 37.7705 248.209 36.5459L251.79 37.6406C251.307 38.8652 250.646 39.8981 249.805 40.7393C248.963 41.5804 247.974 42.2174 246.836 42.6504C245.698 43.0833 244.455 43.2998 243.106 43.2998Z" fill="currentColor"/><path d="M259.175 42.8359L253.795 22.7969H257.765L262.126 40.832H261.569L266.078 22.7969H270.995L275.578 40.9434H274.928L279.344 22.7969H283.222L277.841 42.8359H272.553L268.193 24.9121H268.842L264.463 42.8359H259.175Z" fill="currentColor"/><path d="M291.239 43.2812C289.915 43.2812 288.746 43.0339 287.732 42.5391C286.73 42.0443 285.944 41.3516 285.375 40.4609C284.819 39.5703 284.54 38.5374 284.54 37.3623C284.54 36.0882 284.911 34.9502 285.654 33.9482C286.396 32.9339 287.515 32.1361 289.012 31.5547C290.521 30.9609 292.42 30.6641 294.708 30.6641H297.918L297.584 31.0352V29.9219C297.584 28.4004 297.281 27.2376 296.675 26.4336C296.081 25.6296 295.086 25.2275 293.688 25.2275C292.352 25.2275 291.325 25.5739 290.608 26.2666C289.903 26.9469 289.519 27.8809 289.457 29.0684L285.375 28.2148C285.511 27.1387 285.938 26.1553 286.656 25.2646C287.373 24.374 288.344 23.6628 289.569 23.1309C290.806 22.599 292.259 22.333 293.929 22.333C295.587 22.333 296.953 22.6361 298.03 23.2422C299.106 23.8359 299.904 24.7266 300.423 25.9141C300.955 27.0892 301.221 28.555 301.221 30.3115V38.8281C301.221 39.2363 301.277 39.5085 301.388 39.6445C301.512 39.7806 301.765 39.8486 302.149 39.8486H303.225V42.8359H301.054C300.052 42.8359 299.242 42.5452 298.623 41.9639C298.005 41.3825 297.696 40.6156 297.696 39.6631V38.3828L298.289 38.4756C298.104 39.0075 297.832 39.5518 297.473 40.1084C297.127 40.665 296.669 41.1846 296.1 41.667C295.543 42.1494 294.863 42.5391 294.059 42.8359C293.255 43.1328 292.315 43.2812 291.239 43.2812ZM292.185 40.3682C293.162 40.3682 294.059 40.1331 294.875 39.6631C295.704 39.1807 296.366 38.4385 296.861 37.4365C297.355 36.4346 297.603 35.1419 297.603 33.5586V33.3174H294.69C293.131 33.3174 291.907 33.5215 291.016 33.9297C290.125 34.3379 289.494 34.8451 289.123 35.4512C288.765 36.0449 288.585 36.6325 288.585 37.2139C288.585 37.7829 288.709 38.3086 288.956 38.791C289.216 39.2611 289.612 39.6445 290.144 39.9414C290.676 40.2259 291.356 40.3682 292.185 40.3682Z" fill="currentColor"/><path d="M306.491 50.0723V47.085H309.627C309.862 47.085 310.041 47.0169 310.165 46.8809C310.289 46.7448 310.406 46.5283 310.518 46.2314L311.854 42.4463L311.538 44.042L303.3 22.7969H307.512L313.579 40.6465L312.93 40.498L318.96 22.7969H323.153L313.653 47.5303C313.344 48.3714 312.843 49.0023 312.151 49.4229C311.47 49.8558 310.728 50.0723 309.924 50.0723H306.491Z" fill="currentColor"/></svg>';
  var MARK = '<svg viewBox="0 0 64 64" fill="none" aria-hidden="true"><path d="M55.75 46.84C52.53 52 47.71 55.96 42.04 58.14C36.36 60.32 30.13 60.59 24.29 58.92C18.44 57.24 13.3 53.71 9.64 48.85C5.98 43.99 4.01 38.08 4.01 32C4.01 25.92 5.98 20.01 9.64 15.15C13.3 10.29 18.44 6.76 24.29 5.09C30.13 3.41 36.36 3.68 42.04 5.86C47.71 8.04 52.53 12 55.75 17.16" stroke-width="7" stroke-linecap="round" stroke="currentColor"/><path d="M60.5 28.5H37.5C35.57 28.5 34 30.07 34 32C34 33.93 35.57 35.5 37.5 35.5H60.5C62.43 35.5 64 33.93 64 32C64 30.07 62.43 28.5 60.5 28.5Z" fill="#FF6A3D"/></svg>';
  var ICON = {
    arrow: '<svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"/></svg>',
    chevronSmall: '<svg viewBox="0 0 9.5 5.5" fill="none" aria-hidden="true"><path d="M0.75 0.75L4.75 4.75L8.75 0.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
    chevron: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M3 6L8 11L13 6" stroke-width="1.6" stroke="currentColor"/></svg>',
    menu: '<svg class="gg-burger" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 5H14M2 11H14" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"/></svg>',
    closeSmall: '<svg class="gg-x" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M4 4L8 8M8 8L12 12M8 8L12 4M8 8L4 12" stroke-width="1.6" stroke="#FFFFFF"/></svg>',
    close: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M6 6L18 18M18 6L6 18" stroke-width="1.6" stroke="currentColor"/></svg>',
    check: '<svg viewBox="0 0 24 24" fill="none" aria-hidden="true"><path d="M20 6L9 17L4 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg>',
    eye: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><path d="M1.5 10C3.5 5.8 6.5 4 10 4C13.5 4 16.5 5.8 18.5 10C16.5 14.2 13.5 16 10 16C6.5 16 3.5 14.2 1.5 10Z" stroke-width="1.5" stroke="currentColor"/><path d="M12.6 10C12.6 11.44 11.44 12.6 10 12.6C8.56 12.6 7.4 11.44 7.4 10C7.4 8.56 8.56 7.4 10 7.4C11.44 7.4 12.6 8.56 12.6 10Z" stroke-width="1.5" stroke="currentColor"/></svg>',
    download: '<svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"/></svg>',
    recaptcha: '<svg class="gg-captcha__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true"><path d="M16 4C18.11 4 20.18 4.55 22 5.61C23.83 6.66 25.35 8.17 26.4 10" stroke-width="3" stroke="#4A90E2"/><path d="M28 16C28 18.11 27.45 20.18 26.39 22C25.34 23.83 23.83 25.35 22 26.4" stroke-width="3" stroke="#1C3AA9"/><path d="M16 28C12.82 28 9.77 26.74 7.51 24.49C5.26 22.23 4 19.18 4 16" stroke-width="3" stroke="#ABABAB"/></svg>',
    visa: '<svg class="gg-paymark" viewBox="0 0 48 30" role="img" aria-label="Visa"><path d="M44 0H4C1.79 0 0 1.79 0 4V26C0 28.21 1.79 30 4 30H44C46.21 30 48 28.21 48 26V4C48 1.79 46.21 0 44 0Z" fill="white"/><path d="M20.39 10.3275L16.4625 19.6975H13.9L11.9675 12.2187C11.85 11.7587 11.7487 11.59 11.3912 11.3962C10.8088 11.08 9.84625 10.7838 9 10.5988L9.0575 10.3275H13.1825C13.4521 10.3272 13.7128 10.4233 13.9178 10.5985C14.1227 10.7736 14.2583 11.0162 14.3 11.2825L15.3212 16.705L17.8438 10.3275H20.39ZM30.4313 16.6388C30.4412 14.165 27.0113 14.0287 27.035 12.9237C27.0425 12.5875 27.3625 12.23 28.0625 12.1388C28.8829 12.0608 29.709 12.2059 30.4538 12.5588L30.8787 10.5712C30.1537 10.2987 29.3858 10.1577 28.6112 10.155C26.215 10.155 24.5288 11.43 24.5138 13.2537C24.4988 14.6025 25.7175 15.3537 26.6362 15.8038C27.5813 16.2625 27.8988 16.5575 27.8937 16.9675C27.8875 17.5975 27.1413 17.8737 26.4438 17.885C25.225 17.9037 24.5188 17.5563 23.9538 17.2938L23.515 19.3463C24.0813 19.6063 25.1262 19.8337 26.21 19.8438C28.7563 19.8438 30.4225 18.5863 30.4313 16.6388ZM36.7575 19.6975H39L37.0437 10.3275H34.9737C34.7526 10.3255 34.5359 10.3899 34.3518 10.5125C34.1677 10.6351 34.0247 10.8101 33.9412 11.015L30.305 19.6975H32.85L33.3563 18.2975H36.4662L36.7575 19.6975ZM34.0537 16.3775L35.3288 12.8587L36.0637 16.3775H34.0537ZM23.8538 10.3275L21.85 19.6975H19.425L21.4312 10.3275H23.8538Z" fill="#1A1F71"/></svg>',
    mastercard: '<svg class="gg-paymark" viewBox="0 0 48 30" role="img" aria-label="Mastercard"><path d="M44 0H4C1.79 0 0 1.79 0 4V26C0 28.21 1.79 30 4 30H44C46.21 30 48 28.21 48 26V4C48 1.79 46.21 0 44 0Z" fill="white"/><circle cx="19" cy="15" r="8" fill="#EB001B"/><circle cx="29" cy="15" r="8" fill="#F79E1B"/><path d="M24 8.755C24.9362 9.50452 25.6918 10.4549 26.2111 11.5359C26.7304 12.6169 27 13.8008 27 15C27 16.1992 26.7304 17.3831 26.2111 18.4641C25.6918 19.5451 24.9362 20.4955 24 21.245C23.0638 20.4955 22.3082 19.5451 21.7889 18.4641C21.2696 17.3831 21 16.1992 21 15C21 13.8008 21.2696 12.6169 21.7889 11.5359C22.3082 10.4549 23.0638 9.50452 24 8.755Z" fill="#FF5F00"/></svg>',
    facebook: '<svg viewBox="0 0 20 20" aria-hidden="true"><path d="M7.58417 19.7058V13.0558H5.5225V10H7.58417V8.68333C7.58417 5.27917 9.12417 3.70167 12.4658 3.70167C12.8 3.70167 13.2617 3.73667 13.6892 3.7875C14.0094 3.82045 14.327 3.87474 14.64 3.95V6.72083C14.4591 6.70396 14.2775 6.69395 14.0958 6.69083C13.8923 6.68555 13.6886 6.68305 13.485 6.68333C12.8958 6.68333 12.4358 6.76333 12.0892 6.94083C11.8561 7.05776 11.6602 7.23723 11.5233 7.45917C11.3083 7.80917 11.2117 8.28833 11.2117 8.91917V10H14.4775L14.1558 11.7525L13.9167 13.0558H11.2117V19.9267C16.1633 19.3283 20 15.1125 20 10C20 4.4775 15.5225 0 10 0C4.4775 0 0 4.4775 0 10C0 14.69 3.22833 18.625 7.58417 19.7058Z" fill="currentColor"/></svg>',
    instagram: '<svg viewBox="0 0 20 20" fill="none" aria-hidden="true"><g transform="translate(0.75 0.75)"><path d="M5.83 0.83H12.5C15.26 0.83 17.5 3.07 17.5 5.83V12.5C17.5 15.26 15.26 17.5 12.5 17.5H5.83C3.07 17.5 0.83 15.26 0.83 12.5V5.83C0.83 3.07 3.07 0.83 5.83 0.83Z" stroke-width="1.67" stroke="currentColor"/><path d="M12.92 9.17C12.92 11.24 11.24 12.92 9.17 12.92C7.1 12.92 5.42 11.24 5.42 9.17C5.42 7.1 7.1 5.42 9.17 5.42C11.24 5.42 12.92 7.1 12.92 9.17Z" stroke-width="1.67" stroke="currentColor"/><path d="M13.83 5.58C14.43 5.58 14.92 5.1 14.92 4.5C14.92 3.9 14.43 3.42 13.83 3.42C13.24 3.42 12.75 3.9 12.75 4.5C12.75 5.1 13.24 5.58 13.83 5.58Z" fill="currentColor"/></g></svg>'
  };
  function logo() { return LOGO; }

  /* ------------------------------------------------------------------ */
  /* Nav                                                                 */
  /* ------------------------------------------------------------------ */
  var NAV = [
    { key: 'gift-cards1', label: 'Gift cards', href: 'store.php' },
    { key: 'sell', label: 'Sell a card', href: 'sell.php' },
    { key: 'our-story', label: 'Our story', href: 'our-story.php' },
    { key: 'contact', label: 'Contact', href: 'contact.php' },
    { key: 'faq', label: 'FAQ', href: 'faq.php' }
  ];
  var PAGE_NAV = { store: 'gift-cards', 'gift-card': 'gift-cards', sell: 'sell', 'our-story': 'our-story', contact: 'contact', faq: 'faq' };
  /* the ticker names real catalogue cards, the same ones whatever the nav currency */
  var TAPE_ITEMS = [['Amazon', 75], ['JD Sports', 40], ['Starbucks', 25], ['iTunes', 50], ['IKEA', 100], ['H&M', 25], ['Adidas', 50], ['John Lewis', 50]];
  function tapeHtml() {
    var row = TAPE_ITEMS.map(function (t) {
      return esc(t[0]) + ' ' + esc(faceText(t[1], 'GBP')) + '   ·   ';
    }).join('');
    return row + row;
  }
  var GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#*+';

  function hash3(a, b, c) {
    var r = Math.imul(a, 0x466f45d) ^ Math.imul(b, 0x127409f) ^ Math.imul(c, 0x4f9ffb7);
    r = Math.imul(r ^ r >>> 16, 0x85ebca6b);
    r = Math.imul(r ^ r >>> 13, 0xc2b2ae35);
    return (r ^ r >>> 16) >>> 0;
  }
  // the odometer roll on hover: each letter spins through four glyphs and lands back on itself
  function odometer(text) {
    return text.split('').map(function (ch, i) {
      if (ch === ' ') return '<span class="gg-odo" style="--i:' + i + '"><i>&nbsp;</i></span>';
      var col = '<i>' + esc(ch) + '</i><span><b>' + esc(ch) + '</b>';
      for (var k = 0; k < 4; k++) col += '<b>' + GLYPHS[hash3(ch.charCodeAt(0), i, k) % GLYPHS.length] + '</b>';
      return '<span class="gg-odo" style="--i:' + i + '">' + col + '<b>' + esc(ch) + '</b></span></span>';
    }).join('');
  }

  var navEl = null, menuEl = null, cyEl = null;
  function renderNav() {
    navEl = $('[data-gg="nav"]');
    if (!navEl) return;
    navEl.classList.add('gg-nav');
    if (navEl.hasAttribute('data-hold')) navEl.classList.add('gg-nav--held');
    var current = body.hasAttribute('data-nav') ? body.getAttribute('data-nav') : (PAGE_NAV[PAGE] || '');
    var links = NAV.map(function (l) {
      return '<a class="gg-nav__link" href="' + l.href + '" aria-label="' + l.label + '"' + (l.key === current ? ' aria-current="page"' : '') + '><span aria-hidden="true">' + (RM ? esc(l.label) : odometer(l.label)) + '</span></a>';
    }).join('');
    var rows = NAV.map(function (l, i) {
      return '<a class="gg-menu__row" href="' + l.href + '"' + (l.key === current ? ' aria-current="page"' : '') + '><span class="gg-n">0' + (i + 1) + '</span><span class="gg-l">' + l.label + '</span></a>';
    }).join('');
    var options = CURRENCIES.map(function (c) {
      return '<li class="gg-cy__opt" role="option" id="gg-cy-' + c.code + '" data-code="' + c.code + '"><span>' + c.code + '</span><span>' + c.name + '</span></li>';
    }).join('');
    var menuCy = ['GBP', 'EUR', 'USD'].map(function (code) {
      return '<button type="button" data-code="' + code + '">' + code + ' ' + SYMBOL[code] + '</button>';
    }).join('');
    navEl.innerHTML =
      '<div class="gg-nav__pill">' +
        '<div class="gg-nav__row">' +
          '<a class="gg-nav__mark" href="index.php" aria-label="GifterGateway home">' + LOGO + '</a>' +
          '<nav class="gg-nav__links" aria-label="Main">' + links + '</nav>' +
          '<div class="gg-nav__m">' +
            '<a class="gg-chip gg-chip--dark" href="cart.php" data-gg="cart-count"></a>' +
            '<button type="button" class="gg-menu-btn" aria-expanded="false" aria-controls="gg-menu"><span class="gg-menu-btn__t">Menu</span>' + ICON.menu + ICON.closeSmall + '</button>' +
          '</div>' +
        '</div>' +
        '<div class="gg-nav__tape" aria-hidden="true" data-cur="' + state.currency + '"><div>' + tapeHtml() + '</div></div>' +
      '</div>' +
      '<div class="gg-nav__acct">' +
        '<div class="gg-cy">' +
          '<button type="button" class="gg-chip gg-cy__btn" aria-haspopup="listbox" aria-expanded="false"><span data-gg="cy-code"></span>' + ICON.chevronSmall + '</button>' +
          '<ul class="gg-cy__list" role="listbox" tabindex="-1" aria-label="Currency">' + options + '</ul>' +
        '</div>' +
        '<a class="gg-chip" data-gg="account-chip"></a>' +
        '<a class="gg-chip gg-chip--dark" href="cart.php" data-gg="cart-count"></a>' +
      '</div>' +
      '<div class="gg-menu" id="gg-menu" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">' +
        '<div class="gg-menu__rows">' + rows +
          '<div class="gg-menu__cy"><span>Currency</span><div>' + menuCy + '</div></div>' +
        '</div>' +
        '<div class="gg-menu__acts">' +
          '<a class="gg-btn gg-btn--secondary" data-gg="menu-account"></a>' +
          '<a class="gg-btn" href="sell.php">Sell a card</a>' +
        '</div>' +
      '</div>';
    menuEl = $('.gg-menu', navEl);
    cyEl = $('.gg-cy', navEl);
    wireCurrency();
    wireMenu();
    paintNav();
  }

  function paintNav(bump) {
    if (!navEl) return;
    var n = state.cart.length;
    $$('[data-gg="cart-count"]', navEl).forEach(function (el) {
      el.textContent = String(n);
      el.setAttribute('aria-label', 'Cart, ' + n);
      if (bump && !RM) { el.classList.remove('gg-bump'); void el.offsetWidth; el.classList.add('gg-bump'); }
    });
    var acct = $('[data-gg="account-chip"]', navEl);
    acct.textContent = state.auth ? 'Account' : 'Log in';
    acct.setAttribute('href', state.auth ? 'account.php' : 'login.php');
    var macct = $('[data-gg="menu-account"]', navEl);
    setBtnLabel(macct, state.auth ? 'Account' : 'Log in');
    macct.setAttribute('href', state.auth ? 'account.php' : 'login.php');
    $('[data-gg="cy-code"]', navEl).textContent = state.currency;
    var tape = $('.gg-nav__tape', navEl);
    if (tape.getAttribute('data-cur') !== state.currency) {
      tape.setAttribute('data-cur', state.currency);
      tape.firstChild.innerHTML = tapeHtml();
    }
    $('.gg-cy__btn', navEl).setAttribute('aria-label', 'Currency, ' + state.currency);
    $$('.gg-cy__opt', navEl).forEach(function (li) { li.setAttribute('aria-selected', li.getAttribute('data-code') === state.currency ? 'true' : 'false'); });
    $$('.gg-menu__cy button', navEl).forEach(function (b) { b.setAttribute('aria-pressed', b.getAttribute('data-code') === state.currency ? 'true' : 'false'); });
  }

  /* currency listbox: arrows, Enter, Escape, Home, End, closes on outside click */
  var cyLayer = null;
  function wireCurrency() {
    var btn = $('.gg-cy__btn', cyEl), list = $('.gg-cy__list', cyEl), opts = $$('.gg-cy__opt', cyEl), active = 0;
    function setActive(i) {
      active = (i + opts.length) % opts.length;
      opts.forEach(function (o, k) { o.classList.toggle('gg-act', k === active); });
      list.setAttribute('aria-activedescendant', opts[active].id);
    }
    function open() {
      if (cyEl.classList.contains('gg-open')) return;
      cyEl.classList.add('gg-open');
      btn.setAttribute('aria-expanded', 'true');
      setActive(Math.max(0, opts.findIndex(function (o) { return o.getAttribute('data-code') === state.currency; })));
      list.focus({ preventScroll: true });
    }
    function close(refocus) {
      if (!cyEl.classList.contains('gg-open')) return;
      cyEl.classList.remove('gg-open');
      btn.setAttribute('aria-expanded', 'false');
      if (refocus) btn.focus({ preventScroll: true });
    }
    function pick(i) { currency(opts[i].getAttribute('data-code')); close(true); }
    btn.addEventListener('click', function (e) { e.stopPropagation(); cyEl.classList.contains('gg-open') ? close() : open(); });
    btn.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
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
      else if (k === 'Escape') close(true);
      else if (k === 'Tab') { close(false); return; }
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
    doc.addEventListener('click', function (e) { if (!cyEl.contains(e.target)) close(false); });
    cyLayer = { open: open, close: close };
  }

  /* mobile menu */
  var menuLayer = null;
  function wireMenu() {
    var btn = $('.gg-menu-btn', navEl), label = $('.gg-menu-btn__t', navEl);
    function open() {
      if (menuEl.classList.contains('gg-open')) return;
      menuEl.classList.add('gg-open');
      root.classList.add('gg-menu-open');
      btn.setAttribute('aria-expanded', 'true');
      label.textContent = 'Close';
      pushLayer(menuLayer);
      menuEl.focus({ preventScroll: true });
    }
    function close() {
      if (!menuEl.classList.contains('gg-open')) return;
      menuEl.classList.remove('gg-open');
      root.classList.remove('gg-menu-open');
      btn.setAttribute('aria-expanded', 'false');
      label.textContent = 'Menu';
      popLayer(menuLayer);
      btn.focus({ preventScroll: true });
    }
    menuLayer = { trap: navEl, close: close, open: open };
    btn.addEventListener('click', function () { menuEl.classList.contains('gg-open') ? close() : open(); });
    $$('.gg-menu__cy button', menuEl).forEach(function (b) {
      b.addEventListener('click', function () { currency(b.getAttribute('data-code')); });
    });
    MOBILE.addEventListener('change', function (e) { if (!e.matches) close(); });
  }

  function holdNav() { if (navEl) navEl.classList.add('gg-nav--held'); }
  function revealNav() {
    if (!navEl) return;
    void navEl.offsetWidth;
    navEl.classList.remove('gg-nav--held');
  }

  /* ------------------------------------------------------------------ */
  /* Footer                                                              */
  /* ------------------------------------------------------------------ */
  function renderFooter() {
    $$('[data-gg="footer"]').forEach(renderOneFooter);
  }
  function renderOneFooter(el) {
    el.classList.add('gg-footer');
    if (!el.getAttribute('data-edge')) el.setAttribute('data-edge', 'break');
    function col(title, links) {
      return '<div class="gg-footer__col"><p>' + title + '</p><ul>' + links.map(function (l) {
        return '<li>' + (l[1] ? '<a href="' + l[1] + '">' + l[0] + '</a>' : '<button type="button" data-gg-cookie="manage">' + l[0] + '</button>') + '</li>';
      }).join('') + '</ul></div>';
    }
    el.innerHTML =
      '<div class="gg-footer__top">' +
        '<a class="gg-logo" href="index.php" aria-label="GifterGateway home">' + LOGO + '</a>' +
        '<div class="gg-footer__pay"><span>We take</span>' + ICON.visa + ICON.mastercard + '</div>' +
      '</div>' +
      '<div class="gg-footer__bot">' +
        '<div class="gg-footer__left">' +
          '<div class="gg-footer__cols">' +
            '<div>' + col('Shop', [['Buy gift cards', 'store.php'], ['How buying works', 'faq.php#buying']]) + col('Help', [['FAQ', 'faq.php'], ['Contact', 'contact.php'], ['Cookie settings', '']]) + '</div>' +
            '<div>' + col('Sell', [['Sell a card', 'sell.php'], ['How selling works', 'sell.php#how']]) + col('Company', [['Our story', 'our-story.php'], ['Terms', 'terms.php'], ['Privacy', 'privacy.php']]) + '</div>' +
          '</div>' +
          '<p class="gg-footer__addr">GifterGateway, 14 Birch Lane, Bristol, BS1 4DJ, United Kingdom</p>' +
        '</div>' +
        '<div class="gg-footer__right">' +
          '<div class="gg-footer__soc"><a href="#" data-unbuilt aria-label="Facebook">' + ICON.facebook + '</a><a href="#" data-unbuilt aria-label="Instagram">' + ICON.instagram + '</a></div>' +
          '<p class="gg-footer__copy">© 2026 GifterGateway</p>' +
        '</div>' +
      '</div>';
  }

  /* fill any [data-gg-logo] and [data-gg-emblem] placeholders */
  function fillMarks(scope) {
    $$('[data-gg-logo]', scope).forEach(function (el) { if (!el.firstChild) { el.classList.add('gg-logo'); el.innerHTML = LOGO; } });
    $$('[data-gg-emblem]', scope).forEach(function (el) { if (!el.firstChild) { el.classList.add('gg-emblem'); el.innerHTML = MARK; } });
  }

  /* ------------------------------------------------------------------ */
  /* Buttons: the ticket                                                 */
  /* ------------------------------------------------------------------ */
  function groundOf(el) {
    var p = el.parentElement;
    while (p) {
      var c = getComputedStyle(p).backgroundColor;
      if (c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c)) return c;
      p = p.parentElement;
    }
    return '#FFFFFF';
  }
  /* how far the open plate reaches past the box, and to which side. The stub needs 66px right of the label
     (22 gap, 44 stub). A button with that room inside (full width, stretched) opens inside its box. Otherwise the
     plate reaches right into free space, or left (the label steps left with it) when the right is taken by a
     neighbour or the edge of its container, or, with no free side at all, over the neighbour on its right. */
  var STUB_ROOM = 66;
  function btnReach(b) {
    var t = $('.gg-btn__t', b), r = b.getBoundingClientRect();
    var need = t ? Math.ceil(STUB_ROOM - (r.right - t.getBoundingClientRect().right)) : 0;
    if (need <= 0) return { mode: 'inside', left: 0, right: 0 };
    // free space on each side: climb from the parent while the row sits flush against that side of the
    // container (a shrink wrapped group), stopping at a clipping ancestor; anything else on the button's row
    // at each level is a neighbour
    var lo = 0, hi = root.clientWidth, lo0 = 0, hi0 = 0, loDone = false, hiDone = false, branch = b;
    for (var p = b.parentElement, lvl = 0; p && p !== root && lvl < 8 && !(loDone && hiDone); branch = p, p = p.parentElement, lvl++) {
      var pr = p.getBoundingClientRect(), cs = getComputedStyle(p), br = branch.getBoundingClientRect();
      [].forEach.call(p.children, function (n) {
        if (n === branch || !n.getClientRects().length) return;
        var nr = n.getBoundingClientRect();
        if (nr.bottom <= r.top || nr.top >= r.bottom) return;
        if (!hiDone && nr.left >= r.right - 1) hi = Math.min(hi, nr.left);
        else if (!loDone && nr.right <= r.left + 1) lo = Math.max(lo, nr.right);
      });
      var clip = cs.overflowX !== 'visible' || cs.overflowY !== 'visible' || p === body;
      var cl = pr.left + (clip ? 0 : parseFloat(cs.paddingLeft)), cr = pr.right - (clip ? 0 : parseFloat(cs.paddingRight));
      if (!loDone && (clip || cl < br.left - 1)) { lo = Math.max(lo, cl); loDone = true; }
      if (!hiDone && (clip || cr > br.right + 1)) { hi = Math.min(hi, cr); hiDone = true; }
      if (lvl === 0) { lo0 = Math.max(lo, cl); hi0 = Math.min(hi, cr); }
      if (clip) break;
    }
    // room inside the button's own container first (a right aligned button grows left), then any free space
    var gap = 4;
    if (hi0 - r.right >= need + gap) return { mode: 'right', left: 0, right: need };
    if (r.left - lo0 >= need + gap) return { mode: 'left', left: need, right: 0 };
    if (hi - r.right >= need + gap) return { mode: 'right', left: 0, right: need };
    if (r.left - lo >= need + gap) return { mode: 'left', left: need, right: 0 };
    // no free side (a button squeezed between neighbours): the plate lies over the neighbour on its right for as long as it is open
    return { mode: 'over', left: 0, right: need };
  }
  function setBtnLabel(btn, text) {
    var t = $('.gg-btn__t', btn);
    if (t) t.textContent = text; else btn.textContent = text;
  }
  function enhanceBtn(b) {
    if (b.__ggBtn) return;
    b.__ggBtn = true;
    if (!$('.gg-btn__t', b)) {
      var t = doc.createElement('span');
      t.className = 'gg-btn__t';
      while (b.firstChild) t.appendChild(b.firstChild);
      b.appendChild(t);
    }
    // a cloned button already carries its parts: drop them and add fresh ones
    $$('.gg-btn__fx, .gg-btn__dot, .gg-btn__edge, .gg-btn__notch, .gg-btn__arrow', b).forEach(function (n) { if (n.parentNode === b) b.removeChild(n); });
    b.insertAdjacentHTML('afterbegin', '<span class="gg-btn__fx" aria-hidden="true"><span class="gg-btn__stub"></span><span class="gg-btn__tear"></span></span><span class="gg-btn__dot" aria-hidden="true"></span>');
    b.insertAdjacentHTML('beforeend', '<span class="gg-btn__edge" aria-hidden="true"><span class="gg-btn__notch gg-btn__notch--t"></span><span class="gg-btn__notch gg-btn__notch--b"></span>' + ICON.arrow + '</span>');
    b.classList.add('gg-btn--kit');
    var touched = false, timer = 0;
    function open() {
      if (b.classList.contains('gg-open')) return;
      b.style.setProperty('--gg-notch', groundOf(b));
      if (!RM) {
        var reach = btnReach(b);
        b.style.setProperty('--gg-bx-l', -reach.left + 'px');
        b.style.setProperty('--gg-bx-r', -reach.right + 'px');
        b.style.setProperty('--gg-bt-x', -reach.left + 'px');
        b.setAttribute('data-gg-reach', reach.mode);
      }
      b.classList.add('gg-open');
    }
    function shut() {
      b.classList.remove('gg-open');
      b.style.setProperty('--gg-bx-l', '0px');
      b.style.setProperty('--gg-bx-r', '0px');
      b.style.setProperty('--gg-bt-x', '0px');
    }
    b.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') open(); });
    b.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') shut(); });
    b.addEventListener('focus', function () { if (b.matches(':focus-visible')) open(); });
    b.addEventListener('blur', shut);
    b.addEventListener('pointerdown', function (e) {
      touched = e.pointerType !== 'mouse';
      if (touched) { open(); clearTimeout(timer); timer = setTimeout(shut, 700); }
    });
    // on touch, links show the open ticket for a moment before they go
    b.addEventListener('click', function (e) {
      if (!touched || RM || b.tagName !== 'A' || e.defaultPrevented) return;
      var href = b.getAttribute('href');
      if (!href || href.charAt(0) === '#' || b.hasAttribute('data-unbuilt') || b.target === '_blank') return;
      e.preventDefault();
      touched = false;
      setTimeout(function () { INTERNAL.test(href) ? go(href) : (location.href = href); }, 320);
    });
  }

  /* ------------------------------------------------------------------ */
  /* Fields and validation                                               */
  /* ------------------------------------------------------------------ */
  var DEFAULT_ERROR = 'Check this one and try again.';
  var uid = 0;
  function enhanceField(f) {
    if (f.__ggField) return;
    f.__ggField = true;
    var control = $('input, textarea, select', f);
    if (!control) return;
    if (!$('.gg-field__box', f)) {
      var box = doc.createElement('div');
      box.className = 'gg-field__box';
      control.parentNode.insertBefore(box, control);
      box.appendChild(control);
    }
    if (control.tagName === 'TEXTAREA') f.classList.add('gg-field--area');
    var err = $('.gg-field__error', f);
    if (!err) {
      err = doc.createElement('p');
      err.className = 'gg-field__error';
      err.textContent = f.getAttribute('data-error') || DEFAULT_ERROR;
      f.appendChild(err);
    }
    if (!err.id) err.id = 'gg-err-' + (++uid);
    control.setAttribute('aria-describedby', err.id);
    if (!control.getAttribute('aria-label') && control.getAttribute('placeholder')) control.setAttribute('aria-label', control.getAttribute('placeholder'));
    if (control.tagName === 'SELECT') buildSelect(f, control);
    $$('.gg-field__eye', f).forEach(function (n) { n.parentNode.removeChild(n); });
    if (control.type === 'password') {
      var eye = doc.createElement('button');
      eye.type = 'button';
      eye.className = 'gg-field__eye';
      eye.setAttribute('aria-label', 'Show password');
      eye.setAttribute('aria-pressed', 'false');
      eye.innerHTML = ICON.eye;
      $('.gg-field__box', f).appendChild(eye);
      eye.addEventListener('click', function () {
        var show = control.type === 'password';
        control.type = show ? 'text' : 'password';
        eye.setAttribute('aria-pressed', show ? 'true' : 'false');
        eye.setAttribute('aria-label', show ? 'Hide password' : 'Show password');
      });
    }
    control.addEventListener('input', function () { clearError(f); });
    control.addEventListener('change', function () { clearError(f); });
  }

  // custom listbox over a hidden native select (the select keeps the value and fires change)
  function buildSelect(f, sel) {
    $$('.gg-field__trigger, .gg-field__list', f).forEach(function (n) { n.parentNode.removeChild(n); });
    f.classList.add('gg-field--select');
    sel.classList.add('gg-native');
    sel.tabIndex = -1;
    sel.setAttribute('aria-hidden', 'true');
    var phOpt = [].slice.call(sel.options).filter(function (o) { return o.value === ''; })[0];
    var placeholder = sel.getAttribute('data-placeholder') || (phOpt ? phOpt.textContent : '');
    var opts = [].slice.call(sel.options).filter(function (o) { return o.value !== ''; });
    var id = 'gg-sel-' + (++uid);
    var box = $('.gg-field__box', f);
    var trig = doc.createElement('button');
    trig.type = 'button';
    trig.className = 'gg-field__trigger';
    trig.setAttribute('aria-haspopup', 'listbox');
    trig.setAttribute('aria-expanded', 'false');
    trig.setAttribute('aria-controls', id);
    trig.innerHTML = '<span class="gg-field__value"></span>' + ICON.chevron;
    box.appendChild(trig);
    var list = doc.createElement('ul');
    list.className = 'gg-field__list';
    list.id = id;
    list.setAttribute('role', 'listbox');
    list.tabIndex = -1;
    if (placeholder) list.setAttribute('aria-label', placeholder);
    list.innerHTML = opts.map(function (o, i) { return '<li class="gg-field__opt" role="option" id="' + id + '-' + i + '" data-value="' + esc(o.value) + '">' + esc(o.textContent) + '</li>'; }).join('');
    f.appendChild(list);
    var items = $$('.gg-field__opt', list), active = 0;
    function sync() {
      var chosen = opts.filter(function (o) { return o.value === sel.value; })[0];
      var v = $('.gg-field__value', trig);
      v.textContent = chosen ? chosen.textContent : placeholder;
      v.classList.toggle('gg-ph', !chosen);
      trig.setAttribute('aria-label', (placeholder ? placeholder + ', ' : '') + (chosen ? chosen.textContent : 'not chosen'));
      items.forEach(function (li) { li.setAttribute('aria-selected', li.getAttribute('data-value') === sel.value ? 'true' : 'false'); });
    }
    function setActive(i) {
      active = clamp(i, 0, items.length - 1);
      items.forEach(function (li, k) { li.classList.toggle('gg-act', k === active); });
      list.setAttribute('aria-activedescendant', items[active].id);
      var li = items[active];
      if (li.offsetTop < list.scrollTop) list.scrollTop = li.offsetTop;
      else if (li.offsetTop + li.offsetHeight > list.scrollTop + list.clientHeight) list.scrollTop = li.offsetTop + li.offsetHeight - list.clientHeight;
    }
    function open() {
      f.classList.add('gg-open');
      trig.setAttribute('aria-expanded', 'true');
      setActive(Math.max(0, opts.findIndex(function (o) { return o.value === sel.value; })));
      list.focus({ preventScroll: true });
    }
    function close(refocus) {
      f.classList.remove('gg-open');
      trig.setAttribute('aria-expanded', 'false');
      if (refocus) trig.focus({ preventScroll: true });
    }
    function pick(i) {
      sel.value = opts[i].value;
      sync();
      sel.dispatchEvent(new Event('change', { bubbles: true }));
      close(true);
    }
    trig.addEventListener('click', function () { f.classList.contains('gg-open') ? close(true) : open(); });
    trig.addEventListener('keydown', function (e) { if (e.key === 'ArrowDown' || e.key === 'ArrowUp') { e.preventDefault(); open(); } });
    items.forEach(function (li, i) {
      li.addEventListener('click', function () { pick(i); });
      li.addEventListener('pointermove', function () { setActive(i); });
    });
    list.addEventListener('keydown', function (e) {
      var k = e.key;
      if (k === 'ArrowDown') setActive(active + 1);
      else if (k === 'ArrowUp') setActive(active - 1);
      else if (k === 'Home') setActive(0);
      else if (k === 'End') setActive(items.length - 1);
      else if (k === 'Enter' || k === ' ') pick(active);
      else if (k === 'Escape') close(true);
      else if (k === 'Tab') { close(false); return; }
      else return;
      e.preventDefault();
      e.stopPropagation();
    });
    doc.addEventListener('click', function (e) { if (!f.contains(e.target)) close(false); });
    sel.addEventListener('change', sync);
    sync();
  }

  function setError(f, msg) {
    f = closest(f, '.gg-field, .gg-check, .gg-captcha') || f;
    f.classList.add('gg-error');
    var err = $('.gg-field__error', f);
    if (err && msg) err.textContent = msg;
    var c = $('input, textarea, select', f);
    if (c) c.setAttribute('aria-invalid', 'true');
    if (f.classList.contains('gg-captcha')) f.setAttribute('aria-invalid', 'true');
  }
  function clearError(f) {
    f = closest(f, '.gg-field, .gg-check, .gg-captcha') || f;
    if (!f.classList.contains('gg-error')) return;
    f.classList.remove('gg-error');
    var c = $('input, textarea, select', f);
    if (c) c.removeAttribute('aria-invalid');
    f.removeAttribute('aria-invalid');
    var err = $('.gg-field__error', f);
    if (err) err.textContent = f.getAttribute('data-error') || DEFAULT_ERROR;
  }
  var EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
  // check one field, checkbox row or captcha; returns true when it passes
  function checkField(f) {
    if (f.classList.contains('gg-captcha')) {
      var okc = !f.hasAttribute('data-required') || f.getAttribute('aria-checked') === 'true';
      okc ? clearError(f) : setError(f);
      return okc;
    }
    var c = $('input, textarea, select', f);
    if (!c || c.disabled) return true;
    var v = c.type === 'checkbox' ? (c.checked ? 'on' : '') : String(c.value || '').trim();
    var ok = true;
    if (c.required && !v) ok = false;
    else if (v && c.type === 'email' && !EMAIL.test(v)) ok = false;
    else if (v && c.minLength > 0 && v.length < c.minLength) ok = false;
    else if (c.getAttribute('data-match')) {
      var other = $(c.getAttribute('data-match'));
      if (other && other.value !== c.value) ok = false;
    }
    ok ? clearError(f) : setError(f);
    return ok;
  }
  // check every field in a form or container; focuses the first that fails
  function validate(scope) {
    var fields = $$('.gg-field, .gg-check, .gg-captcha', scope);
    var bad = fields.filter(function (f) { return !checkField(f); });
    if (bad.length) {
      var target = $('input, textarea, button, select', bad[0]) || bad[0];
      if (target.classList && target.classList.contains('gg-native')) target = $('.gg-field__trigger', bad[0]);
      try { target.focus({ preventScroll: true }); } catch (e) { /* ignore */ }
      var r = bad[0].getBoundingClientRect();
      if (r.top < 100 || r.bottom > innerHeight) scrollToEl(bad[0]);
    }
    return bad.length === 0;
  }

  function enhanceCheck(label) {
    if (label.__ggCheck) return;
    label.__ggCheck = true;
    var input = $('input', label);
    if (input && !$('.gg-check__box', label)) input.insertAdjacentHTML('afterend', '<span class="gg-check__box" aria-hidden="true"></span>');
    if (input) input.addEventListener('change', function () { clearError(label); });
  }

  /* reCAPTCHA stand in: ticks on click after a short spinner */
  function enhanceCaptcha(el) {
    if (el.__ggCap) return;
    el.__ggCap = true;
    el.setAttribute('role', 'checkbox');
    if (!el.hasAttribute('aria-checked')) el.setAttribute('aria-checked', 'false');
    if (!el.innerHTML.trim()) el.innerHTML = '<span class="gg-captcha__box" aria-hidden="true"></span><span class="gg-captcha__t">I\'m not a robot</span>' + ICON.recaptcha;
    if (el.tagName !== 'BUTTON') el.tabIndex = 0;
    function tick() {
      if (el.getAttribute('aria-checked') === 'true' || el.classList.contains('gg-busy')) return;
      el.classList.add('gg-busy');
      el.setAttribute('aria-busy', 'true');
      setTimeout(function () {
        el.classList.remove('gg-busy');
        el.removeAttribute('aria-busy');
        el.setAttribute('aria-checked', 'true');
        clearError(el);
        el.dispatchEvent(new Event('change', { bubbles: true }));
      }, RM ? 0 : 900);
    }
    el.addEventListener('click', tick);
    el.addEventListener('keydown', function (e) { if (el.tagName !== 'BUTTON' && (e.key === ' ' || e.key === 'Enter')) { e.preventDefault(); tick(); } });
  }

  /* toggle switch */
  function enhanceToggle(t) {
    if (t.__ggTg) return;
    t.__ggTg = true;
    if (t.classList.contains('gg-toggle--locked')) { t.setAttribute('aria-checked', 'true'); t.setAttribute('aria-disabled', 'true'); return; }
    if (!t.hasAttribute('role')) t.setAttribute('role', 'switch');
    if (!t.hasAttribute('aria-checked')) t.setAttribute('aria-checked', 'false');
    t.addEventListener('click', function () {
      t.setAttribute('aria-checked', t.getAttribute('aria-checked') === 'true' ? 'false' : 'true');
      t.dispatchEvent(new Event('change', { bubbles: true }));
    });
  }

  /* ------------------------------------------------------------------ */
  /* Popups and the gg.show registry                                     */
  /* ------------------------------------------------------------------ */
  var registry = {};
  function register(name, fn) { registry[name] = fn; }
  function preparePopup(el) {
    if (el.__ggPop) return;
    el.__ggPop = true;
    el.hidden = true;
    var panel = $('.gg-popup__panel', el);
    if (!panel) return;
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-modal', 'true');
    panel.tabIndex = -1;
    var title = $('.gg-popup__title', panel);
    if (title) { if (!title.id) title.id = 'gg-pt-' + (++uid); panel.setAttribute('aria-labelledby', title.id); }
    if (!$('.gg-popup__close', panel)) panel.insertAdjacentHTML('afterbegin', '<button type="button" class="gg-popup__close" data-popup-close aria-label="Close">' + ICON.close + '</button>');
    var icon = $('.gg-popup__icon', panel);
    if (icon && !icon.innerHTML.trim()) icon.innerHTML = icon.classList.contains('gg-popup__icon--mark') ? MARK : ICON.check;
    el.addEventListener('click', function (e) { if (e.target === el) closePopup(el); });
  }
  function openPopup(id, opener) {
    var el = typeof id === 'string' ? doc.getElementById(id) : id;
    if (!el || !el.classList.contains('gg-popup')) return false;
    preparePopup(el);
    if (!el.hidden) return true;
    enhance(el);
    el.hidden = false;
    el.__ggLast = opener || doc.activeElement;
    el.__ggLayer = { trap: el, close: function () { closePopup(el); } };
    pushLayer(el.__ggLayer);
    requestAnimationFrame(function () { requestAnimationFrame(function () { el.classList.add('gg-open'); }); });
    var panel = $('.gg-popup__panel', el);
    var first = $('input, textarea, select', panel);
    (first || panel).focus({ preventScroll: true });
    el.dispatchEvent(new CustomEvent('gg:open', { bubbles: true }));
    return true;
  }
  function closePopup(id) {
    var el = typeof id === 'string' ? doc.getElementById(id) : id;
    if (!el) { var top = $$('.gg-popup').filter(function (p) { return !p.hidden; }).pop(); el = top; }
    if (!el || el.hidden) return false;
    el.classList.remove('gg-open');
    popLayer(el.__ggLayer);
    setTimeout(function () { el.hidden = true; }, RM ? 0 : 300);
    if (el.__ggLast && el.__ggLast.focus) el.__ggLast.focus({ preventScroll: true });
    el.dispatchEvent(new CustomEvent('gg:close', { bubbles: true }));
    return true;
  }
  doc.addEventListener('click', function (e) {
    var o = closest(e.target, '[data-popup-open]');
    if (o) { e.preventDefault(); openPopup(o.getAttribute('data-popup-open'), o); return; }
    var c = closest(e.target, '[data-popup-close]');
    if (c) { e.preventDefault(); closePopup(closest(c, '.gg-popup')); }
  });
  function show(name) {
    if (!name) return Object.keys(registry).concat($$('.gg-popup').map(function (p) { return p.id; }).filter(Boolean));
    if (registry[name]) { registry[name](); return true; }
    return openPopup(name);
  }

  /* ------------------------------------------------------------------ */
  /* Cookie consent: ggConsent in sessionStorage, ggAllowed(cat) the gate */
  /* ------------------------------------------------------------------ */
  // two categories, as the tray and the privacy policy show them: necessary (always on, never stored) and analytics
  function shapeConsent(v) { return v && typeof v === 'object' ? { analytics: !!v.analytics } : null; }
  var consentMemory = null;
  function readConsent() {
    try {
      var v = JSON.parse(sessionStorage.getItem(CONSENT_KEY));
      return shapeConsent(v) || consentMemory;
    } catch (e) { return consentMemory; }
  }
  function writeConsent(v) {
    v = shapeConsent(v);
    consentMemory = v;
    try { sessionStorage.setItem(CONSENT_KEY, JSON.stringify(v)); } catch (e) { /* memory only */ }
    emit('gg:consent', clone(v));
  }
  window.ggAllowed = function (cat) {
    if (cat === 'necessary') return true;
    var c = readConsent();
    return cat === 'analytics' && !!(c && c.analytics);
  };

  var COOKIE_CATS = [
    { key: 'necessary', title: 'Needed to run the site', body: 'Keeps you signed in and remembers your cart.', locked: true },
    { key: 'analytics', title: 'Analytics', body: 'Shows us which pages people use most.' }
  ];
  var bannerEl = null, trayEl = null, trayLayer = null, armed = false;
  function renderCookie() {
    if (!COOKIE_UI) return;
    bannerEl = doc.createElement('div');
    bannerEl.className = 'gg-cookie';
    bannerEl.setAttribute('role', 'region');
    bannerEl.setAttribute('aria-label', 'Cookies');
    bannerEl.hidden = true;
    bannerEl.innerHTML =
      '<div class="gg-cookie__in">' +
        '<div class="gg-cookie__copy"><p class="gg-cookie__h">Cookies</p>' +
        '<p class="gg-cookie__t">We use cookies to keep the site working and to understand how it is used. Read the <a href="privacy.php#cookies">cookie policy</a>.</p></div>' +
        '<div class="gg-cookie__btns"><button type="button" class="gg-btn" data-gg-cookie="all">Accept all</button><button type="button" class="gg-btn" data-gg-cookie="none">Reject all</button></div>' +
        '<button type="button" class="gg-cookie__manage" data-gg-cookie="manage">Manage settings</button>' +
      '</div>';
    trayEl = doc.createElement('div');
    trayEl.className = 'gg-tray';
    trayEl.hidden = true;
    trayEl.innerHTML =
      '<div class="gg-tray__panel" role="dialog" aria-modal="true" aria-labelledby="gg-tray-title" tabindex="-1">' +
        '<div class="gg-tray__copy">' +
          '<div class="gg-tray__text"><p class="gg-tray__eyebrow">Cookie settings</p><h2 class="gg-tray__title" id="gg-tray-title">Choose what we keep.</h2><p class="gg-tray__lead">Change your mind any time from cookie settings in the footer.</p></div>' +
          '<div class="gg-tray__btns"><button type="button" class="gg-btn" data-gg-cookie="save">Save my choices</button><button type="button" class="gg-btn gg-btn--secondary" data-gg-cookie="all">Accept all</button><button type="button" class="gg-btn gg-btn--secondary" data-gg-cookie="none">Reject all</button></div>' +
        '</div>' +
        '<div class="gg-tray__cats">' + COOKIE_CATS.map(function (c, i) {
          var ctl = c.locked
            ? '<span class="gg-toggle gg-toggle--locked" role="img" aria-label="Always on"></span><span class="gg-tray__state gg-on">Always on</span>'
            : '<button type="button" class="gg-toggle" role="switch" aria-checked="false" data-cat="' + c.key + '" aria-labelledby="gg-cat-' + c.key + '"></button><span class="gg-tray__state" aria-hidden="true">Off</span>';
          return '<div class="gg-tray__cat"><span class="gg-tray__n">0' + (i + 1) + '</span><div class="gg-tray__ct"><b id="gg-cat-' + c.key + '">' + c.title + '</b><span>' + c.body + '</span></div><div class="gg-tray__ctl">' + ctl + '</div></div>';
        }).join('') + '</div>' +
        '<button type="button" class="gg-tray__close" data-gg-cookie="close" aria-label="Close">' + ICON.close + '</button>' +
      '</div>';
    // early in the focus order (right after the nav), still drawn at the foot of the screen
    var navHost = $('[data-gg="nav"]', body);
    if (navHost && navHost.parentNode === body) body.insertBefore(bannerEl, navHost.nextSibling);
    else body.insertBefore(bannerEl, body.firstChild);
    body.appendChild(trayEl);
    trayLayer = { trap: trayEl, close: closeTray };
    trayEl.addEventListener('click', function (e) { if (e.target === trayEl) closeTray(); });
    trayEl.addEventListener('change', function (e) {
      var t = e.target;
      if (t.classList && t.classList.contains('gg-toggle')) paintToggleState(t);
    });
  }
  function paintToggleState(t) {
    var s = t.nextElementSibling, on = t.getAttribute('aria-checked') === 'true';
    if (s) { s.textContent = on ? 'On' : 'Off'; s.classList.toggle('gg-on', on); }
  }
  function showBanner() {
    if (!bannerEl || readConsent()) return;
    clearTimeout(bannerEl.__ggT);
    bannerEl.hidden = false;
    requestAnimationFrame(function () { requestAnimationFrame(function () { bannerEl.classList.add('gg-open'); }); });
  }
  function hideBanner() {
    if (!bannerEl || bannerEl.hidden) return;
    bannerEl.classList.remove('gg-open');
    bannerEl.__ggT = setTimeout(function () { bannerEl.hidden = true; }, RM ? 0 : 600);
  }
  function openTray() {
    if (!trayEl || !trayEl.hidden) return;
    var c = readConsent() || {};
    $$('.gg-toggle[data-cat]', trayEl).forEach(function (t) { t.setAttribute('aria-checked', c[t.getAttribute('data-cat')] ? 'true' : 'false'); paintToggleState(t); });
    trayEl.__ggLast = doc.activeElement;
    // the banner steps aside while the tray is open
    trayEl.__ggBanner = !!(bannerEl && !bannerEl.hidden);
    if (trayEl.__ggBanner) hideBanner();
    trayEl.hidden = false;
    pushLayer(trayLayer);
    requestAnimationFrame(function () { requestAnimationFrame(function () { trayEl.classList.add('gg-open'); }); });
    $('.gg-tray__panel', trayEl).focus({ preventScroll: true });
  }
  function closeTray() {
    if (!trayEl || trayEl.hidden) return;
    trayEl.classList.remove('gg-open');
    popLayer(trayLayer);
    setTimeout(function () { trayEl.hidden = true; }, RM ? 0 : 300);
    // back comes the banner only when no choice was saved
    if (trayEl.__ggBanner) { trayEl.__ggBanner = false; if (!readConsent()) showBanner(); }
    var back = trayEl.__ggLast;
    if (back && bannerEl && bannerEl.contains(back) && bannerEl.hidden) back = null;
    if (back && back.focus) back.focus({ preventScroll: true });
  }
  function setAll(v) {
    writeConsent({ analytics: v });
    hideBanner();
    closeTray();
  }
  doc.addEventListener('click', function (e) {
    var b = closest(e.target, '[data-gg-cookie]');
    if (!b) return;
    e.preventDefault();
    var a = b.getAttribute('data-gg-cookie');
    if (a === 'all') setAll(true);
    else if (a === 'none') setAll(false);
    else if (a === 'manage') openTray();
    else if (a === 'close') closeTray();
    else if (a === 'save') {
      var next = { analytics: false };
      $$('.gg-toggle[data-cat]', trayEl).forEach(function (t) { next[t.getAttribute('data-cat')] = t.getAttribute('aria-checked') === 'true'; });
      writeConsent(next);
      hideBanner();
      closeTray();
    }
  });
  // the banner appears 1.2s after the page settles; the homepage arms it after its preloader
  function arm(delay) {
    if (armed) return;
    armed = true;
    if (readConsent()) return;
    setTimeout(showBanner, delay != null ? delay : (RM ? 300 : 1200));
  }

  /* ------------------------------------------------------------------ */
  /* Unbuilt tooltip                                                     */
  /* ------------------------------------------------------------------ */
  var tipEl = null, tipTimer = 0;
  function tip(target, text) {
    if (!tipEl) {
      tipEl = doc.createElement('div');
      tipEl.className = 'gg-tip';
      tipEl.setAttribute('role', 'status');
      body.appendChild(tipEl);
    }
    tipEl.textContent = text || 'Page not built yet';
    var r = target.getBoundingClientRect();
    tipEl.classList.add('gg-on');
    var w = tipEl.offsetWidth, h = tipEl.offsetHeight;
    var x = clamp(r.left + r.width / 2 - w / 2, 8, innerWidth - w - 8), y = r.top - h - 12, below = false;
    if (y < 8) { y = r.bottom + 12; below = true; }
    tipEl.classList.toggle('gg-below', below);
    tipEl.style.left = x + 'px';
    tipEl.style.top = y + 'px';
    tipEl.style.setProperty('--gg-ax', (r.left + r.width / 2 - x) + 'px');
    clearTimeout(tipTimer);
    tipTimer = setTimeout(function () { tipEl.classList.remove('gg-on'); }, 1600);
  }
  doc.addEventListener('click', function (e) {
    var a = closest(e.target, '[data-unbuilt]');
    if (!a) return;
    e.preventDefault();
    e.stopPropagation();
    tip(a, a.getAttribute('data-unbuilt') || 'Page not built yet');
  }, true);
  window.addEventListener('scroll', function () { if (tipEl) tipEl.classList.remove('gg-on'); }, { passive: true });

  /* ------------------------------------------------------------------ */
  /* Binary break: dithered 0 and 1 glyphs where one ground meets another */
  /* ------------------------------------------------------------------ */
  var SEAM_COL = { white: '#FFFFFF', paper: '#F4F3EE', warm: '#F4F3EE', grey: '#E9E9E9', dark: '#1D1D1D', offblack: '#121212', foot: '#121212' };
  var CELL = 14, CW = 7.7;
  function opaque(c) { return !!c && c !== 'transparent' && !/rgba\([^)]*,\s*0\)$/.test(c); }
  function bgOf(el) { return getComputedStyle(el).backgroundColor; }
  function inFlow(el) {
    if (!el.getClientRects().length) return false;
    var cs = getComputedStyle(el);
    return cs.visibility !== 'hidden' && cs.position !== 'absolute' && cs.position !== 'fixed' && !/^(SCRIPT|STYLE|TEMPLATE)$/.test(el.tagName);
  }
  function sibling(el, dir) {
    var n = el;
    while ((n = dir < 0 ? n.previousElementSibling : n.nextElementSibling)) if (inFlow(n) && !n.classList.contains('gg-seam')) return n;
    return null;
  }
  function ancestorBg(el) {
    for (var p = el; p && p.nodeType === 1; p = p.parentElement) { var c = bgOf(p); if (opaque(c)) return c; }
    return bgOf(root);
  }
  /* the colour a seam meets: the ground of the element above it at its bottom edge (dir -1), or of the
     element below it at its top edge (dir 1), followed down through children that reach that edge */
  function groundAt(seam, dir) {
    var n = null;
    for (var p = seam; p && p !== body && !n; p = p.parentElement) n = sibling(p, dir);
    if (!n) return ancestorBg(seam.parentElement);
    var edge = dir < 0 ? n.getBoundingClientRect().bottom : n.getBoundingClientRect().top;
    var colour = null, cur = n;
    while (cur) {
      var c = bgOf(cur);
      if (opaque(c)) colour = c;
      var kids = [].filter.call(cur.children, inFlow), k = dir < 0 ? kids[kids.length - 1] : kids[0];
      if (!k) break;
      var r = k.getBoundingClientRect();
      if (Math.abs((dir < 0 ? r.bottom : r.top) - edge) > 1) break;
      cur = k;
    }
    return colour || ancestorBg(n.parentElement);
  }
  function lum(c) {
    var m = /(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)\D+(\d+(?:\.\d+)?)/.exec(c || '');
    if (!m) { var h = (c || '').replace('#', ''); m = [0, parseInt(h.substr(0, 2), 16), parseInt(h.substr(2, 2), 16), parseInt(h.substr(4, 2), 16)]; }
    return (0.2126 * m[1] + 0.7152 * m[2] + 0.0722 * m[3]) / 255;
  }
  function named(v) { return v ? (SEAM_COL[v] || v) : ''; }
  function h01(a, b, c) { return hash3(a, b, c) / 4294967296; }
  function smooth(t) { return t * t * (3 - 2 * t); }
  function noise(x, y, s) {
    var xi = Math.floor(x), yi = Math.floor(y), fx = smooth(x - xi), fy = smooth(y - yi);
    var a = h01(xi, yi, s), b = h01(xi + 1, yi, s), c = h01(xi, yi + 1, s), d = h01(xi + 1, yi + 1, s);
    var top = a + (b - a) * fx, bot = c + (d - c) * fx;
    return top + (bot - top) * fy;
  }
  var seams = [];
  function refreshSeams() { seams.forEach(function (el) { if (doc.contains(el)) el.__ggSeamRefresh(); }); }
  window.addEventListener('load', refreshSeams);
  window.addEventListener('gg:cart', function () { setTimeout(refreshSeams, 50); });
  function enhanceSeam(el) {
    if (el.__ggSeam) return;
    el.__ggSeam = true;
    el.setAttribute('aria-hidden', 'true');
    var cv = doc.createElement('canvas');
    el.appendChild(cv);
    var seed = 7, w = 0, hgt = 0, last = -1, vis = false, from = '', to = '', ink = '';
    /* the two grounds are read from the page (data-top and data-bottom override, data-from and data-to are only
       a fallback); two dark grounds draw their glyphs in warm white, as the homepage seam does; data-ink overrides */
    function grounds() {
      var f = named(el.getAttribute('data-top')) || groundAt(el, -1) || named(el.getAttribute('data-from')) || SEAM_COL.paper;
      var t = named(el.getAttribute('data-bottom')) || groundAt(el, 1) || named(el.getAttribute('data-to')) || SEAM_COL.foot;
      var i = named(el.getAttribute('data-ink')) || (lum(f) < 0.2 && lum(t) < 0.2 ? SEAM_COL.warm : '');
      if (f === from && t === to && i === ink) return false;
      from = f; to = t; ink = i;
      el.style.setProperty('--gg-seam-from', from);
      el.style.setProperty('--gg-seam-to', to);
      return true;
    }
    el.__ggSeamRefresh = function () { if (grounds()) { last = -1; update(); } };
    seams.push(el);
    function draw(prog) {
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = el.clientWidth, H = el.clientHeight;
      if (w !== W || hgt !== H) { w = W; hgt = H; cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      var x = cv.getContext('2d');
      x.setTransform(dpr, 0, 0, dpr, 0, 0);
      x.clearRect(0, 0, W, H);
      x.fillStyle = from;
      x.fillRect(0, 0, W, H);
      x.font = '500 10.4px "Schibsted Grotesk", sans-serif';
      x.textAlign = 'center';
      x.textBaseline = 'middle';
      var cols = Math.ceil(W / CW), rows = Math.ceil(H / CELL), mid = rows / 2 + (0.5 - prog) * 0.26 * rows;
      for (var c = 0; c < cols; c++) {
        // whole pixel cell edges: overlapping soft edges would let the ground above show through as faint lines
        var cx = Math.round(c * CW), cw = Math.round((c + 1) * CW) - cx;
        var m = mid + (noise(c * 0.045 + prog * 0.4, 0, seed) - 0.5) * 0.14 * rows + (noise(c * 0.12, 1, seed + 1) - 0.5) * 0.08 * rows + (noise(c * 0.33, 2, seed + 2) - 0.5) * 0.04 * rows;
        for (var r = 0; r < rows; r++) {
          var d = r + 0.5 - m, below = d > 0, ad = Math.abs(d), edgeRow = r === 0 || (r + 1) * CELL > H - 2;
          var n1 = noise(c * 0.09, r * 0.8, seed + 3) * 0.86 + h01(c, r, seed + 4) * 0.14;
          var n2 = noise(c * 0.2, r, seed + 6) * 0.8 + h01(c, r, seed + 7) * 0.2;
          var flip = !edgeRow && ad < -1.1 * Math.log(Math.max(0.01, 1 - n1)) * 0.42;
          var dust = !edgeRow && !flip && ad < -1.4 * Math.log(Math.max(0.01, n2)) * 2.2;
          var other = ink || (below ? from : to);
          if (below) { x.fillStyle = to; x.fillRect(cx, r * CELL, cw, CELL); }
          if (flip) {
            if (h01(c, r, seed + 8) < (ink ? 0.34 : 0.82)) { x.fillStyle = other; x.fillRect(cx, r * CELL, cw, CELL); }
          } else if (dust) {
            x.globalAlpha = 0.12 + Math.max(0, 1 - ad / 7) * 0.6;
            x.fillStyle = other;
            x.fillText(h01(c, r, seed + 5) < 0.5 ? '0' : '1', c * CW + CW / 2, r * CELL + CELL * 0.58);
            x.globalAlpha = 1;
          }
        }
      }
    }
    function update() {
      var r = el.getBoundingClientRect();
      var p = RM ? 0.5 : clamp((innerHeight - r.top) / innerHeight, 0, 1);
      var k = Math.round(p * 60);
      if (k === last && w === el.clientWidth) return;
      last = k;
      draw(p);
    }
    new IntersectionObserver(function (es) { vis = es[0].isIntersecting; if (vis) { grounds(); last = -1; update(); } }, { rootMargin: '400px 0px' }).observe(el);
    if (!RM) window.addEventListener('scroll', function () { if (vis) update(); }, { passive: true });
    window.addEventListener('resize', function () { grounds(); last = -1; if (vis) update(); });
    if (doc.fonts && doc.fonts.ready) doc.fonts.ready.then(function () { last = -1; update(); });
    grounds();
    update();
  }

  /* ------------------------------------------------------------------ */
  /* Drag carousels with dots                                            */
  /* ------------------------------------------------------------------ */
  function carousel(el) {
    if (el.__ggRail) return el.__ggRail;
    var dots = doc.createElement('div');
    dots.className = 'gg-dots';
    el.parentNode.insertBefore(dots, el.nextSibling);
    if (!el.hasAttribute('tabindex')) el.tabIndex = 0;
    if (!el.hasAttribute('role')) el.setAttribute('role', 'region');
    if (!el.hasAttribute('aria-label')) el.setAttribute('aria-label', 'Carousel');
    function items() { return [].slice.call(el.children).filter(function (c) { return c.offsetWidth > 0; }); }
    function current() {
      var its = items(), best = 0, bd = Infinity, left = el.getBoundingClientRect().left + (parseFloat(getComputedStyle(el).scrollPaddingLeft) || 0);
      its.forEach(function (it, i) { var d = Math.abs(it.getBoundingClientRect().left - left); if (d < bd) { bd = d; best = i; } });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 2) best = its.length - 1;
      return best;
    }
    function goTo(i) {
      var its = items();
      i = clamp(i, 0, its.length - 1);
      if (!its[i]) return;
      el.scrollTo({ left: its[i].offsetLeft - its[0].offsetLeft, behavior: RM ? 'auto' : 'smooth' });
    }
    function paint() {
      var its = items(), need = el.scrollWidth > el.clientWidth + 4;
      dots.hidden = !need;
      if (!need) return;
      if (dots.children.length !== its.length) {
        dots.innerHTML = its.map(function (it, i) { return '<button type="button" aria-label="Go to item ' + (i + 1) + '"></button>'; }).join('');
      }
      var a = current();
      [].forEach.call(dots.children, function (d, i) { d.setAttribute('aria-current', i === a ? 'true' : 'false'); });
    }
    dots.addEventListener('click', function (e) {
      var b = closest(e.target, 'button');
      if (b) goTo([].indexOf.call(dots.children, b));
    });
    el.addEventListener('keydown', function (e) {
      if (e.target !== el) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); goTo(current() + 1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); goTo(current() - 1); }
    });
    var raf = 0;
    el.addEventListener('scroll', function () { if (!raf) raf = requestAnimationFrame(function () { raf = 0; paint(); }); }, { passive: true });
    // mouse drag (touch scrolls natively)
    var down = false, moved = false, sx = 0, sl = 0;
    el.addEventListener('pointerdown', function (e) {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      down = true; moved = false; sx = e.clientX; sl = el.scrollLeft;
    });
    window.addEventListener('pointermove', function (e) {
      if (!down) return;
      var dx = e.clientX - sx;
      if (!moved && Math.abs(dx) > 4) { moved = true; el.classList.add('gg-drag'); }
      if (moved) el.scrollLeft = sl - dx;
    });
    window.addEventListener('pointerup', function () {
      if (!down) return;
      down = false;
      if (moved) {
        var i = current();
        el.classList.remove('gg-drag');
        goTo(i);
        el.addEventListener('click', function stop(ev) { ev.preventDefault(); ev.stopPropagation(); el.removeEventListener('click', stop, true); }, true);
        setTimeout(function () { moved = false; }, 0);
      }
    });
    if (window.ResizeObserver) new ResizeObserver(paint).observe(el);
    window.addEventListener('resize', paint);
    paint();
    el.__ggRail = { go: goTo, current: current, refresh: paint };
    return el.__ggRail;
  }

  /* ------------------------------------------------------------------ */
  /* Reveals and image fades                                             */
  /* ------------------------------------------------------------------ */
  var revealIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    var shown = entries.filter(function (e) { return e.isIntersecting; }).map(function (e) { return e.target; });
    shown.sort(function (a, b) { return a.compareDocumentPosition(b) & 4 ? -1 : 1; });
    shown.forEach(function (el, i) {
      revealIO.unobserve(el);
      if (!el.style.getPropertyValue('--gg-d')) el.style.setProperty('--gg-d', Math.min(i * 90, 540) + 'ms');
      el.classList.add('gg-in');
      if (el.__ggText != null) setTimeout(function () { el.textContent = el.__ggText; el.__ggText = null; }, 1700);
    });
  }, { rootMargin: '0px 0px -8% 0px' }) : null;

  function splitLines(el) {
    if (el.children.length || !el.textContent.trim()) return;
    var text = el.textContent.replace(/\s+/g, ' ').trim();
    var words = text.split(' ');
    el.innerHTML = words.map(function (w) { return '<span class="gg-w">' + esc(w) + '</span>'; }).join(' ');
    var lines = [], top = null;
    $$('.gg-w', el).forEach(function (s) {
      if (top === null || Math.abs(s.offsetTop - top) > 2) { lines.push([]); top = s.offsetTop; }
      lines[lines.length - 1].push(s.textContent);
    });
    el.innerHTML = lines.map(function (l, i) { return '<span class="gg-line"><span style="--gg-ld:' + (i * 80) + 'ms">' + esc(l.join(' ')) + '</span></span>'; }).join('');
    el.__ggText = text;
    el.classList.add('gg-split');
  }
  function enhanceReveal(el) {
    if (el.__ggRev) return;
    el.__ggRev = true;
    if (RM || !revealIO) { el.classList.add('gg-in'); return; }
    if (el.getAttribute('data-reveal') === 'lines') {
      var ready = doc.fonts && doc.fonts.ready ? doc.fonts.ready : Promise.resolve();
      ready.then(function () { splitLines(el); revealIO.observe(el); });
    } else {
      revealIO.observe(el);
    }
  }
  function enhanceImg(img) {
    if (img.__ggImg) return;
    img.__ggImg = true;
    function on() { img.classList.add('gg-on'); }
    function decoded() { (img.decode ? img.decode().catch(function () {}) : Promise.resolve()).then(on); }
    if (img.complete && img.naturalWidth) decoded();
    else {
      img.addEventListener('load', decoded, { once: true });
      img.addEventListener('error', on, { once: true });
    }
  }

  /* ------------------------------------------------------------------ */
  /* Image parallax, lazy decoding and lazy backgrounds                  */
  /* Every photo or film that fills a clipped frame moves inside it on   */
  /* scroll, scaled so the overscan always covers the travel. Not on the */
  /* homepage, not under reduced motion, not on logos, icons, card art,  */
  /* small images, or anything under data-parallax="off" or already      */
  /* moved by its page.                                                  */
  /* ------------------------------------------------------------------ */
  var PLX_SHARE = 0.06, PLX_MAX = 56, PLX_MIN_W = 160, PLX_MIN_H = 120;
  var media = [], plx = [], plxRaf = 0;
  function clipFrame(el) {
    for (var p = el.parentElement; p && p !== body; p = p.parentElement) {
      var cs = getComputedStyle(p);
      if (cs.overflowX !== 'visible' || cs.overflowY !== 'visible') return p;
    }
    return null;
  }
  function plxFrame(el) {
    if (!KIT_PAGE || RM || !el.getClientRects().length) return null;
    if (closest(el, '[data-parallax="off"], .gg-gc, .gg-tile, .gg-nav, .gg-footer, .gg-logo, .gg-emblem, .gg-popup, .gg-cookie, .gg-tray')) return null;
    if (el.tagName === 'IMG' && /\.svg(?:[?#]|$)/i.test(el.currentSrc || el.src || '')) return null;
    if (!el.__ggPlx) { var tf = getComputedStyle(el).transform; if (tf && tf !== 'none') return null; }
    var f = clipFrame(el);
    if (!f) return null;
    var er = el.getBoundingClientRect(), fr = f.getBoundingClientRect();
    if (fr.width < PLX_MIN_W || fr.height < PLX_MIN_H) return null;
    // the photo has to fill its frame, or the scale would show at its edges
    if (er.left > fr.left + 2 || er.top > fr.top + 2 || er.right < fr.right - 2 || er.bottom < fr.bottom - 2) return null;
    return f;
  }
  function plxMeasure() {
    plx.forEach(function (it) { it.el.style.transform = ''; it.el.classList.remove('gg-plx'); it.el.__ggPlx = false; });
    plx = [];
    media.forEach(function (el) {
      if (!doc.contains(el)) return;
      var f = plxFrame(el);
      if (!f) return;
      var r = f.getBoundingClientRect(), h = r.height, vh = innerHeight;
      var A = Math.min(PLX_MAX, h * PLX_SHARE);
      // where the frame sits with the page at the top: a frame already in view starts its travel from there
      var p0 = clamp((r.top + window.scrollY + h / 2 - vh / 2) / (vh / 2 + h / 2), -0.8, 1);
      el.__ggPlx = true;
      el.classList.add('gg-plx');
      plx.push({ el: el, frame: f, A: A, p0: p0, s: 1 + (2 * A + 2) / h });
    });
    plxUpdate();
  }
  function plxUpdate() {
    plxRaf = 0;
    var vh = innerHeight;
    plx.forEach(function (it) {
      var r = it.frame.getBoundingClientRect();
      if (r.bottom < -100 || r.top > vh + 100) return;
      var p = clamp((r.top + r.height / 2 - vh / 2) / (vh / 2 + r.height / 2), -1, it.p0);
      var y = -it.A * (2 * (p + 1) / (it.p0 + 1) - 1);
      it.el.style.transform = 'translate3d(0, ' + y.toFixed(2) + 'px, 0) scale(' + it.s.toFixed(4) + ')';
    });
  }
  function plxQueue() { if (!plxRaf && plx.length) plxRaf = requestAnimationFrame(plxUpdate); }
  var plxSoon = 0;
  function plxRemeasure() { clearTimeout(plxSoon); plxSoon = setTimeout(plxMeasure, 60); }
  if (KIT_PAGE && !RM) {
    window.addEventListener('scroll', plxQueue, { passive: true });
    window.addEventListener('resize', plxRemeasure);
    window.addEventListener('load', plxRemeasure);
  }
  function enhanceMedia(el) {
    if (!KIT_PAGE || el.__ggMedia) return;
    el.__ggMedia = true;
    if (el.tagName === 'IMG' && !el.hasAttribute('decoding')) el.decoding = 'async';
    media.push(el);
    if (!RM) plxRemeasure();
  }
  // CSS background photos: <div data-bg="assets/img/x.jpg"> loads only when it comes within 600px of the screen
  var bgIO = 'IntersectionObserver' in window ? new IntersectionObserver(function (entries) {
    entries.forEach(function (e) {
      if (!e.isIntersecting) return;
      bgIO.unobserve(e.target);
      var el = e.target, url = el.getAttribute('data-bg'), im = new Image();
      im.onload = im.onerror = function () { el.style.backgroundImage = 'url("' + url + '")'; el.classList.add('gg-on'); };
      im.src = url;
    });
  }, { rootMargin: '600px 0px' }) : null;
  function enhanceBg(el) {
    if (el.__ggBg) return;
    el.__ggBg = true;
    if (bgIO) bgIO.observe(el); else el.style.backgroundImage = 'url("' + el.getAttribute('data-bg') + '")';
  }
  // QA: every image with its loading, whether it is on the first screen and whether it parallaxes
  function imagesReport() {
    return $$('img, video').map(function (el) {
      var r = el.getBoundingClientRect();
      return { src: (el.currentSrc || el.src || '').split('/').pop(), top: Math.round(r.top + window.scrollY), firstScreen: r.top + window.scrollY < innerHeight, loading: el.getAttribute('loading') || 'eager', decoding: el.getAttribute('decoding') || '', parallax: !!el.__ggPlx };
    });
  }

  /* receipt rows: pending flips to ready after about 4s */
  function enhanceReceipt(el) {
    if (el.__ggRc) return;
    el.__ggRc = true;
    if (!el.innerHTML.trim()) {
      el.innerHTML = '<span class="gg-receipt__ready">' + ICON.download + 'Download receipt</span><span class="gg-receipt__pending" aria-hidden="true">' + ICON.download + 'Receipt pending</span>';
    }
    if (el.getAttribute('data-receipt') === 'pending' && !el.hasAttribute('data-stay')) {
      setTimeout(function () { el.setAttribute('data-receipt', 'ready'); }, RM ? 0 : 4000);
    }
  }

  /* pagination: 1, 2, ..., Next; never ends on the last page number */
  function pager(el, opts) {
    opts = opts || {};
    var pages = opts.pages || parseInt(el.getAttribute('data-pages'), 10) || 4;
    var cur = opts.current || parseInt(el.getAttribute('data-current'), 10) || 1;
    el.classList.add('gg-pager');
    el.setAttribute('role', 'navigation');
    if (!el.getAttribute('aria-label')) el.setAttribute('aria-label', 'Pages');
    function render() {
      /* two numbers, the current one included, then a gap and Next, so the row never
         ends on the last page number and never reveals the total; on the last page
         there is nothing after it, so the gap goes and Next rests */
      var first = pages < 2 ? 1 : Math.max(1, Math.min(cur, pages) - (cur > 1 ? 1 : 0));
      var nums = pages < 2 ? [1] : [first, first + 1];
      var html = nums.map(function (n) { return '<button type="button" class="gg-pager__item" data-p="' + n + '"' + (n === cur ? ' aria-current="page"' : '') + '>' + n + '</button>'; }).join('');
      if (pages > 1 && cur < pages) html += '<span class="gg-pager__gap" aria-hidden="true">…</span>';
      html += '<button type="button" class="gg-pager__item" data-p="next"' + (cur >= pages ? ' aria-disabled="true"' : '') + '>Next</button>';
      el.innerHTML = html;
    }
    el.addEventListener('click', function (e) {
      var b = closest(e.target, '[data-p]');
      if (!b) return;
      var p = b.getAttribute('data-p') === 'next' ? cur + 1 : parseInt(b.getAttribute('data-p'), 10);
      if (p < 1 || p > pages || p === cur) return;
      cur = p;
      render();
      if (opts.onPage) opts.onPage(cur);
      el.dispatchEvent(new CustomEvent('gg:page', { bubbles: true, detail: { page: cur } }));
    });
    render();
    return { go: function (p) { cur = clamp(p, 1, pages); render(); }, page: function () { return cur; } };
  }

  /* ------------------------------------------------------------------ */
  /* Smooth scroll (wheel and trackpad only; native on touch; off on     */
  /* reduced motion)                                                     */
  /* ------------------------------------------------------------------ */
  var scrollTarget = null;
  function navOffset() { return MOBILE.matches ? 96 : 120; }
  function scrollToEl(el) {
    var y = el.getBoundingClientRect().top + window.scrollY - navOffset();
    if (scrollTarget) scrollTarget(Math.max(0, y));
    else window.scrollTo({ top: Math.max(0, y), behavior: RM ? 'auto' : 'smooth' });
  }
  (function smoothScroll() {
    if (!KIT_PAGE || RM || !FINE || body.getAttribute('data-smooth') === 'off') return;
    var K = 9, target = window.scrollY, cur = target, raf = 0, last = 0;
    function max() { return root.scrollHeight - innerHeight; }
    function run() { if (!raf) { cur = window.scrollY; last = performance.now(); raf = requestAnimationFrame(tick); } }
    function tick(now) {
      var dt = Math.min(0.05, (now - last) / 1000);
      last = now;
      cur += (target - cur) * (1 - Math.exp(-K * dt));
      if (Math.abs(target - cur) < 0.4) { cur = target; window.scrollTo(0, cur); raf = 0; return; }
      window.scrollTo(0, cur);
      raf = requestAnimationFrame(tick);
    }
    scrollTarget = function (y) { target = clamp(y, 0, max()); run(); };
    window.addEventListener('wheel', function (e) {
      if (e.ctrlKey || root.classList.contains('gg-lock')) return;
      var el = e.target;
      while (el && el !== body && el.nodeType === 1) {
        if (el.scrollHeight > el.clientHeight + 2 && /(auto|scroll)/.test(getComputedStyle(el).overflowY)) return;
        el = el.parentElement;
      }
      e.preventDefault();
      var d = e.deltaY * (e.deltaMode === 1 ? 16 : e.deltaMode === 2 ? innerHeight : 1);
      target = clamp((raf ? target : window.scrollY) + d, 0, max());
      run();
    }, { passive: false });
    window.addEventListener('scroll', function () { if (!raf) target = cur = window.scrollY; }, { passive: true });
  })();

  /* ------------------------------------------------------------------ */
  /* Logo vortex: rings of the names turning round a white centre        */
  /* ------------------------------------------------------------------ */
  var vortexCount = 0;
  function vortex(el, opts) {
    if (el.__ggVx) return el.__ggVx;
    opts = opts || {};
    vortexCount++;
    if (vortexCount > 1 && window.console) console.warn('gg.vortex: the logo rings appear once per page');
    var cv = doc.createElement('canvas');
    el.appendChild(cv);
    var ctx = cv.getContext('2d');
    var brands = (window.GG_BRANDS || []).filter(function (b) { return b.l; });
    var SPR = 1300, R0 = 600, rings = [];
    function seeded(s) { return function () { s = (s * 16807) % 2147483647; return s / 2147483647; }; }
    function makeRing(i) {
      var c = doc.createElement('canvas');
      c.width = c.height = SPR;
      var x = c.getContext('2d');
      x.translate(SPR / 2, SPR / 2);
      x.fillStyle = '#E9E9E9';
      var N = 24, sz = 46;
      for (var a = 0; a < N; a++) {
        var b = brands[(a + i) % brands.length];
        if (!b) continue;
        x.save();
        x.rotate(a / N * Math.PI * 2 + i * 0.13);
        x.translate(0, -R0);
        x.scale(sz / 24, sz / 24);
        x.translate(-12, -12);
        x.fill(new Path2D(b.l));
        x.restore();
      }
      x.fillStyle = 'rgba(233,233,233,.28)';
      var rd = R0 - 34, nd = Math.floor(2 * Math.PI * rd / 14);
      for (var d = 0; d < nd; d++) {
        var ang = d / nd * Math.PI * 2;
        x.beginPath();
        x.arc(Math.cos(ang) * rd, Math.sin(ang) * rd, 1.3, 0, 7);
        x.fill();
      }
      return c;
    }
    var count = opts.rings || 22;
    for (var i = 0; i < count; i++) rings.push({ img: makeRing(i), z: 1 + i * 0.62, rot: i * 0.7, sp: (i % 2 ? 1 : -1) * (0.035 + (i % 5) * 0.012) });
    var raf = 0, lastT = 0, vis = true;
    function draw(now) {
      var dt = Math.min(0.05, (now - (lastT || now)) / 1000);
      lastT = now;
      var dpr = Math.min(window.devicePixelRatio || 1, 2), W = el.clientWidth, H = el.clientHeight;
      if (cv.width !== Math.round(W * dpr) || cv.height !== Math.round(H * dpr)) { cv.width = Math.round(W * dpr); cv.height = Math.round(H * dpr); }
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      ctx.clearRect(0, 0, W, H);
      var cx = W * (opts.x != null ? opts.x : 0.5), cy = H * (opts.y != null ? opts.y : 0.5);
      var f = Math.min(W, H) * (opts.scale || 0.9), camZ = -0.2;
      for (var k = rings.length - 1; k >= 0; k--) {
        var r = rings[k];
        r.rot += r.sp * dt * (opts.speed || 1);
        var dz = r.z - camZ;
        if (dz < 0.12) continue;
        var sc = (f / dz) / R0;
        ctx.save();
        ctx.globalAlpha = Math.min(1, (dz - 0.12) * 2.2) * Math.min(1, 3.2 / dz + 0.15);
        ctx.translate(cx, cy);
        ctx.rotate(r.rot);
        ctx.drawImage(r.img, -SPR / 2 * sc, -SPR / 2 * sc, SPR * sc, SPR * sc);
        ctx.restore();
      }
      ctx.globalAlpha = 1;
      ctx.fillStyle = '#E9E9E9';
      ctx.beginPath();
      ctx.arc(cx, cy, opts.disc || 12, 0, 7);
      ctx.fill();
      if (!RM && vis) raf = requestAnimationFrame(draw);
      else raf = 0;
    }
    new IntersectionObserver(function (es) {
      vis = es[0].isIntersecting;
      if (vis && !raf && !RM) { lastT = 0; raf = requestAnimationFrame(draw); }
    }).observe(el);
    window.addEventListener('resize', function () { if (RM) draw(performance.now()); });
    draw(performance.now());
    el.__ggVx = { stop: function () { cancelAnimationFrame(raf); vis = false; } };
    return el.__ggVx;
  }

  /* ------------------------------------------------------------------ */
  /* Enhance a subtree (runs on load and on anything added later)        */
  /* ------------------------------------------------------------------ */
  function each(scope, sel, fn) {
    if (scope.nodeType === 1 && scope.matches(sel)) fn(scope);
    $$(sel, scope).forEach(fn);
  }
  function enhance(scope) {
    scope = scope || body;
    if (scope.nodeType !== 1) return;
    fillMarks(scope);
    each(scope, '.gg-btn', enhanceBtn);
    each(scope, '.gg-field', enhanceField);
    each(scope, '.gg-check', enhanceCheck);
    each(scope, '.gg-captcha', enhanceCaptcha);
    each(scope, '.gg-toggle', enhanceToggle);
    each(scope, '.gg-popup', preparePopup);
    each(scope, '.gg-seam', enhanceSeam);
    each(scope, '[data-carousel]', carousel);
    each(scope, '[data-reveal]', enhanceReveal);
    each(scope, 'img.gg-ldimg', enhanceImg);
    each(scope, 'img, video', enhanceMedia);
    each(scope, '[data-bg]', enhanceBg);
    each(scope, '.gg-receipt', enhanceReceipt);
    each(scope, '[data-pager]', function (el) { if (!el.__ggPg) { el.__ggPg = pager(el); } });
    each(scope, '[data-vortex]', function (el) { vortex(el); });
    paintPrices(scope);
  }

  /* ------------------------------------------------------------------ */
  /* Start                                                               */
  /* ------------------------------------------------------------------ */
  //renderNav();
  //renderFooter();
  renderCookie();
  enhance(body);
  if (navEl) enhance(navEl);

  register('cookie-settings', openTray);
  register('cookie-banner', showBanner);
  register('menu', function () { if (menuLayer) menuLayer.open(); });
  register('currency', function () { if (cyLayer) cyLayer.open(); });

  if (COOKIE_UI && COOKIE_MODE !== 'manual') {
    if (doc.readyState === 'complete') arm();
    else window.addEventListener('load', function () { arm(); });
  }

  if ('MutationObserver' in window) {
    var pending = [], queued = false;
    new MutationObserver(function (records) {
      records.forEach(function (r) { [].forEach.call(r.addedNodes, function (n) { if (n.nodeType === 1) pending.push(n); }); });
      if (!queued && pending.length) {
        queued = true;
        requestAnimationFrame(function () {
          queued = false;
          var list = pending; pending = [];
          list.forEach(function (n) { if (doc.contains(n)) enhance(n); });
        });
      }
    }).observe(body, { childList: true, subtree: true });
  }

  /* ------------------------------------------------------------------ */
  /* Public namespace                                                    */
  /* ------------------------------------------------------------------ */
  var api = {
    version: VERSION,
    state: function () { return clone(state); },
    reset: function () { state = freshState(); save(); paintNav(); paintPrices(); emit('gg:cart', { count: state.cart.length }); return clone(state); },
    currency: currency,
    currencies: clone(CURRENCIES),
    rates: clone(RATES),
    money: money,
    price: price,
    priceText: priceText,
    convert: convert,
    saveText: saveText,
    faceText: faceText,
    consent: function () { return clone(readConsent()); },
    allowed: window.ggAllowed,
    show: show,
    register: register,
    popup: { open: openPopup, close: closePopup, register: register },
    cart: cart,
    signIn: signIn,
    signOut: signOut,
    next: nextUrl,
    go: go,
    href: withCarry,
    nav: { hold: holdNav, reveal: revealNav, refresh: paintNav },
    cookie: { arm: arm, open: openTray, banner: showBanner },
    field: { validate: validate, check: checkField, error: setError, clear: clearError },
    validate: validate,
    btn: { label: setBtnLabel },
    enhance: enhance,
    carousel: carousel,
    pager: pager,
    tip: tip,
    vortex: vortex,
    scrollTo: scrollToEl,
    images: imagesReport,
    parallax: { refresh: plxMeasure },
    seams: { refresh: refreshSeams },
    logo: logo,
    icons: { mark: MARK, check: ICON.check, close: ICON.close, download: ICON.download, arrow: ICON.arrow },
    data: DATA
  };
  window.gg = Object.assign(window.gg || {}, api);
})();
