<?php
  $currentPage = basename($_SERVER['PHP_SELF']);
?>
<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>BlueBargainBox</title>
    <link rel="icon" href="./assets/logos/mark-amber.svg" type="image/svg+xml">
    <link rel="icon" href="./assets/img/favicon.svg" type="image/svg+xml">
    <link rel="icon" href="./assets/img/favicon-32.png" type="image/png" sizes="32x32">
    <link rel="stylesheet" href="./assets/devcss/mainBase.css">
    <script>try{if(!("onpagereveal" in window)&&!matchMedia("(prefers-reduced-motion: reduce)").matches)document.documentElement.classList.add("pt")}catch(e){}</script>
  </head>
  <body data-page="terms">
       <header class="hdr ann-off">
        <div class="row">
          <nav class="nav" aria-label="Main">
            <a class="logo" href="index.html" aria-label="BlueBargainBox home"><img src="assets/img/logo-nav.svg" alt="BlueBargainBox" width="127" height="22"></a>
            <div class="links">
              <a href="shop.html"><span data-t="Shop">Shop</span></a><a href="sell.html"><span data-t="Sell a gift card">Sell a gift card</span></a><a href="about.html"><span data-t="About">About</span></a><a href="faq.html"><span data-t="FAQ">FAQ</span></a><a href="contact.html"><span data-t="Contact">Contact</span></a>
              <span class="sep"></span>
              <span class="curwrap">
                <button class="cur" aria-expanded="false" aria-haspopup="listbox"><span data-cur-label>USD $</span><img src="assets/img/chevron-down.svg" alt="" width="12" height="12"></button>
                <div class="curdd" role="listbox" aria-label="Currency"></div>
              </span>
              <span class="sep"></span>
              <a href="login.html" data-auth-label>Sign in</a>
            </div>
          </nav>
          <a class="cart" href="cart.html">Cart<span class="n" data-cart-count>0</span></a>
        </div>
        <div class="mrow">
          <div class="mnav">
            <a class="logo" href="index.html" aria-label="BlueBargainBox home"><img src="assets/img/logo-nav.svg" alt="BlueBargainBox" width="127" height="22"></a>
            <div class="right">
              <a href="shop.html">Shop</a>
              <button class="mi" aria-label="Menu" aria-expanded="false"><img src="assets/img/icon-menu.svg" alt="" width="44" height="44"></button>
            </div>
          </div>
          <a class="mcart" href="cart.html" aria-label="Cart"><span data-cart-count>0</span></a>
        </div>
        <div class="menu">
          <a class="lnk" href="shop.html">Shop</a><a class="lnk" href="sell.html">Sell a gift card</a><a class="lnk" href="about.html">About</a><a class="lnk" href="faq.html">FAQ</a>
                <a class="lnk" href="contact.html">Contact</a>
          <div class="rule"></div>
          <button class="currow"><span>Currency</span><b data-cur-label>USD $</b></button>
          <div class="chips"></div>
          <a class="btn gd" href="login.html" data-auth-label>Sign in</a>
          <a class="btn blue" href="shop.html">Shop gift cards</a>
        </div>
      </header>
      <div class="mob-ov"></div>

  


  
  