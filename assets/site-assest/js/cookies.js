/*
  GifterGateway cookie banner and settings tray.
  Banner HTML comes from header.php. Load AFTER main.js (it uses window.gg).
*/
(function () {
  'use strict';

  var gg = window.gg;
  var doc = document, body = doc.body;
  var bannerEl = doc.querySelector('.gg-cookie');
  if (!gg) return;

  var mode = body.getAttribute('data-cookie') || '';
  var enabled = body.classList.contains('gg-page') ? mode !== 'off' : (mode === 'on' || mode === 'manual');
  if (!enabled) { if (bannerEl) bannerEl.hidden = true; return; }

  var RM = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  var armed = false;

  /* ---------- Settings tray (header.php has no HTML for it, so it is built here) ---------- */
  var CATS = [
    { key: 'necessary', title: 'Needed to run the site', body: 'Keeps you signed in and remembers your cart.', locked: true },
    { key: 'analytics', title: 'Analytics', body: 'Shows us which pages people use most.' }
  ];
  var trayEl = doc.createElement('div');
  trayEl.className = 'gg-tray';
  trayEl.hidden = true;
  trayEl.innerHTML =
    '<div class="gg-tray__panel" role="dialog" aria-modal="true" aria-labelledby="gg-tray-title" tabindex="-1">' +
      '<div class="gg-tray__copy">' +
        '<div class="gg-tray__text"><p class="gg-tray__eyebrow">Cookie settings</p><h2 class="gg-tray__title" id="gg-tray-title">Choose what we keep.</h2><p class="gg-tray__lead">Change your mind any time from cookie settings in the footer.</p></div>' +
        '<div class="gg-tray__btns"><button type="button" class="gg-btn" data-gg-cookie="save">Save my choices</button><button type="button" class="gg-btn gg-btn--secondary" data-gg-cookie="all">Accept all</button><button type="button" class="gg-btn gg-btn--secondary" data-gg-cookie="none">Reject all</button></div>' +
      '</div>' +
      '<div class="gg-tray__cats">' + CATS.map(function (c, i) {
        var ctl = c.locked
          ? '<span class="gg-toggle gg-toggle--locked" role="img" aria-label="Always on"></span><span class="gg-tray__state gg-on">Always on</span>'
          : '<button type="button" class="gg-toggle" role="switch" aria-checked="false" data-cat="' + c.key + '" aria-labelledby="gg-cat-' + c.key + '"></button><span class="gg-tray__state" aria-hidden="true">Off</span>';
        return '<div class="gg-tray__cat"><span class="gg-tray__n">0' + (i + 1) + '</span><div class="gg-tray__ct"><b id="gg-cat-' + c.key + '">' + c.title + '</b><span>' + c.body + '</span></div><div class="gg-tray__ctl">' + ctl + '</div></div>';
      }).join('') + '</div>' +
      '<button type="button" class="gg-tray__close" data-gg-cookie="close" aria-label="Close">' + gg.icons.close + '</button>' +
    '</div>';
  body.appendChild(trayEl);
  gg.enhance(trayEl);

  var trayLayer = { trap: trayEl, close: closeTray };
  var lastFocus = null, bannerWasOpen = false;

  function toggles() { return [].slice.call(trayEl.querySelectorAll('.gg-toggle[data-cat]')); }
  function paintToggle(t) {
    var s = t.nextElementSibling, on = t.getAttribute('aria-checked') === 'true';
    if (s) { s.textContent = on ? 'On' : 'Off'; s.classList.toggle('gg-on', on); }
  }
  function twoFrames(fn) { requestAnimationFrame(function () { requestAnimationFrame(fn); }); }

  /* ---------- Banner ---------- */
  function showBanner() {
    if (!bannerEl || gg.consent()) return;
    clearTimeout(bannerEl.__ggT);
    bannerEl.hidden = false;
    twoFrames(function () { bannerEl.classList.add('gg-open'); });
  }
  function hideBanner() {
    if (!bannerEl || bannerEl.hidden) return;
    bannerEl.classList.remove('gg-open');
    bannerEl.__ggT = setTimeout(function () { bannerEl.hidden = true; }, RM ? 0 : 600);
  }

  /* ---------- Tray ---------- */
  function openTray() {
    if (!trayEl.hidden) return;
    var c = gg.consent() || {};
    toggles().forEach(function (t) {
      t.setAttribute('aria-checked', c[t.getAttribute('data-cat')] ? 'true' : 'false');
      paintToggle(t);
    });
    lastFocus = doc.activeElement;
    bannerWasOpen = !!(bannerEl && !bannerEl.hidden);
    if (bannerWasOpen) hideBanner();
    trayEl.hidden = false;
    gg.layer.push(trayLayer);
    twoFrames(function () { trayEl.classList.add('gg-open'); });
    trayEl.querySelector('.gg-tray__panel').focus({ preventScroll: true });
  }
  function closeTray() {
    if (trayEl.hidden) return;
    trayEl.classList.remove('gg-open');
    gg.layer.pop(trayLayer);
    setTimeout(function () { trayEl.hidden = true; }, RM ? 0 : 300);
    if (bannerWasOpen) { bannerWasOpen = false; if (!gg.consent()) showBanner(); }
    if (lastFocus && lastFocus.focus) lastFocus.focus({ preventScroll: true });
  }
  function choose(value) {
    gg.setConsent(value);
    hideBanner();
    closeTray();
  }

  /* ---------- Events ---------- */
  trayEl.addEventListener('click', function (e) { if (e.target === trayEl) closeTray(); });
  trayEl.addEventListener('change', function (e) {
    if (e.target.classList.contains('gg-toggle')) paintToggle(e.target);
  });
  doc.addEventListener('click', function (e) {
    var b = e.target.closest('[data-gg-cookie]');
    if (!b) return;
    e.preventDefault();
    var a = b.getAttribute('data-gg-cookie');
    if (a === 'all') choose({ analytics: true });
    else if (a === 'none') choose({ analytics: false });
    else if (a === 'manage') openTray();
    else if (a === 'close') closeTray();
    else if (a === 'save') {
      var next = { analytics: false };
      toggles().forEach(function (t) { next[t.getAttribute('data-cat')] = t.getAttribute('aria-checked') === 'true'; });
      choose(next);
    }
  });

  /* ---------- Start ---------- */
  function arm(delay) {
    if (armed) return;
    armed = true;
    if (gg.consent()) return;
    setTimeout(showBanner, delay != null ? delay : (RM ? 300 : 1200));
  }

  if (bannerEl) bannerEl.hidden = true;
  gg.cookie = { arm: arm, open: openTray, banner: showBanner };
  gg.register('cookie-settings', openTray);
  gg.register('cookie-banner', showBanner);

  if (mode !== 'manual') {
    if (doc.readyState === 'complete') arm();
    else window.addEventListener('load', function () { arm(); });
  }
})();