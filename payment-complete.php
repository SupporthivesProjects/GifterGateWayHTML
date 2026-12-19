<?php include 'includes/header.php'; ?>


  <section class="gg-dark pay-hero" aria-labelledby="pay-title">
    <div class="pay-hero__media"><img class="gg-ldimg" src="assets/img/payment-complete-hero.jpg" alt="" width="2400" height="500" decoding="async"></div>
    <div class="pay-hero__head">
      <span class="pay-mark" aria-hidden="true"><svg viewBox="0 0 34.2857 34.2857" fill="none"><path d="M28.572 8.57159L12.8577 24.2859L5.71484 17.143" stroke-width="3.42857" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"/></svg></span>
      <div class="pay-hero__copy">
        <h1 class="gg-h1" id="pay-title">Payment success.</h1>
        <p>Thank you, <span id="pay-first">John</span>. <span id="pay-cards">Both cards are in your account now, and each one is on its way to its inbox.</span></p>
      </div>
      <div class="pay-btns">
        <a class="gg-btn" href="order-history.html">View order history</a>
        <a class="gg-btn gg-btn--secondary" href="store.html">Back to gift cards</a>
      </div>
    </div>
  </section>

  <section class="gg-white receipt-sec" aria-labelledby="receipt-title">
    <div class="gg-wrap">
      <div class="receipt" id="receipt">
        <div class="receipt__head">
          <h2 class="receipt__t" id="receipt-title">Receipt.</h2>
          <p class="receipt__meta" id="receipt-meta">Order GG20517  ·  13 Dec 2026</p>
        </div>
        <div class="receipt__rule" aria-hidden="true"></div>
        <div class="receipt__items" id="receipt-items">
          <div class="receipt__item"><div class="receipt__item-d"><span class="receipt__item-n">Amazon gift card $80</span><span class="receipt__item-s">A gift for Maya Collins. You saved £5.69.</span></div><span class="receipt__v">£57.51</span></div>
          <div class="receipt__item"><div class="receipt__item-d"><span class="receipt__item-n">Adidas gift card £75</span><span class="receipt__item-s">For you. You saved £12.75.</span></div><span class="receipt__v">£62.25</span></div>
        </div>
        <div class="receipt__rule" aria-hidden="true"></div>
        <div class="receipt__rows">
          <p class="receipt__row"><span>Card value</span><span class="v" id="r-value">£138.20</span></p>
          <p class="receipt__row"><span>You saved on the cards</span><span class="v v--o" id="r-save">£18.44</span></p>
          <p class="receipt__row"><span>Subtotal</span><span class="v" id="r-sub">£119.76</span></p>
          <p class="receipt__row"><span>Discount <span id="r-code">PICKUP10</span></span><span class="v v--o" id="r-disc">£7.90 off</span></p>
        </div>
        <div class="receipt__rule" aria-hidden="true"></div>
        <p class="receipt__paid"><span>Paid</span><span id="r-paid">£111.86</span></p>
      </div>
    </div>
  </section>


<?php include 'includes/footer.php'; ?>
