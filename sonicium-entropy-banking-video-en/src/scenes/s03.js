// Scene 03 — Introducing Sonicium Entropy (conceptual quantum processor,
// QRNG, quantum source → API response → bank infrastructure).
(function () {
  const I = window.ICON;
  window.SCENE_DEFS.s03 = {
    html: `
      <div class="s03-chipwrap" data-in="0.2" data-still>
        <svg class="s03-chip" viewBox="-300 -300 600 600"></svg>
        <div class="concept-label en">Conceptual visualization</div>
      </div>
      <div class="s03-text">
        <div class="s03-from" data-in="0.3"><div class="logotile sm"><img src="../assets/logo/sqll-logo.png" alt="Sonicium Quantum Lab Ltd."></div><span class="en">introduces</span></div>
        <div class="wordmark big en" data-in="c0+1.6">SONICIUM <b>ENTROPY</b></div>
        <div class="tagline en" data-in="c0+2.4">Quantum Entropy. Real Randomness.</div>
        <div class="s03-qrng" data-in="c1">
          <div class="pill en">Quantum Random Number Generation <b>(QRNG)</b></div>
          <div class="pill en" data-in="c1+3.2">Entropy API Platform</div>
        </div>
        <div class="s03-flow" data-in="c2">
          <span>${I("chip")}Quantum source</span><i>→</i><span class="api en">${I("code")}API</span><i>→</i><span>${I("bank")}Bank's existing security infrastructure</span>
        </div>
        <div class="s03-sub en" data-in="c2+1.2">Quantum-sourced Randomness through API</div>
      </div>`,
    setup(api, sc, el) {
      const { svgEl } = api;
      const s = el.querySelector(".s03-chip");
      const defs = svgEl("defs", {}, s);
      const f = svgEl("filter", { id: "s03glow", x: "-50%", y: "-50%", width: "200%", height: "200%" }, defs);
      svgEl("feGaussianBlur", { stdDeviation: 7, result: "b" }, f);
      const m = svgEl("feMerge", {}, f); svgEl("feMergeNode", { in: "b" }, m); svgEl("feMergeNode", { in: "SourceGraphic" }, m);
      // package with pins
      for (let i = -4; i <= 4; i++) for (const side of [-1, 1]) {
        svgEl("rect", { x: i * 40 - 6, y: side * 205 - (side > 0 ? 0 : 30), width: 12, height: 30, rx: 3, fill: "#5b6f99" }, s);
        svgEl("rect", { x: side * 205 - (side > 0 ? 0 : 30), y: i * 40 - 6, width: 30, height: 12, rx: 3, fill: "#5b6f99" }, s);
      }
      svgEl("rect", { x: -205, y: -205, width: 410, height: 410, rx: 26, fill: "#0b1f52", stroke: "rgba(34,211,238,0.7)", "stroke-width": 3 }, s);
      svgEl("rect", { x: -165, y: -165, width: 330, height: 330, rx: 16, fill: "none", stroke: "rgba(120,170,255,0.35)", "stroke-width": 2 }, s);
      // qubit lattice (conceptual): couplers then qubits
      this.q = [];
      const P = [];
      for (let r = 0; r < 4; r++) for (let c = 0; c < 4; c++) P.push([-105 + c * 70, -105 + r * 70]);
      P.forEach(([x, y], i) => { if (i % 4 < 3) svgEl("line", { x1: x, y1: y, x2: x + 70, y2: y, stroke: "rgba(34,211,238,0.35)", "stroke-width": 3 }, s); if (i < 12) svgEl("line", { x1: x, y1: y, x2: x, y2: y + 70, stroke: "rgba(34,211,238,0.35)", "stroke-width": 3 }, s); });
      P.forEach(([x, y], i) => this.q.push(svgEl("circle", { cx: x, cy: y, r: 14, fill: "#22d3ee", filter: "url(#s03glow)" }, s)));
      this.ring = svgEl("circle", { cx: 0, cy: 0, r: 240, fill: "none", stroke: "rgba(34,211,238,0.35)", "stroke-width": 2 }, s);
    },
    fx(local, sc, api) {
      const { hash } = api;
      this.q.forEach((c, i) => { const v = 0.5 + 0.5 * Math.sin(local * (1.3 + hash(i, 3)) + i * 1.7); c.setAttribute("opacity", (0.35 + 0.65 * v).toFixed(2)); c.setAttribute("fill", v > 0.8 ? "#f5f9ff" : "#22d3ee"); });
      const p = (local % 2.4) / 2.4;
      this.ring.setAttribute("r", (220 + p * 70).toFixed(1)); this.ring.setAttribute("opacity", (0.5 * (1 - p)).toFixed(2));
    },
  };
})();
