// SCENE 05 — Network Intrusion Detection Workflow (01:51–02:19)
// Supplied classification image, then an animated pipeline:
// Network Logs -> Kepler Q-Max API -> Trained Model (feature analysis) -> Threat Classification.
// Log lines use documentation-reserved addresses and are labelled illustrative.
(function () {
  const IPS = ["203.0.113.77", "198.51.100.23", "10.0.3.42", "172.16.8.14", "192.168.1.25", "198.51.100.34", "203.0.113.5", "10.0.0.18", "172.16.0.8", "203.0.113.90", "192.168.1.44", "198.51.100.11"];
  const PR = [["443", "TLS"], ["80", "HTTP"], ["22", "SSH"], ["3389", "RDP"], ["53", "DNS"]];
  const VERD = ["allow", "allow", "review", "allow", "block", "allow", "allow", "review", "allow", "allow", "block", "allow"];
  const logRows = Array.from({ length: 24 }, (_, i) => { const p = PR[(i * 3) % 5]; return `<div class="lr"><span>${IPS[i % 12]}</span><span>${p[0]}</span><span>${p[1]}</span></div>`; }).join("");
  const feats = ["Duration", "Bytes transferred", "Destination port", "Failed authentications", "Connection rate"];
  const html = `
  <div class="img" data-in="111.4" data-out="120.2" data-a="fade"><img src="../assets/img/log-classification.webp" data-in="111.4" data-out="120.2" data-kb="1.0 1.1 0 -1 0 0"></div>
  <div class="scrim t" data-in="111.4" data-out="120.2" data-a="fade" style="background:linear-gradient(180deg,rgba(8,12,31,.88) 0%,rgba(8,12,31,.2) 40%,rgba(8,12,31,0) 60%)"></div>
  <div class="hl" data-in="111.7" data-out="120" style="top:140px">Network Intrusion <b>Detection</b> Module</div>
  <div class="sub" data-in="114.4" data-out="120" style="position:absolute;left:0;right:0;top:245px;text-align:center;font-size:30px;color:#dbe8ff">Built to analyse network connection logs and identify potential security risks</div>
  <div class="hl" data-in="120.4" style="top:130px">How It <b>Works</b></div>
  <div class="col logs glass" data-in="120.4" data-a="left"><h5>Network Logs</h5><div class="lhead"><span>SOURCE</span><span>PORT</span><span>PROTO</span></div><div class="lwin"><div class="lscroll">${logRows}</div></div></div>
  <div class="flow f1" data-in="123.2" data-a="wipe"></div>
  <div class="col api glass" data-in="123.4" data-a="scale"><div class="kicker" style="font-size:15px">Secure request</div><h5 style="margin:14px 0 0">Kepler Q-Max<br>API</h5></div>
  <div class="flow f2" data-in="126.4" data-a="wipe"></div>
  <div class="col model glass" data-in="126.7" data-a="scale"><h5>Trained Model</h5><div class="kicker" style="font-size:14px;margin-bottom:18px">Feature analysis</div>
    ${feats.map((f) => `<div class="feat"><span>${f}</span><div><i></i></div></div>`).join("")}</div>
  <div class="flow f3" data-in="133.8" data-a="wipe"></div>
  <div class="col out" data-in="134.1" data-a="right"><h5>Threat Classification</h5>
    <div class="vb allow">ALLOW</div><div class="vb review">REVIEW</div><div class="vb block">BLOCK</div></div>
  <div class="pk p1"></div><div class="pk p2"></div><div class="pk p3"></div>
  <div class="note" data-in="121" style="right:96px;bottom:60px">Illustrative data</div>`;
  window.SCENES.push({
    id: "s05", chapter: "05 · Detection Workflow", html,
    setup(el) { this.sc = el.querySelector(".lscroll"); this.bars = [...el.querySelectorAll(".feat i")]; this.vb = [...el.querySelectorAll(".vb")]; this.pk = [...el.querySelectorAll(".pk")]; },
    fx(t, el, A) {
      this.sc.style.transform = `translateY(${-((t * 34) % (12 * 44))}px)`;
      this.bars.forEach((b, i) => (b.style.width = `${(25 + 70 * Math.abs(Math.sin(t * 1.3 + i * 1.9))) * A.ease((t - 127.5 - i * .2) / .8)}%`));
      const k = Math.floor(t * 1.2) % 12, v = VERD[k];
      this.vb.forEach((b) => b.classList.toggle("hit", t > 134.8 && b.classList.contains(v)));
      const segs = [[560, 640, 123.6], [900, 980, 126.8], [1400, 1480, 134.2]];
      this.pk.forEach((p, i) => { const [x0, x1, t0] = segs[i], u = (t * .9 + i * .33) % 1; p.style.left = `${A.lerp(x0, x1, u)}px`; p.style.opacity = t > t0 ? Math.sin(Math.PI * u) : 0; });
    },
  });
})();
