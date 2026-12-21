<?php include 'includes/header.php'; ?>
  <section class="auth-band gg-dark" aria-labelledby="signup-title">
    <picture class="auth-band__media">
      <source media="(max-width: 760px)" srcset="assets/site-assest/img/signup-band-m.jpg">
      <img class="gg-ldimg" src="assets/site-assest/img/signup-band.jpg" alt="" width="1920" height="600" decoding="async">
    </picture>
    <div class="auth-band__copy">
      <h1 class="gg-h1" id="signup-title" data-reveal>Set up an account.</h1>
      <p class="gg-body-l" data-reveal>Every card you buy or sell, and every receipt, in one place.</p>
    </div>
  </section>

  <section class="auth-body auth-body1 gg-white">
    <div class="auth-panel gg-paper">
      <form class="auth-form auth-form1" id="signup-form" novalidate>
        <div class="gg-field"><input type="text" name="name" id="signup-name" placeholder="Full name" autocomplete="name" required></div>
        <div class="gg-field"><input type="email" name="email" id="signup-email" placeholder="Email" autocomplete="email" required></div>
        <div class="auth-pair">
          <div class="gg-field"><input type="password" name="password" id="signup-pw" placeholder="Password" autocomplete="new-password" required minlength="8"></div>
          <div class="gg-field"><input type="password" name="password2" id="signup-pw2" placeholder="Confirm password" autocomplete="new-password" required data-match="#signup-pw"></div>
        </div>
        <div class="auth-check">
          <label class="gg-check"><input type="checkbox" name="consent" required><span>I agree to the <a href="terms.html">Terms</a> and the <a href="privacy.html">Privacy policy</a>.</span></label>
        </div>
        <div class="auth-go">
          <button type="button" class="gg-captcha" data-required></button>
          <button type="submit" class="gg-btn">Create account</button>
        </div>
        <p class="auth-prompt"><span>Already have one?</span><a class="auth-link" href="login.html" id="to-login">Log in</a></p>
      </form>
    </div>
  </section>

<?php include 'includes/footer.php'; ?>
