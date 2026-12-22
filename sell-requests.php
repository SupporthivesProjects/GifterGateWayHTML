<?php include 'includes/header.php'; ?>

<style>
  html, body {
    height: auto !important;
}
</style>


  <section class="acct-band" aria-labelledby="acct-title">
    <div class="acct-band__media">
      <img class="gg-ldimg gg-on gg-plx" src="./assets/site-assest/img/account-band.jpg" alt="" width="2400" height="500" decoding="async" style="transform: translate3d(0px, -12.6px, 0px) scale(1.125);">
    </div>
    <div class="acct-band__stack">
      <p class="acct-band__meta">
        <span class="acct-band__who">John Smith · john@example.com</span>
        <button type="button" class="acct-band__out" data-acct-signout="">Sign out</button>
      </p>
      <h1 class="gg-h1 acct-band__title" id="acct-title">Your account.</h1>
    </div>
    <nav class="acct-tabs" aria-label="Your account">
      <a class="acct-tab" href="account.php" data-acct-tab="account">Your details</a>
      <a class="acct-tab" href="order-history.php" data-acct-tab="order-history">Order history</a>
      <a class="acct-tab" href="sell-requests.php" data-acct-tab="sell-requests" aria-current="page">Sell requests</a>
    </nav>
  </section>
  <section class="gg-white acct-main" aria-labelledby="sr-title">
    <div class="gg-wrap">
      <div class="acct-head">
        <h2 class="acct-head__title sr-title" id="sr-title">Sell requests.</h2>
        <p class="acct-head__lead">Each card you offered us and where it stands.</p>
      </div>
      <div class="sr-table">
        <table class="sr-grid">
          <thead>
            <tr>
              <th scope="col" class="sr-c-req">Request</th>
              <th scope="col" class="sr-c-card">Card</th>
              <th scope="col" class="sr-c-num">You asked</th>
              <th scope="col" class="sr-c-status">Status</th>
            </tr>
          </thead>
          <tbody class="sr-rows">
            <tr>
              <td class="sr-c-req">
                <span class="sr-id">SR2071</span>
                <span class="sr-sep" aria-hidden="true"> · </span>
                <span class="sr-date">10 Dec 2026</span>
              </td>
              <td class="sr-c-card">Apple gift card €100</td>
              <td class="sr-c-num">
                <span class="sr-asked__l">You asked </span>€80.00
              </td>
              <td class="sr-c-status">
                <span class="gg-status">Pending</span>
              </td>
            </tr>
            <tr>
              <td class="sr-c-req">
                <span class="sr-id">SR2064</span>
                <span class="sr-sep" aria-hidden="true"> · </span>
                <span class="sr-date">3 Dec 2026</span>
              </td>
              <td class="sr-c-card">H&amp;M gift card £25</td>
              <td class="sr-c-num">
                <span class="sr-asked__l">You asked </span>£20.00
              </td>
              <td class="sr-c-status">
                <span class="gg-status gg-status--accepted">Accepted</span>
              </td>
            </tr>
            <tr>
              <td class="sr-c-req">
                <span class="sr-id">SR2059</span>
                <span class="sr-sep" aria-hidden="true"> · </span>
                <span class="sr-date">21 Nov 2026</span>
              </td>
              <td class="sr-c-card">Argos gift card €20</td>
              <td class="sr-c-num">
                <span class="sr-asked__l">You asked </span>€17.00
              </td>
              <td class="sr-c-status">
                <span class="gg-status gg-status--declined">Declined</span>
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  </section>


<?php include 'includes/footer.php'; ?>
