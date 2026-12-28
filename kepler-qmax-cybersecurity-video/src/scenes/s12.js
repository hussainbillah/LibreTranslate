// SCENE 12 — Corporate Brand Ending (04:33–05:00)
// Supplied Kepler Q-Max key art, then the official SQLL logo (shown unmodified on a
// white card, its native background), the $10 offer and both websites.
(function () {
  const html = `
  <div class="img" data-in="273.2" data-out="279.4" data-a="fade"><img src="../assets/img/kepler-qmax-logo.webp" data-in="273.2" data-out="279.4" data-kb="1.0 1.06 0 0 -3 -3"></div>
  <div class="sweep s1" data-in="273.4" data-out="276" data-a="fade"></div>
  <div style="position:absolute;left:0;right:0;top:960px;text-align:center;font:600 30px/1 Poppins;letter-spacing:.06em" data-in="274.1" data-out="279.4">Advancing Intelligence Through <span style="color:#5CC8FF">Quantum-Classical Hybrid Computing</span></div>
  <div class="end" data-in="279.4" data-a="fade">
    <div class="glow"></div><div class="sweep s2"></div>
    <div class="sqll-card small" data-in="284.7" data-a="scale"><img src="../assets/logo/sqll-logo-official.jpg" alt="Sonicium Quantum Lab Ltd. official logo"></div>
    <div class="kq" data-in="279.6" data-a="up">KEPLER Q-MAX</div>
    <div class="slog" data-in="280.2" data-a="up">Quantum-Trained Intelligence. <span>Classical Deployment.</span></div>
    <div class="offer" data-in="279.9" data-a="scale"><b>$10</b> BONUS API CREDIT ON SIGNUP</div>
    <div class="urls"><div data-in="284.7" data-a="up"><i></i>keplerqmax.com</div><div data-in="290.6" data-a="up"><i style="background:#D9A726"></i>soniciumquantumlab.com</div></div>
    <div class="final" data-in="295.0" data-a="fade">Your Network. Your Data. <b>Your Control.</b></div>
  </div>`;
  window.SCENES.push({
    id: "s12", chapter: "", mark: false, html,
    setup(el) { this.s1 = el.querySelector(".s1"); this.s2 = el.querySelector(".s2"); this.card = el.querySelector(".sqll-card"); },
    fx(t, el, A) {
      this.s1.style.transform = `translateX(${A.lerp(-1500, 1500, A.easeIO((t - 273.4) / 2.4))}px)`;
      this.s2.style.transform = `translateX(${A.lerp(-1500, 1500, A.easeIO((t - 284.9) / 2.2))}px)`;
      this.card.style.transform = `translateY(${(Math.sin(t * .8) * 3).toFixed(2)}px)`;
    },
  });
})();
