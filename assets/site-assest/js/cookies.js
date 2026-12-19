(function () {
  'use strict';

  var COOKIE_KEY = 'ggConsent';

  var banner = document.querySelector('.gg-cookie');
  var tray = document.querySelector('.gg-tray');

  var consentMemory = null;

  if (!banner || !tray) return;

  // Read saved consent
  function readConsent() {
    try {
      var saved = JSON.parse(sessionStorage.getItem(COOKIE_KEY));

      return saved && typeof saved === 'object'
        ? { analytics: !!saved.analytics }
        : consentMemory;

    } catch (e) {
      return consentMemory;
    }
  }

  // Save consent
  function writeConsent(value) {
    consentMemory = {
      analytics: !!value.analytics
    };

    try {
      sessionStorage.setItem(
        COOKIE_KEY,
        JSON.stringify(consentMemory)
      );
    } catch (e) {}

    window.dispatchEvent(new CustomEvent('gg:consent', {
      detail: consentMemory
    }));
  }

  // Check permission before using optional cookies
  window.ggAllowed = function (category) {
    if (category === 'necessary') {
      return true;
    }

    var consent = readConsent();

    return category === 'analytics' &&
      !!(consent && consent.analytics);
  };

  // Show cookie banner
  function showBanner() {
    if (readConsent()) return;

    banner.hidden = false;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        banner.classList.add('gg-open');
      });
    });
  }

  // Hide cookie banner
  function hideBanner() {
    banner.classList.remove('gg-open');

    setTimeout(function () {
      banner.hidden = true;
    }, 600);
  }

  // Open cookie settings
  function openTray() {
    var consent = readConsent() || {};

    tray.querySelectorAll('.gg-toggle[data-cat]').forEach(function (toggle) {
      var category = toggle.getAttribute('data-cat');

      toggle.setAttribute(
        'aria-checked',
        consent[category] ? 'true' : 'false'
      );

      updateToggle(toggle);
    });

    banner.hidden = true;
    tray.hidden = false;

    requestAnimationFrame(function () {
      requestAnimationFrame(function () {
        tray.classList.add('gg-open');
      });
    });
  }

  // Close cookie settings
  function closeTray() {
    tray.classList.remove('gg-open');

    setTimeout(function () {
      tray.hidden = true;

      if (!readConsent()) {
        banner.hidden = false;
        banner.classList.add('gg-open');
      }
    }, 300);
  }

  // Update toggle label
  function updateToggle(toggle) {
    var state = toggle.nextElementSibling;
    var isOn = toggle.getAttribute('aria-checked') === 'true';

    if (state) {
      state.textContent = isOn ? 'On' : 'Off';
      state.classList.toggle('gg-on', isOn);
    }
  }

  // Toggle analytics
  tray.querySelectorAll('.gg-toggle[data-cat]').forEach(function (toggle) {
    toggle.addEventListener('click', function () {
      var isOn = toggle.getAttribute('aria-checked') === 'true';

      toggle.setAttribute('aria-checked', isOn ? 'false' : 'true');

      updateToggle(toggle);
    });
  });

  // Cookie buttons
  document.addEventListener('click', function (e) {
    var button = e.target.closest('[data-gg-cookie]');

    if (!button) return;

    var action = button.getAttribute('data-gg-cookie');

    if (action === 'all') {
      writeConsent({ analytics: true });
      hideBanner();
      closeTray();
    }

    else if (action === 'none') {
      writeConsent({ analytics: false });
      hideBanner();
      closeTray();
    }

    else if (action === 'manage') {
      openTray();
    }

    else if (action === 'close') {
      closeTray();
    }

    else if (action === 'save') {
      var analyticsToggle = tray.querySelector(
        '.gg-toggle[data-cat="analytics"]'
      );

      var analytics = analyticsToggle &&
        analyticsToggle.getAttribute('aria-checked') === 'true';

      writeConsent({ analytics: analytics });

      hideBanner();
      closeTray();
    }
  });

  // Show banner if visitor has not chosen
  if (!readConsent()) {
    window.addEventListener('load', function () {
      setTimeout(showBanner, 1200);
    });
  }

})();