<?php include 'includes/header.php'; ?>


<style>
  html, body {
    height: auto !important;
}
</style>


<section class="acct-band" aria-labelledby="acct-title">
  <div class="acct-band__media"><img class="gg-ldimg gg-on gg-plx" src="./assets/site-assest/img/account-band.jpg" alt="" width="2400" height="500" decoding="async" style="transform: translate3d(0px, 24px, 0px) scale(1.125);"></div>
  <div class="acct-band__stack">
    <p class="acct-band__meta"><span class="acct-band__who">John Smith  ·  john@example.com</span><button type="button" class="acct-band__out" data-acct-signout="">Sign out</button></p>
    <h1 class="gg-h1 acct-band__title" id="acct-title">Your account.</h1>
  </div>
  <nav class="acct-tabs" aria-label="Your account">
    <a class="acct-tab" href="account.php" data-acct-tab="account">Your details</a>
    <a class="acct-tab" href="order-history.php" data-acct-tab="order-history" aria-current="page">Order history</a>
    <a class="acct-tab" href="sell-requests.php" data-acct-tab="sell-requests">Sell requests</a>
  </nav>
</section>
<section class="gg-white acct-main" aria-labelledby="oh-title">
  <div class="gg-wrap">
    <div class="acct-head">
      <h2 class="acct-head__title oh-title" id="oh-title">Order history.</h2>
      <p class="acct-head__lead">Every card you have bought, what it cost you and its receipt.</p>
    </div>
    <div class="oh-table">
      <table class="oh-grid">
        <thead>
          <tr>
            <th scope="col" class="oh-c-order">Order</th>
            <th scope="col" class="oh-c-cards">Cards</th>
            <th scope="col" class="oh-c-num">You paid</th>
            <th scope="col" class="oh-c-num">You saved</th>
            <th scope="col" class="oh-c-receipt">Receipt</th>
          </tr>
        </thead>
        <tbody class="oh-rows">
          <tr>
            <td class="oh-c-order"><span class="oh-id">GG20517</span><span class="oh-sep" aria-hidden="true">  ·  </span><span class="oh-date">13 Dec 2026</span></td>
            <td class="oh-c-cards">
              <p class="oh-item"><span class="oh-item__t">Amazon gift card $80</span><span class="oh-item__s">A gift for Maya Collins</span></p>
              <p class="oh-item"><span class="oh-item__t">Adidas gift card £75</span><span class="oh-item__s">For you</span></p>
            </td>
            <td class="oh-c-num oh-paid">£111.86</td>
            <td class="oh-c-num oh-saved"><span class="oh-saved__l">You saved </span>£26.34</td>
            <td class="oh-c-receipt"><a class="gg-receipt" href="#" data-unbuilt="" data-receipt="ready"><span class="gg-receipt__ready"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"></path></svg>Download receipt</span><span class="gg-receipt__pending" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"></path></svg>Receipt pending</span></a></td>
          </tr>
          <tr>
            <td class="oh-c-order"><span class="oh-id">GG20509</span><span class="oh-sep" aria-hidden="true">  ·  </span><span class="oh-date">2 Dec 2026</span></td>
            <td class="oh-c-cards">
              <p class="oh-item"><span class="oh-item__t">Starbucks gift card $25</span><span class="oh-item__s">For you</span></p>
            </td>
            <td class="oh-c-num oh-paid">$23.25</td>
            <td class="oh-c-num oh-saved"><span class="oh-saved__l">You saved </span>$1.75</td>
            <td class="oh-c-receipt"><a class="gg-receipt" href="#" data-unbuilt="" data-receipt="ready"><span class="gg-receipt__ready"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"></path></svg>Download receipt</span><span class="gg-receipt__pending" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"></path></svg>Receipt pending</span></a></td>
          </tr>
          <tr>
            <td class="oh-c-order"><span class="oh-id">GG20462</span><span class="oh-sep" aria-hidden="true">  ·  </span><span class="oh-date">18 Nov 2026</span></td>
            <td class="oh-c-cards">
              <p class="oh-item"><span class="oh-item__t">Pandora gift card $50</span><span class="oh-item__s">For you</span></p>
            </td>
            <td class="oh-c-num oh-paid">$41.00</td>
            <td class="oh-c-num oh-saved"><span class="oh-saved__l">You saved </span>$9.00</td>
            <td class="oh-c-receipt"><a class="gg-receipt" href="#" data-unbuilt="" data-receipt="ready"><span class="gg-receipt__ready"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"></path></svg>Download receipt</span><span class="gg-receipt__pending" aria-hidden="true"><svg viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M8 2V11M4 7.5L8 11.5L12 7.5M3 14H13" stroke-width="1.5" stroke="currentColor"></path></svg>Receipt pending</span></a></td>
          </tr>
        </tbody>
      </table>
      <div class="oh-empty" hidden="">
        <svg class="oh-empty__icon" width="96" height="96" viewBox="0 0 96 96" fill="none" aria-hidden="true">
          <circle cx="48" cy="48" r="47.5" stroke="#1C1C1C" stroke-opacity=".08"></circle>
          <circle cx="48" cy="48" r="35.5" stroke="#1C1C1C" stroke-opacity=".08"></circle>
          <circle cx="48" cy="48" r="23.5" stroke="#1C1C1C" stroke-opacity=".2"></circle>
          <circle cx="48" cy="48" r="6" fill="#FF6A3D"></circle>
        </svg>
        <div class="oh-empty__text">
          <h3 class="oh-empty__t">No orders yet.</h3>
          <p class="oh-empty__b">Every card you buy shows up here with its receipt.</p>
        </div>
        <a class="gg-btn gg-btn--kit" href="store.php"><span class="gg-btn__fx" aria-hidden="true"><span class="gg-btn__stub"></span><span class="gg-btn__tear"></span></span><span class="gg-btn__dot" aria-hidden="true"></span><span class="gg-btn__t">Find a gift card</span><span class="gg-btn__edge" aria-hidden="true"><span class="gg-btn__notch gg-btn__notch--t"></span><span class="gg-btn__notch gg-btn__notch--b"></span><svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true"><path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path></svg></span></a>
      </div>
    </div>
  </div>
</section>


<?php include 'includes/footer.php'; ?>
