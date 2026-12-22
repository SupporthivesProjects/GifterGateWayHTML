<?php include 'includes/header.php'; ?>
<style>
  html {
    scroll-behavior: auto !important;
  }

  html,
  body {
    height: auto;
  }

  body {
    overflow-y: auto;
  }
</style>

<section class="gc gg-paper" aria-labelledby="gc-title">
  <div class="gg-wrap gc__wrap">
    <aside class="gc-preview" aria-label="Inbox preview" aria-live="polite">
      <p class="gc-preview__to gg-label" id="pv-to">In Maya's inbox</p>
      <h2 class="gc-preview__title gg-h4" id="pv-title">John sent you an Amazon gift card.</h2>
      <div class="gc-preview__card" id="pv-card">
        <img class="gg-ldimg gg-on gg-plx" src="assets/site-assest/img/amazon.png">
      </div>
      <p class="gc-preview__note gg-body" id="pv-note">"For all the lifts to the station. Treat yourself."</p>
      <p class="gc-preview__mail gg-body-s gg-c-muted" id="pv-mail">maya@example.com</p>
    </aside>
    <div class="gc-main">
      <nav aria-label="Breadcrumb">
        <p class="gc-crumbs gg-label">
          <a href="store.html">Gift cards</a>
          <span aria-hidden="true">/</span>
          <a href="store.html?cat=general" id="crumb-cat">General</a>
          <span aria-hidden="true">/</span>
          <span aria-current="page" id="crumb-name">Amazon</span>
        </p>
      </nav>
      <h1 class="gc-title gg-h1" id="gc-title">Amazon gift card.</h1>
      <p class="gc-lead gg-body-l gg-c-muted" id="gc-lead">Spend it on anything Amazon sells. The code comes by email
        with its value and where to use it.</p>
      <form id="gc-form" novalidate="">
        <div class="gc-block">
          <h2 class="gg-h4" id="amount-title">Choose an amount.</h2>
          <fieldset class="gc-curs" id="gc-curs">
            <legend>Card currency</legend>
            <label class="gg-chip gc-cur">
              <input type="radio" name="card-currency" value="GBP">
              <span>GBP</span>
            </label>
            <label class="gg-chip gc-cur">
              <input type="radio" name="card-currency" value="USD" checked="">
              <span>USD</span>
            </label>
            <label class="gg-chip gc-cur">
              <input type="radio" name="card-currency" value="EUR">
              <span>EUR</span>
            </label>
            <label class="gg-chip gc-cur">
              <input type="radio" name="card-currency" value="AUD">
              <span>AUD</span>
            </label>
            <label class="gg-chip gc-cur">
              <input type="radio" name="card-currency" value="CAD">
              <span>CAD</span>
            </label>
          </fieldset>
          <table class="gc-prices" aria-labelledby="amount-title">
            <thead>
              <tr>
                <th scope="col">Card value</th>
                <th scope="col">You pay</th>
                <th scope="col">You save</th>
              </tr>
            </thead>
            <tbody id="gc-rows">
              <tr class="custom_row" data-value="30">
                <td>
                  <label class="gc-amount" for="amt-0">
                    <span class="gc-radio">
                      <input type="radio" name="amount" id="amt-0" value="30">
                      <span></span>
                    </span>
                    <span>$30.00 card</span>
                  </label>
                </td>
                <td class="pay">
                  <span data-price="24.9" data-currency="USD">£19.67</span>
                </td>
                <td class="save">
                  <span data-price="30" data-less="24.9" data-currency="USD">£4.03</span>
                </td>
              </tr>
              <tr class="custom_row" data-value="80">
                <td>
                  <label class="gc-amount" for="amt-1">
                    <span class="gc-radio">
                      <input type="radio" name="amount" id="amt-1" value="80">
                      <span></span>
                    </span>
                    <span>$80.00 card</span>
                  </label>
                </td>
                <td class="pay">
                  <span data-price="72.8" data-currency="USD">£57.51</span>
                </td>
                <td class="save">
                  <span data-price="80" data-less="72.8" data-currency="USD">£5.69</span>
                </td>
              </tr>
              <tr class="custom_row" data-value="100">
                <td>
                  <label class="gc-amount" for="amt-2">
                    <span class="gc-radio">
                      <input type="radio" name="amount" id="amt-2" value="100">
                      <span></span>
                    </span>
                    <span>$100.00 card</span>
                  </label>
                </td>
                <td class="pay">
                  <span data-price="92" data-currency="USD">£72.68</span>
                </td>
                <td class="save">
                  <span data-price="100" data-less="92" data-currency="USD">£6.32</span>
                </td>
              </tr>
            </tbody>
          </table>
        </div>
        <div class="gc-block">
          <h2 class="gg-h4">Who gets it.</h2>
          <div class="gc-fields" id="gc-fields">
            <div class="gg-field">
              <div class="gg-field__box">
                <input type="text" name="name" placeholder="Their name" value="Maya Collins" autocomplete="off"
                  required="" aria-describedby="gg-err-1" aria-label="Their name">
              </div>
              <p class="gg-field__error" id="gg-err-1">Check this one and try again.</p>
            </div>
            <div class="gg-field">
              <div class="gg-field__box">
                <input type="email" name="email" placeholder="Their email" value="maya@example.com" autocomplete="off"
                  required="" aria-describedby="gg-err-2" aria-label="Their email">
              </div>
              <p class="gg-field__error" id="gg-err-2">Check this one and try again.</p>
            </div>
            <div class="gg-field gc-msg gg-field--area">
              <div class="gg-field__box">
                <textarea name="message" placeholder="A message for them" aria-describedby="gg-err-3"
                  aria-label="A message for them">For all the lifts to the station. Treat yourself.</textarea>
              </div>
              <p class="gg-field__error" id="gg-err-3">Check this one and try again.</p>
            </div>
          </div>
          <label class="gg-check gc-check">
            <input type="checkbox" name="forme" id="gc-forme">
            <span class="gg-check__box" aria-hidden="true"></span>
            <span>This card is for me.</span>
          </label>
          <p class="gc-forme gg-body gg-c-muted" id="gc-forme-note" hidden="">The card comes to john@example.com and
            sits in your account.</p>
        </div>
        <div class="gc-buy">
          <p class="gg-h4">You pay <span id="gc-pay">
              <span data-price="72.8" data-currency="USD">£57.51</span>
            </span>
          </p>
          <button type="submit" class="gg-btn gg-btn--kit" id="gc-add" data-gg-reach="left"
            style="--gg-notch: rgb(244, 243, 238); --gg-bx-l: 0px; --gg-bx-r: 0px; --gg-bt-x: 0px;"><span
              class="gg-btn__fx" aria-hidden="true"><span class="gg-btn__stub"></span><span
                class="gg-btn__tear"></span></span><span class="gg-btn__dot" aria-hidden="true"></span>


            <span class="gg-btn__t">Add to cart</span>

            <span class="gg-btn__edge" aria-hidden="true"><span class="gg-btn__notch gg-btn__notch--t"></span><span
                class="gg-btn__notch gg-btn__notch--b"></span><svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none"
                aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg></span></button>
        </div>
      </form>
    </div>
  </div>
</section>
<section class="related gg-white" aria-labelledby="related-title">
  <div class="gg-wrap">
    <div class="related__head">
      <h2 class="gg-h2" id="related-title">Other gift cards.</h2>
      <a class="gg-btn gg-btn--secondary gg-btn--kit" href="store.html">
        <span class="gg-btn__fx" aria-hidden="true">
          <span class="gg-btn__stub"></span>
          <span class="gg-btn__tear"></span>
        </span>
        <span class="gg-btn__dot" aria-hidden="true"></span>
        <span class="gg-btn__t">All gift cards</span>
        <span class="gg-btn__edge" aria-hidden="true">
          <span class="gg-btn__notch gg-btn__notch--t"></span>
          <span class="gg-btn__notch gg-btn__notch--b"></span>
          <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
          </svg>
        </span>
      </a>
    </div>
    <div class="related-grid gg-rail--mobile" id="related" data-carousel="" aria-label="Related gift cards" tabindex="0"
      role="region">
      <a class="gg-tile" href="gift-card.html?brand=argos" data-brand="argos">
        <span class="gg-tile__cat">General</span>
        <span class="gg-tile__card">
        <img src="assets/site-assest/img/gc_small.png" alt="assets/site-assest/img/gc_small.png" class="gc_small">
        </span>
        <span class="gg-tile__foot">
          <span class="gg-tile__name">Argos</span>
          <span class="gg-tile__prices">
            <span>€20.00 card</span>
            <span>You pay <span data-price="17.8" data-currency="EUR">£15.28</span>
            </span>
          </span>
        </span>
      </a>
      <a class="gg-tile" href="gift-card.html?brand=belk" data-brand="belk">
        <span class="gg-tile__cat">General</span>
       <span class="gg-tile__card">
        <img src="assets/site-assest/img/gc_small.png" alt="assets/site-assest/img/gc_small.png" class="gc_small">
        </span>
        <span class="gg-tile__foot">
          <span class="gg-tile__name">Belk</span>
          <span class="gg-tile__prices">
            <span>$20.00 card</span>
            <span>You pay <span data-price="18" data-currency="USD">£14.22</span>
            </span>
          </span>
        </span>
      </a>
      <a class="gg-tile" href="gift-card.html?brand=duluthtrading" data-brand="duluthtrading">
        <span class="gg-tile__cat">General</span>
       <span class="gg-tile__card">
        <img src="assets/site-assest/img/gc_small.png" alt="assets/site-assest/img/gc_small.png" class="gc_small">
        </span>
        <span class="gg-tile__foot">
          <span class="gg-tile__name">Duluth Trading</span>
          <span class="gg-tile__prices">
            <span>$25.00 card</span>
            <span>You pay <span data-price="20.5" data-currency="USD">£16.20</span>
            </span>
          </span>
        </span>
      </a>
      <a class="gg-tile" href="gift-card.html?brand=halfords" data-brand="halfords">
        <span class="gg-tile__cat">General</span>
        <span class="gg-tile__card">
          <div class="gg-gc" data-brand="halfords" data-art="plain" role="img" aria-label="Halfords gift card, £20">
            <div class="gg-gc__plate" style="--gg-bc:#3A3A37;--gg-bt:#F4F3EE;--gg-gm:#F4F3EE">
              <svg class="gg-gc__mark" viewBox="0 0 15.5556 15.5556" aria-hidden="true">
                <path
                  d="M13.5495 11.3844C12.7663 12.6375 11.5965 13.6017 10.2168 14.1312C8.8372 14.6607 7.32271 14.7267 5.90222 14.3193C4.48173 13.9119 3.23245 13.0532 2.34314 11.873C1.45384 10.6928 0.972842 9.25522 0.972842 7.77747C0.972842 6.29972 1.45384 4.86212 2.34314 3.68191C3.23245 2.50171 4.48173 1.64303 5.90222 1.23564C7.32271 0.828247 8.8372 0.894281 10.2168 1.42376C11.5965 1.95324 12.7663 2.91739 13.5495 4.17052"
                  stroke-width="1.70139" stroke-linecap="round" stroke="currentColor" fill="none"></path>
                <path
                  d="M14.7046 6.92708H9.11427C8.88865 6.92708 8.67228 7.01671 8.51274 7.17625C8.35321 7.33578 8.26358 7.55216 8.26358 7.77778C8.26358 8.0034 8.35321 8.21977 8.51274 8.37931C8.67228 8.53885 8.88865 8.62847 9.11427 8.62847H14.7046C14.9302 8.62847 15.1465 8.53885 15.3061 8.37931C15.4656 8.21977 15.5552 8.0034 15.5552 7.77778C15.5552 7.55216 15.4656 7.33578 15.3061 7.17625C15.1465 7.01671 14.9302 6.92708 14.7046 6.92708Z"
                  fill="#FF6A3D"></path>
              </svg>
              <span class="gg-gc__word" style="font-size:15cqw" aria-hidden="true">
                <span>Halfords</span>
              </span>
              <span class="gg-gc__label">Gift card</span>
              <span class="gg-gc__value">£20</span>
            </div>
          </div>
        </span>
        <span class="gg-tile__foot">
          <span class="gg-tile__name">Halfords</span>
          <span class="gg-tile__prices">
            <span>£20.00 card</span>
            <span>You pay <span data-price="17.4" data-currency="GBP">£17.40</span>
            </span>
          </span>
        </span>
      </a>
    </div>
    <div class="gg-dots" hidden=""></div>
  </div>
</section>

<?php include 'includes/footer.php'; ?>

<script>
  document.querySelectorAll('.gc-prices tbody tr').forEach(function (row) {
    var radio = row.querySelector('input[type="radio"]');

    if (!radio) return;

    row.addEventListener('click', function () {
        document.querySelectorAll('.gc-prices tbody tr').forEach(function (tr) {
            tr.classList.remove('on');
        });

        row.classList.add('on');
        radio.checked = true;

        radio.dispatchEvent(new Event('change', {
            bubbles: true
        }));
    });
});
</script>

<script>
(function () {
  const preview = document.querySelector('.gc-preview');
  const wrapper = document.querySelector('.gc__wrap');

  if (!preview || !wrapper) return;

  const TOP_GAP = 120;
  const BREAKPOINT = 768;

  let ticking = false;

  function updatePreview() {
    ticking = false;

    if (window.innerWidth < BREAKPOINT) {
      preview.style.transform = '';
      return;
    }

    const wrapperTop =
      wrapper.getBoundingClientRect().top + window.scrollY;

    const wrapperHeight = wrapper.offsetHeight;
    const previewHeight = preview.offsetHeight;

    const maxMove = Math.max(0, wrapperHeight - previewHeight);

    const scrollMove = window.scrollY + TOP_GAP - wrapperTop;

    const move = Math.max(0, Math.min(scrollMove, maxMove));

    preview.style.transform = `translate3d(0, ${move}px, 0)`;
  }

  function requestUpdate() {
    if (!ticking) {
      requestAnimationFrame(updatePreview);
      ticking = true;
    }
  }

  window.addEventListener('scroll', requestUpdate, { passive: true });
  window.addEventListener('resize', requestUpdate);

  window.addEventListener('load', requestUpdate);

  updatePreview();
})();
</script>


<script>
  (function () {
  const rail = document.querySelector('#related');
  if (!rail) return;

  const dotsWrap = rail.nextElementSibling;
  if (!dotsWrap || !dotsWrap.classList.contains('gg-dots')) return;

  const tiles = [...rail.querySelectorAll('.gg-tile')];
  const dots = [...dotsWrap.querySelectorAll('button')];

  if (!tiles.length || !dots.length) return;

  const mobile = window.matchMedia('(max-width: 767px)');

  function updateDots() {
    if (!mobile.matches) return;

    const railLeft = rail.getBoundingClientRect().left;
    let active = 0;
    let closest = Infinity;

    tiles.forEach((tile, i) => {
      const distance = Math.abs(
        tile.getBoundingClientRect().left - railLeft
      );

      if (distance < closest) {
        closest = distance;
        active = i;
      }
    });

    dots.forEach((dot, i) => {
      dot.setAttribute('aria-current', i === active ? 'true' : 'false');
    });
  }

  dots.forEach((dot, i) => {
    dot.addEventListener('click', () => {
      if (!mobile.matches) return;

      rail.scrollTo({
        left: tiles[i].offsetLeft - tiles[0].offsetLeft,
        behavior: 'smooth'
      });
    });
  });

  rail.addEventListener('scroll', updateDots, { passive: true });
  window.addEventListener('resize', updateDots);

  updateDots();
})();
</script>
