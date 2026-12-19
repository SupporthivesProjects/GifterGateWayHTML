(function () {
  var root = document.documentElement;
  var desk = matchMedia('(min-width: 761px)');
  var still = matchMedia('(prefers-reduced-motion: reduce)');
  var anim = root.classList.contains('o-anim') && !still.matches;
  var vh = window.innerHeight;
  var $ = function (s, el) { return (el || document).querySelector(s); };
  var $$ = function (s, el) { return [].slice.call((el || document).querySelectorAll(s)); };

  function clamp(v, a, b) { return v < a ? a : v > b ? b : v; }
  function outQuart(t) { return 1 - Math.pow(1 - t, 4); }
  function outBack(t) { var s = 1.4; t -= 1; return 1 + t * t * ((s + 1) * t + s); }
  function inOut(t) { return t * t * (3 - 2 * t); }
  function pageTop(el) { return el.getBoundingClientRect().top + window.scrollY; }
  /* a section counts as entered once a third of the screen (or a third of the section, when shorter) shows it */
  function third(el) {
    var r = el.getBoundingClientRect();
    return Math.min(r.bottom, vh) - Math.max(r.top, 0) >= Math.min(r.height, vh) / 3;
  }

  /* cards from the kit renderer */
  $$('.o-card, .o-mini, .o-cross').forEach(function (el) {
    el.innerHTML = GG.card(el.getAttribute('data-brand'), { value: Number(el.getAttribute('data-value')), shadow: 'lift' });
  });

  var fx = $('.o-fx');
  var cards = $$('.o-card');
  var statement = $('.o-statement');
  var sayP = $('#statement');
  var track = $('.o-say-track');
  var run = $('.o-say-run');
  var mission = $('.o-mission');
  var rules = $$('.o-rules span');
  var rulesBox = $('.o-rules');
  var wipes = $$('.o-wipe');
  var vision = $('.o-vision');
  var gridBox = $('.o-gridbox');
  var bs = $('.o-bs');
  var cross = $('.o-cross');
  var close = $('.o-close');
  var rings = $('.o-rings');
  var title = $('.o-close__title');
  var plates = $$('.o-px');
  var g = {};

  /* (a) the deal: one stack at the centre card's place, dealt from the top (right to left) into the fan */
  var cardRot = cards.map(function (c) { return parseFloat(getComputedStyle(c).getPropertyValue('--r')) || 0; });
  var jitter = [-5, 3, -1, 4, -3];
  var dealT0 = 0, dealing = anim && window.scrollY < 300;
  var DEAL_IN = 360, DEAL_GAP = 150, DEAL_RUN = 720;
  var DEAL_END = DEAL_IN + DEAL_GAP * (cards.length - 1) + DEAL_RUN;
  if (!dealing) fx.classList.add('is-dealt');

  function renderCards(now) {
    var y = window.scrollY;
    var par = anim && desk.matches;
    var t = dealing ? now - dealT0 : 1e9;
    var show = clamp(t / 320, 0, 1);
    cards.forEach(function (c, i) {
      var py = par ? y * Number(c.getAttribute('data-depth')) : 0;
      if (!anim) { c.style.transform = ''; return; }
      var s = cards.length - 1 - i;
      var e = 0, er = 0;
      var local = clamp((t - DEAL_IN - s * DEAL_GAP) / DEAL_RUN, 0, 1);
      e = outQuart(local); er = outBack(local);
      var d = g.deal ? g.deal[i] : { x: 0, y: 0 };
      var lift = 36 * (1 - outQuart(show));
      var x = d.x * (1 - e);
      var yy = (d.y - (cards.length - 1 - s) * 2) * (1 - e) + lift * (1 - e) + py;
      var r = jitter[i] + (cardRot[i] - jitter[i]) * er;
      c.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + yy.toFixed(1) + 'px,0) rotate(' + r.toFixed(2) + 'deg)';
    });
    /* the stack fades in as one layer, so the cards never show through each other;
       on desktop the cards fade out of the band once they have drifted past the statement */
    if (dealing) fx.style.opacity = show.toFixed(3);
    else if (par && g.say) fx.style.opacity = (1 - clamp((y - g.say.fade) / g.say.fadeLen, 0, 1)).toFixed(3);
    else fx.style.opacity = '';
    if (dealing && t >= DEAL_END) {
      dealing = false;
      fx.classList.add('is-dealt');
    }
  }
  function dealLoop(now) {
    if (!dealT0) dealT0 = now;
    renderCards(now);
    if (dealing) requestAnimationFrame(dealLoop);
  }

  /* (b) the statement: plain text once for screen readers, the visible words split for the fill */
  var words = [];
  if (anim) {
    var plain = sayP.textContent.replace(/\s+/g, ' ').trim();
    var vis = document.createElement('span');
    vis.setAttribute('aria-hidden', 'true');
    var add = function (text, into) {
      text.split(/(\s+)/).forEach(function (part) {
        if (!part) return;
        if (/^\s+$/.test(part)) { into.appendChild(document.createTextNode(' ')); return; }
        var w = document.createElement('span');
        w.className = 'o-wd';
        w.textContent = part;
        w.style.opacity = '.2';
        into.appendChild(w);
        words.push({ el: w, o: .2 });
      });
    };
    [].slice.call(sayP.childNodes).forEach(function (n) {
      if (n.nodeType === 3) add(n.textContent, vis);
      else if (n.nodeType === 1) { var s = n.cloneNode(false); add(n.textContent, s); vis.appendChild(s); }
    });
    var sr = document.createElement('span');
    sr.className = 'gg-sr';
    sr.textContent = plain;
    sayP.textContent = '';
    sayP.appendChild(sr);
    sayP.appendChild(vis);
  }

  /* (d) the vision grid lines, placed over each border the layout draws */
  function buildLines() {
    var old = $('.o-glines', gridBox);
    if (old) old.remove();
    gridBox.classList.remove('is-lined');
    if (!anim) return;
    var grid = $('.o-grid', gridBox);
    var W = gridBox.offsetWidth, H = gridBox.offsetHeight;
    var layer = document.createElement('div');
    layer.className = 'o-glines';
    layer.setAttribute('aria-hidden', 'true');
    var html = '';
    function line(kind, x, y, len) {
      var d = kind === 'h' ? 40 + (x / W) * 420 + (y / H) * 160 : 180 + (y / H) * 360 + (x / W) * 160;
      var pos = kind === 'h' ? 'left:' + x + 'px;top:' + y + 'px;width:' + len + 'px' : 'left:' + x + 'px;top:' + y + 'px;height:' + len + 'px';
      html += '<i class="o-' + kind + '" style="' + pos + ';--o-d:' + Math.round(d) + 'ms"></i>';
    }
    [grid].concat([].slice.call(grid.children)).forEach(function (el) {
      var cs = getComputedStyle(el);
      var x = el === grid ? 0 : el.offsetLeft, y = el === grid ? 0 : el.offsetTop;
      var w = el.offsetWidth, h = el.offsetHeight;
      if (parseFloat(cs.borderTopWidth) > 0) line('h', x, y, w);
      if (parseFloat(cs.borderBottomWidth) > 0) line('h', x, y + h - 1, w);
      if (parseFloat(cs.borderLeftWidth) > 0) line('v', x, y, h);
    });
    layer.innerHTML = html;
    gridBox.appendChild(layer);
    gridBox.classList.add('is-lined');
  }
  /* the rise order: the heading, then the four words in turn, then the little fan.
     Desktop shows the whole grid at once, so the groups follow each other in time;
     on mobile the grid is one tall column, so each group rises as it comes up the screen */
  var vgroups = (function () {
    var grid = $('.o-grid', gridBox);
    return [$('.o-vhead', grid)].concat($$('.o-word, .o-desc', grid)).concat([$('.o-fan', grid)]);
  })();
  function riseDelays() {
    vgroups.forEach(function (gEl, gi) {
      $$('.o-rise', gEl).forEach(function (el, j) {
        el.style.setProperty('--o-d', ((desk.matches ? 420 + gi * 140 : 60) + j * 80) + 'ms');
      });
    });
  }

  /* (f) the close title split into lines behind masks; plain text comes back once it has risen */
  var titleText = title.textContent.replace(/\s+/g, ' ').trim();
  var titleDone = !anim;
  function splitTitle() {
    if (titleDone) return;
    title.textContent = titleText;
    var parts = titleText.split(' ');
    title.innerHTML = parts.map(function (w) { return '<span class="o-tw">' + w + '</span>'; }).join(' ');
    var lines = [], top = null;
    $$('.o-tw', title).forEach(function (s) {
      if (top === null || Math.abs(s.offsetTop - top) > 2) { lines.push([]); top = s.offsetTop; }
      lines[lines.length - 1].push(s.textContent);
    });
    title.innerHTML = lines.map(function (l, i) {
      return '<span class="o-ln"><span style="--o-d:' + (i * 90) + 'ms">' + l.join(' ') + '</span></span>';
    }).join('');
    title.classList.add('is-split');
  }

  /* measurements: taken on load, on resize and once the fonts are in */
  function measure() {
    vh = window.innerHeight;
    var k = desk.matches ? Math.min(1, (window.innerWidth / 2 - 40) / 650) : 1;
    fx.style.setProperty('--o-k', k.toFixed(3));

    var c3 = cards[2];
    g.deal = cards.map(function (c) { return { x: c3.offsetLeft - c.offsetLeft, y: c3.offsetTop - c.offsetTop + 24 }; });

    /* (b) the pin: the band sticks where its text sits in the middle of the screen (never under the nav) */
    if (anim) {
      var flowTop = pageTop($('.o-flow'));
      var tTop = pageTop(track);
      var pad = sayP.offsetTop, pH = sayP.offsetHeight;
      var pin = Math.max(vh / 2 - (pad + pH / 2), 96 - pad);
      track.style.setProperty('--o-pin', pin.toFixed(1) + 'px');
      var pinStart = tTop - pin, runH = run.offsetHeight, pinEnd = pinStart + runH;
      var textTop = function (y) { return y < pinStart ? tTop + pad - y : y <= pinEnd ? pin + pad : tTop + pad + runH - y; };
      /* the cards drift into the band and fade out before any of them reaches its bottom edge;
         the words show only once the cards are gone (or wholly below the text, if that comes first) */
      var clear = -1e9, edge = -1e9, bandH = statement.offsetHeight;
      if (desk.matches) {
        for (var yy = 0; yy <= pinEnd && (clear < 0 || edge < 0); yy += 4) {
          var tb = textTop(yy) + pH + 12, bb = textTop(yy) - pad + bandH;
          var below = cards.every(function (c) { return flowTop + c.offsetTop + (Number(c.getAttribute('data-depth')) - 1) * yy > tb; });
          var out = cards.some(function (c) { return flowTop + c.offsetTop + c.offsetHeight + 24 + (Number(c.getAttribute('data-depth')) - 1) * yy > bb; });
          if (below && clear < 0) clear = yy;
          if (out && edge < 0) edge = yy;
        }
        if (clear < 0) clear = pinStart;
        if (edge < 0) edge = clear;
        edge = Math.max(edge, 160);
        clear = Math.min(clear, edge);
      }
      var start = Math.max(pinStart, clear + 80);
      var end = Math.max(start + runH * 0.5, pinEnd - runH * 0.12);
      g.say = { clear: clear, start: start, end: end, fade: edge - 140, fadeLen: 140 };
    }

    g.rules = { top: rulesBox ? pageTop(rulesBox) : 0, h: rulesBox ? rulesBox.offsetHeight : 1 };
    buildLines();
    riseDelays();
    if (!titleDone && !close.classList.contains('is-in')) splitTitle();
  }

  /* (e) the crossing card: from the sell photo to the buy photo, scrubbed */
  function renderCross() {
    if (!desk.matches) return;
    var r = bs.getBoundingClientRect();
    var mediaH = bs.querySelector('.o-bs__media').offsetHeight;
    var p = anim ? clamp(((vh * 2 / 3) - r.top) / (vh * 2 / 3 - vh * 0.3 + mediaH / 2), 0, 1) : 1;
    if (anim && r.top > vh * 2 / 3) p = 0;
    var e = inOut(p);
    var cw = cross.offsetWidth, ch = cross.offsetHeight;
    var x = r.width * (0.75 - 0.5 * e) - cw / 2;
    var y = mediaH / 2 - ch / 2 - Math.sin(Math.PI * e) * 46;
    var rot = 9 - 18 * e;
    var sc = 1 + Math.sin(Math.PI * e) * 0.06;
    cross.style.transform = 'translate3d(' + x.toFixed(1) + 'px,' + y.toFixed(1) + 'px,0) rotate(' + rot.toFixed(2) + 'deg) scale(' + sc.toFixed(3) + ')';
    cross.style.opacity = anim ? clamp(p / 0.12, 0, 1).toFixed(3) : '1';
  }

  function frame() {
    queued = false;
    var y = window.scrollY;
    renderCross();
    if (!anim) return;
    renderCards(performance.now());

    /* (b) the fill */
    if (words.length) {
      /* the statement shows only once the cards have passed it, so they never sit over the words */
      var so = desk.matches ? clamp((y - g.say.clear) / 80, 0, 1) : 1;
      sayP.style.opacity = so < 1 ? so.toFixed(3) : '';
      var sp = clamp((y - g.say.start) / (g.say.end - g.say.start), 0, 1);
      var N = words.length, S = 4;
      words.forEach(function (w, i) {
        var o = 0.2 + 0.8 * clamp((sp * (N + S) - i) / S, 0, 1);
        if (Math.abs(o - w.o) > 0.004) { w.o = o; w.el.style.opacity = o.toFixed(3); }
      });
    }

    /* (c) the rules draw down ahead of the screen once the mission is a third in view */
    if (desk.matches) {
      var base = (vh * 2 / 3 - (g.rules.top - y)) * 1.5;
      rules.forEach(function (s, i) {
        var f = clamp((base - i * 40) / g.rules.h, 0, 1);
        s.style.transform = 'scaleY(' + f.toFixed(4) + ')';
      });
    }
    var mIn = third(mission);
    wipes.forEach(function (w) {
      if (w.classList.contains('is-in')) return;
      var r = w.getBoundingClientRect();
      if (mIn && r.top < vh * 0.85) w.classList.add('is-in');
    });

    /* images load a screen and a half ahead, so a wipe or a slide never opens on an empty frame */
    plates.forEach(function (pl) {
      var img = pl.firstElementChild;
      var fr = pl.parentNode.closest('.o-stop__media, .o-bs__media');
      var r = fr.getBoundingClientRect();
      if (img.loading === 'lazy' && r.top < vh * 2.5) img.loading = 'eager';
      if (r.bottom < -100 || r.top > vh + 100) return;
      var ov = -pl.offsetTop;
      var c = clamp((r.top + r.height / 2 - vh / 2) / ((vh + r.height) / 2), -1, 1);
      pl.style.transform = 'translate3d(0,' + (-c * ov).toFixed(1) + 'px,0)';
    });

    /* (d), (e), (f): triggered once each section is a third in view */
    if (!vision.classList.contains('is-lit') && third(vision)) {
      vision.classList.add('is-lit');
      if (desk.matches) vision.classList.add('is-in');
    }
    if (vision.classList.contains('is-lit') && !vision.classList.contains('is-in')) {
      vgroups.forEach(function (gEl) {
        if (!gEl.classList.contains('is-in') && gEl.getBoundingClientRect().top < vh * 0.88) gEl.classList.add('is-in');
      });
    }
    if (third(bs) || !desk.matches) {
      $$('.o-bs__half', bs).forEach(function (h) {
        if (h.classList.contains('is-in')) return;
        if (desk.matches ? third(bs) : third(h)) h.classList.add('is-in');
      });
    }
    if (!close.classList.contains('is-in') && third(close)) {
      splitTitle();
      close.classList.add('is-in');
      setTimeout(function () { titleDone = true; title.textContent = titleText; }, 1900);
    }

    /* the rings drift at 0.2 and turn slowly with the scroll */
    if (desk.matches) {
      var cr = close.getBoundingClientRect();
      if (cr.bottom > -200 && cr.top < vh + 200) {
        var off = cr.top + cr.height / 2 - vh / 2;
        rings.style.transform = 'translate3d(0,' + (-off * 0.2).toFixed(1) + 'px,0) rotate(' + (-off * 0.018).toFixed(2) + 'deg)';
      }
    } else {
      rings.style.transform = '';
    }
  }

  /* reduced motion switched on mid visit: every beat goes to its end */
  function settle() {
    anim = false;
    dealing = false;
    root.classList.remove('o-anim');
    fx.classList.add('is-dealt');
    fx.style.opacity = '';
    cards.forEach(function (c) { c.style.transform = ''; });
    words.forEach(function (w) { w.el.style.opacity = ''; });
    sayP.style.opacity = '';
    rules.forEach(function (s) { s.style.transform = ''; });
    plates.forEach(function (pl) { pl.style.transform = ''; });
    rings.style.transform = '';
    [vision, close].concat($$('.o-bs__half', bs)).forEach(function (s) { s.classList.add('is-in'); });
    vision.classList.add('is-lit');
    wipes.forEach(function (w) { w.classList.add('is-in'); });
    titleDone = true;
    title.textContent = titleText;
    buildLines();
    renderCross();
  }

  var queued = false;
  function queue() { if (!queued) { queued = true; requestAnimationFrame(frame); } }
  function remeasure() { measure(); queue(); }
  window.addEventListener('scroll', queue, { passive: true });
  window.addEventListener('resize', remeasure, { passive: true });
  window.addEventListener('load', remeasure);
  desk.addEventListener('change', remeasure);
  still.addEventListener('change', function () { if (still.matches) settle(); });
  if (document.fonts && document.fonts.ready) document.fonts.ready.then(remeasure);

  measure();
  frame();
  if (dealing) setTimeout(function () { requestAnimationFrame(dealLoop); }, 420);

  /* Vision: hover (or tap on touch) a word to make it active and swap the description */
  var grid = document.getElementById('vision-grid');
  var vwords = [].slice.call(grid.querySelectorAll('.o-word'));
  var desc = document.getElementById('vision-desc');
  var descP = desc.querySelector('p');
  var baseText = descP.textContent;
  var active = -1, swapT = 0;

  function setText(t) {
    if (descP.textContent === t) return;
    clearTimeout(swapT);
    if (still.matches) { descP.textContent = t; return; }
    desc.classList.add('is-swap');
    swapT = setTimeout(function () { descP.textContent = t; desc.classList.remove('is-swap'); }, 180);
  }
  function activate(i) {
    active = i;
    grid.classList.toggle('is-active', i >= 0);
    vwords.forEach(function (w, k) {
      w.classList.toggle('is-on', k === i);
      w.setAttribute('aria-pressed', k === i ? 'true' : 'false');
    });
    setText(i >= 0 ? vwords[i].querySelector('p').textContent : baseText);
  }
  vwords.forEach(function (w, i) {
    w.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') activate(i); });
    w.addEventListener('click', function (e) {
      if (e.pointerType === 'mouse') return;
      activate(active === i ? -1 : i);
    });
    w.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); activate(active === i ? -1 : i); }
      if (e.key === 'Escape') activate(-1);
    });
  });
  grid.addEventListener('pointerleave', function (e) { if (e.pointerType === 'mouse') activate(-1); });
  document.addEventListener('click', function (e) { if (active >= 0 && !grid.contains(e.target)) activate(-1); });
})();
