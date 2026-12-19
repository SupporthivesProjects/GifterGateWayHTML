<?php include 'includes/header.php'; ?>
 <section class="auth-band gg-dark" aria-labelledby="login-title">
  <picture class="auth-band__media">
    <source media="(max-width: 760px)" srcset="assets/site-assest/img/login-band-m.jpg">
    <img class="gg-ldimg" src="assets/site-assest/img/login-band.jpg" alt="" width="1536" height="480" decoding="async">
  </picture>
  <div class="auth-band__copy">
    <h1 class="gg-h1" id="login-title" data-reveal>Log in.</h1>
    <p class="gg-body-l" data-reveal>Welcome back. Your cards, receipts and sell requests are all in here.</p>
  </div>
</section>
<section class="auth-body gg-white">
  <div class="auth-panel gg-paper">
    <form class="auth-form" id="login-form" novalidate>
      <div class="auth-fields">
        <div class="gg-field">
          <input type="email" name="email" id="login-email" placeholder="Email" autocomplete="email" required>
        </div>
        <div class="gg-field">
          <input type="password" name="password" id="login-pw" placeholder="Password" autocomplete="current-password" required>
        </div>
      </div>
      <button type="submit" class="gg-btn gg-btn--block">Log in</button>
      <div class="auth-links">
        <button type="button" class="auth-link" data-popup-open="forgot-password">Forgot your password?</button>
        <p class="auth-prompt">
          <span>New here?</span>
          <a class="auth-link" href="sign-up.html" id="to-signup">Create an account</a>
        </p>
      </div>
    </form>
  </div>
</section>

<?php include 'includes/footer.php'; ?>
