// SCENE 02 — Cybersecurity Threats (00:27–00:56)
// Supplied intrusion image with the risks the narration names, then three
// code-built threat cards: scanning radar, repeated password attempts, traffic surge.
(function () {
  const rows = Array.from({ length: 7 }, (_, i) => `<div class="att" data-in="${47.0 + i * .45}" data-a="left"><span class="mono">auth attempt · user "admin"</span><b>FAILED</b></div>`).join("");
  const bars = Array.from({ length: 16 }, () => `<i></i>`).join("");
  const html = `
  <div class="img" data-in="27.0" data-out="42.4" data-a="fade"><img src="../assets/img/intrusion-door.webp" data-in="27.0" data-out="42.4" data-kb="1.04 1.14 1.5 -1.5 0 -1"></div>
  <div class="scrim l" data-in="27.0" data-out="42.4" data-a="fade"></div>
  <div class="hl left" data-in="27.3" data-out="42.2" style="top:190px"><b>Unauthorized</b> Access</div>
  <div style="position:absolute;left:96px;top:330px;display:flex;flex-direction:column;gap:22px">
    <div class="tag risk" style="position:relative" data-in="30.3" data-out="42.2" data-a="left"><span class="dot"></span>Customer personal data at risk</div>
    <div class="tag risk" style="position:relative" data-in="33.4" data-out="42.2" data-a="left"><span class="dot"></span>Digital banking &amp; payment services disrupted</div>
    <div class="tag risk" style="position:relative" data-in="39.3" data-out="42.2" data-a="left"><span class="dot"></span>Reputation &amp; customer trust damaged</div>
  </div>
  <div class="hl" data-in="42.6" style="top:140px">Common Attack <b>Patterns</b></div>
  <div class="tcard" style="left:110px" data-in="42.9">
    <h3>Network Scanning</h3><p>Probing for weak entry points</p>
    <svg class="radar" width="460" height="400" viewBox="-230 -200 460 400">
      <circle r="170" fill="none" stroke="rgba(92,200,255,.25)"/><circle r="115" fill="none" stroke="rgba(92,200,255,.25)"/><circle r="60" fill="none" stroke="rgba(92,200,255,.25)"/>
      <line x1="-180" x2="180" stroke="rgba(92,200,255,.18)"/><line y1="-180" y2="180" stroke="rgba(92,200,255,.18)"/>
      <path class="beam" d="M0 0 L170 0 A170 170 0 0 0 120 -120 Z" fill="url(#bm)"/>
      <defs><linearGradient id="bm" x1="0" y1="0" x2="1" y2="-1"><stop offset="0" stop-color="#5CC8FF" stop-opacity=".05"/><stop offset="1" stop-color="#5CC8FF" stop-opacity=".45"/></linearGradient></defs>
      <g class="ports"></g>
    </svg>
  </div>
  <div class="tcard" style="left:730px" data-in="46.5">
    <h3>Password Attacks</h3><p>Repeated attempts to guess credentials</p>
    <div class="atts">${rows}</div>
  </div>
  <div class="tcard" style="left:1350px" data-in="49.6">
    <h3>Service Disruption</h3><p>Floods of unwanted traffic</p>
    <div class="bars">${bars}<div class="thr"><span>normal level</span></div></div>
  </div>`;
  const PORTS = Array.from({ length: 16 }, (_, i) => [Math.cos(i * 2.39) * (50 + (i * 37) % 120), Math.sin(i * 2.39) * (50 + (i * 37) % 120)]);
  window.SCENES.push({
    id: "s02", chapter: "02 · Cyber Threats", html,
    setup(el) {
      el.querySelector(".ports").innerHTML = PORTS.map(([x, y]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="7"/>`).join("");
      this.ports = [...el.querySelectorAll(".ports circle")]; this.beam = el.querySelector(".beam"); this.bars = [...el.querySelectorAll(".bars i")];
    },
    fx(t, el, A) {
      const ang = (t * 140) % 360;
      this.beam.setAttribute("transform", `rotate(${-ang})`);
      this.ports.forEach((c, i) => {
        const pa = ((Math.atan2(-PORTS[i][1], PORTS[i][0]) * 180 / Math.PI) + 360) % 360, d = (ang - pa + 360) % 360;
        const hot = d < 70, open = i % 5 === 2;
        c.setAttribute("fill", open && t > 44 ? "#C8232C" : hot ? "#bff0ff" : "rgba(92,200,255,.35)");
        c.setAttribute("r", open && t > 44 ? 9 : 6);
      });
      this.bars.forEach((b, i) => {
        const surge = A.ease((t - 52.5 - i * .06) / 1.2), base = 18 + 10 * Math.abs(Math.sin(i * 1.7 + t * 1.5));
        const h = base + surge * (150 + 60 * Math.abs(Math.sin(i * 2.3 + t * 3)));
        b.style.height = `${h.toFixed(1)}px`; b.style.background = h > 110 ? "#C8232C" : "#00A3E0";
      });
    },
  });
})();
