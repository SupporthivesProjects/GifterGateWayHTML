<?php include 'includes/header.php'; ?>

<style>
  html, body {
    height: auto !important;
}
</style>


  <section class="ct-hero gg-white" aria-labelledby="ct-title">
    <div class="ct-copy">
      <div class="ct-stack">
        <h1 class="gg-h1" id="ct-title" data-reveal="lines">Contact.</h1>
        <p class="gg-body-l ct-lead" data-reveal>Whether it is an order, a gift card or a sell request, write to us here and we reply by email.</p>
      </div>
      <div class="ct-rows" data-reveal>
        <div class="ct-row"><span class="gg-label ct-row__k">Email</span><a class="ct-row__v" href="mailto:hello@giftergateway.com">hello@giftergateway.com</a></div>
        <div class="ct-row"><span class="gg-label ct-row__k">Office</span><span class="ct-row__v">14 Birch Lane, Bristol, BS1 4DJ</span></div>
        <div class="ct-row"><span class="gg-label ct-row__k">Selling a card</span><a class="ct-row__v ct-u" href="sell.html">Use the sell form</a></div>
        <div class="ct-row"><span class="gg-label ct-row__k">Quick answers</span><a class="ct-row__v ct-u" href="faq.html">Read the FAQ page</a></div>
      </div>
    </div>
    <div class="ct-media">
      <img class="gg-ldimg" src="./assets/site-assest/img/contact-desk.jpg" width="1200" height="1000" alt="A woman writing a note at a desk by a sunlit window" decoding="async">
    </div>
  </section>

  <section class="ct-msg" aria-labelledby="ct-msg-title">
    <div class="ct-intro">
      <h2 class="gg-h2" id="ct-msg-title" data-reveal="lines">Send a message.</h2>
      <p class="gg-body" data-reveal>Add your order or request reference if you have one. It helps us find it straight away.</p>
    </div>
    <form class="ct-form" id="ct-form" novalidate data-reveal>
      <div class="ct-grid">
        <div class="gg-field"><input type="text" name="name" placeholder="Full name" autocomplete="name" required></div>
        <div class="gg-field"><input type="email" name="email" placeholder="Email" autocomplete="email" required></div>
        <div class="gg-field">
          <select name="subject" required>
            <option value="">Subject</option>
            <option>An order</option>
            <option>A gift card</option>
            <option>A sell request</option>
            <option>My account</option>
            <option>Something else</option>
          </select>
        </div>
        <div class="gg-field"><input type="text" name="reference" placeholder="Reference, if you have one"></div>
      </div>
      <div class="gg-field"><textarea name="message" placeholder="Message" required></textarea></div>
      <label class="gg-check"><input type="checkbox" name="consent" required><span>I agree to the <a href="terms.html">Terms</a> and the <a href="privacy.html">Privacy policy</a>.</span></label>
      <div class="ct-foot">
        <button type="button" class="gg-captcha" data-required></button>
        <button type="submit" class="gg-btn">Send message</button>
      </div>
    </form>
  </section>


<?php include 'includes/footer.php'; ?>
