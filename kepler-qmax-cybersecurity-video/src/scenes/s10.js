// SCENE 10 — $10 API Credit Promotion (03:55–04:15)
(function () {
  const html = `
  <div class="promo-bg"></div>
  <div class="coin-wrap" data-in="235.4" data-a="scale"><div class="coin"><span>$10</span></div><div class="coin-shadow"></div></div>
  <div class="promo">
    <div class="kicker" data-in="235.4">Try Kepler Q-Max</div>
    <div class="p1" data-in="240.2"><b>$10</b> BONUS API CREDIT</div>
    <div class="p2" data-in="240.6">ON SIGNUP</div>
    <div class="p3" data-in="243.3">Use for API Testing</div>
    <div class="url" data-in="246.4">keplerqmax.com</div>
  </div>
  <div class="steps">
    <div data-in="248.6"><b>1</b>Test with your network logs</div>
    <div data-in="251.2"><b>2</b>Evaluate the results</div>
    <div data-in="253.8"><b>3</b>Decide for your technical needs</div>
  </div>`;
  window.SCENES.push({
    id: "s10", chapter: "10 · Get Started", html,
    setup(el) { this.c = el.querySelector(".coin"); this.sp = el.querySelector(".coin span"); },
    fx(t) {
      const a = Math.sin(t * 1.6), s = Math.max(.08, Math.abs(Math.cos(t * 1.1)));
      this.c.style.transform = `translateY(${(a * 10).toFixed(1)}px) scaleX(${s.toFixed(3)})`;
      this.sp.style.opacity = s > .35 ? 1 : 0;
    },
  });
})();
