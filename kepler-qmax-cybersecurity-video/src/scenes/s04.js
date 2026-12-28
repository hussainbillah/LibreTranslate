// SCENE 04 — Quantum-Classical Hybrid Architecture (01:11–01:51)
// Official SQLL logo -> 145-qubit training with a scientific circuit diagram and a
// right-edge qubit gauge (skill T15) -> the hybrid architecture flow. The flow makes
// clear that the quantum processor trains the model; customer API requests are
// served by the classically deployed model.
(function () {
  const STEPS = [
    ["145-Qubit Quantum Computing", "q", 86.0], ["Quantum Machine Learning Model Training", "q", 86.4],
    ["Trained Model", "m", 86.8], ["Classical Computing Deployment", "c", 88.0],
    ["API Integration", "c", 90.6], ["Real-World Applications", "c", 93.8]];
  const X = 200, Y0 = 196, BW = 760, BH = 84, GAP = 44;
  let flow = "";
  STEPS.forEach(([l, k, tin], i) => {
    const y = Y0 + i * (BH + GAP);
    const col = k === "q" ? "#D9A726" : k === "m" ? "#FFFFFF" : "#00A3E0";
    flow += `<div class="step ${k}" data-in="${tin}" data-a="left" style="top:${y}px;border-color:${col}"><span class="n" style="background:${col}">${i + 1}</span>${l}</div>`;
    if (i < STEPS.length - 1) flow += `<div class="arrow" data-in="${tin + .3}" data-a="fade" style="top:${y + BH + 6}px"></div>`;
  });
  // circuit: 5 wires, H gates, CNOT ladder, parametrised rotations, measurement
  const wires = 5, cx0 = 330, cy0 = 360, dy = 96, wl = 980;
  let circ = `<svg class="circ" width="1920" height="1080" style="position:absolute;inset:0" data-in="77.0" data-out="85.6" data-a="fade">`;
  for (let w = 0; w < wires; w++) circ += `<text x="${cx0 - 70}" y="${cy0 + w * dy + 8}" fill="#A9B8D6" font-size="24" style="font-family:JBM">|0⟩</text><line class="wire" x1="${cx0}" y1="${cy0 + w * dy}" x2="${cx0 + wl}" y2="${cy0 + w * dy}" stroke="#5CC8FF" stroke-opacity=".7" stroke-width="2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`;
  const gate = (x, w, lab, col, tin) => `<g data-in="${tin}" data-a="scale" style="transform-origin:${x}px ${cy0 + w * dy}px"><rect x="${x - 30}" y="${cy0 + w * dy - 30}" width="60" height="60" rx="6" fill="#0F1736" stroke="${col}" stroke-width="2.5"/><text x="${x}" y="${cy0 + w * dy + 9}" text-anchor="middle" fill="#fff" font-size="${lab.length > 1 ? 19 : 26}" font-weight="700" style="font-family:JBM">${lab}</text></g>`;
  for (let w = 0; w < wires; w++) circ += gate(cx0 + 80, w, "H", "#5CC8FF", 77.6 + w * .08);
  for (let w = 0; w < wires - 1; w++) { const x = cx0 + 220 + w * 90, tin = 78.4 + w * .15; circ += `<g data-in="${tin}" data-a="fade"><line x1="${x}" y1="${cy0 + w * dy}" x2="${x}" y2="${cy0 + (w + 1) * dy}" stroke="#fff" stroke-width="2.5"/><circle cx="${x}" cy="${cy0 + w * dy}" r="8" fill="#fff"/><circle cx="${x}" cy="${cy0 + (w + 1) * dy}" r="17" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="${x - 17}" y1="${cy0 + (w + 1) * dy}" x2="${x + 17}" y2="${cy0 + (w + 1) * dy}" stroke="#fff" stroke-width="2.5"/><line x1="${x}" y1="${cy0 + (w + 1) * dy - 17}" x2="${x}" y2="${cy0 + (w + 1) * dy + 17}" stroke="#fff" stroke-width="2.5"/></g>`; }
  for (let w = 0; w < wires; w++) circ += gate(cx0 + 680, w, "Ry(θ)", "#D9A726", 80.2 + w * .08);
  for (let w = 0; w < wires; w++) { const x = cx0 + 880, y = cy0 + w * dy; circ += `<g data-in="${80.9 + w * .08}" data-a="scale" style="transform-origin:${x}px ${y}px"><rect x="${x - 32}" y="${y - 28}" width="64" height="56" rx="6" fill="#0F1736" stroke="#fff" stroke-width="2"/><path d="M${x - 18} ${y + 12} A 20 20 0 0 1 ${x + 18} ${y + 12}" fill="none" stroke="#fff" stroke-width="2.5"/><line x1="${x}" y1="${y + 12}" x2="${x + 14}" y2="${y - 12}" stroke="#D9A726" stroke-width="3"/></g>`; }
  circ += `<text x="${cx0 + 640}" y="${cy0 + wires * dy - 20}" text-anchor="middle" fill="#D9A726" font-size="20" style="font-family:Inter;letter-spacing:.12em" data-in="80.4" data-a="fade">TRAINABLE PARAMETERS θ</text></svg>`;

  const html = `
  <div class="logo-stage" data-in="71.0" data-out="76.2" data-a="fade">
    <div class="sqll-card" data-in="71.2" data-out="76.2" data-a="scale"><img src="../assets/logo/sqll-logo-official.jpg" alt="Sonicium Quantum Lab Ltd. official logo"></div>
    <div class="sub" style="position:absolute;left:0;right:0;top:690px;text-align:center;font-size:34px;color:#fff;font-weight:600" data-in="73.9" data-out="76.2">Flagship Application: <span style="color:#5CC8FF">Kepler Q-Max</span></div>
  </div>
  <div class="img" data-in="76.3" data-out="85.6" data-a="fade"><img src="../assets/img/quantum-network.webp" data-in="76.3" data-out="85.6" data-kb="1.0 1.08 0 0 0 1.5" style="opacity:.42"></div>
  <div class="scrim all" data-in="76.3" data-out="85.6" data-a="fade" style="background:rgba(8,12,31,.45)"></div>
  <div class="hl" data-in="76.6" data-out="85.6" style="top:150px"><b>145-Qubit</b> Quantum Machine Learning</div>
  ${circ}
  <div class="tag" style="left:330px;top:880px;border-color:#D9A726" data-in="82.6" data-out="85.6"><span class="dot" style="background:#D9A726;box-shadow:0 0 14px #D9A726"></span>Quantum Model Training</div>
  <div class="gauge" data-in="76.6" data-out="85.6" data-a="fade"><div class="bar"><i></i></div><div class="read"><b>0</b><span>QUBITS</span></div><div class="ticks"><span>145</span><span>100</span><span>50</span><span>0</span></div></div>
  <div class="arch" data-in="85.6" data-a="fade">
    <div class="band q" data-in="86.0" data-a="fade"><span>QUANTUM · MODEL TRAINING</span></div>
    <div class="band c" data-in="88.0" data-a="fade"><span>CLASSICAL · DEPLOYMENT &amp; USE</span></div>
    ${flow}
    <div class="packet"></div>
    <div class="right">
      <div class="kicker" data-in="86.4">Kepler Q-Max</div>
      <div class="big" data-in="105.9">Quantum-Classical<br><b>Hybrid</b> Architecture</div>
      <div class="row" data-in="96.9"><i style="background:#D9A726"></i><div><h4>Quantum Computing</h4><p>Quantum Machine Learning model training</p></div></div>
      <div class="row" data-in="100.1"><i style="background:#00A3E0"></i><div><h4>Classical Deployment</h4><p>The trained model runs on classical infrastructure and serves API requests</p></div></div>
    </div>
  </div>
  <div class="sweep" data-in="71.6" data-out="73.6" data-a="fade"></div>`;
  window.SCENES.push({
    id: "s04", chapter: "04 · Hybrid Architecture", html,
    setup(el) { this.wires = [...el.querySelectorAll(".wire")]; this.g = el.querySelector(".gauge"); this.pk = el.querySelector(".packet"); this.sw = el.querySelector(".sweep"); },
    fx(t, el, A) {
      this.wires.forEach((w, i) => (w.style.strokeDashoffset = 1 - A.ease((t - 77 - i * .1) / 1.2)));
      const q = Math.round(145 * A.easeIO((t - 76.8) / 3.2));
      this.g.querySelector("b").textContent = q;
      this.g.querySelector("i").style.height = `${(q / 145) * 100}%`;
      this.g.querySelector(".read").style.bottom = `${(q / 145) * 560 - 20}px`;
      // a data token travels down the flow once all six steps are on screen
      const u = ((t - 94.5) / 5) % 1, on = t > 94.5;
      this.pk.style.opacity = on ? Math.min(1, Math.sin(Math.PI * u) * 3) : 0;
      this.pk.style.top = `${196 + 42 + u * 5 * 128}px`;
      this.sw.style.transform = `translateX(${A.lerp(-1400, 1400, A.easeIO((t - 71.6) / 2))}px)`;
    },
  });
})();
