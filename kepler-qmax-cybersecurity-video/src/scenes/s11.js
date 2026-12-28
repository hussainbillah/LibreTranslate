// SCENE 11 — Flagship Product Positioning (04:15–04:33)
// Quantum model training (left) hands a trained model to classical deployment (right).
(function () {
  const racks = Array.from({ length: 3 }, (_, r) => `<div class="rack">${Array.from({ length: 7 }, (_, i) => `<i style="animation:none"><b></b></i>`).join("")}</div>`).join("");
  const html = `
  <div class="ftitle" data-in="255.9" data-a="scale">KEPLER Q-MAX</div>
  <div class="fl1" data-in="259.8">145-QUBIT QUANTUM MACHINE LEARNING</div>
  <div class="fl2" data-in="262.9">QUANTUM-CLASSICAL HYBRID PLATFORM <span>· Flagship of Sonicium Quantum Lab Ltd.</span></div>
  <div class="fpan qp" data-in="257.0" data-a="left"><img src="../assets/img/quantum-network.webp"><div class="lab" data-in="265.6">Quantum ML Model Training</div></div>
  <div class="fpan cp" data-in="257.4" data-a="right"><div class="racks">${racks}</div><div class="lab" data-in="267.9">Classical Deployment</div></div>
  <div class="mtok"><span>MODEL</span></div>
  <div class="fbot" data-in="270.9">New possibilities for complex real-world problems</div>`;
  window.SCENES.push({
    id: "s11", chapter: "11 · Flagship", html,
    setup(el) { this.m = el.querySelector(".mtok"); this.leds = [...el.querySelectorAll(".rack b")]; this.img = el.querySelector(".qp img"); },
    fx(t, el, A) {
      const ph = (((t - 264.5) % 3) + 3) % 3 / 3, u = A.easeIO(ph / .8), on = t > 264.5;
      this.m.style.left = `${A.lerp(760, 1080, u)}px`; this.m.style.opacity = on ? A.clamp(Math.min(ph * 10, (1 - ph) * 8)) : 0;
      this.leds.forEach((b, i) => (b.style.opacity = .35 + .65 * (Math.sin(t * 3 + i * 1.7) > .3 ? 1 : 0)));
      this.img.style.transform = `scale(${(1.05 + .05 * A.clamp((t - 255.6) / 17)).toFixed(4)})`;
    },
  });
})();
