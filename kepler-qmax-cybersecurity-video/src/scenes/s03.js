// SCENE 03 — Hidden Threat Detection (00:56–01:11)
// Thousands of normal (blue) connections with a few suspicious (red) ones; the
// camera closes in on one, then the supplied Kepler Q-Max key art is revealed.
(function () {
  const N = 1500, P = Array.from({ length: N }, (_, i) => { const h = (k) => { let x = Math.sin(i * 12.9898 + k * 78.233) * 43758.5453; return x - Math.floor(x); }; return [h(1) * 2600 - 340, h(2) * 1500 - 210, .8 + h(3) * 2.2, h(4)]; });
  const RED = [[1236, 612], [520, 300], [1610, 860], [760, 820]];
  const html = `
  <canvas class="field" width="1920" height="1080" style="position:absolute;inset:0" data-in="56.2" data-out="65.4" data-a="fade"></canvas>
  <div class="hl" data-in="56.6" data-out="65.2" style="top:150px">The Biggest <b>Challenge</b></div>
  <div class="sub" data-in="59.6" data-out="65.2" style="position:absolute;left:0;right:0;top:250px;text-align:center;font-size:32px;color:#dbe8ff">Early signs of an attack often hide among thousands of normal connections</div>
  <div class="img" data-in="65.4" data-a="fade"><img src="../assets/img/kepler-qmax-logo.webp" data-in="65.4" data-out="71" data-kb="1.08 1.0 0 0 -4 -4"></div>
  <div class="sweep sw3" data-in="65.6" data-out="68" data-a="fade"></div>
  <div class="nid" data-in="68.0" data-a="up">NETWORK INTRUSION DETECTION</div>`;
  window.SCENES.push({
    id: "s03", chapter: "03 · Hidden Threats", mark: false, html,
    setup(el) { this.cv = el.querySelector(".field"); this.g = this.cv.getContext("2d"); this.sw = el.querySelector(".sw3"); },
    fx(t, el, A) {
      this.sw.style.transform = `translateX(${A.lerp(-1500, 1500, A.easeIO((t - 65.6) / 2.2))}px)`;
      if (t > 65.9) return;
      const g = this.g, z = 1 + 1.6 * A.easeIO((t - 60) / 5.2), [fx, fy] = RED[0];
      g.clearRect(0, 0, 1920, 1080); g.save();
      g.translate(960, 600); g.scale(z, z); g.translate(-A.lerp(960, fx, A.easeIO((t - 60) / 5.2)), -A.lerp(560, fy, A.easeIO((t - 60) / 5.2)));
      g.strokeStyle = "rgba(92,200,255,0.09)"; g.lineWidth = 1 / z;
      for (let i = 0; i < N; i += 3) { const a = P[i], b = P[(i * 7 + 11) % N]; if (Math.abs(a[0] - b[0]) < 160 && Math.abs(a[1] - b[1]) < 160) { g.beginPath(); g.moveTo(a[0], a[1]); g.lineTo(b[0], b[1]); g.stroke(); } }
      for (const [x, y, r, ph] of P) { g.fillStyle = `rgba(92,200,255,${.35 + .35 * Math.sin(t * 2 + ph * 9)})`; g.beginPath(); g.arc(x + Math.sin(t * .6 + ph * 6) * 4, y, r, 0, 7); g.fill(); }
      RED.forEach(([x, y], i) => {
        const on = A.clamp((t - 58 - i * .5) / .6), pulse = (t * 1.1 + i * .3) % 1;
        g.fillStyle = `rgba(200,35,44,${on})`; g.beginPath(); g.arc(x, y, 6, 0, 7); g.fill();
        g.strokeStyle = `rgba(248,113,113,${on * (1 - pulse)})`; g.lineWidth = 2.5 / z; g.beginPath(); g.arc(x, y, 6 + pulse * 30, 0, 7); g.stroke();
      });
      g.restore();
    },
  });
})();
