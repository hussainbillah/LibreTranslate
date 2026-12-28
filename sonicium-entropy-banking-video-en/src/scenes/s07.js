// Scene 07 — Final brand presentation: wordmark reveal with a light sweep,
// tagline, product line, call to action, website, and "A product of" with the
// Sonicium Quantum Lab Ltd. logo. The engine fades to black after the last word.
(function () {
  window.SCENE_DEFS.s07 = {
    html: `
      <div class="s07">
        <div class="s07-mark" data-in="0.1" data-still><span class="en">SONICIUM <b>ENTROPY</b></span><i class="sweep"></i></div>
        <div class="tagline big en" data-in="c0+1.4">Quantum Entropy. Real Randomness.</div>
        <div class="s07-prod en" data-in="c0+2.6">Quantum Random Number Generation API</div>
        <div class="s07-cta" data-in="c1">Strengthen your bank's security infrastructure — <b>discover Sonicium Entropy today</b></div>
        <div class="s07-url en" data-in="c2">https://soniciumentropy.com/</div>
        <div class="s07-by" data-in="c3"><small class="en">A Product of</small><div class="logotile"><img src="../assets/logo/sqll-logo.png" alt="Sonicium Quantum Lab Ltd."></div><b class="en">SONICIUM QUANTUM LAB LTD.</b></div>
        <div class="s07-power en" data-in="c4">Powering the Future with Quantum Technology.</div>
      </div>`,
    setup(api, sc, el) { this.sweep = el.querySelector(".sweep"); },
    fx(local) { const p = ((local - 0.6) % 6) / 1.6; this.sweep.style.transform = `translateX(${(-400 + 1700 * Math.min(1, Math.max(0, p))).toFixed(0)}px) skewX(-20deg)`; this.sweep.style.opacity = p > 0 && p < 1 ? 0.8 : 0; },
  };
})();
