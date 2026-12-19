  (function () {
    var GROUPS = ['buying', 'gifting', 'selling', 'account'];
    var topics = [].slice.call(document.querySelectorAll('.fq-topic'));
    var mobile = window.matchMedia('(max-width: 760px)');
    var reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* Logo rings: sized to the design pattern (2112 wide on desktop, 864 on mobile), centred on the hero */
    var vxEl = document.getElementById('fq-vortex');
    var vxOpts = { x: 0.5, y: 0.5, scale: 1 };
    function vxScale() {
      var span = mobile.matches ? 864 : 2112;
      var box = Math.min(vxEl.clientWidth, vxEl.clientHeight) || 1;
      vxOpts.scale = 0.6 * span / box;
    }
    vxScale();
    gg.vortex(vxEl, vxOpts);
    window.addEventListener('resize', vxScale);

    /* Answers are always open, as the design shows: the questions are plain headings */

    /* Groups: the topic chips switch to a group, the address keeps it (faq.html#buying, #gifting, #selling, #account) */
    function groupFromHash() {
      var first = location.hash.slice(1).split('&')[0];
      return GROUPS.indexOf(first) > -1 ? first : '';
    }
    function mark(name) {
      topics.forEach(function (t) { t.setAttribute('aria-current', t.getAttribute('data-group') === name ? 'true' : 'false'); });
    }
    function jump(name, instant) {
      var el = document.getElementById(name);
      if (!el) return;
      mark(name);
      if (instant) {
        var y = el.getBoundingClientRect().top + window.scrollY - (mobile.matches ? 96 : 120);
        window.scrollTo({ top: Math.max(0, y), behavior: 'instant' });
      } else {
        gg.scrollTo(el);
      }
    }
    function setHash(name) {
      try { history.replaceState(history.state, '', location.pathname + location.search + (name ? '#' + name : '')); } catch (e) { /* refused on some file: setups */ }
    }
    topics.forEach(function (t) {
      t.addEventListener('click', function (e) {
        e.preventDefault();
        var name = t.getAttribute('data-group');
        setHash(name);
        jump(name, false);
      });
    });
    gg.register('faq-buying', function () { setHash('buying'); jump('buying'); });
    gg.register('faq-gifting', function () { setHash('gifting'); jump('gifting'); });
    gg.register('faq-selling', function () { setHash('selling'); jump('selling'); });
    gg.register('faq-account', function () { setHash('account'); jump('account'); });

    // arriving with a group in the address (also the footer link "How buying works")
    function arrive(instant) {
      var name = groupFromHash();
      if (location.hash.indexOf('ggs=') > -1) setHash(name);
      if (name) jump(name, instant);
      else mark('');
    }
    if ('scrollRestoration' in history && groupFromHash()) history.scrollRestoration = 'manual';
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { arrive(true); });
    else window.addEventListener('load', function () { arrive(true); });
    // the same page reached again with a new group (footer link while on this page)
    window.addEventListener('hashchange', function () { arrive(reduce); });
  })();
