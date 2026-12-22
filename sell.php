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

<section class="s-hero gg-dark" aria-labelledby="sell-title">
  <div class="s-hero__media">
    <picture>
      <source media="(max-width: 760px)" srcset="assets/site-assest/img/sell-hero-m.jpg">
      <img class="gg-ldimg gg-on gg-plx" src="assets/site-assest/img/sell-hero.jpg"
        alt="A woman sorting printed photos at a wooden table by a brick wall" width="1680" height="560"
        decoding="async" style="transform: translate3d(0px, -38.4px, 0px) scale(1.1231);">
    </picture>
  </div>
  <div class="s-hero__copy">
    <div class="s-hero__stack">
      <h1 class="gg-h1" id="sell-title">Sell a gift card.</h1>
      <p class="gg-body-l s-hero__lead">Got a card you have no use for? Tell us what is on it and we will email you a
        price. Accept the price and we pay you for it.</p>
    </div>
    <a class="gg-btn gg-btn--kit" href="#request"><span class="gg-btn__fx" aria-hidden="true"><span
          class="gg-btn__stub"></span><span class="gg-btn__tear"></span></span><span class="gg-btn__dot"
        aria-hidden="true"></span><span class="gg-btn__t">Start a request</span><span class="gg-btn__edge"
        aria-hidden="true"><span class="gg-btn__notch gg-btn__notch--t"></span><span
          class="gg-btn__notch gg-btn__notch--b"></span><svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none"
          aria-hidden="true">
          <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
        </svg></span></a>
  </div>
</section>

<section class="s-why gg-white gg-section" aria-labelledby="why-title">
  <div class="gg-wrap s-why__in">
    <h2 class="gg-h2 s-why__title gg-in" id="why-title" data-reveal="" style="--gg-d: 0ms;">Why sell it to us.</h2>
    <div class="s-why__list">
      <div class="s-reason gg-in" data-reveal="" style="--gg-d: 90ms;">
        <h3 class="gg-h3">One price, in plain words.</h3>
        <p class="gg-body gg-c-muted">Our offer is one single figure in your inbox, written in plain words, with nothing
          left for you to work out.</p>
      </div>
      <div class="s-reason gg-in" data-reveal="" style="--gg-d: 0ms;">
        <h3 class="gg-h3">The code stays with you.</h3>
        <p class="gg-body gg-c-muted">Tell us the card, what is left on it and what you would take for it. The code
          stays with you until you accept an offer.</p>
      </div>
      <div class="s-reason gg-in" data-reveal="" style="--gg-d: 0ms;">
        <h3 class="gg-h3">Yours to accept or decline.</h3>
        <p class="gg-body gg-c-muted">Turn the offer down and nothing happens. The card is still yours, to spend
          yourself or to give to someone else.</p>
      </div>
    </div>
  </div>
</section>

<section class="s-how gg-dark" id="how" aria-labelledby="how-title">
  <div class="s-how__copy">
    <div class="s-how__head">
      <h2 class="gg-h2 gg-in" id="how-title" data-reveal="" style="--gg-d: 0ms;">How selling works.</h2>
      <p class="gg-body gg-c-muted-dark gg-in" data-reveal="" style="--gg-d: 0ms;">Three steps, and the only decision is
        yours. Send us the details, read the offer we email you, then take all the time you need to say yes or no.</p>
    </div>
    <ol class="s-steps">
      <li class="s-step gg-in" data-reveal="" style="--gg-d: 0ms;">
        <span class="s-step__n" aria-hidden="true">01</span>
        <div class="s-step__text">
          <h3 class="gg-h4">Send the details.</h3>
          <p class="gg-body gg-c-muted-dark">The name, the currency, the balance and the price you would like.</p>
        </div>
      </li>
      <li class="s-step gg-in" data-reveal="" style="--gg-d: 0ms;">
        <span class="s-step__n" aria-hidden="true">02</span>
        <div class="s-step__text">
          <h3 class="gg-h4">We email you an offer.</h3>
          <p class="gg-body gg-c-muted-dark">We check the balance and reply with the price we can pay.</p>
        </div>
      </li>
      <li class="s-step gg-in" data-reveal="" style="--gg-d: 0ms;">
        <span class="s-step__n" aria-hidden="true">03</span>
        <div class="s-step__text">
          <h3 class="gg-h4">Accept the price.</h3>
          <p class="gg-body gg-c-muted-dark">Accept and we pay you for the card. Decline and it stays yours.</p>
        </div>
      </li>
    </ol>
  </div>
 <div class="s-how__film">
    <video
        class="s-how__video gg-plx"
        src="assets/site-assest/film/sell-how.mp4"
        poster="assets/site-assest/img/sell-how-film.jpg"
        muted
        loop
        autoplay
        playsinline
        preload="auto"
        aria-label="Hands typing on a laptop at home"
        width="1280"
        height="720">
    </video>
</div>
</section>

<section class="s-req gg-white gg-section" id="request" aria-labelledby="req-title">
  <div class="gg-wrap s-req__in">
    <div class="s-req__col">
      <h2 class="gg-h2 gg-in" id="req-title" data-reveal="" style="--gg-d: 0ms;">Tell us about the card you want to
        sell.</h2>
      <form class="s-form" id="sell-form" novalidate="">
        <div class="s-form__row">
          <div class="gg-field gg-field--select">
            <div class="gg-field__box"><select name="currency" id="f-currency" required="" aria-describedby="gg-err-1"
                class="gg-native" tabindex="-1" aria-hidden="true">
                <option value="">Currency</option>
                <option>USD</option>
                <option selected="">EUR</option>
                <option>GBP</option>
                <option>AUD</option>
                <option>CAD</option>
              </select><button type="button" class="gg-field__trigger" aria-haspopup="listbox" aria-expanded="false"
                aria-controls="gg-sel-2" aria-label="Currency, EUR"><span class="gg-field__value">EUR</span><svg
                  viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 6L8 11L13 6" stroke-width="1.6" stroke="currentColor"></path>
                </svg></button></div>
            <p class="gg-field__error" id="gg-err-1">Check this one and try again.</p>
            <ul class="gg-field__list" id="gg-sel-2" role="listbox" tabindex="-1" aria-label="Currency">
              <li class="gg-field__opt" role="option" id="gg-sel-2-0" data-value="USD" aria-selected="false">USD</li>
              <li class="gg-field__opt" role="option" id="gg-sel-2-1" data-value="EUR" aria-selected="true">EUR</li>
              <li class="gg-field__opt" role="option" id="gg-sel-2-2" data-value="GBP" aria-selected="false">GBP</li>
              <li class="gg-field__opt" role="option" id="gg-sel-2-3" data-value="AUD" aria-selected="false">AUD</li>
              <li class="gg-field__opt" role="option" id="gg-sel-2-4" data-value="CAD" aria-selected="false">CAD</li>
            </ul>
          </div>
          <div class="gg-field gg-field--select">
            <div class="gg-field__box"><select name="name" id="f-name" required="" aria-describedby="gg-err-3"
                class="gg-native" tabindex="-1" aria-hidden="true">
                <option value="">Name on the card</option>
                <option value="11 Degrees">11 Degrees</option>
                <option value="Adidas">Adidas</option>
                <option value="Aesop">Aesop</option>
                <option value="Alex and Ani">Alex and Ani</option>
                <option value="Ally Fashion">Ally Fashion</option>
                <option value="Amara">Amara</option>
                <option value="Amazon">Amazon</option>
                <option value="American Golf">American Golf</option>
                <option value="Annie Haak">Annie Haak</option>
                <option value="Anthropologie">Anthropologie</option>
                <option value="Apple" selected="">Apple</option>
                <option value="Argos">Argos</option>
                <option value="Ark Skincare">Ark Skincare</option>
                <option value="ASOS EU">ASOS EU</option>
                <option value="ASOS US">ASOS US</option>
                <option value="Bags of Love">Bags of Love</option>
                <option value="Bahama Breeze">Bahama Breeze</option>
                <option value="Bailey Nelson">Bailey Nelson</option>
                <option value="Bath and Body Works">Bath and Body Works</option>
                <option value="Beauty Bay">Beauty Bay</option>
                <option value="Belk">Belk</option>
                <option value="Bellame">Bellame</option>
                <option value="Bershka">Bershka</option>
                <option value="Best Buy">Best Buy</option>
                <option value="Biofresh Skincare">Biofresh Skincare</option>
                <option value="BJ's Restaurant">BJ's Restaurant</option>
                <option value="Boden GB">Boden GB</option>
                <option value="Boden US">Boden US</option>
                <option value="Boston Market">Boston Market</option>
                <option value="Brandy Melville">Brandy Melville</option>
                <option value="Breda Watch">Breda Watch</option>
                <option value="Brown Thomas">Brown Thomas</option>
                <option value="Buca di Beppo">Buca di Beppo</option>
                <option value="Buffalo Wild Wings">Buffalo Wild Wings</option>
                <option value="Bunnings">Bunnings</option>
                <option value="Burton Menswear">Burton Menswear</option>
                <option value="Butlers Chocolates">Butlers Chocolates</option>
                <option value="California Pizza Kitchen">California Pizza Kitchen</option>
                <option value="Case Company">Case Company</option>
                <option value="Century 21">Century 21</option>
                <option value="Chaco">Chaco</option>
                <option value="Charlotte Tilbury">Charlotte Tilbury</option>
                <option value="Chili's">Chili's</option>
                <option value="Chipotle">Chipotle</option>
                <option value="Chuck E. Cheese">Chuck E. Cheese</option>
                <option value="Claire's Accessories">Claire's Accessories</option>
                <option value="Clarins">Clarins</option>
                <option value="Clinique">Clinique</option>
                <option value="Cloud 10 Beauty">Cloud 10 Beauty</option>
                <option value="Cold Stone Creamery">Cold Stone Creamery</option>
                <option value="Context Skin">Context Skin</option>
                <option value="Cosmetics Online">Cosmetics Online</option>
                <option value="Costa">Costa</option>
                <option value="Cotton On">Cotton On</option>
                <option value="Cracker Barrel">Cracker Barrel</option>
                <option value="Cuffed">Cuffed</option>
                <option value="Culture Kings">Culture Kings</option>
                <option value="CurrentBody">CurrentBody</option>
                <option value="David Jones">David Jones</option>
                <option value="DoorDash">DoorDash</option>
                <option value="Dotti">Dotti</option>
                <option value="Dr. Brandt">Dr. Brandt</option>
                <option value="Drummond Golf">Drummond Golf</option>
                <option value="Duluth Trading">Duluth Trading</option>
                <option value="Dusk">Dusk</option>
                <option value="DXL">DXL</option>
                <option value="e.l.f. Cosmetics">e.l.f. Cosmetics</option>
                <option value="Eataly">Eataly</option>
                <option value="EJ Menswear">EJ Menswear</option>
                <option value="Elemis">Elemis</option>
                <option value="Ernest Jones">Ernest Jones</option>
                <option value="Ever Pretty">Ever Pretty</option>
                <option value="Famous Footwear">Famous Footwear</option>
                <option value="Feelunique">Feelunique</option>
                <option value="Femme Luxe">Femme Luxe</option>
                <option value="Figleaves">Figleaves</option>
                <option value="First Watch">First Watch</option>
                <option value="Five Guys">Five Guys</option>
                <option value="FKN Gym Wear">FKN Gym Wear</option>
                <option value="Floralistic">Floralistic</option>
                <option value="Follain">Follain</option>
                <option value="Football America">Football America</option>
                <option value="Forever 21">Forever 21</option>
                <option value="Fossil">Fossil</option>
                <option value="French Connection">French Connection</option>
                <option value="GameStop">GameStop</option>
                <option value="Garage Clothing">Garage Clothing</option>
                <option value="GiftRocket">GiftRocket</option>
                <option value="Go-To Skincare">Go-To Skincare</option>
                <option value="Gym Plus Coffee">Gym Plus Coffee</option>
                <option value="Gymshark">Gymshark</option>
                <option value="H&amp;M">H&amp;M</option>
                <option value="H.Samuel">H.Samuel</option>
                <option value="Halfords">Halfords</option>
                <option value="Hard Rock Cafe">Hard Rock Cafe</option>
                <option value="Harley Davidson">Harley Davidson</option>
                <option value="Home Goods">Home Goods</option>
                <option value="Huckberry">Huckberry</option>
                <option value="Huh Bags">Huh Bags</option>
                <option value="Hunter Boots">Hunter Boots</option>
                <option value="IKEA EU">IKEA EU</option>
                <option value="IKEA US">IKEA US</option>
                <option value="iTunes">iTunes</option>
                <option value="Jamba Juice">Jamba Juice</option>
                <option value="JD Sports">JD Sports</option>
                <option value="Jersey Mike's">Jersey Mike's</option>
                <option value="Jo Malone">Jo Malone</option>
                <option value="John Lewis">John Lewis</option>
                <option value="JoJo Maman Bébé">JoJo Maman Bébé</option>
                <option value="Jones">Jones</option>
                <option value="Jouer Cosmetics">Jouer Cosmetics</option>
                <option value="Joy The Store">Joy The Store</option>
                <option value="Just Eat">Just Eat</option>
                <option value="Kate Somerville">Kate Somerville</option>
                <option value="Kate Spade">Kate Spade</option>
                <option value="Kathmandu">Kathmandu</option>
                <option value="Katin">Katin</option>
                <option value="Kay Jewelers">Kay Jewelers</option>
                <option value="Keen Footwear">Keen Footwear</option>
                <option value="Kendra Scott">Kendra Scott</option>
                <option value="Kiehl's">Kiehl's</option>
                <option value="Kinvara Skincare">Kinvara Skincare</option>
                <option value="KKW Beauty">KKW Beauty</option>
                <option value="KKW Fragrance">KKW Fragrance</option>
                <option value="KVD Vegan Beauty">KVD Vegan Beauty</option>
                <option value="Kylie Cosmetics">Kylie Cosmetics</option>
                <option value="Kylie Skin">Kylie Skin</option>
                <option value="L'Occitane">L'Occitane</option>
                <option value="La Mer">La Mer</option>
                <option value="Lancome">Lancome</option>
                <option value="Landry's Seafood">Landry's Seafood</option>
                <option value="LEGO">LEGO</option>
                <option value="Levi's">Levi's</option>
                <option value="Life Style Sports">Life Style Sports</option>
                <option value="Lookfantastic">Lookfantastic</option>
                <option value="Lorna Jane">Lorna Jane</option>
                <option value="Love Luxe">Love Luxe</option>
                <option value="Lovisa">Lovisa</option>
                <option value="lululemon">lululemon</option>
                <option value="Lush">Lush</option>
                <option value="Luxe and Hardy">Luxe and Hardy</option>
                <option value="Luxe Underwear">Luxe Underwear</option>
                <option value="M&amp;S">M&amp;S</option>
                <option value="MAC">MAC</option>
                <option value="Mario Badescu">Mario Badescu</option>
                <option value="Marriott">Marriott</option>
                <option value="Mastermind Toys">Mastermind Toys</option>
                <option value="Matalan">Matalan</option>
                <option value="Maui Jim">Maui Jim</option>
                <option value="Melbourne Watch">Melbourne Watch</option>
                <option value="Mima Kids">Mima Kids</option>
                <option value="Moon Magic">Moon Magic</option>
                <option value="Neptune">Neptune</option>
                <option value="New Balance">New Balance</option>
                <option value="New Look">New Look</option>
                <option value="Next">Next</option>
                <option value="Nike">Nike</option>
                <option value="Nordstrom">Nordstrom</option>
                <option value="O'Neills">O'Neills</option>
                <option value="Olive Garden">Olive Garden</option>
                <option value="Oliver Bonas">Oliver Bonas</option>
                <option value="Omega Sports">Omega Sports</option>
                <option value="Origins">Origins</option>
                <option value="Pandora">Pandora</option>
                <option value="Panera Bread">Panera Bread</option>
                <option value="Paul Valentine">Paul Valentine</option>
                <option value="Peet's Coffee">Peet's Coffee</option>
                <option value="Perfume Direct">Perfume Direct</option>
                <option value="Peter Alexander">Peter Alexander</option>
                <option value="Peter Millar">Peter Millar</option>
                <option value="Pillow Talk">Pillow Talk</option>
                <option value="Priceline">Priceline</option>
                <option value="Primary">Primary</option>
                <option value="Protein World">Protein World</option>
                <option value="QED Skincare">QED Skincare</option>
                <option value="Quay Australia">Quay Australia</option>
                <option value="Rae Feather">Rae Feather</option>
                <option value="Rains">Rains</option>
                <option value="Ralph Lauren">Ralph Lauren</option>
                <option value="Ray-Ban">Ray-Ban</option>
                <option value="Red Balloon">Red Balloon</option>
                <option value="Red Lobster">Red Lobster</option>
                <option value="Redbubble">Redbubble</option>
                <option value="Reebok">Reebok</option>
                <option value="River Island">River Island</option>
                <option value="Rogue Australia">Rogue Australia</option>
                <option value="Roots">Roots</option>
                <option value="Roxy Australia">Roxy Australia</option>
                <option value="Rubio's">Rubio's</option>
                <option value="Ryderwear">Ryderwear</option>
                <option value="Sabo Skirt">Sabo Skirt</option>
                <option value="Samsonite">Samsonite</option>
                <option value="Sarah Wells">Sarah Wells</option>
                <option value="Scout Bags">Scout Bags</option>
                <option value="Sea Bags">Sea Bags</option>
                <option value="Sea Shepherd">Sea Shepherd</option>
                <option value="Seed Heritage">Seed Heritage</option>
                <option value="Sephora AU">Sephora AU</option>
                <option value="Sephora US">Sephora US</option>
                <option value="Shein">Shein</option>
                <option value="Snow and Rock">Snow and Rock</option>
                <option value="Snowy's Outdoor">Snowy's Outdoor</option>
                <option value="Soko Glam">Soko Glam</option>
                <option value="Sole Society">Sole Society</option>
                <option value="Spotlight">Spotlight</option>
                <option value="Starbucks UK">Starbucks UK</option>
                <option value="Starbucks US">Starbucks US</option>
                <option value="Steak n Shake">Steak n Shake</option>
                <option value="Sunglass Hut">Sunglass Hut</option>
                <option value="Superdown">Superdown</option>
                <option value="Superga">Superga</option>
                <option value="Sweaty Bands">Sweaty Bands</option>
                <option value="Sydney Tools">Sydney Tools</option>
                <option value="Tarte Cosmetics">Tarte Cosmetics</option>
                <option value="Texas Roadhouse">Texas Roadhouse</option>
                <option value="TGI Fridays">TGI Fridays</option>
                <option value="The Cheesecake Factory">The Cheesecake Factory</option>
                <option value="The Couture Club">The Couture Club</option>
                <option value="The Fragrance Shop">The Fragrance Shop</option>
                <option value="The Hippy Clothing Co">The Hippy Clothing Co</option>
                <option value="The Horse">The Horse</option>
                <option value="The Perfume Shop">The Perfume Shop</option>
                <option value="The Reformation">The Reformation</option>
                <option value="The Skin Nerd">The Skin Nerd</option>
                <option value="The Skincare Company">The Skincare Company</option>
                <option value="TK Maxx">TK Maxx</option>
                <option value="Tommy Hilfiger">Tommy Hilfiger</option>
                <option value="Toms">Toms</option>
                <option value="Topman">Topman</option>
                <option value="Topshop">Topshop</option>
                <option value="Toys R Us">Toys R Us</option>
                <option value="Uber Eats">Uber Eats</option>
                <option value="Under Armour">Under Armour</option>
                <option value="Uno Pizzeria">Uno Pizzeria</option>
                <option value="Urban Outfitters">Urban Outfitters</option>
                <option value="Vans">Vans</option>
                <option value="Vera Bradley">Vera Bradley</option>
                <option value="Victoria's Secret">Victoria's Secret</option>
                <option value="Vivienne Westwood">Vivienne Westwood</option>
                <option value="Voila Watches">Voila Watches</option>
              </select><button type="button" class="gg-field__trigger" aria-haspopup="listbox" aria-expanded="false"
                aria-controls="gg-sel-4" aria-label="Name on the card, Apple"><span
                  class="gg-field__value">Apple</span><svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
                  <path d="M3 6L8 11L13 6" stroke-width="1.6" stroke="currentColor"></path>
                </svg></button></div>
            <p class="gg-field__error" id="gg-err-3">Check this one and try again.</p>
            <ul class="gg-field__list" id="gg-sel-4" role="listbox" tabindex="-1" aria-label="Name on the card">
              <li class="gg-field__opt" role="option" id="gg-sel-4-0" data-value="11 Degrees" aria-selected="false">11
                Degrees</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-1" data-value="Adidas" aria-selected="false">Adidas
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-2" data-value="Aesop" aria-selected="false">Aesop
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-3" data-value="Alex and Ani" aria-selected="false">
                Alex and Ani</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-4" data-value="Ally Fashion" aria-selected="false">
                Ally Fashion</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-5" data-value="Amara" aria-selected="false">Amara
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-6" data-value="Amazon" aria-selected="false">Amazon
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-7" data-value="American Golf" aria-selected="false">
                American Golf</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-8" data-value="Annie Haak" aria-selected="false">
                Annie Haak</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-9" data-value="Anthropologie" aria-selected="false">
                Anthropologie</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-10" data-value="Apple" aria-selected="true">Apple
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-11" data-value="Argos" aria-selected="false">Argos
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-12" data-value="Ark Skincare" aria-selected="false">
                Ark Skincare</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-13" data-value="ASOS EU" aria-selected="false">ASOS
                EU</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-14" data-value="ASOS US" aria-selected="false">ASOS
                US</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-15" data-value="Bags of Love" aria-selected="false">
                Bags of Love</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-16" data-value="Bahama Breeze" aria-selected="false">
                Bahama Breeze</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-17" data-value="Bailey Nelson" aria-selected="false">
                Bailey Nelson</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-18" data-value="Bath and Body Works"
                aria-selected="false">Bath and Body Works</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-19" data-value="Beauty Bay" aria-selected="false">
                Beauty Bay</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-20" data-value="Belk" aria-selected="false">Belk</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-21" data-value="Bellame" aria-selected="false">
                Bellame</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-22" data-value="Bershka" aria-selected="false">
                Bershka</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-23" data-value="Best Buy" aria-selected="false">Best
                Buy</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-24" data-value="Biofresh Skincare"
                aria-selected="false">Biofresh Skincare</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-25" data-value="BJ's Restaurant"
                aria-selected="false">BJ's Restaurant</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-26" data-value="Boden GB" aria-selected="false">Boden
                GB</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-27" data-value="Boden US" aria-selected="false">Boden
                US</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-28" data-value="Boston Market" aria-selected="false">
                Boston Market</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-29" data-value="Brandy Melville"
                aria-selected="false">Brandy Melville</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-30" data-value="Breda Watch" aria-selected="false">
                Breda Watch</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-31" data-value="Brown Thomas" aria-selected="false">
                Brown Thomas</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-32" data-value="Buca di Beppo" aria-selected="false">
                Buca di Beppo</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-33" data-value="Buffalo Wild Wings"
                aria-selected="false">Buffalo Wild Wings</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-34" data-value="Bunnings" aria-selected="false">
                Bunnings</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-35" data-value="Burton Menswear"
                aria-selected="false">Burton Menswear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-36" data-value="Butlers Chocolates"
                aria-selected="false">Butlers Chocolates</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-37" data-value="California Pizza Kitchen"
                aria-selected="false">California Pizza Kitchen</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-38" data-value="Case Company" aria-selected="false">
                Case Company</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-39" data-value="Century 21" aria-selected="false">
                Century 21</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-40" data-value="Chaco" aria-selected="false">Chaco
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-41" data-value="Charlotte Tilbury"
                aria-selected="false">Charlotte Tilbury</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-42" data-value="Chili's" aria-selected="false">
                Chili's</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-43" data-value="Chipotle" aria-selected="false">
                Chipotle</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-44" data-value="Chuck E. Cheese"
                aria-selected="false">Chuck E. Cheese</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-45" data-value="Claire's Accessories"
                aria-selected="false">Claire's Accessories</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-46" data-value="Clarins" aria-selected="false">
                Clarins</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-47" data-value="Clinique" aria-selected="false">
                Clinique</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-48" data-value="Cloud 10 Beauty"
                aria-selected="false">Cloud 10 Beauty</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-49" data-value="Cold Stone Creamery"
                aria-selected="false">Cold Stone Creamery</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-50" data-value="Context Skin" aria-selected="false">
                Context Skin</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-51" data-value="Cosmetics Online"
                aria-selected="false">Cosmetics Online</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-52" data-value="Costa" aria-selected="false">Costa
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-53" data-value="Cotton On" aria-selected="false">
                Cotton On</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-54" data-value="Cracker Barrel"
                aria-selected="false">Cracker Barrel</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-55" data-value="Cuffed" aria-selected="false">Cuffed
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-56" data-value="Culture Kings" aria-selected="false">
                Culture Kings</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-57" data-value="CurrentBody" aria-selected="false">
                CurrentBody</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-58" data-value="David Jones" aria-selected="false">
                David Jones</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-59" data-value="DoorDash" aria-selected="false">
                DoorDash</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-60" data-value="Dotti" aria-selected="false">Dotti
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-61" data-value="Dr. Brandt" aria-selected="false">Dr.
                Brandt</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-62" data-value="Drummond Golf" aria-selected="false">
                Drummond Golf</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-63" data-value="Duluth Trading"
                aria-selected="false">Duluth Trading</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-64" data-value="Dusk" aria-selected="false">Dusk</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-65" data-value="DXL" aria-selected="false">DXL</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-66" data-value="e.l.f. Cosmetics"
                aria-selected="false">e.l.f. Cosmetics</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-67" data-value="Eataly" aria-selected="false">Eataly
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-68" data-value="EJ Menswear" aria-selected="false">EJ
                Menswear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-69" data-value="Elemis" aria-selected="false">Elemis
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-70" data-value="Ernest Jones" aria-selected="false">
                Ernest Jones</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-71" data-value="Ever Pretty" aria-selected="false">
                Ever Pretty</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-72" data-value="Famous Footwear"
                aria-selected="false">Famous Footwear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-73" data-value="Feelunique" aria-selected="false">
                Feelunique</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-74" data-value="Femme Luxe" aria-selected="false">
                Femme Luxe</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-75" data-value="Figleaves" aria-selected="false">
                Figleaves</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-76" data-value="First Watch" aria-selected="false">
                First Watch</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-77" data-value="Five Guys" aria-selected="false">Five
                Guys</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-78" data-value="FKN Gym Wear" aria-selected="false">
                FKN Gym Wear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-79" data-value="Floralistic" aria-selected="false">
                Floralistic</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-80" data-value="Follain" aria-selected="false">
                Follain</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-81" data-value="Football America"
                aria-selected="false">Football America</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-82" data-value="Forever 21" aria-selected="false">
                Forever 21</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-83" data-value="Fossil" aria-selected="false">Fossil
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-84" data-value="French Connection"
                aria-selected="false">French Connection</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-85" data-value="GameStop" aria-selected="false">
                GameStop</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-86" data-value="Garage Clothing"
                aria-selected="false">Garage Clothing</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-87" data-value="GiftRocket" aria-selected="false">
                GiftRocket</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-88" data-value="Go-To Skincare"
                aria-selected="false">Go-To Skincare</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-89" data-value="Gym Plus Coffee"
                aria-selected="false">Gym Plus Coffee</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-90" data-value="Gymshark" aria-selected="false">
                Gymshark</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-91" data-value="H&amp;M" aria-selected="false">
                H&amp;M</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-92" data-value="H.Samuel" aria-selected="false">
                H.Samuel</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-93" data-value="Halfords" aria-selected="false">
                Halfords</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-94" data-value="Hard Rock Cafe"
                aria-selected="false">Hard Rock Cafe</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-95" data-value="Harley Davidson"
                aria-selected="false">Harley Davidson</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-96" data-value="Home Goods" aria-selected="false">
                Home Goods</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-97" data-value="Huckberry" aria-selected="false">
                Huckberry</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-98" data-value="Huh Bags" aria-selected="false">Huh
                Bags</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-99" data-value="Hunter Boots" aria-selected="false">
                Hunter Boots</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-100" data-value="IKEA EU" aria-selected="false">IKEA
                EU</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-101" data-value="IKEA US" aria-selected="false">IKEA
                US</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-102" data-value="iTunes" aria-selected="false">iTunes
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-103" data-value="Jamba Juice" aria-selected="false">
                Jamba Juice</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-104" data-value="JD Sports" aria-selected="false">JD
                Sports</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-105" data-value="Jersey Mike's"
                aria-selected="false">Jersey Mike's</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-106" data-value="Jo Malone" aria-selected="false">Jo
                Malone</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-107" data-value="John Lewis" aria-selected="false">
                John Lewis</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-108" data-value="JoJo Maman Bébé"
                aria-selected="false">JoJo Maman Bébé</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-109" data-value="Jones" aria-selected="false">Jones
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-110" data-value="Jouer Cosmetics"
                aria-selected="false">Jouer Cosmetics</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-111" data-value="Joy The Store"
                aria-selected="false">Joy The Store</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-112" data-value="Just Eat" aria-selected="false">Just
                Eat</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-113" data-value="Kate Somerville"
                aria-selected="false">Kate Somerville</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-114" data-value="Kate Spade" aria-selected="false">
                Kate Spade</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-115" data-value="Kathmandu" aria-selected="false">
                Kathmandu</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-116" data-value="Katin" aria-selected="false">Katin
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-117" data-value="Kay Jewelers" aria-selected="false">
                Kay Jewelers</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-118" data-value="Keen Footwear"
                aria-selected="false">Keen Footwear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-119" data-value="Kendra Scott" aria-selected="false">
                Kendra Scott</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-120" data-value="Kiehl's" aria-selected="false">
                Kiehl's</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-121" data-value="Kinvara Skincare"
                aria-selected="false">Kinvara Skincare</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-122" data-value="KKW Beauty" aria-selected="false">
                KKW Beauty</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-123" data-value="KKW Fragrance"
                aria-selected="false">KKW Fragrance</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-124" data-value="KVD Vegan Beauty"
                aria-selected="false">KVD Vegan Beauty</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-125" data-value="Kylie Cosmetics"
                aria-selected="false">Kylie Cosmetics</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-126" data-value="Kylie Skin" aria-selected="false">
                Kylie Skin</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-127" data-value="L'Occitane" aria-selected="false">
                L'Occitane</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-128" data-value="La Mer" aria-selected="false">La Mer
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-129" data-value="Lancome" aria-selected="false">
                Lancome</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-130" data-value="Landry's Seafood"
                aria-selected="false">Landry's Seafood</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-131" data-value="LEGO" aria-selected="false">LEGO
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-132" data-value="Levi's" aria-selected="false">Levi's
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-133" data-value="Life Style Sports"
                aria-selected="false">Life Style Sports</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-134" data-value="Lookfantastic"
                aria-selected="false">Lookfantastic</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-135" data-value="Lorna Jane" aria-selected="false">
                Lorna Jane</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-136" data-value="Love Luxe" aria-selected="false">
                Love Luxe</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-137" data-value="Lovisa" aria-selected="false">Lovisa
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-138" data-value="lululemon" aria-selected="false">
                lululemon</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-139" data-value="Lush" aria-selected="false">Lush
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-140" data-value="Luxe and Hardy"
                aria-selected="false">Luxe and Hardy</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-141" data-value="Luxe Underwear"
                aria-selected="false">Luxe Underwear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-142" data-value="M&amp;S" aria-selected="false">
                M&amp;S</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-143" data-value="MAC" aria-selected="false">MAC</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-144" data-value="Mario Badescu"
                aria-selected="false">Mario Badescu</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-145" data-value="Marriott" aria-selected="false">
                Marriott</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-146" data-value="Mastermind Toys"
                aria-selected="false">Mastermind Toys</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-147" data-value="Matalan" aria-selected="false">
                Matalan</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-148" data-value="Maui Jim" aria-selected="false">Maui
                Jim</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-149" data-value="Melbourne Watch"
                aria-selected="false">Melbourne Watch</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-150" data-value="Mima Kids" aria-selected="false">
                Mima Kids</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-151" data-value="Moon Magic" aria-selected="false">
                Moon Magic</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-152" data-value="Neptune" aria-selected="false">
                Neptune</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-153" data-value="New Balance" aria-selected="false">
                New Balance</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-154" data-value="New Look" aria-selected="false">New
                Look</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-155" data-value="Next" aria-selected="false">Next
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-156" data-value="Nike" aria-selected="false">Nike
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-157" data-value="Nordstrom" aria-selected="false">
                Nordstrom</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-158" data-value="O'Neills" aria-selected="false">
                O'Neills</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-159" data-value="Olive Garden" aria-selected="false">
                Olive Garden</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-160" data-value="Oliver Bonas" aria-selected="false">
                Oliver Bonas</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-161" data-value="Omega Sports" aria-selected="false">
                Omega Sports</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-162" data-value="Origins" aria-selected="false">
                Origins</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-163" data-value="Pandora" aria-selected="false">
                Pandora</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-164" data-value="Panera Bread" aria-selected="false">
                Panera Bread</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-165" data-value="Paul Valentine"
                aria-selected="false">Paul Valentine</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-166" data-value="Peet's Coffee"
                aria-selected="false">Peet's Coffee</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-167" data-value="Perfume Direct"
                aria-selected="false">Perfume Direct</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-168" data-value="Peter Alexander"
                aria-selected="false">Peter Alexander</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-169" data-value="Peter Millar" aria-selected="false">
                Peter Millar</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-170" data-value="Pillow Talk" aria-selected="false">
                Pillow Talk</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-171" data-value="Priceline" aria-selected="false">
                Priceline</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-172" data-value="Primary" aria-selected="false">
                Primary</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-173" data-value="Protein World"
                aria-selected="false">Protein World</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-174" data-value="QED Skincare" aria-selected="false">
                QED Skincare</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-175" data-value="Quay Australia"
                aria-selected="false">Quay Australia</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-176" data-value="Rae Feather" aria-selected="false">
                Rae Feather</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-177" data-value="Rains" aria-selected="false">Rains
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-178" data-value="Ralph Lauren" aria-selected="false">
                Ralph Lauren</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-179" data-value="Ray-Ban" aria-selected="false">
                Ray-Ban</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-180" data-value="Red Balloon" aria-selected="false">
                Red Balloon</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-181" data-value="Red Lobster" aria-selected="false">
                Red Lobster</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-182" data-value="Redbubble" aria-selected="false">
                Redbubble</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-183" data-value="Reebok" aria-selected="false">Reebok
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-184" data-value="River Island" aria-selected="false">
                River Island</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-185" data-value="Rogue Australia"
                aria-selected="false">Rogue Australia</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-186" data-value="Roots" aria-selected="false">Roots
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-187" data-value="Roxy Australia"
                aria-selected="false">Roxy Australia</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-188" data-value="Rubio's" aria-selected="false">
                Rubio's</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-189" data-value="Ryderwear" aria-selected="false">
                Ryderwear</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-190" data-value="Sabo Skirt" aria-selected="false">
                Sabo Skirt</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-191" data-value="Samsonite" aria-selected="false">
                Samsonite</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-192" data-value="Sarah Wells" aria-selected="false">
                Sarah Wells</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-193" data-value="Scout Bags" aria-selected="false">
                Scout Bags</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-194" data-value="Sea Bags" aria-selected="false">Sea
                Bags</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-195" data-value="Sea Shepherd" aria-selected="false">
                Sea Shepherd</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-196" data-value="Seed Heritage"
                aria-selected="false">Seed Heritage</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-197" data-value="Sephora AU" aria-selected="false">
                Sephora AU</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-198" data-value="Sephora US" aria-selected="false">
                Sephora US</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-199" data-value="Shein" aria-selected="false">Shein
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-200" data-value="Snow and Rock"
                aria-selected="false">Snow and Rock</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-201" data-value="Snowy's Outdoor"
                aria-selected="false">Snowy's Outdoor</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-202" data-value="Soko Glam" aria-selected="false">
                Soko Glam</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-203" data-value="Sole Society" aria-selected="false">
                Sole Society</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-204" data-value="Spotlight" aria-selected="false">
                Spotlight</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-205" data-value="Starbucks UK" aria-selected="false">
                Starbucks UK</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-206" data-value="Starbucks US" aria-selected="false">
                Starbucks US</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-207" data-value="Steak n Shake"
                aria-selected="false">Steak n Shake</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-208" data-value="Sunglass Hut" aria-selected="false">
                Sunglass Hut</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-209" data-value="Superdown" aria-selected="false">
                Superdown</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-210" data-value="Superga" aria-selected="false">
                Superga</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-211" data-value="Sweaty Bands" aria-selected="false">
                Sweaty Bands</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-212" data-value="Sydney Tools" aria-selected="false">
                Sydney Tools</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-213" data-value="Tarte Cosmetics"
                aria-selected="false">Tarte Cosmetics</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-214" data-value="Texas Roadhouse"
                aria-selected="false">Texas Roadhouse</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-215" data-value="TGI Fridays" aria-selected="false">
                TGI Fridays</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-216" data-value="The Cheesecake Factory"
                aria-selected="false">The Cheesecake Factory</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-217" data-value="The Couture Club"
                aria-selected="false">The Couture Club</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-218" data-value="The Fragrance Shop"
                aria-selected="false">The Fragrance Shop</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-219" data-value="The Hippy Clothing Co"
                aria-selected="false">The Hippy Clothing Co</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-220" data-value="The Horse" aria-selected="false">The
                Horse</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-221" data-value="The Perfume Shop"
                aria-selected="false">The Perfume Shop</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-222" data-value="The Reformation"
                aria-selected="false">The Reformation</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-223" data-value="The Skin Nerd"
                aria-selected="false">The Skin Nerd</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-224" data-value="The Skincare Company"
                aria-selected="false">The Skincare Company</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-225" data-value="TK Maxx" aria-selected="false">TK
                Maxx</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-226" data-value="Tommy Hilfiger"
                aria-selected="false">Tommy Hilfiger</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-227" data-value="Toms" aria-selected="false">Toms
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-228" data-value="Topman" aria-selected="false">Topman
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-229" data-value="Topshop" aria-selected="false">
                Topshop</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-230" data-value="Toys R Us" aria-selected="false">
                Toys R Us</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-231" data-value="Uber Eats" aria-selected="false">
                Uber Eats</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-232" data-value="Under Armour" aria-selected="false">
                Under Armour</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-233" data-value="Uno Pizzeria" aria-selected="false">
                Uno Pizzeria</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-234" data-value="Urban Outfitters"
                aria-selected="false">Urban Outfitters</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-235" data-value="Vans" aria-selected="false">Vans
              </li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-236" data-value="Vera Bradley" aria-selected="false">
                Vera Bradley</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-237" data-value="Victoria's Secret"
                aria-selected="false">Victoria's Secret</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-238" data-value="Vivienne Westwood"
                aria-selected="false">Vivienne Westwood</li>
              <li class="gg-field__opt" role="option" id="gg-sel-4-239" data-value="Voila Watches"
                aria-selected="false">Voila Watches</li>
            </ul>
          </div>
        </div>
        <div class="s-form__row">
          <div class="gg-field">
            <div class="gg-field__box"><input type="text" name="balance" id="f-balance" placeholder="Card balance"
                value="€100.00" inputmode="decimal" autocomplete="off" required="" aria-describedby="gg-err-5"
                aria-label="Card balance"></div>
            <p class="gg-field__error" id="gg-err-5">Check this one and try again.</p>
          </div>
          <div class="gg-field">
            <div class="gg-field__box"><input type="text" name="ask" id="f-ask" placeholder="Asking price"
                value="€80.00" inputmode="decimal" autocomplete="off" required="" aria-describedby="gg-err-6"
                aria-label="Asking price"></div>
            <p class="gg-field__error" id="gg-err-6">Check this one and try again.</p>
          </div>
        </div>
        <div class="gg-field">
          <div class="gg-field__box"><input type="email" name="email" id="f-email" placeholder="Email"
              value="john@example.com" autocomplete="email" required="" aria-describedby="gg-err-7" aria-label="Email">
          </div>
          <p class="gg-field__error" id="gg-err-7">Check this one and try again.</p>
        </div>
        <label class="gg-check"><input type="checkbox" name="consent" required=""><span class="gg-check__box"
            aria-hidden="true"></span><span>I agree to the <a href="terms.html">Terms</a> and the <a
              href="privacy.html">Privacy policy</a>.</span></label>
        <div class="s-form__foot">
          <button type="button" class="gg-captcha" data-required="" role="checkbox" aria-checked="false"><span
              class="gg-captcha__box" aria-hidden="true"></span><span class="gg-captcha__t">I'm not a robot</span><svg
              class="gg-captcha__mark" viewBox="0 0 32 32" fill="none" aria-hidden="true">
              <path d="M16 4C18.11 4 20.18 4.55 22 5.61C23.83 6.66 25.35 8.17 26.4 10" stroke-width="3"
                stroke="#4A90E2"></path>
              <path d="M28 16C28 18.11 27.45 20.18 26.39 22C25.34 23.83 23.83 25.35 22 26.4" stroke-width="3"
                stroke="#1C3AA9"></path>
              <path d="M16 28C12.82 28 9.77 26.74 7.51 24.49C5.26 22.23 4 19.18 4 16" stroke-width="3" stroke="#ABABAB">
              </path>
            </svg></button>
          <button type="submit" class="gg-btn gg-btn--kit" data-gg-reach="left"
            style="--gg-notch: rgb(255, 255, 255); --gg-bx-l: 0px; --gg-bx-r: 0px; --gg-bt-x: 0px;"><span
              class="gg-btn__fx" aria-hidden="true"><span class="gg-btn__stub"></span><span
                class="gg-btn__tear"></span></span><span class="gg-btn__dot" aria-hidden="true"></span><span
              class="gg-btn__t">Send request</span><span class="gg-btn__edge" aria-hidden="true"><span
                class="gg-btn__notch gg-btn__notch--t"></span><span class="gg-btn__notch gg-btn__notch--b"></span><svg
                class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg></span></button>
        </div>
      </form>
    </div>

    <aside class="s-panel gg-dark" aria-labelledby="panel-title">
      <h3 class="gg-h4" id="panel-title">Your request.</h3>
      <div class="s-panel__card">
        <div id="panel-card">
         <img src="assets/site-assest/img/gc.png" alt="" class="giftcard">
        </div>
      </div>
      <div class="s-panel__row"><span class="gg-body gg-c-muted-dark">Card</span><span class="gg-h4"
          id="panel-name">Apple</span></div>
      <div class="s-panel__row"><span class="gg-body gg-c-muted-dark">Balance</span><span class="gg-h4"
          id="panel-balance">€100.00</span></div>
      <div class="s-panel__row"><span class="gg-body gg-c-muted-dark">You ask</span><span class="gg-h4 gg-c-orange"
          id="panel-ask">€80.00</span></div>
      <p class="gg-body gg-c-muted-dark">Sending this does not commit you to selling.</p>
    </aside>
  </div>
</section>

<section class="s-help gg-dark" aria-labelledby="help-title">
  <div class="gg-wrap s-help__in">
    <div class="s-help__text">
      <h2 class="gg-h3" id="help-title">Questions about selling?</h2>
      <p class="gg-body gg-c-muted-dark">Which cards we take, how the offer works and how you get paid are on the FAQ
        page.</p>
    </div>
    <a class="gg-btn gg-btn--secondary gg-btn--kit" href="faq.html#selling"><span class="gg-btn__fx"
        aria-hidden="true"><span class="gg-btn__stub"></span><span class="gg-btn__tear"></span></span><span
        class="gg-btn__dot" aria-hidden="true"></span><span class="gg-btn__t">Read the FAQ page</span><span
        class="gg-btn__edge" aria-hidden="true"><span class="gg-btn__notch gg-btn__notch--t"></span><span
          class="gg-btn__notch gg-btn__notch--b"></span><svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none"
          aria-hidden="true">
          <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
        </svg></span></a>
  </div>
</section>


<?php include 'includes/footer.php'; ?>