(function () {
  'use strict';

  // every category with names in it, in the order of the index
  var CATEGORIES = GG.categories();
  // the amounts the design shows on the first page where they differ from the lead amount (both catalogue cards)
  var SHOWN = { ubereats: 100, newbalance: 60 };
  var MOBILE = window.matchMedia('(max-width: 760px)');
  var SELECT = window.matchMedia('(max-width: 1000px)');

  function slug(s) { return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function squash(s) { return String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]/g, ''); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }

  // every name: the twelve the design shows first, then A to Z
  var names = GG.names();

  // fan cards in the sell strip
  [].forEach.call(document.querySelectorAll('[data-card]'), function (el) {
    el.innerHTML = GG.card(el.getAttribute('data-card'), { shadow: 'lift' });
  });

  var indexEl = document.getElementById('store-index');
  var selectEl = document.getElementById('store-cat');
  var searchEl = document.querySelector('.store-search input');
  var gridEl = document.getElementById('store-grid');
  var emptyEl = document.getElementById('store-empty');
  var emptyHead = document.querySelector('.store-empty-title');
  var pagerWrap = document.getElementById('store-pager');
  var resultsEl = document.getElementById('store-results');

  // category index (desktop) and select (mobile)
  indexEl.innerHTML = ['All'].concat(CATEGORIES).map(function (c, i) {
    var v = i ? slug(c) : 'all';
    return '<li><button type="button" data-cat="' + v + '" aria-pressed="false"><span class="n">' + (i < 10 ? '0' : '') + i + '</span><span>' + esc(c) + '</span></button></li>';
  }).join('');

  var params = new URLSearchParams(location.search);
  var state = {
    cat: params.get('cat') || 'all',
    q: params.get('q') || '',
    page: Math.max(1, parseInt(params.get('page'), 10) || 1)
  };
  if (state.cat !== 'all' && !CATEGORIES.some(function (c) { return slug(c) === state.cat; })) state.cat = 'all';
  if (state.q.trim()) state.cat = 'all';
  searchEl.value = state.q;

  function perPage() { return MOBILE.matches ? 6 : 12; }

  function matches() {
    var q = squash(state.q.trim());
    // a search looks across every category
    return names.filter(function (b) {
      if (!q && state.cat !== 'all' && slug(b.cat) !== state.cat) return false;
      if (q && squash(b.n).indexOf(q) < 0 && squash(b.key).indexOf(q) < 0) return false;
      return true;
    });
  }

  function writeUrl() {
    var p = new URLSearchParams();
    if (state.cat !== 'all') p.set('cat', state.cat);
    if (state.q.trim()) p.set('q', state.q.trim());
    if (state.page > 1) p.set('page', state.page);
    var qs = p.toString();
    try { history.replaceState(history.state, '', location.pathname + (qs ? '?' + qs : '') + location.hash); } catch (e) { /* file:// where replaceState is refused */ }
  }

  function paintCategory() {
    [].forEach.call(indexEl.querySelectorAll('button'), function (b) {
      b.setAttribute('aria-pressed', b.getAttribute('data-cat') === state.cat ? 'true' : 'false');
    });
    // with no category chosen the select shows its placeholder, as the design does
    var want = state.cat === 'all' ? '' : state.cat;
    if (selectEl.value !== want) {
      selectEl.value = want;
      selectEl.__quiet = true;
      selectEl.dispatchEvent(new Event('change', { bubbles: true }));
      selectEl.__quiet = false;
    }
  }

  function render(scroll) {
    var list = matches();
    var size = perPage();
    var pages = Math.max(1, Math.ceil(list.length / size));
    if (state.page > pages) state.page = pages;
    var slice = list.slice((state.page - 1) * size, state.page * size);
    var none = !list.length;

    gridEl.hidden = none;
    emptyEl.hidden = !none;
    emptyHead.hidden = !none;
    gridEl.innerHTML = slice.map(function (b) {
      return GG.tile(b, { value: SHOWN[b.id] });
    }).join('');

    // every category has names, so only a search can come back empty
    if (none) {
      var where = SELECT.matches ? 'above' : 'on the left';
      document.getElementById('store-empty-title').textContent = 'No gift cards for ' + state.q.trim() + ' yet.';
      document.getElementById('store-empty-body').textContent = 'Check the spelling, or pick a category ' + where + ' to see every name in it.';
    }

    pagerWrap.innerHTML = '';
    pagerWrap.hidden = pages < 2;
    if (pages > 1) {
      var nav = document.createElement('nav');
      nav.setAttribute('aria-label', 'Pages');
      pagerWrap.appendChild(nav);
      gg.pager(nav, {
        pages: pages,
        current: state.page,
        onPage: function (n) { state.page = n; render(true); }
      });
    }
    paintCategory();
    writeUrl();
    if (scroll) gg.scrollTo(resultsEl);
  }

  indexEl.addEventListener('click', function (e) {
    var b = e.target.closest('button[data-cat]');
    if (!b) return;
    state.cat = b.getAttribute('data-cat');
    state.q = '';
    searchEl.value = '';
    state.page = 1;
    render(false);
  });
  selectEl.addEventListener('change', function () {
    if (selectEl.__quiet) return;
    state.cat = selectEl.value || 'all';
    state.q = '';
    searchEl.value = '';
    state.page = 1;
    render(false);
  });
  searchEl.addEventListener('input', function () {
    state.q = searchEl.value;
    if (state.q.trim()) state.cat = 'all';
    state.page = 1;
    render(false);
  });
  searchEl.addEventListener('keydown', function (e) {
    if (e.key === 'Enter') { e.preventDefault(); searchEl.blur(); }
  });
  document.getElementById('store-all').addEventListener('click', function () {
    state = { cat: 'all', q: '', page: 1 };
    searchEl.value = '';
    render(false);
    searchEl.focus({ preventScroll: true });
  });

  // keep the first visible name in view when the page size changes
  var shownSize = perPage();
  MOBILE.addEventListener('change', function () {
    if (perPage() === shownSize) return;
    var first = (state.page - 1) * shownSize;
    shownSize = perPage();
    state.page = Math.floor(first / shownSize) + 1;
    render(false);
  });

  SELECT.addEventListener('change', function () { render(false); });

  // console states for QA: gg.show('no-results'), gg.show('store')
  gg.register('no-results', function () { state = { cat: 'all', q: 'Selfridges', page: 1 }; searchEl.value = 'Selfridges'; render(true); });
  gg.register('store', function () { state = { cat: 'all', q: '', page: 1 }; searchEl.value = ''; render(true); });

  render(false);
})();