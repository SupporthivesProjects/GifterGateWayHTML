(() => {
  "use strict";
  const VERSION = "1.5";
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;

  /* ---------- state: one key for auth, cart and currency ---------- */
  const STATE_KEY = "bbbState";
  const mem = {};
  const store = {
    get(key) { try { return sessionStorage.getItem(key); } catch (e) { return mem[key] ?? null; } },
    set(key, value) { try { sessionStorage.setItem(key, value); } catch (e) { mem[key] = value; } },
    del(key) { try { sessionStorage.removeItem(key); } catch (e) { delete mem[key]; } }
  };
  const defaultState = () => ({ signedIn: false, currency: "USD", cart: [], discount: null });
  let state = defaultState();
  try { state = Object.assign(defaultState(), JSON.parse(store.get(STATE_KEY) || "{}")); } catch (e) {}
  const saveState = () => store.set(STATE_KEY, JSON.stringify(state));

  /* ---------- the customer on every demo surface ---------- */
  const CUSTOMER = {
    name: "John Smith",
    email: "john@example.com",
    phone: "+44 7700 900123",
    dob: "12 / 05 / 1990",
    address: "14 Birch Lane",
    country: "United Kingdom",
    city: "Bristol",
    postcode: "BS1 4DJ"
  };

  /* ---------- catalogue helpers ---------- */
  const SYMBOL = { GBP: "£", USD: "$", EUR: "€", AUD: "$", CAD: "$" };
  const CURRENCIES = [["GBP", "GBP £"], ["USD", "USD $"], ["EUR", "EUR €"], ["AUD", "AUD $"]];
  const CAT_LABEL = {
    "Fashion": "Fashion",
    "Food and Drink": "Food and drink",
    "General": "General",
    "Gifts and Occasions": "Gifts and occasions",
    "Health and Beauty": "Health and beauty",
    "Home and Garden": "Home and garden",
    "Kids, Babies and Toys": "Kids, babies and toys",
    "Leisure": "Leisure",
    "Music, Books, Games and Movies": "Music, books, games and movies",
    "Restaurants, Takeaways and Bars": "Restaurants",
    "Sports, Fitness and Outdoors": "Sports and fitness",
    "Technology and Electrical": "Tech",
    "Travel": "Travel"
  };
  /* face values stay whole; prices and totals always carry pence */
  const money = (value, currency) => {
    const n = value % 1 ? value.toFixed(2) : String(value);
    return SYMBOL[currency] + n;
  };
  const price = (value, currency) => SYMBOL[currency] + value.toFixed(2);
  const cards = typeof CATALOGUE === "undefined" ? [] : CATALOGUE;
  const byCode = {};
  cards.forEach((c) => { byCode[c.c] = c; });
  const brandId = (code) => code.split("-")[0];
  const brands = (() => {
    const map = new Map();
    cards.forEach((c) => {
      const id = brandId(c.c);
      if (!map.has(id)) map.set(id, { id, name: c.b, cat: c.cat, cards: [] });
      map.get(id).cards.push(c);
    });
    const list = [...map.values()];
    /* the best discount across a brand's cards, for the "Up to N% off" chip */
    list.forEach((b) => { b.off = Math.max(...b.cards.map((c) => c.d)); });
    return list;
  })();
  const brandOf = (id) => brands.find((b) => b.id === id);
  /* the saving on one card: its value less what you pay, and the catalogue discount */
  const saving = (card) => Math.round((card.v - card.p) * 100) / 100;
  const savingLine = (card) => price(saving(card), card.cur) + ", that’s " + card.d + "% off";
  const offLabel = (brand) => "Up to " + brand.off + "% off";
  /* option chip: one component for currency, amount and who it is for */
  const optionChip = (label, sub, on, attrs) =>
    '<button type="button" class="opt-chip' + (on ? " on" : "") + '"' + (attrs ? " " + attrs : "") + ">" +
    '<span class="l">' + label + "</span>" + (sub ? '<span class="p">' + sub + "</span>" : "") + "</button>";

  /* ---------- gift card art ---------- */
  const IMG = "assets/img/";
  const ART = {
    "amazon": { g: "#232f3e", i: "#fff", img: "amazon-wordmark.png" },
    "apple": { g: "#f5f5f7", i: "#0f0d0b", img: "apple-logo.svg", sq: 1 },
    "ralph lauren": { g: "#0a2240", i: "#fff" },
    "charlotte tilbury": { g: "#e8d3cb", i: "#5a1e2a", it: 1 },
    "m&s": { g: "#0d3b2e", i: "#fff", wt: 700 },
    "under armour": { g: "#1d1d1d", i: "#fff", img: "ua-logo.svg", sq: 1 },
    "nike": { g: "#111111", i: "#fff", img: "nike-logo.svg", sq: 1 },
    "pandora": { g: "#f3d9d6", i: "#1d1d1d", img: "pandora-logo.svg", sq: 1 },
    "next": { g: "#0f0d0b", i: "#fff", word: "next", wt: 300 },
    "costa": { g: "#6d1f37", i: "#fff", word: "COSTA", wt: 700, ls: ".08em" },
    "jo malone": { g: "#f3efe6", i: "#111111", word: "Jo Malone London" },
    "john lewis": { g: "#f1f1ee", i: "#111111", word: "JOHN LEWIS", wt: 600, ls: ".06em" },
    "h&m": { g: "#e50010", i: "#fff", img: "logo-hm.png" },
    "adidas": { g: "#0f0d0b", i: "#fff", img: "logo-adidas.png", sq: 1 },
    "clinique": { g: "#cfe9dc", i: "#112233", word: "CLINIQUE" },
    "butlers chocolates": { g: "#3b2416", i: "#f3e2c4", word: "Butlers" },
    "best buy": { g: "#0046be", i: "#fff", word: "BEST BUY", wt: 700 },
    "starbucks": { g: "#00704a", i: "#fff", word: "Starbucks", wt: 600 },
    "doordash": { g: "#ff3008", i: "#fff", word: "DOORDASH", wt: 600, it: 1 },
    "five guys": { g: "#c8102e", i: "#fff", word: "FIVE GUYS", wt: 700 },
    "uber eats": { g: "#000000", i: "#fff", word: "Uber Eats", wt: 500 },
    "new balance": { g: "#f4f4f2", i: "#cf0a2c", word: "new balance", wt: 700, it: 1 },
    "river island": { g: "#111111", i: "#fff", word: "RIVER ISLAND", wt: 600 },
    "levi's": { g: "#c41230", i: "#fff", word: "Levi's", wt: 700 },
    "tk maxx": { g: "#c8102e", i: "#fff", word: "TK Maxx", wt: 700 },
    "elemis": { g: "#f2eee6", i: "#111111", word: "ELEMIS", ls: ".1em" },
    "l'occitane": { g: "#f6d34a", i: "#111111", word: "L'OCCITANE" },
    "la mer": { g: "#e7ecf0", i: "#111111", word: "LA MER", ls: ".12em" },
    "mac": { g: "#0f0f0f", i: "#fff", word: "M·A·C", wt: 600 },
    "sephora": { g: "#111111", i: "#fff", word: "SEPHORA", wt: 600 },
    "lululemon": { g: "#c8102e", i: "#fff", word: "lululemon", wt: 500 },
    "gymshark": { g: "#1c1c1c", i: "#fff", word: "GYMSHARK", wt: 600 },
    "jd sports": { g: "#0f0f0f", i: "#fff", word: "JD SPORTS", wt: 700 },
    "reebok": { g: "#e7e8ea", i: "#111111", word: "Reebok", wt: 700, it: 1 },
    "chipotle": { g: "#441500", i: "#fff", word: "CHIPOTLE", wt: 600 },
    "olive garden": { g: "#5b6b2f", i: "#fff", word: "Olive Garden", wt: 500 },
    "just eat": { g: "#ff8000", i: "#fff", word: "Just Eat", wt: 600 },
    "the cheesecake factory": { g: "#f2e6d0", i: "#3a2a12", word: "The Cheesecake Factory" },
    "itunes": { g: "#fb5c74", i: "#fff", word: "iTunes", wt: 500 },
    "gamestop": { g: "#111111", i: "#fff", word: "GameStop", wt: 700 },
    "argos": { g: "#d42114", i: "#fff", word: "Argos", wt: 700, it: 1 },
    "eataly": { g: "#fbfaf6", i: "#111111", word: "EATALY", ls: ".08em" },
    "peet's coffee": { g: "#4b2e24", i: "#f3e2c4", word: "Peet's Coffee", wt: 500 },
    "jamba juice": { g: "#ef7b22", i: "#fff", word: "Jamba", wt: 600 },
    "lego": { g: "#e3000b", i: "#ffd500", word: "LEGO", wt: 700, ls: ".06em" },
    "samsonite": { g: "#0d2c54", i: "#fff", word: "Samsonite", wt: 500 },
    "marks and spencer": { g: "#0d3b2e", i: "#fff", word: "M&S", wt: 700 }
  };
  /* neutral grounds for brands without their own art */
  const PLAIN = [
    { g: "#f6f7fa", i: "#0f0d0b" }, { g: "#212123", i: "#fff" }, { g: "#0d2c3f", i: "#fff" },
    { g: "#efe9df", i: "#1c1917" }, { g: "#15241c", i: "#eef0ea" }, { g: "#2a2036", i: "#f0ecf6" },
    { g: "#e8e3f2", i: "#211a33" }, { g: "#33261a", i: "#f3ead9" }, { g: "#dfe7ea", i: "#102430" },
    { g: "#401f28", i: "#f6e8ec" }
  ];
  const hash = (s) => { let h = 0; for (let i = 0; i < s.length; i++) h = (h * 31 + s.charCodeAt(i)) >>> 0; return h; };
  const hasArt = (name) => !!ART[name.toLowerCase()];
  const artFor = (name) => {
    const key = name.toLowerCase();
    if (ART[key]) return ART[key];
    const p = PLAIN[hash(key) % PLAIN.length];
    return { g: p.g, i: p.i, word: name };
  };
  function paintCard(el, name, value) {
    const a = artFor(name);
    el.classList.add("gc");
    el.style.setProperty("--bg", a.g);
    el.style.setProperty("--ink", a.i);
    let lg;
    if (a.img) {
      lg = '<span class="lg ' + (a.sq ? "sq" : "img") + '"><img src="' + IMG + a.img + '" alt="" width="120" height="36" loading="lazy"></span>';
    } else {
      lg = '<span class="lg word"></span>';
    }
    el.innerHTML = '<i class="edge"></i>' + lg +
      '<span class="k">Gift card</span>' +
      (value ? '<span class="v"></span>' : "") +
      '<span class="by">bluebargainbox</span>';
    if (!a.img) {
      const w = el.querySelector(".lg.word");
      w.textContent = a.word || name;
      if (a.wt) w.style.fontWeight = a.wt;
      if (a.it) w.style.fontStyle = "italic";
      if (a.ls) w.style.letterSpacing = a.ls;
    }
    if (value) el.querySelector(".v").textContent = value;
  }

  /* ---------- brand card: art with the saving chip, name, category and the amount chips ---------- */
  function brandCard(brand) {
    const el = document.createElement("a");
    el.className = "bcard";
    el.href = "gift-card.html?brand=" + brand.id;
    const amounts = brand.cards.slice(0, 3).map((c) => "<span>" + money(c.v, c.cur) + "</span>").join("");
    const more = brand.cards.length > 3 ? "<span>More</span>" : "";
    el.innerHTML = '<span class="art"><span class="off"></span><span class="gc logo"></span></span>' +
      '<span class="head"><span><span class="nm"></span><span class="meta" style="display:block"></span></span>' +
      '<span class="arrow"><img src="assets/img/arrow-right.svg" alt="" width="16" height="16"></span></span>' +
      '<span class="amts">' + amounts + more + "</span>";
    el.querySelector(".off").textContent = offLabel(brand);
    el.querySelector(".nm").textContent = brand.name;
    el.querySelector(".meta").textContent = CAT_LABEL[brand.cat];
    paintCard(el.querySelector(".gc"), brand.name);
    el.querySelector(".gc").classList.add("logo");
    return el;
  }

  /* ---------- cart: each line carries the card, who it goes to and the message ---------- */
  const cartCount = () => state.cart.length;
  function addToCart(code, extras, replaceAt) {
    if (!byCode[code]) return;
    const line = Object.assign({ c: code, to: CUSTOMER.name, email: CUSTOMER.email, msg: "", forMe: false }, extras || {});
    if (line.forMe) { line.to = CUSTOMER.name; line.email = CUSTOMER.email; line.msg = ""; }
    if (replaceAt != null && state.cart[replaceAt]) state.cart[replaceAt] = line;
    else state.cart.push(line);
    saveState();
    paintCartCount();
    paintDrawer();
  }
  function removeFromCart(index) {
    state.cart.splice(index, 1);
    saveState();
    paintCartCount();
    paintDrawer();
  }
  const cartItems = () => state.cart.map((line) => Object.assign({}, byCode[line.c], line)).filter((l) => l.b);
  const DISCOUNT_CODE = "SORTED5";
  const DISCOUNT_OFF = 5.9;
  const cartTotals = () => {
    const items = cartItems();
    const subtotal = items.reduce((sum, c) => sum + c.p, 0);
    const off = state.discount === DISCOUNT_CODE ? DISCOUNT_OFF : 0;
    return { subtotal, off, total: Math.max(0, subtotal - off) };
  };
  function paintCartCount() {
    document.querySelectorAll("[data-cart-count]").forEach((el) => { el.textContent = cartCount(); });
  }

  /* ---------- cart drawer ---------- */
  function paintDrawer() {
    const drawer = document.querySelector(".drawer");
    if (!drawer) return;
    const items = cartItems();
    drawer.classList.toggle("empty", items.length === 0);
    drawer.querySelector(".kicker").textContent = "CART · " + items.length + (items.length === 1 ? " CARD" : " CARDS");
    const list = drawer.querySelector(".items");
    list.innerHTML = "";
    items.forEach((item, index) => {
      const row = document.createElement("div");
      row.className = "item";
      row.innerHTML = '<span class="thumb"><span class="gc logo"></span></span>' +
        '<span class="it"><span class="row1"><span class="nm"></span><span class="pr"></span></span>' +
        '<span class="for"></span><span class="save"></span><span class="sub em"></span><span class="sub ms"></span>' +
        '<span class="acts"><button type="button" data-edit="' + index + '">Edit</button>' +
        '<button type="button" data-remove="' + index + '">Remove</button></span></span>';
      paintCartLine(row, item);
      list.appendChild(row);
    });
    const t = cartTotals();
    drawer.querySelector(".sum .total b").textContent = price(t.subtotal, "GBP");
    drawer.querySelector(".sum .note").textContent = "Gifts go to the person you chose. Yours come to your inbox.";
    const accept = drawer.querySelector(".sum .accept span");
    if (accept) accept.textContent = matchMedia("(max-width: 640px)").matches ? "Visa and Mastercard" : "We accept Visa and Mastercard";
  }
  /* one cart line, shared by the drawer and the checkout summary: a gift shows who it goes to, a card for you shows neither email nor message */
  function paintCartLine(row, item) {
    paintCard(row.querySelector(".gc"), item.b);
    row.querySelector(".gc").classList.add("logo");
    row.querySelector(".nm").textContent = item.b + " gift card";
    row.querySelector(".pr").textContent = price(item.p, item.cur);
    row.querySelector(".for").textContent = money(item.v, item.cur) + (item.forMe ? " for you" : " for " + item.to);
    row.querySelector(".save").textContent = "You save " + price(saving(item), item.cur);
    const em = row.querySelector(".em"), ms = row.querySelector(".ms");
    if (item.forMe) { em.remove(); ms.remove(); return; }
    em.textContent = item.email;
    if (item.msg) ms.textContent = "“" + item.msg + "”"; else ms.remove();
  }
  function openDrawer() {
    const ov = document.querySelector(".cart-ov");
    if (!ov) return;
    paintDrawer();
    ov.classList.add("show");
  }
  function closeDrawer() {
    const ov = document.querySelector(".cart-ov");
    if (ov) ov.classList.remove("show");
  }
  function initDrawer() {
    let narrow = matchMedia("(max-width: 640px)").matches;
    addEventListener("resize", () => {
      const now = matchMedia("(max-width: 640px)").matches;
      if (now !== narrow) { narrow = now; paintDrawer(); }
    });
    const ov = document.querySelector(".cart-ov");
    if (!ov) return;
    document.querySelectorAll(".hdr .cart, .hdr .mcart").forEach((a) => a.addEventListener("click", (e) => {
      e.preventDefault();
      openDrawer();
    }));
    ov.addEventListener("click", (e) => { if (e.target === ov) closeDrawer(); });
    ov.querySelector(".close").addEventListener("click", closeDrawer);
    addEventListener("keydown", (e) => { if (e.key === "Escape") closeDrawer(); });
    ov.querySelector(".items").addEventListener("click", (e) => {
      const rm = e.target.closest("[data-remove]");
      if (rm) { removeFromCart(+rm.dataset.remove); return; }
      const ed = e.target.closest("[data-edit]");
      if (ed) {
        const line = state.cart[+ed.dataset.edit];
        const p = new URLSearchParams({ brand: brandId(line.c), code: line.c, to: line.to, email: line.email, msg: line.msg || "", edit: ed.dataset.edit });
        if (line.forMe) p.set("for", "me");
        location.href = "gift-card.html?" + p;
      }
    });
    if (document.body.dataset.page === "cart" || window.__bbbOpenCart) openDrawer();
  }

  /* ---------- hash state between pages ---------- */
  (function hydrate() {
    const h = location.hash;
    if (!h || h.length < 2) return;
    if (/^#(how-selling-works|jump-|q\d)/.test(h)) return;
    try {
      const data = JSON.parse(decodeURIComponent(h.slice(1)));
      if (data && typeof data === "object" && data.bbb) {
        delete data.bbb;
        Object.assign(state, data);
        saveState();
        history.replaceState(null, "", location.pathname + location.search);
      }
    } catch (e) {}
  })();

  /* ---------- header behaviours ---------- */
  const html = document.documentElement;
  addEventListener("scroll", () => html.classList.toggle("scrolled", scrollY > 8), { passive: true });
  html.classList.toggle("scrolled", scrollY > 8);

  function initChrome() {
    paintCartCount();
    document.querySelectorAll("[data-signout]").forEach((b) => b.addEventListener("click", () => {
      signOut();
      location.href = "index.html";
    }));
    const acNav = document.getElementById("ac-nav");
    if (acNav) acNav.addEventListener("change", () => {
      if (acNav.value === "signout") { signOut(); location.href = "index.html"; }
      else if (acNav.value !== location.pathname.split("/").pop()) location.href = acNav.value;
    });
    document.querySelectorAll("[data-auth-label]").forEach((el) => {
      el.textContent = state.signedIn ? "My account" : "Sign in";
      el.setAttribute("href", state.signedIn ? "account-details.html" : "login.html");
    });
    /* announcement bar */
    const ax = document.querySelector(".hdr .ann .ax");
    if (ax) ax.addEventListener("click", () => document.querySelector(".hdr").classList.add("ann-off"));
    /* currency dropdown, desktop */
    const cur = document.querySelector(".hdr .cur");
    const dd = document.querySelector(".hdr .curdd");
    if (cur && dd) {
      dd.innerHTML = CURRENCIES.map(([code, label]) =>
        '<button type="button" data-cur="' + code + '"' + (code === state.currency ? ' class="on"' : "") + ">" + label + "</button>").join("");
      cur.addEventListener("click", (e) => {
        e.stopPropagation();
        const open = dd.classList.toggle("open");
        cur.setAttribute("aria-expanded", open);
      });
      document.addEventListener("click", () => { dd.classList.remove("open"); cur.setAttribute("aria-expanded", "false"); });
      dd.addEventListener("click", (e) => {
        const b = e.target.closest("[data-cur]");
        if (b) setCurrency(b.dataset.cur);
      });
    }
    document.querySelectorAll("[data-cur-label]").forEach((el) => {
      el.textContent = state.currency + " " + SYMBOL[state.currency];
    });
    /* mobile menu */
    const mi = document.querySelector(".hdr .mi");
    const menu = document.querySelector(".hdr .menu");
    const ov = document.querySelector(".mob-ov");
    if (mi && menu) {
      const icon = mi.querySelector("img");
      const setOpen = (open) => {
        menu.classList.toggle("open", open);
        if (ov) ov.classList.toggle("open", open);
        icon.src = IMG + (open ? "icon-close-menu.svg" : "icon-menu.svg");
        mi.setAttribute("aria-expanded", open);
      };
      mi.addEventListener("click", () => setOpen(!menu.classList.contains("open")));
      if (ov) ov.addEventListener("click", () => setOpen(false));
      addEventListener("keydown", (e) => { if (e.key === "Escape") setOpen(false); });
      /* currency chips inside the menu */
      const row = menu.querySelector(".currow");
      const chips = menu.querySelector(".chips");
      if (row && chips) {
        chips.innerHTML = CURRENCIES.map(([code, label]) =>
          '<button type="button" class="chip dk' + (code === state.currency ? " on" : "") + '" data-cur="' + code + '">' + label + "</button>").join("");
        row.addEventListener("click", () => chips.classList.toggle("open"));
        chips.addEventListener("click", (e) => {
          const b = e.target.closest("[data-cur]");
          if (b) setCurrency(b.dataset.cur);
        });
      }
    }
  }
  function setCurrency(code) {
    state.currency = code;
    saveState();
    document.querySelectorAll("[data-cur-label]").forEach((el) => { el.textContent = code + " " + SYMBOL[code]; });
    document.querySelectorAll(".curdd button, .hdr .menu .chips .chip").forEach((b) => b.classList.toggle("on", b.dataset.cur === code));
    document.dispatchEvent(new CustomEvent("bbb:currency", { detail: code }));
  }

  /* ---------- reveals ---------- */
  function initReveals() {
    const io = new IntersectionObserver((entries) => entries.forEach((entry) => {
      if (entry.isIntersecting) { entry.target.classList.add("in"); io.unobserve(entry.target); }
    }), { rootMargin: "0px 0px -8% 0px" });
    document.querySelectorAll("[data-r]").forEach((el) => {
      if (reduced) { el.classList.add("in"); return; }
      const sibs = [...el.parentElement.children].filter((c) => c.hasAttribute("data-r"));
      el.style.transitionDelay = (sibs.length > 1 ? sibs.indexOf(el) * 0.08 : 0) + "s";
      io.observe(el);
    });
  }

  /* ---------- images fade in once they have loaded: photos, card art, hero backgrounds and film posters ---------- */
  const PLAIN_IMG = /icon-|chevron|arrow-|pay-|logo-nav|logo-footer|logo-mark/;
  function fadeWhenReady(el, ready) {
    el.classList.add("ldimg");
    const on = () => requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add("on")));
    ready(on);
  }
  function preloadImage(url, on) {
    const im = new Image();
    im.onload = on;
    im.onerror = on;
    im.src = url;
  }
  function watchImage(img) {
    if (img.dataset.ld || PLAIN_IMG.test(img.getAttribute("src") || "")) return;
    img.dataset.ld = "1";
    fadeWhenReady(img, (on) => {
      if (img.complete && img.naturalWidth) on();
      else { img.addEventListener("load", on, { once: true }); img.addEventListener("error", on, { once: true }); }
    });
  }
  function initImageFades() {
    if (reduced) return;
    document.querySelectorAll("img").forEach(watchImage);
    document.querySelectorAll(".hero .bg").forEach((bg) => {
      const m = /url\((['"]?)(.*?)\1\)/.exec(bg.style.backgroundImage);
      if (m) fadeWhenReady(bg, (on) => preloadImage(m[2], on));
    });
    document.querySelectorAll("video[poster]").forEach((v) => fadeWhenReady(v, (on) => preloadImage(v.getAttribute("poster"), on)));
    /* card art painted later (brand cards, cart thumbs) fades the same way */
    new MutationObserver((muts) => muts.forEach((m) => m.addedNodes.forEach((n) => {
      if (n.nodeType !== 1) return;
      if (n.tagName === "IMG") watchImage(n);
      else n.querySelectorAll("img").forEach(watchImage);
    }))).observe(document.body, { childList: true, subtree: true });
  }

  /* ---------- smooth scroll: wheel and trackpad only ---------- */
  const smooth = { on: !reduced, cur: 0, target: 0, active: false, lerp: 0.085 };
  function initSmooth() {
    if (!smooth.on) return;
    const maxScroll = () => document.documentElement.scrollHeight - innerHeight;
    addEventListener("wheel", (e) => {
      if (e.ctrlKey || e.defaultPrevented) return;
      if (document.querySelector(".ckp.show, .pop-ov.show")) return;
      let t = e.target;
      while (t && t !== document.body) {
        const cs = t.nodeType === 1 ? getComputedStyle(t) : null;
        if (cs && /(auto|scroll)/.test(cs.overflowY) && t.scrollHeight > t.clientHeight) return;
        t = t.parentNode;
      }
      e.preventDefault();
      if (!smooth.active) smooth.cur = smooth.target = scrollY;
      const d = e.deltaMode === 1 ? e.deltaY * 40 : e.deltaMode === 2 ? e.deltaY * innerHeight : e.deltaY;
      smooth.target = Math.min(maxScroll(), Math.max(0, smooth.target + d));
      smooth.active = true;
    }, { passive: false });
    addEventListener("scroll", () => { if (!smooth.active) smooth.cur = smooth.target = scrollY; }, { passive: true });
    ["keydown", "pointerdown", "touchstart"].forEach((ev) => addEventListener(ev, () => { smooth.active = false; }, { passive: true }));
    let last = 0;
    (function step(now) {
      requestAnimationFrame(step);
      const dt = last ? Math.min(0.1, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!smooth.active) return;
      smooth.cur += (smooth.target - smooth.cur) * (1 - Math.pow(1 - smooth.lerp, dt * 60));
      if (Math.abs(smooth.target - smooth.cur) < 0.4) { smooth.cur = smooth.target; smooth.active = false; }
      scrollTo(0, smooth.cur);
    })(0);
  }

  /* ---------- fields ---------- */
  function initFields() {
    document.querySelectorAll(".field").forEach((field) => {
      const input = field.querySelector("input, textarea, select");
      if (!input) return;
      const box = field.querySelector(".box");
      box.addEventListener("click", () => input.focus());
      input.addEventListener("focus", () => field.classList.add("focus"));
      input.addEventListener("blur", () => field.classList.remove("focus"));
      input.addEventListener("input", () => field.classList.remove("error"));
      const eye = field.querySelector(".eye");
      if (eye) eye.addEventListener("click", (e) => {
        e.stopPropagation();
        input.type = input.type === "password" ? "text" : "password";
      });
    });
    /* branded listbox over native selects */
    document.querySelectorAll(".field.select").forEach((field) => {
      const select = field.querySelector("select");
      const box = field.querySelector(".box");
      const valueEl = field.querySelector("[data-value]");
      if (!select || !valueEl) return;
      select.style.position = "absolute";
      select.style.opacity = "0";
      select.style.pointerEvents = "none";
      select.tabIndex = -1;
      const lb = document.createElement("div");
      lb.className = "lb";
      lb.setAttribute("role", "listbox");
      [...select.options].forEach((option, index) => {
        const row = document.createElement("div");
        row.setAttribute("role", "option");
        row.textContent = option.textContent;
        row.dataset.i = index;
        lb.appendChild(row);
      });
      box.style.position = "relative";
      box.appendChild(lb);
      box.tabIndex = 0;
      box.setAttribute("role", "combobox");
      box.setAttribute("aria-haspopup", "listbox");
      let hl = select.selectedIndex;
      const paint = () => {
        valueEl.textContent = select.options[select.selectedIndex]?.textContent || "";
        [...lb.children].forEach((row, index) => {
          row.setAttribute("aria-selected", index === select.selectedIndex);
          row.classList.toggle("hl", index === hl);
        });
      };
      const setValue = (index) => {
        select.selectedIndex = index;
        select.dispatchEvent(new Event("change", { bubbles: true }));
        paint();
      };
      const nativeSet = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, "value");
      Object.defineProperty(select, "value", {
        get() { return nativeSet.get.call(select); },
        set(v) { nativeSet.set.call(select, v); paint(); }
      });
      const open = (yes) => {
        lb.classList.toggle("open", yes);
        box.setAttribute("aria-expanded", yes);
        if (yes) { hl = select.selectedIndex; paint(); lb.children[hl]?.scrollIntoView({ block: "nearest" }); }
      };
      box.addEventListener("click", (e) => { e.stopPropagation(); open(!lb.classList.contains("open")); });
      document.addEventListener("click", () => open(false));
      lb.addEventListener("click", (e) => {
        const row = e.target.closest("[role=option]");
        if (row) { setValue(+row.dataset.i); open(false); }
      });
      box.addEventListener("keydown", (e) => {
        const isOpen = lb.classList.contains("open");
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          if (isOpen) { setValue(hl); open(false); } else open(true);
        } else if (e.key === "Escape") open(false);
        else if (e.key === "ArrowDown" || e.key === "ArrowUp") {
          e.preventDefault();
          if (!isOpen) { open(true); return; }
          hl = Math.min(lb.children.length - 1, Math.max(0, hl + (e.key === "ArrowDown" ? 1 : -1)));
          paint();
          lb.children[hl]?.scrollIntoView({ block: "nearest" });
        } else if (e.key === "Home" && isOpen) { hl = 0; paint(); }
        else if (e.key === "End" && isOpen) { hl = lb.children.length - 1; paint(); }
      });
      paint();
    });
  }

  /* ---------- popups ---------- */
  function openPopup(id) {
    const ov = document.getElementById(id);
    if (!ov) return;
    ov.classList.add("show");
    const focusable = ov.querySelector("a, button");
    if (focusable) focusable.focus();
  }
  function closePopup(ov) {
    ov.classList.remove("show");
  }
  function initPopups() {
    document.querySelectorAll("[data-pop]").forEach((trigger) => {
      trigger.addEventListener("click", (e) => {
        e.preventDefault();
        openPopup(trigger.dataset.pop);
      });
    });
    document.querySelectorAll(".pop-ov").forEach((ov) => {
      ov.addEventListener("click", (e) => { if (e.target === ov && ov.dataset.lock == null) closePopup(ov); });
      ov.querySelectorAll("[data-close]").forEach((trigger) => {
        trigger.addEventListener("click", () => closePopup(ov));
      });
    });
    const forgotPopup = document.getElementById("forgot");
    const sendReset = document.getElementById("fp-send");
    if (forgotPopup && sendReset) {
      sendReset.addEventListener("click", () => {
        closePopup(forgotPopup);
        openPopup("reset-sent");
      });
    }
    addEventListener("keydown", (e) => {
      if (e.key === "Escape") document.querySelectorAll(".pop-ov.show").forEach((ov) => { if (ov.dataset.lock == null) closePopup(ov); });
    });
  }

  /* ---------- cookie consent ---------- */
  const CONSENT_KEY = "bbbConsent";
  let consent = null;
  try { consent = JSON.parse(store.get(CONSENT_KEY) || "null"); } catch (e) {}
  window.bbbAllowed = (category) => !!(consent && consent[category]);
  function initCookies() {
    const ck = document.querySelector(".ck");
    const ckp = document.querySelector(".ckp");
    if (!ck || !ckp) return;
    const msgEl = ck.querySelector(".ck-msg");
    const MSG = { accept: "Sorted.", reject: "Just the essentials, then.", save: "Noted. Your call." };
    let timer = 0;
    function dismiss(kind) {
      if (!ck.classList.contains("show")) return;
      clearTimeout(timer);
      if (reduced) { ck.classList.remove("show"); return; }
      msgEl.textContent = MSG[kind] || MSG.save;
      ck.classList.add("flip");
      timer = setTimeout(() => {
        ck.classList.add("gone");
        ck.classList.remove("show");
        timer = setTimeout(() => ck.classList.remove("flip", "gone"), 1100);
      }, 1400);
    }
    const toggles = [...ckp.querySelectorAll(".tg[data-cat]")];
    let lastFocus = null;
    function openPanel() {
      lastFocus = document.activeElement;
      toggles.forEach((t) => t.setAttribute("aria-checked", !!(consent && consent[t.dataset.cat])));
      ckp.classList.add("show");
      ckp.querySelector(".ckx").focus();
    }
    function closePanel() {
      if (!ckp.classList.contains("show")) return;
      ckp.classList.remove("show");
      if (lastFocus && lastFocus.focus) lastFocus.focus();
    }
    const save = (c, kind) => {
      consent = c;
      store.set(CONSENT_KEY, JSON.stringify(c));
      closePanel();
      dismiss(kind);
    };
    toggles.forEach((t) => t.addEventListener("click", () => t.setAttribute("aria-checked", t.getAttribute("aria-checked") !== "true")));
    document.querySelectorAll("[data-ck-open]").forEach((b) => b.addEventListener("click", (e) => { e.preventDefault(); e.stopPropagation(); openPanel(); }));
    document.querySelectorAll("[data-ck]").forEach((b) => b.addEventListener("click", () => {
      const a = b.dataset.ck;
      if (a === "accept") save({ analytics: true }, a);
      if (a === "reject") save({ analytics: false }, a);
      if (a === "save") {
        const c = {};
        toggles.forEach((t) => { c[t.dataset.cat] = t.getAttribute("aria-checked") === "true"; });
        save(c, a);
      }
    }));
    ckp.querySelector(".ckx").addEventListener("click", closePanel);
    ckp.addEventListener("click", (e) => { if (e.target === ckp) closePanel(); });
    addEventListener("keydown", (e) => { if (e.key === "Escape") closePanel(); });
    const inner = ck.querySelector(".in");
    if (!reduced) {
      ck.addEventListener("pointermove", (e) => {
        if (ck.classList.contains("flip")) return;
        const r = ck.getBoundingClientRect();
        inner.style.setProperty("--ry", (((e.clientX - r.left) / r.width - 0.5) * 10).toFixed(2) + "deg");
        inner.style.setProperty("--rx", (-((e.clientY - r.top) / r.height - 0.5) * 10).toFixed(2) + "deg");
      });
      ck.addEventListener("pointerleave", () => { inner.style.setProperty("--rx", "0deg"); inner.style.setProperty("--ry", "0deg"); });
    }
    if (!consent) setTimeout(() => ck.classList.add("show"), reduced ? 0 : 4200);
    window.__bbbCookies = { openPanel, reset() { store.del(CONSENT_KEY); consent = null; clearTimeout(timer); ck.classList.remove("flip", "gone"); ck.classList.add("show"); } };
  }

  /* ---------- unbuilt action tooltip ---------- */
  function tipAt(el, text) {
    let tip = document.querySelector(".tip");
    if (!tip) {
      tip = document.createElement("div");
      tip.className = "tip";
      document.body.appendChild(tip);
    }
    tip.textContent = text || "Not part of this demo";
    const r = el.getBoundingClientRect();
    const below = r.top < 60;
    tip.classList.toggle("below", below);
    tip.style.left = Math.min(innerWidth - 110, Math.max(110, r.left + r.width / 2)) + "px";
    tip.style.top = (below ? r.bottom + 10 : r.top - 10) + "px";
    tip.classList.add("show");
    clearTimeout(tip._t);
    tip._t = setTimeout(() => tip.classList.remove("show"), 1600);
  }
  addEventListener("scroll", () => { const t = document.querySelector(".tip"); if (t) t.classList.remove("show"); }, { passive: true });
  document.addEventListener("click", (e) => {
    const stub = e.target.closest("[data-stub]");
    if (stub) { e.preventDefault(); tipAt(stub, stub.dataset.stub); }
  });

  /* ---------- films play only in view ---------- */
  function initFilms() {
    document.querySelectorAll("video[data-film]").forEach((v) => {
      if (reduced) { v.removeAttribute("autoplay"); v.pause(); return; }
      new IntersectionObserver((entries) => entries.forEach((entry) => {
        if (entry.isIntersecting) { const p = v.play(); if (p && p.catch) p.catch(() => {}); } else v.pause();
      }), { threshold: 0.05 }).observe(v);
    });
  }

  /* ---------- auth helpers ---------- */
  function signIn() { state.signedIn = true; saveState(); }
  function signOut() { state.signedIn = false; saveState(); }
  function requireAccount() {
    /* account pages opened directly sign John Smith in silently */
    if (!state.signedIn) { state.signedIn = true; saveState(); }
  }

  /* ---------- demo orders and sell requests ---------- */
  const ORDERS = [
    {
      id: "BB20431", date: "7 Dec 2026", total: 112,
      items: [
        { code: "BB007-GBP75", qty: 1, to: "Tom Hughes", email: "tom@example.com", msg: "Happy birthday, Tom. Treat yourself to something nice.", forMe: false },
        { code: "BB156-GBP60", qty: 1, forMe: true }
      ],
      subtotal: 117.9, off: 5.9, codeUsed: "SORTED5"
    },
    { id: "BB20388", date: "19 Nov 2026", total: 36, items: [{ code: "BB129-GBP40", qty: 1 }], subtotal: 36, off: 0 }
  ];

  /* ---------- accordion: the answer and the icon move on a light spring ---------- */
  function buildAccordion(acc, QA, openFirst) {
    const rows = [];
    let busy = true;
    const SPRING = { k: 190, c: 19 };
    const clamp01 = (v) => Math.min(1, Math.max(0, v));
    QA.forEach(([q, a], i) => {
      const open = openFirst !== false && i === 0;
      const d = document.createElement("div");
      d.className = "q" + (open ? " open" : "");
      const id = acc.id + "-a" + i;
      d.innerHTML = '<button type="button" aria-expanded="' + open + '" aria-controls="' + id + '">' +
        '<span class="t"></span><span class="pm" aria-hidden="true"></span></button>' +
        '<div class="a" id="' + id + '" role="region"><div><p></p></div></div>';
      d.querySelector(".t").textContent = q;
      d.querySelector("p").textContent = a;
      const s = { d, a: d.querySelector(".a"), inner: d.querySelector(".a > div"), p: d.querySelector("p"),
        pm: d.querySelector(".pm"), btn: d.querySelector("button"), k: open ? 1 : 0, v: 0, to: open ? 1 : 0 };
      rows.push(s);
      s.btn.addEventListener("click", () => {
        const wantOpen = s.to !== 1;
        rows.forEach((o) => { o.to = 0; o.d.classList.remove("open"); o.btn.setAttribute("aria-expanded", false); });
        if (wantOpen) { s.to = 1; d.classList.add("open"); s.btn.setAttribute("aria-expanded", true); }
        busy = true;
      });
      acc.appendChild(d);
    });
    function apply(s) {
      s.a.style.height = s.to === 1 && s.k === 1 ? "auto" : Math.max(0, s.inner.offsetHeight * s.k).toFixed(1) + "px";
      s.pm.style.setProperty("--rot", (s.k * 180).toFixed(2) + "deg");
      s.pm.style.setProperty("--bar", clamp01(1 - s.k).toFixed(3));
      s.p.style.setProperty("--ao", clamp01(s.k * 1.5 - 0.5).toFixed(3));
    }
    let last = 0;
    (function step(now) {
      requestAnimationFrame(step);
      const dt = last ? Math.min(0.05, (now - last) / 1000) : 1 / 60;
      last = now;
      if (!busy) return;
      busy = false;
      rows.forEach((s) => {
        if (reduced) { s.k = s.to; s.v = 0; }
        else {
          for (let n = 0, h = dt / 4; n < 4; n++) {
            s.v += (SPRING.k * (s.to - s.k) - SPRING.c * s.v) * h;
            s.k += s.v * h;
          }
          if (Math.abs(s.to - s.k) < 0.0008 && Math.abs(s.v) < 0.002) { s.k = s.to; s.v = 0; } else busy = true;
        }
        apply(s);
      });
    })(0);
  }

  /* ---------- public namespace ---------- */
  window.bbb = {
    version: () => VERSION,
    state: () => JSON.parse(JSON.stringify({ state, consent })),
    currency: (code) => { if (SYMBOL[code]) setCurrency(code); return state.currency; },
    pay: (ok) => { location.href = ok === false ? "payment-failed.html" : "payment-complete.html"; },
    cookies: () => window.__bbbCookies && window.__bbbCookies.reset()
  };

  /* ---------- crossfade between pages ---------- */
  function initCrossfade() {
    const html = document.documentElement;
    if (!html.classList.contains("pt")) return;
    const fadeIn = () => requestAnimationFrame(() => requestAnimationFrame(() => {
      html.classList.remove("ptout");
      html.classList.add("ptin");
    }));
    fadeIn();
    addEventListener("pageshow", fadeIn);
    document.addEventListener("click", (e) => {
      const a = e.target.closest("a[href]");
      if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey || e.button !== 0) return;
      if (a.target && a.target !== "_self") return;
      const href = a.getAttribute("href");
      if (!href || href.startsWith("#") || href.startsWith("mailto:") || href.startsWith("tel:")) return;
      const url = new URL(href, location.href);
      if (url.pathname === location.pathname && url.hash) return;
      e.preventDefault();
      html.classList.remove("ptin");
      html.classList.add("ptout");
      setTimeout(() => { location.href = url.href; }, 230);
    });
  }

  /* ---------- shared boot ---------- */
  const api = {
    state, saveState, store, CUSTOMER, SYMBOL, CURRENCIES, CAT_LABEL, money, price, cards, byCode, brands, brandOf, brandId,
    artFor, hasArt, paintCard, brandCard, saving, savingLine, offLabel, optionChip,
    addToCart, removeFromCart, cartItems, cartTotals, cartCount, paintCartCount, paintCartLine,
    openDrawer, closeDrawer, buildAccordion,
    openPopup, closePopup, tipAt, signIn, signOut, requireAccount, ORDERS, DISCOUNT_CODE, reduced, setCurrency
  };
  window.__bbbSite = api;
  document.addEventListener("DOMContentLoaded", () => {
    initCrossfade();
    initImageFades();
    initChrome();
    initDrawer();
    initReveals();
    initSmooth();
    initFields();
    initPopups();
    initCookies();
    initFilms();
    if (document.body.dataset.page && window.__bbbPage) window.__bbbPage(api);
  });
})();
