<?php include 'includes/header.php'; ?>

<style>
  html, body {
    height: auto !important;
}
</style>


  <section class="acct-band" aria-labelledby="acct-title">
    <div class="acct-band__media">
      <img class="gg-ldimg gg-on gg-plx" src="./assets/site-assest/img/account-band.jpg" alt="" width="2400" height="500" decoding="async" style="transform: translate3d(0px, -24px, 0px) scale(1.125);">
    </div>
    <div class="acct-band__stack">
      <p class="acct-band__meta">
        <span class="acct-band__who">John Smith · john@example.com</span>
        <button type="button" class="acct-band__out" data-acct-signout="">Sign out</button>
      </p>
      <h1 class="gg-h1 acct-band__title" id="acct-title">Your account.</h1>
    </div>
    <nav class="acct-tabs" aria-label="Your account">
      <a class="acct-tab" href="account.php" data-acct-tab="account" aria-current="page">Your details</a>
      <a class="acct-tab" href="order-history.php" data-acct-tab="order-history">Order history</a>
      <a class="acct-tab" href="sell-requests.php" data-acct-tab="sell-requests">Sell requests</a>
    </nav>
  </section>
  <section class="gg-white acct-main" aria-label="Your details and password">
    <div class="gg-wrap acct-forms">
      <form class="acct-form acct-form--details" id="details-form" novalidate="" aria-labelledby="details-title">
        <h2 class="acct-form__title acct-form__title--details" id="details-title">Your details.</h2>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="text" name="name" placeholder="Full name" value="John Smith" autocomplete="name" required="" aria-describedby="gg-err-1" aria-label="Full name">
          </div>
          <p class="gg-field__error" id="gg-err-1">Check this one and try again.</p>
        </div>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="email" name="email" placeholder="Email" value="john@example.com" autocomplete="email" required="" aria-describedby="gg-err-2" aria-label="Email">
          </div>
          <p class="gg-field__error" id="gg-err-2">Check this one and try again.</p>
        </div>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="tel" name="phone" placeholder="Phone" value="+44 7700 900123" autocomplete="tel" aria-describedby="gg-err-3" aria-label="Phone">
          </div>
          <p class="gg-field__error" id="gg-err-3">Check this one and try again.</p>
        </div>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="text" name="dob" placeholder="Date of birth" value="12 / 05 / 1990" autocomplete="bday" inputmode="numeric" aria-describedby="gg-err-4" aria-label="Date of birth">
          </div>
          <p class="gg-field__error" id="gg-err-4">Check this one and try again.</p>
        </div>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="text" name="address" placeholder="Address" value="27 Cedar Road" autocomplete="street-address" required="" aria-describedby="gg-err-5" aria-label="Address">
          </div>
          <p class="gg-field__error" id="gg-err-5">Check this one and try again.</p>
        </div>
        <div class="gg-field gg-field--select">
          <div class="gg-field__box">
            <select name="country" required="" autocomplete="country-name" aria-describedby="gg-err-6" class="gg-native" tabindex="-1" aria-hidden="true">
              <option value="">Country</option>
              <option selected="">United Kingdom</option>
              <option>Ireland</option>
              <option>France</option>
              <option>Germany</option>
              <option>Spain</option>
              <option>Netherlands</option>
              <option>United States</option>
            </select>
            <button type="button" class="gg-field__trigger" aria-haspopup="listbox" aria-expanded="false" aria-controls="gg-sel-7" aria-label="Country, United Kingdom">
              <span class="gg-field__value">United Kingdom</span>
              <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M3 6L8 11L13 6" stroke-width="1.6" stroke="currentColor"></path>
              </svg>
            </button>
          </div>
          <p class="gg-field__error" id="gg-err-6">Check this one and try again.</p>
          <ul class="gg-field__list" id="gg-sel-7" role="listbox" tabindex="-1" aria-label="Country">
            <li class="gg-field__opt" role="option" id="gg-sel-7-0" data-value="United Kingdom" aria-selected="true">United Kingdom</li>
            <li class="gg-field__opt" role="option" id="gg-sel-7-1" data-value="Ireland" aria-selected="false">Ireland</li>
            <li class="gg-field__opt" role="option" id="gg-sel-7-2" data-value="France" aria-selected="false">France</li>
            <li class="gg-field__opt" role="option" id="gg-sel-7-3" data-value="Germany" aria-selected="false">Germany</li>
            <li class="gg-field__opt" role="option" id="gg-sel-7-4" data-value="Spain" aria-selected="false">Spain</li>
            <li class="gg-field__opt" role="option" id="gg-sel-7-5" data-value="Netherlands" aria-selected="false">Netherlands</li>
            <li class="gg-field__opt" role="option" id="gg-sel-7-6" data-value="United States" aria-selected="false">United States</li>
          </ul>
        </div>
        <div class="acct-form__pair">
          <div class="gg-field">
            <div class="gg-field__box">
              <input type="text" name="city" placeholder="City" value="Bath" autocomplete="address-level2" required="" aria-describedby="gg-err-8" aria-label="City">
            </div>
            <p class="gg-field__error" id="gg-err-8">Check this one and try again.</p>
          </div>
          <div class="gg-field">
            <div class="gg-field__box">
              <input type="text" name="postcode" placeholder="Postcode" value="BA1 2LP" autocomplete="postal-code" required="" aria-describedby="gg-err-9" aria-label="Postcode">
            </div>
            <p class="gg-field__error" id="gg-err-9">Check this one and try again.</p>
          </div>
        </div>
        <div class="acct-form__actions acct-form__actions--details">
          <button type="submit" class="gg-btn gg-btn--kit">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Update details</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </button>
          <button type="button" class="gg-btn gg-btn--secondary gg-btn--kit" data-acct-cancel="">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Cancel</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </button>
        </div>
      </form>
      <form class="acct-form acct-form--password" id="password-form" novalidate="" aria-labelledby="password-title">
        <h2 class="acct-form__title acct-form__title--password" id="password-title">Password.</h2>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="password" name="current" placeholder="Current password" autocomplete="current-password" required="" aria-describedby="gg-err-10" aria-label="Current password">
            <button type="button" class="gg-field__eye" aria-label="Show password" aria-pressed="false">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M1.5 10C3.5 5.8 6.5 4 10 4C13.5 4 16.5 5.8 18.5 10C16.5 14.2 13.5 16 10 16C6.5 16 3.5 14.2 1.5 10Z" stroke-width="1.5" stroke="currentColor"></path>
                <path d="M12.6 10C12.6 11.44 11.44 12.6 10 12.6C8.56 12.6 7.4 11.44 7.4 10C7.4 8.56 8.56 7.4 10 7.4C11.44 7.4 12.6 8.56 12.6 10Z" stroke-width="1.5" stroke="currentColor"></path>
              </svg>
            </button>
          </div>
          <p class="gg-field__error" id="gg-err-10">Check this one and try again.</p>
        </div>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="password" name="new" id="new-password" placeholder="New password" autocomplete="new-password" required="" minlength="8" aria-describedby="gg-err-11" aria-label="New password">
            <button type="button" class="gg-field__eye" aria-label="Show password" aria-pressed="false">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M1.5 10C3.5 5.8 6.5 4 10 4C13.5 4 16.5 5.8 18.5 10C16.5 14.2 13.5 16 10 16C6.5 16 3.5 14.2 1.5 10Z" stroke-width="1.5" stroke="currentColor"></path>
                <path d="M12.6 10C12.6 11.44 11.44 12.6 10 12.6C8.56 12.6 7.4 11.44 7.4 10C7.4 8.56 8.56 7.4 10 7.4C11.44 7.4 12.6 8.56 12.6 10Z" stroke-width="1.5" stroke="currentColor"></path>
              </svg>
            </button>
          </div>
          <p class="gg-field__error" id="gg-err-11">Check this one and try again.</p>
        </div>
        <div class="gg-field">
          <div class="gg-field__box">
            <input type="password" name="confirm" placeholder="Confirm new password" autocomplete="new-password" required="" data-match="#new-password" aria-describedby="gg-err-12" aria-label="Confirm new password">
            <button type="button" class="gg-field__eye" aria-label="Show password" aria-pressed="false">
              <svg viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M1.5 10C3.5 5.8 6.5 4 10 4C13.5 4 16.5 5.8 18.5 10C16.5 14.2 13.5 16 10 16C6.5 16 3.5 14.2 1.5 10Z" stroke-width="1.5" stroke="currentColor"></path>
                <path d="M12.6 10C12.6 11.44 11.44 12.6 10 12.6C8.56 12.6 7.4 11.44 7.4 10C7.4 8.56 8.56 7.4 10 7.4C11.44 7.4 12.6 8.56 12.6 10Z" stroke-width="1.5" stroke="currentColor"></path>
              </svg>
            </button>
          </div>
          <p class="gg-field__error" id="gg-err-12">Check this one and try again.</p>
        </div>
        <div class="acct-form__actions acct-form__actions--password">
          <button type="submit" class="gg-btn gg-btn--secondary gg-btn--on-dark gg-btn--kit">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Change password</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </button>
          <button type="button" class="gg-btn gg-btn--secondary gg-btn--kit" data-acct-cancel="">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Cancel</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </button>
        </div>
      </form>
    </div>
  </section>
  <div class="gg-popup" id="details-updated" hidden="">
    <div class="gg-popup__panel" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="gg-pt-13">
      <button type="button" class="gg-popup__close" data-popup-close="" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6L18 18M18 6L6 18" stroke-width="1.6" stroke="currentColor"></path>
        </svg>
      </button>
      <span class="gg-popup__icon">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 6L9 17L4 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"></path>
        </svg>
      </span>
      <div class="gg-popup__copy">
        <h2 class="gg-popup__title" id="gg-pt-13">Details updated.</h2>
        <p class="gg-popup__body">Your changes are in. We use them on your next order.</p>
      </div>
      <div class="gg-popup__actions">
        <button type="button" class="gg-btn gg-btn--block gg-btn--kit" data-popup-close="">
          <span class="gg-btn__fx" aria-hidden="true">
            <span class="gg-btn__stub"></span>
            <span class="gg-btn__tear"></span>
          </span>
          <span class="gg-btn__dot" aria-hidden="true"></span>
          <span class="gg-btn__t">Back to my account</span>
          <span class="gg-btn__edge" aria-hidden="true">
            <span class="gg-btn__notch gg-btn__notch--t"></span>
            <span class="gg-btn__notch gg-btn__notch--b"></span>
            <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
            </svg>
          </span>
        </button>
      </div>
    </div>
  </div>
  <div class="gg-popup" id="password-changed" hidden="">
    <div class="gg-popup__panel" role="dialog" aria-modal="true" tabindex="-1" aria-labelledby="gg-pt-14">
      <button type="button" class="gg-popup__close" data-popup-close="" aria-label="Close">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M6 6L18 18M18 6L6 18" stroke-width="1.6" stroke="currentColor"></path>
        </svg>
      </button>
      <span class="gg-popup__icon">
        <svg viewBox="0 0 24 24" fill="none" aria-hidden="true">
          <path d="M20 6L9 17L4 12" stroke-width="2" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"></path>
        </svg>
      </span>
      <div class="gg-popup__copy">
        <h2 class="gg-popup__title" id="gg-pt-14">Password changed.</h2>
        <p class="gg-popup__body">Use your new password next time you log in.</p>
      </div>
      <div class="gg-popup__actions">
        <button type="button" class="gg-btn gg-btn--block gg-btn--kit" data-popup-close="">
          <span class="gg-btn__fx" aria-hidden="true">
            <span class="gg-btn__stub"></span>
            <span class="gg-btn__tear"></span>
          </span>
          <span class="gg-btn__dot" aria-hidden="true"></span>
          <span class="gg-btn__t">Back to my account</span>
          <span class="gg-btn__edge" aria-hidden="true">
            <span class="gg-btn__notch gg-btn__notch--t"></span>
            <span class="gg-btn__notch gg-btn__notch--b"></span>
            <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
              <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
            </svg>
          </span>
        </button>
      </div>
    </div>
  </div>


<?php include 'includes/footer.php'; ?>
