(function () {
  'use strict';

  var b = GG.fromUrl('amazon');
  // the card currency is picked on this page, never by the nav: the nav only changes what you pay
  var curs = GG.catalogue.currencies(b);
  var cur = b.cur;
  // ?edit=<id> opens a card already in the cart: its own amount and currency, saved back in place
  var editId = (/[?&]edit=([^&#]+)/.exec(location.search) || [])[1];
  var editing = editId ? gg.cart.list().filter(function (r) { return encodeURIComponent(r.id) === editId && r.brand === b.id; })[0] : null;
  if (editing && !GG.catalogue.item(b, editing.value, editing.currency)) editing = null;
  if (editing) cur = editing.currency;
  var items = GG.catalogue.items(b, cur);
  var chosen = editing ? GG.catalogue.item(b, editing.value, cur) : GG.catalogue.lead(b, cur);
  var me = gg.data && gg.data.customer ? gg.data.customer : { name: 'John Smith', email: 'john@example.com' };
  var first = String(me.name || 'John').split(' ')[0];

  function $(id) { return document.getElementById(id); }
  function esc(s) { return String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;'); }
  function slug(s) { return String(s).toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, ''); }
  function price(amount, cur, whole) {
    return '<span data-price="' + amount + '" data-currency="' + cur + '"' + (whole ? ' data-format="whole"' : '') + '>' + esc(gg.priceText(amount, cur, { whole: !!whole })) + '</span>';
  }
  // the saving, as the converted value less the converted price, so each row adds up
  function saved(value, pay, cur) {
    return '<span data-price="' + value + '" data-less="' + pay + '" data-currency="' + cur + '">' + esc(gg.saveText(value, pay, cur)) + '</span>';
  }
  // "an Amazon", "an H&M", "an 11 Degrees", "a Nike"
  function article(name) { return /^([aeiou]|h[&.]|m&|8|11 |18 )/i.test(name) ? 'an' : 'a'; }

  // brand copy
  document.title = b.n + ' gift card · GifterGateway';
  $('crumb-cat').textContent = b.cat;
  $('crumb-cat').setAttribute('href', 'store.html?cat=' + slug(b.cat));
  $('crumb-name').textContent = b.n;
  $('gc-title').textContent = b.n + ' gift card.';
  $('gc-lead').textContent = 'Spend it on anything ' + b.n + ' sells. The code comes by email with its value and where to use it.';

  // price table from the catalogue rows
  function paintRows() {
    $('gc-rows').innerHTML = items.map(function (it, i) {
      var id = 'amt-' + i;
      return '<tr class="row" data-value="' + it.value + '">' +
        '<td><label class="gc-amount" for="' + id + '"><span class="gc-radio"><input type="radio" name="amount" id="' + id + '" value="' + it.value + '"><span></span></span><span>' + esc(gg.money(it.value, it.currency)) + ' card</span></label></td>' +
        '<td class="pay">' + price(it.pay, it.currency) + '</td>' +
        '<td class="save">' + saved(it.value, it.pay, it.currency) + '</td></tr>';
    }).join('');
  }
  paintRows();

  var form = $('gc-form');
  var forme = $('gc-forme');
  var fields = $('gc-fields');
  var nameIn = form.elements.name, mailIn = form.elements.email, msgIn = form.elements.message;

  function pick(value) {
    chosen = GG.catalogue.item(b, value, cur) || chosen;
    [].forEach.call(document.querySelectorAll('#gc-rows tr'), function (tr) {
      var on = Number(tr.getAttribute('data-value')) === chosen.value;
      tr.classList.toggle('on', on);
      tr.querySelector('input').checked = on;
    });
    $('gc-pay').innerHTML = price(chosen.pay, chosen.currency);
    $('pv-card').innerHTML = GG.card(b, { value: chosen.value, currency: chosen.currency, shadow: 'lift' });
  }
  // a name that issues cards in several currencies: pick the card currency, then the amount
  var curEl = $('gc-curs');
  curEl.hidden = curs.length < 2;
  curs.forEach(function (c) {
    curEl.insertAdjacentHTML('beforeend', '<label class="gg-chip gc-cur"><input type="radio" name="card-currency" value="' + c + '"' + (c === cur ? ' checked' : '') + '><span>' + c + '</span></label>');
  });
  curEl.addEventListener('change', function (e) {
    cur = e.target.value;
    items = GG.catalogue.items(b, cur);
    chosen = GG.catalogue.item(b, chosen.value, cur) || GG.catalogue.lead(b, cur);
    paintRows();
    pick(chosen.value);
  });
  $('gc-rows').addEventListener('change', function (e) { if (e.target.name === 'amount') pick(Number(e.target.value)); });
  $('gc-rows').addEventListener('click', function (e) {
    var tr = e.target.closest('tr.row');
    if (tr && !e.target.closest('label')) pick(Number(tr.getAttribute('data-value')));
  });

  // the inbox preview follows the form
  function paintPreview() {
    var self = forme.checked;
    var who = nameIn.value.trim().split(/\s+/)[0];
    $('pv-to').textContent = self ? 'In your inbox' : (who ? 'In ' + who + "'s inbox" : 'In their inbox');
    // a name that starts with "The" reads after the card ("a gift card for The Cheesecake Factory")
    var the = /^the\s/i.test(b.n);
    $('pv-title').textContent = self ? (the ? 'Your gift card for ' + b.n + '.' : 'Your ' + b.n + ' gift card.') :
      first + ' sent you ' + (the ? 'a gift card for ' + b.n + '.' : article(b.n) + ' ' + b.n + ' gift card.');
    var msg = msgIn.value.trim();
    var note = $('pv-note');
    note.textContent = self ? 'The code and where to spend it, kept in your account too.' : (msg ? '"' + msg + '"' : '');
    note.hidden = !note.textContent;
    $('pv-mail').textContent = self ? me.email : (mailIn.value.trim() || '');
  }
  [nameIn, mailIn, msgIn].forEach(function (el) { el.addEventListener('input', paintPreview); });

  // gift or for me, kept in the hash both ways (#for-me)
  function setForMe(on, write) {
    forme.checked = on;
    fields.hidden = on;
    $('gc-forme-note').hidden = !on;
    paintPreview();
    if (write) {
      var want = on ? '#for-me' : '';
      if (location.hash !== want) {
        try { history.replaceState(history.state, '', location.pathname + location.search + want); } catch (e) { location.hash = want; }
      }
    }
  }
  function fromHash() { setForMe(/(^#|&)for-me(&|$)/.test(location.hash), false); }
  forme.addEventListener('change', function () { setForMe(forme.checked, true); });
  window.addEventListener('hashchange', fromHash);
  gg.register('for-me', function () { setForMe(true, true); });
  gg.register('gift', function () { setForMe(false, true); });

  // add to cart through the kit cart
  form.addEventListener('submit', function (e) {
    e.preventDefault();
    var gift = !forme.checked;
    if (gift && !gg.validate(fields)) return;
    var to = gift ? { name: nameIn.value.trim(), email: mailIn.value.trim(), message: msgIn.value.trim() } : null;
    if (editing) {
      gg.cart.update(editing.id, { value: chosen.value, pay: chosen.pay, currency: chosen.currency, gift: gift, to: to });
      gg.go('cart.html');
      return;
    }
    gg.cart.add(gg.cart.make(b.id, chosen.value, { gift: gift, to: to, currency: chosen.currency, pay: chosen.pay }));
    var card = gg.faceText(chosen.value, chosen.currency) + ' ' + b.n + ' card';
    $('added-body').innerHTML = esc(card) + (gift ? ' to ' + esc(to.name) : ' for you') + '. You pay ' + esc(gg.priceText(chosen.pay, chosen.currency)) + '.';
    gg.popup.open('added', $('gc-add'));
  });

  // related names: the next four in the same category in store order, topped up from the store order
  function related() {
    var all = GG.names().filter(function (n) { return n.id !== b.id; });
    var same = all.filter(function (n) { return n.cat === b.cat; });
    var at = GG.names().indexOf(b);
    var after = same.filter(function (n) { return GG.names().indexOf(n) > at; });
    var list = after.concat(same.filter(function (n) { return after.indexOf(n) < 0; }));
    all.forEach(function (n) { if (list.indexOf(n) < 0) list.push(n); });
    return list.slice(0, 4);
  }
  function paintRelated() {
    $('related').innerHTML = related().map(function (n) { return GG.tile(n); }).join('');
  }
  paintRelated();

  if (editing) {
    if (editing.gift && editing.to) {
      nameIn.value = editing.to.name || '';
      mailIn.value = editing.to.email || '';
      msgIn.value = editing.to.message || '';
    }
    gg.btn.label($('gc-add'), 'Save changes');
  }
  pick(chosen.value);
  fromHash();
})();
