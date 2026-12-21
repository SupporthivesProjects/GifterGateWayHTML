<?php include 'includes/header.php'; ?>

  <section class="auth-band gg-dark" aria-labelledby="reset-title">
    <picture class="auth-band__media">
      <source media="(max-width: 760px)" srcset="assets/site-assest/img/reset-band-m.jpg">
      <img class="gg-ldimg" src="assets/site-assest/img/reset-band-m.jpg" alt="" width="1920" height="600" decoding="async">
    </picture>
    <div class="auth-band__copy">
      <h1 class="gg-h1" id="reset-title" data-reveal>Choose a new password.</h1>
      <p class="gg-body-l" data-reveal>Choose a password you have not used on this site before. You can log in with it the moment it has been updated.</p>
    </div>
  </section>
  <section class="auth-body gg-white">
    <div class="auth-panel gg-paper">
      <form class="auth-form" id="reset-form" novalidate>
        <div class="gg-field">
          <input type="password" name="password" id="reset-pw" placeholder="New password" autocomplete="new-password" required minlength="8">
        </div>
        <div class="gg-field">
          <input type="password" name="password2" id="reset-pw2" placeholder="Confirm new password" autocomplete="new-password" required data-match="#reset-pw">
        </div>
        <button type="submit" class="gg-btn gg-btn--block">Update password</button>
      </form>
    </div>
  </section>

<?php include 'includes/footer.php'; ?>
