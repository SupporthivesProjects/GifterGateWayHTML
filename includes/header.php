<?php
  $currentPage = basename($_SERVER['PHP_SELF']);
?>
<!doctype html>
<html lang="en-GB">
  <head>
    <meta charset="utf-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>GifterGateway</title>
    <link rel="icon" href="./assets/site-assest/img/favicon-32.png" type="image/svg+xml">
    <link rel="icon" href="./assets/site-assest/img/favicon.svg" type="image/svg+xml">
    <link rel="icon" href="./assets/site-assest/img/favicon-192.png" type="image/png" sizes="32x32">
    <link rel="stylesheet" href="./assets/devcss/mainBase.css">
    <script>document.documentElement.classList.add('gg-js')</script>
    <script>
      if (!window.matchMedia('(prefers-reduced-motion: reduce)').matches) document.documentElement.classList.add('o-anim');
    </script>
  </head>

  <body class="gg-page gg-white" data-page="terms" data-auth="any">
    <header data-gg="navd" class="gg-nav">
      <div class="gg-nav__pill">
        <div class="gg-nav__row">
          <a class="gg-nav__mark" href="index.php" aria-label="GifterGateway home">
            <svg class="gg-logo__svg" aria-hidden="true" focusable="false" viewBox="0 0 326 64" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M55.7498 46.84C52.5275 51.9957 47.7145 55.9625 42.0383 58.141C36.3621 60.3194 30.131 60.5911 24.2867 58.915C18.4424 57.2388 13.3025 53.706 9.64366 48.8503C5.98481 43.9946 4.00586 38.0799 4.00586 32C4.00586 25.9201 5.98481 20.0054 9.64366 15.1497C13.3025 10.294 18.4424 6.76116 24.2867 5.08504C30.131 3.40891 36.3621 3.6806 42.0383 5.85903C47.7145 8.03746 52.5275 12.0043 55.7498 17.16" stroke-width="7" stroke-linecap="round" stroke="currentColor"></path>
              <path d="M60.5 28.5H37.5C35.567 28.5 34 30.067 34 32C34 33.933 35.567 35.5 37.5 35.5H60.5C62.433 35.5 64 33.933 64 32C64 30.067 62.433 28.5 60.5 28.5Z" fill="#FF6A3D"></path>
              <path d="M91.3223 43.2998C88.3906 43.2998 85.9352 42.7122 83.9561 41.5371C81.9893 40.362 80.5049 38.7415 79.5029 36.6758C78.501 34.5977 78 32.2165 78 29.5322C78 26.7985 78.501 24.3926 79.5029 22.3145C80.5049 20.2363 81.9521 18.6097 83.8447 17.4346C85.7497 16.2471 88.0381 15.6533 90.71 15.6533C92.516 15.6533 94.1797 15.9564 95.7012 16.5625C97.235 17.1562 98.54 18.0592 99.6162 19.2715C100.692 20.4714 101.453 21.999 101.898 23.8545L97.668 24.8379C97.2598 22.8092 96.431 21.3249 95.1816 20.3848C93.9447 19.4447 92.4541 18.9746 90.71 18.9746C88.9411 18.9746 87.4258 19.4199 86.1641 20.3105C84.9023 21.2012 83.9375 22.4505 83.2695 24.0586C82.6016 25.6543 82.2676 27.5283 82.2676 29.6807C82.2676 31.5856 82.5583 33.3174 83.1396 34.876C83.7334 36.4346 84.6735 37.6777 85.96 38.6055C87.2588 39.5208 88.9782 39.9785 91.1182 39.9785C92.3799 39.9785 93.6354 39.7868 94.8848 39.4033C96.1341 39.0075 97.2103 38.2591 98.1133 37.1582V31.1465L99.375 32.2412H89.4854V28.9199H101.861V38.5869C100.872 39.9352 99.7461 40.9495 98.4844 41.6299C97.235 42.2979 95.9795 42.7432 94.7178 42.9658C93.4684 43.1885 92.3366 43.2998 91.3223 43.2998Z" fill="currentColor"></path>
              <path d="M106.167 42.8359V22.7969H109.933V42.8359H106.167ZM108.059 19.6982C107.231 19.6982 106.538 19.4261 105.981 18.8818C105.437 18.3252 105.165 17.6387 105.165 16.8223C105.165 15.9811 105.437 15.2884 105.981 14.7441C106.538 14.1999 107.231 13.9277 108.059 13.9277C108.888 13.9277 109.575 14.1999 110.119 14.7441C110.676 15.2884 110.954 15.9811 110.954 16.8223C110.954 17.6387 110.676 18.3252 110.119 18.8818C109.575 19.4261 108.888 19.6982 108.059 19.6982Z" fill="currentColor"></path>
              <path d="M116.261 42.8359V19.3457C116.261 17.7995 116.632 16.6924 117.375 16.0244C118.117 15.3441 119.348 15.0039 121.067 15.0039H123.961V17.9912H121.048C120.677 17.9912 120.411 18.0716 120.251 18.2324C120.102 18.3932 120.028 18.6592 120.028 19.0303V42.8359H116.261ZM113.367 25.7842V22.7969H124.333V25.7842H113.367Z" fill="currentColor"></path>
              <path d="M132.423 42.8359C131.434 42.8359 130.617 42.5452 129.974 41.9639C129.331 41.3825 129.009 40.6156 129.009 39.6631V25.7842H125.873V22.7969H129.009V18.6777L132.776 17.8242V22.7969H136.672V25.7842H132.776V38.8281C132.776 39.2363 132.831 39.5085 132.943 39.6445C133.066 39.7806 133.32 39.8486 133.703 39.8486H136.765V42.8359H132.423Z" fill="currentColor"></path>
              <path d="M148.047 43.2998C146.117 43.2998 144.435 42.873 143 42.0195C141.565 41.1536 140.446 39.9414 139.642 38.3828C138.85 36.8118 138.454 34.9564 138.454 32.8164C138.454 30.6764 138.85 28.8271 139.642 27.2686C140.433 25.6976 141.54 24.4854 142.963 23.6318C144.385 22.766 146.043 22.333 147.936 22.333C149.012 22.333 150.094 22.5062 151.183 22.8525C152.271 23.1865 153.267 23.7741 154.17 24.6152C155.073 25.4564 155.797 26.613 156.341 28.085C156.885 29.5446 157.157 31.4001 157.157 33.6514H140.885V30.9609H153.855L153.038 32.0742C152.976 30.4414 152.704 29.1302 152.222 28.1406C151.752 27.1387 151.133 26.415 150.366 25.9697C149.612 25.512 148.777 25.2832 147.861 25.2832C146.736 25.2832 145.771 25.5863 144.967 26.1924C144.175 26.7861 143.569 27.6458 143.148 28.7715C142.728 29.8971 142.518 31.2578 142.518 32.8535C142.518 35.2038 142.988 37.0345 143.928 38.3457C144.88 39.6445 146.247 40.2939 148.028 40.2939C149.29 40.2939 150.354 39.9785 151.22 39.3477C152.086 38.7044 152.729 37.7705 153.149 36.5459L156.731 37.6406C156.248 38.8652 155.586 39.8981 154.745 40.7393C153.904 41.5804 152.914 42.2174 151.776 42.6504C150.638 43.0833 149.395 43.2998 148.047 43.2998Z" fill="currentColor"></path>
              <path d="M160.925 42.8359V22.7969H164.506V27.1201L164.376 26.6006C164.982 25.1904 165.873 24.1266 167.048 23.4092C168.235 22.6917 169.46 22.333 170.721 22.333C171.08 22.333 171.439 22.3639 171.798 22.4258C172.156 22.4876 172.497 22.5928 172.818 22.7412L172.391 26.1738C171.686 25.9512 170.987 25.8398 170.295 25.8398C169.825 25.8398 169.268 25.9326 168.625 26.1182C167.994 26.2913 167.382 26.6315 166.788 27.1387C166.194 27.6458 165.693 28.3942 165.285 29.3838C164.889 30.361 164.691 31.6475 164.691 33.2432V42.8359H160.925Z" fill="currentColor"></path>
              <path d="M187.7 43.2998C184.768 43.2998 182.313 42.7122 180.334 41.5371C178.367 40.362 176.882 38.7415 175.88 36.6758C174.878 34.5977 174.378 32.2165 174.378 29.5322C174.378 26.7985 174.878 24.3926 175.88 22.3145C176.882 20.2363 178.33 18.6097 180.222 17.4346C182.127 16.2471 184.416 15.6533 187.087 15.6533C188.893 15.6533 190.557 15.9564 192.079 16.5625C193.613 17.1562 194.918 18.0592 195.994 19.2715C197.07 20.4714 197.831 21.999 198.276 23.8545L194.045 24.8379C193.637 22.8092 192.808 21.3249 191.559 20.3848C190.322 19.4447 188.832 18.9746 187.087 18.9746C185.319 18.9746 183.803 19.4199 182.542 20.3105C181.28 21.2012 180.315 22.4505 179.647 24.0586C178.979 25.6543 178.645 27.5283 178.645 29.6807C178.645 31.5856 178.936 33.3174 179.517 34.876C180.111 36.4346 181.051 37.6777 182.337 38.6055C183.636 39.5208 185.356 39.9785 187.496 39.9785C188.757 39.9785 190.013 39.7868 191.262 39.4033C192.512 39.0075 193.588 38.2591 194.491 37.1582V31.1465L195.753 32.2412H185.863V28.9199H198.239V38.5869C197.249 39.9352 196.124 40.9495 194.862 41.6299C193.613 42.2979 192.357 42.7432 191.095 42.9658C189.846 43.1885 188.714 43.2998 187.7 43.2998Z" fill="currentColor"></path>
              <path d="M208.111 43.2812C206.787 43.2812 205.618 43.0339 204.604 42.5391C203.602 42.0443 202.816 41.3516 202.247 40.4609C201.691 39.5703 201.412 38.5374 201.412 37.3623C201.412 36.0882 201.784 34.9502 202.526 33.9482C203.268 32.9339 204.387 32.1361 205.884 31.5547C207.393 30.9609 209.292 30.6641 211.58 30.6641H214.79L214.456 31.0352V29.9219C214.456 28.4004 214.153 27.2376 213.547 26.4336C212.953 25.6296 211.958 25.2275 210.56 25.2275C209.224 25.2275 208.197 25.5739 207.48 26.2666C206.775 26.9469 206.391 27.8809 206.329 29.0684L202.247 28.2148C202.383 27.1387 202.81 26.1553 203.528 25.2646C204.245 24.374 205.216 23.6628 206.441 23.1309C207.678 22.599 209.131 22.333 210.801 22.333C212.459 22.333 213.826 22.6361 214.902 23.2422C215.978 23.8359 216.776 24.7266 217.295 25.9141C217.827 27.0892 218.093 28.555 218.093 30.3115V38.8281C218.093 39.2363 218.149 39.5085 218.26 39.6445C218.384 39.7806 218.637 39.8486 219.021 39.8486H220.097V42.8359H217.926C216.924 42.8359 216.114 42.5452 215.495 41.9639C214.877 41.3825 214.568 40.6156 214.568 39.6631V38.3828L215.161 38.4756C214.976 39.0075 214.704 39.5518 214.345 40.1084C213.999 40.665 213.541 41.1846 212.972 41.667C212.415 42.1494 211.735 42.5391 210.931 42.8359C210.127 43.1328 209.187 43.2812 208.111 43.2812ZM209.057 40.3682C210.034 40.3682 210.931 40.1331 211.747 39.6631C212.576 39.1807 213.238 38.4385 213.733 37.4365C214.228 36.4346 214.475 35.1419 214.475 33.5586V33.3174H211.562C210.003 33.3174 208.779 33.5215 207.888 33.9297C206.997 34.3379 206.367 34.8451 205.995 35.4512C205.637 36.0449 205.457 36.6325 205.457 37.2139C205.457 37.7829 205.581 38.3086 205.828 38.791C206.088 39.2611 206.484 39.6445 207.016 39.9414C207.548 40.2259 208.228 40.3682 209.057 40.3682Z" fill="currentColor"></path>
              <path d="M227.482 42.8359C226.493 42.8359 225.677 42.5452 225.033 41.9639C224.39 41.3825 224.068 40.6156 224.068 39.6631V25.7842H220.933V22.7969H224.068V18.6777L227.835 17.8242V22.7969H231.732V25.7842H227.835V38.8281C227.835 39.2363 227.891 39.5085 228.002 39.6445C228.126 39.7806 228.379 39.8486 228.763 39.8486H231.824V42.8359H227.482Z" fill="currentColor"></path>
              <path d="M243.106 43.2998C241.177 43.2998 239.494 42.873 238.059 42.0195C236.625 41.1536 235.505 39.9414 234.701 38.3828C233.909 36.8118 233.514 34.9564 233.514 32.8164C233.514 30.6764 233.909 28.8271 234.701 27.2686C235.493 25.6976 236.6 24.4854 238.022 23.6318C239.445 22.766 241.102 22.333 242.995 22.333C244.071 22.333 245.153 22.5062 246.242 22.8525C247.331 23.1865 248.326 23.7741 249.229 24.6152C250.132 25.4564 250.856 26.613 251.4 28.085C251.945 29.5446 252.217 31.4001 252.217 33.6514H235.944V30.9609H248.914L248.098 32.0742C248.036 30.4414 247.764 29.1302 247.281 28.1406C246.811 27.1387 246.193 26.415 245.426 25.9697C244.671 25.512 243.836 25.2832 242.921 25.2832C241.795 25.2832 240.83 25.5863 240.026 26.1924C239.235 26.7861 238.628 27.6458 238.208 28.7715C237.787 29.8971 237.577 31.2578 237.577 32.8535C237.577 35.2038 238.047 37.0345 238.987 38.3457C239.94 39.6445 241.306 40.2939 243.088 40.2939C244.349 40.2939 245.413 39.9785 246.279 39.3477C247.145 38.7044 247.788 37.7705 248.209 36.5459L251.79 37.6406C251.307 38.8652 250.646 39.8981 249.805 40.7393C248.963 41.5804 247.974 42.2174 246.836 42.6504C245.698 43.0833 244.455 43.2998 243.106 43.2998Z" fill="currentColor"></path>
              <path d="M259.175 42.8359L253.795 22.7969H257.765L262.126 40.832H261.569L266.078 22.7969H270.995L275.578 40.9434H274.928L279.344 22.7969H283.222L277.841 42.8359H272.553L268.193 24.9121H268.842L264.463 42.8359H259.175Z" fill="currentColor"></path>
              <path d="M291.239 43.2812C289.915 43.2812 288.746 43.0339 287.732 42.5391C286.73 42.0443 285.944 41.3516 285.375 40.4609C284.819 39.5703 284.54 38.5374 284.54 37.3623C284.54 36.0882 284.911 34.9502 285.654 33.9482C286.396 32.9339 287.515 32.1361 289.012 31.5547C290.521 30.9609 292.42 30.6641 294.708 30.6641H297.918L297.584 31.0352V29.9219C297.584 28.4004 297.281 27.2376 296.675 26.4336C296.081 25.6296 295.086 25.2275 293.688 25.2275C292.352 25.2275 291.325 25.5739 290.608 26.2666C289.903 26.9469 289.519 27.8809 289.457 29.0684L285.375 28.2148C285.511 27.1387 285.938 26.1553 286.656 25.2646C287.373 24.374 288.344 23.6628 289.569 23.1309C290.806 22.599 292.259 22.333 293.929 22.333C295.587 22.333 296.953 22.6361 298.03 23.2422C299.106 23.8359 299.904 24.7266 300.423 25.9141C300.955 27.0892 301.221 28.555 301.221 30.3115V38.8281C301.221 39.2363 301.277 39.5085 301.388 39.6445C301.512 39.7806 301.765 39.8486 302.149 39.8486H303.225V42.8359H301.054C300.052 42.8359 299.242 42.5452 298.623 41.9639C298.005 41.3825 297.696 40.6156 297.696 39.6631V38.3828L298.289 38.4756C298.104 39.0075 297.832 39.5518 297.473 40.1084C297.127 40.665 296.669 41.1846 296.1 41.667C295.543 42.1494 294.863 42.5391 294.059 42.8359C293.255 43.1328 292.315 43.2812 291.239 43.2812ZM292.185 40.3682C293.162 40.3682 294.059 40.1331 294.875 39.6631C295.704 39.1807 296.366 38.4385 296.861 37.4365C297.355 36.4346 297.603 35.1419 297.603 33.5586V33.3174H294.69C293.131 33.3174 291.907 33.5215 291.016 33.9297C290.125 34.3379 289.494 34.8451 289.123 35.4512C288.765 36.0449 288.585 36.6325 288.585 37.2139C288.585 37.7829 288.709 38.3086 288.956 38.791C289.216 39.2611 289.612 39.6445 290.144 39.9414C290.676 40.2259 291.356 40.3682 292.185 40.3682Z" fill="currentColor"></path>
              <path d="M306.491 50.0723V47.085H309.627C309.862 47.085 310.041 47.0169 310.165 46.8809C310.289 46.7448 310.406 46.5283 310.518 46.2314L311.854 42.4463L311.538 44.042L303.3 22.7969H307.512L313.579 40.6465L312.93 40.498L318.96 22.7969H323.153L313.653 47.5303C313.344 48.3714 312.843 49.0023 312.151 49.4229C311.47 49.8558 310.728 50.0723 309.924 50.0723H306.491Z" fill="currentColor"></path>
            </svg>
          </a>
          <nav class="gg-nav__links" aria-label="Main">
            <a class="gg-nav__link" href="storce.php" aria-label="Gift cards">
              <span aria-hidden="true">
                <span class="gg-odo" style="--i:0">
                  <i>G</i>
                  <span>
                    <b>G</b>
                    <b>J</b>
                    <b>#</b>
                    <b>H</b>
                    <b>R</b>
                    <b>G</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:1">
                  <i>i</i>
                  <span>
                    <b>i</b>
                    <b>T</b>
                    <b>6</b>
                    <b>H</b>
                    <b>H</b>
                    <b>i</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:2">
                  <i>f</i>
                  <span>
                    <b>f</b>
                    <b>N</b>
                    <b>O</b>
                    <b>P</b>
                    <b>S</b>
                    <b>f</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:3">
                  <i>t</i>
                  <span>
                    <b>t</b>
                    <b>V</b>
                    <b>6</b>
                    <b>7</b>
                    <b>F</b>
                    <b>t</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:4">
                  <i>&nbsp;</i>
                </span>
                <span class="gg-odo" style="--i:5">
                  <i>c</i>
                  <span>
                    <b>c</b>
                    <b>7</b>
                    <b>5</b>
                    <b>0</b>
                    <b>R</b>
                    <b>c</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:6">
                  <i>a</i>
                  <span>
                    <b>a</b>
                    <b>V</b>
                    <b>W</b>
                    <b>G</b>
                    <b>L</b>
                    <b>a</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:7">
                  <i>r</i>
                  <span>
                    <b>r</b>
                    <b>6</b>
                    <b>H</b>
                    <b>7</b>
                    <b>#</b>
                    <b>r</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:8">
                  <i>d</i>
                  <span>
                    <b>d</b>
                    <b>C</b>
                    <b>1</b>
                    <b>O</b>
                    <b>4</b>
                    <b>d</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:9">
                  <i>s</i>
                  <span>
                    <b>s</b>
                    <b>3</b>
                    <b>2</b>
                    <b>T</b>
                    <b>N</b>
                    <b>s</b>
                  </span>
                </span>
              </span>
            </a>
            <a class="gg-nav__link" href="sell.php" aria-label="Sell a card">
              <span aria-hidden="true">
                <span class="gg-odo" style="--i:0">
                  <i>S</i>
                  <span>
                    <b>S</b>
                    <b>T</b>
                    <b>V</b>
                    <b>Z</b>
                    <b>A</b>
                    <b>S</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:1">
                  <i>e</i>
                  <span>
                    <b>e</b>
                    <b>K</b>
                    <b>H</b>
                    <b>Z</b>
                    <b>Y</b>
                    <b>e</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:2">
                  <i>l</i>
                  <span>
                    <b>l</b>
                    <b>*</b>
                    <b>0</b>
                    <b>Q</b>
                    <b>M</b>
                    <b>l</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:3">
                  <i>l</i>
                  <span>
                    <b>l</b>
                    <b>8</b>
                    <b>P</b>
                    <b>Y</b>
                    <b>K</b>
                    <b>l</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:4">
                  <i>&nbsp;</i>
                </span>
                <span class="gg-odo" style="--i:5">
                  <i>a</i>
                  <span>
                    <b>a</b>
                    <b>G</b>
                    <b>A</b>
                    <b>N</b>
                    <b>N</b>
                    <b>a</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:6">
                  <i>&nbsp;</i>
                </span>
                <span class="gg-odo" style="--i:7">
                  <i>c</i>
                  <span>
                    <b>c</b>
                    <b>W</b>
                    <b>M</b>
                    <b>Y</b>
                    <b>#</b>
                    <b>c</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:8">
                  <i>a</i>
                  <span>
                    <b>a</b>
                    <b>A</b>
                    <b>#</b>
                    <b>R</b>
                    <b>5</b>
                    <b>a</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:9">
                  <i>r</i>
                  <span>
                    <b>r</b>
                    <b>W</b>
                    <b>X</b>
                    <b>Z</b>
                    <b>U</b>
                    <b>r</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:10">
                  <i>d</i>
                  <span>
                    <b>d</b>
                    <b>9</b>
                    <b>+</b>
                    <b>C</b>
                    <b>O</b>
                    <b>d</b>
                  </span>
                </span>
              </span>
            </a>
            <a class="gg-nav__link" href="our-story.php" aria-label="Our story">
              <span aria-hidden="true">
                <span class="gg-odo" style="--i:0">
                  <i>O</i>
                  <span>
                    <b>O</b>
                    <b>6</b>
                    <b>E</b>
                    <b>V</b>
                    <b>V</b>
                    <b>O</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:1">
                  <i>u</i>
                  <span>
                    <b>u</b>
                    <b>T</b>
                    <b>I</b>
                    <b>8</b>
                    <b>K</b>
                    <b>u</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:2">
                  <i>r</i>
                  <span>
                    <b>r</b>
                    <b>E</b>
                    <b>I</b>
                    <b>7</b>
                    <b>6</b>
                    <b>r</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:3">
                  <i>&nbsp;</i>
                </span>
                <span class="gg-odo" style="--i:4">
                  <i>s</i>
                  <span>
                    <b>s</b>
                    <b>D</b>
                    <b>8</b>
                    <b>B</b>
                    <b>S</b>
                    <b>s</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:5">
                  <i>t</i>
                  <span>
                    <b>t</b>
                    <b>Q</b>
                    <b>0</b>
                    <b>8</b>
                    <b>0</b>
                    <b>t</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:6">
                  <i>o</i>
                  <span>
                    <b>o</b>
                    <b>*</b>
                    <b>*</b>
                    <b>E</b>
                    <b>*</b>
                    <b>o</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:7">
                  <i>r</i>
                  <span>
                    <b>r</b>
                    <b>6</b>
                    <b>H</b>
                    <b>7</b>
                    <b>#</b>
                    <b>r</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:8">
                  <i>y</i>
                  <span>
                    <b>y</b>
                    <b>Z</b>
                    <b>P</b>
                    <b>V</b>
                    <b>O</b>
                    <b>y</b>
                  </span>
                </span>
              </span>
            </a>
            <a class="gg-nav__link" href="contact.php" aria-label="Contact">
              <span aria-hidden="true">
                <span class="gg-odo" style="--i:0">
                  <i>C</i>
                  <span>
                    <b>C</b>
                    <b>9</b>
                    <b>3</b>
                    <b>Z</b>
                    <b>Z</b>
                    <b>C</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:1">
                  <i>o</i>
                  <span>
                    <b>o</b>
                    <b>7</b>
                    <b>6</b>
                    <b>E</b>
                    <b>#</b>
                    <b>o</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:2">
                  <i>n</i>
                  <span>
                    <b>n</b>
                    <b>+</b>
                    <b>E</b>
                    <b>H</b>
                    <b>S</b>
                    <b>n</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:3">
                  <i>t</i>
                  <span>
                    <b>t</b>
                    <b>V</b>
                    <b>6</b>
                    <b>7</b>
                    <b>F</b>
                    <b>t</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:4">
                  <i>a</i>
                  <span>
                    <b>a</b>
                    <b>5</b>
                    <b>G</b>
                    <b>5</b>
                    <b>2</b>
                    <b>a</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:5">
                  <i>c</i>
                  <span>
                    <b>c</b>
                    <b>7</b>
                    <b>5</b>
                    <b>0</b>
                    <b>R</b>
                    <b>c</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:6">
                  <i>t</i>
                  <span>
                    <b>t</b>
                    <b>2</b>
                    <b>I</b>
                    <b>+</b>
                    <b>V</b>
                    <b>t</b>
                  </span>
                </span>
              </span>
            </a>
            <a class="gg-nav__link" href="faq.php" aria-label="FAQ">
              <span aria-hidden="true">
                <span class="gg-odo" style="--i:0">
                  <i>F</i>
                  <span>
                    <b>F</b>
                    <b>U</b>
                    <b>I</b>
                    <b>+</b>
                    <b>N</b>
                    <b>F</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:1">
                  <i>A</i>
                  <span>
                    <b>A</b>
                    <b>C</b>
                    <b>Z</b>
                    <b>H</b>
                    <b>N</b>
                    <b>A</b>
                  </span>
                </span>
                <span class="gg-odo" style="--i:2">
                  <i>Q</i>
                  <span>
                    <b>Q</b>
                    <b>S</b>
                    <b>2</b>
                    <b>O</b>
                    <b>8</b>
                    <b>Q</b>
                  </span>
                </span>
              </span>
            </a>
          </nav>
          <div class="gg-nav__m">
            <a class="gg-chip gg-chip--dark" href="cart.php" data-gg="cart-count" aria-label="Cart, 2">2</a>
            <button type="button" class="gg-menu-btn" aria-expanded="false" aria-controls="gg-menu">
              <span class="gg-menu-btn__t">Menu</span>
              <svg class="gg-burger" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 5H14M2 11H14" stroke-width="1.5" stroke-linecap="round" stroke="currentColor"></path>
              </svg>
              <svg class="gg-x" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M4 4L8 8M8 8L12 12M8 8L12 4M8 8L4 12" stroke-width="1.6" stroke="#FFFFFF"></path>
              </svg>
            </button>
          </div>
        </div>
        <div class="gg-nav__tape" aria-hidden="true" data-cur="GBP">
          <div>Amazon £75 · JD Sports £40 · Starbucks £25 · iTunes £50 · IKEA £100 · H&amp;M £25 · Adidas £50 · John Lewis £50 · Amazon £75 · JD Sports £40 · Starbucks £25 · iTunes £50 · IKEA £100 · H&amp;M £25 · Adidas £50 · John Lewis £50 · </div>
        </div>
      </div>
      <div class="gg-nav__acct">
        <div class="gg-cy">
          <button type="button" class="gg-chip gg-cy__btn" aria-haspopup="listbox" aria-expanded="false" aria-label="Currency, GBP">
            <span data-gg="cy-code">GBP</span>
            <svg viewBox="0 0 9.5 5.5" fill="none" aria-hidden="true">
              <path d="M0.75 0.75L4.75 4.75L8.75 0.75" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round" stroke="currentColor"></path>
            </svg>
          </button>
          <ul class="gg-cy__list" role="listbox" tabindex="-1" aria-label="Currency">
            <li class="gg-cy__opt" role="option" id="gg-cy-" data-code="GBP" aria-selected="false">
              <span>GBP</span>
              <span>Pound sterling</span>
            </li>
            <li class="gg-cy__opt" role="option" id="gg-cy-" data-code="USD" aria-selected="false">
              <span>USD</span>
              <span>US dollar</span>
            </li>
            <li class="gg-cy__opt gg-act" role="option" id="gg-cy-" data-code="EUR" aria-selected="true">
              <span>EUR</span>
              <span>Euro</span>
            </li>
            <li class="gg-cy__opt" role="option" id="gg-cy-1" data-code="GBP" aria-selected="false">
              <span>GBP</span>
              <span>Pound sterling</span>
            </li>
            <li class="gg-cy__opt" role="option" id="gg-cy-2" data-code="USD" aria-selected="false">
              <span>USD</span>
              <span>US dollar</span>
            </li>
            <li class="gg-cy__opt" role="option" id="gg-cy-3" data-code="EUR" aria-selected="false">
              <span>EUR</span>
              <span>Euro</span>
            </li>
          </ul>
        </div>
        <a class="gg-chip" data-gg="account-chip" href="login.php">Log in</a>
        <a class="gg-chip gg-chip--dark" href="cart.php" data-gg="cart-count" aria-label="Cart, 2">2</a>
      </div>
      <div class="gg-menu" id="gg-menu" role="dialog" aria-modal="true" aria-label="Menu" tabindex="-1">
        <div class="gg-menu__rows">
          <a class="gg-menu__row active" href="store.php">
            <span class="gg-n">01</span>
            <span class="gg-l">Gift cards</span>
          </a>
          <a class="gg-menu__row" href="sell.php">
            <span class="gg-n">02</span>
            <span class="gg-l">Sell a card</span>
          </a>
          <a class="gg-menu__row" href="our-story.php">
            <span class="gg-n">03</span>
            <span class="gg-l">Our story</span>
          </a>
          <a class="gg-menu__row" href="contact.php">
            <span class="gg-n">04</span>
            <span class="gg-l">Contact</span>
          </a>
          <a class="gg-menu__row" href="faq.php">
            <span class="gg-n">05</span>
            <span class="gg-l">FAQ</span>
          </a>
          <div class="gg-menu__cy">
            <span>Currency</span>
            <div>
              <button type="button" data-code="GBP" aria-pressed="true">GBP £</button>
              <button type="button" data-code="EUR" aria-pressed="false">EUR €</button>
              <button type="button" data-code="USD" aria-pressed="false">USD $</button>
            </div>
          </div>
        </div>
        <div class="gg-menu__acts">
          <a class="gg-btn gg-btn--secondary gg-btn--kit" data-gg="menu-account" href="login.php">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Log in</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </a>
          <a class="gg-btn gg-btn--kit" href="sell.php">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Sell a card</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </a>
        </div>
      </div>
    </header>
   <!-- <div class="gg-cookie" role="region" aria-label="Cookies">
      <div class="gg-cookie__in">
        <div class="gg-cookie__copy">
          <p class="gg-cookie__h">Cookies</p>
          <p class="gg-cookie__t">We use cookies to keep the site working and to understand how it is used. Read the <a href="privacy.php#cookies">cookie policy</a>. </p>
        </div>
        <div class="gg-cookie__btns">
          <button type="button" class="gg-btn gg-btn--kit" data-gg-cookie="all">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Accept all</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </button>
          <button type="button" class="gg-btn gg-btn--kit" data-gg-cookie="none">
            <span class="gg-btn__fx" aria-hidden="true">
              <span class="gg-btn__stub"></span>
              <span class="gg-btn__tear"></span>
            </span>
            <span class="gg-btn__dot" aria-hidden="true"></span>
            <span class="gg-btn__t">Reject all</span>
            <span class="gg-btn__edge" aria-hidden="true">
              <span class="gg-btn__notch gg-btn__notch--t"></span>
              <span class="gg-btn__notch gg-btn__notch--b"></span>
              <svg class="gg-btn__arrow" viewBox="0 0 16 16" fill="none" aria-hidden="true">
                <path d="M2 8H13M9 12L13 8L9 4" stroke-width="1.6" stroke-linecap="square" stroke="currentColor"></path>
              </svg>
            </span>
          </button>
        </div>
        <button type="button" class="gg-cookie__manage" data-gg-cookie="manage">Manage settings</button>
      </div>
    </div> -->
    <main id="main">

       
  


  
  