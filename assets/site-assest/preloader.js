
(() => {
  // The preloader deals itself from here, before the rest of the page has even arrived
  const pre = document.getElementById("pre");

  try {
    history.scrollRestoration = "manual";
  } catch (e) {}

  scrollTo(0, 0);

  const skip =
    /[?&]nopre/.test(location.search) ||
    matchMedia("(prefers-reduced-motion: reduce)").matches;

  if (skip) {
    pre.remove();
    window.__preDeal = null;
    return;
  }

  // A return visit still gets the deal, played quick
  const fast = (() => {
    try {
      return sessionStorage.getItem("bbbPre") === "1";
    } catch (e) {
      return false;
    }
  })();

  const BEAT = fast ? 160 : 420;
  const DUR = fast ? 480 : 820;
  const START = fast ? 60 : 200;
  const EASE = "cubic-bezier(.45,0,.2,1)";

  const t0 = performance.now();
  const total = START + 2 * BEAT + DUR;

  const cards = [...pre.querySelectorAll(".pre-c")];

  const anims = cards.map((c, i) => {
    const x = parseFloat(c.style.getPropertyValue("--fx")) || 0;
    const y = parseFloat(c.style.getPropertyValue("--fy")) || 0;
    const r = parseFloat(c.style.getPropertyValue("--fr")) || 0;

    return c.animate(
      [
        {
          transform: `translate3d(${x}px,calc(${y}px - 72vh),90px) rotate(${r * 4}deg) rotateX(-28deg)`,
          opacity: 0,
          offset: 0
        },
        { opacity: 1, offset: 0.25 },
        {
          transform: `translate3d(${x}px,${y}px,0) rotate(${r}deg) rotateX(0deg)`,
          opacity: 1,
          offset: 1
        }
      ],
      {
        duration: DUR,
        delay: START + i * BEAT,
        easing: EASE,
        fill: "both"
      }
    );
  });

  const n = pre.querySelector(".pre-n");

  const deal = {
    loaded: 0,
    done: anims[anims.length - 1].finished.catch(() => {})
  };

  let shown = 0;

  const tick = () => {
    if (!pre.isConnected) return;

    const k = Math.min(1, (performance.now() - t0) / total);

    shown +=
      (Math.min(k, Math.max(deal.loaded, Math.min(0.9, k))) - shown) * 0.2;

    n.textContent = String(Math.min(100, Math.round(shown * 100))).padStart(2, "0");

    requestAnimationFrame(tick);
  };

  requestAnimationFrame(tick);

  window.__preDeal = deal;
})();
