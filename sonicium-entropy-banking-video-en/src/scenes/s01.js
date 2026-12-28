// Scene 01 — The future of banking security (brand intro, bank skyline,
// transaction network, cryptography + reliable random numbers).
(function () {
  const I = window.ICON;
  window.SCENE_DEFS.s01 = {
    html: `
      <div class="s01-intro" data-in="0" data-out="3.2" data-still>
        <div class="logotile"><img src="../assets/logo/sqll-logo.png" alt="Sonicium Quantum Lab Ltd."></div>
        <div class="presents en">presents</div>
        <div class="wordmark en">SONICIUM <b>ENTROPY</b></div>
        <div class="tagline en">Quantum Entropy. Real Randomness.</div>
      </div>
      <svg class="s01-city" viewBox="0 0 1920 520" data-in="3.0" data-still></svg>
      <div class="s01-text" data-in="3.4">
        <div class="eyebrow">Banking &amp; Financial Security</div>
        <div class="h1">A <b>new horizon</b> for security in modern banking</div>
        <div class="pillars" data-in="5.4" data-out="c1-0.3"><span>Trust</span><i></i><span>Reliability</span><i></i><span>Financial protection</span></div>
        <div class="chips s01-services" data-in="c1+0.2">
          <span class="chip">${I("card")}Digital transactions</span>
          <span class="chip">${I("globe")}Online banking</span>
          <span class="chip">${I("phone")}Mobile financial services</span>
          <span class="chip">${I("bank")}Payment systems</span>
        </div>
      </div>
      <div class="s01-badges" data-in="c2">
        <div class="badge2">${I("lock")}<div><b>Strong cryptography</b><small class="en">Protects every transaction</small></div></div>
        <div class="badge2" data-in="c2+2.6">${I("dice")}<div><b>Reliable random numbers</b><small class="en">The basis of every key</small></div></div>
      </div>`,
    setup(api, sc, el) {
      const { svgEl, hash } = api;
      const city = el.querySelector(".s01-city");
      const defs = svgEl("defs", {}, city);
      const g = svgEl("linearGradient", { id: "bldg", x1: 0, y1: 0, x2: 0, y2: 1 }, defs);
      svgEl("stop", { offset: "0", "stop-color": "#1a3a8a" }, g); svgEl("stop", { offset: "1", "stop-color": "#07142f" }, g);
      // skyline: deterministic towers, the tallest is the central bank tower
      this.windows = [];
      const towers = [];
      for (let x = 0, i = 0; x < 1920; i++) {
        const w = 70 + hash(i, 11) * 90, h = 140 + hash(i, 12) * 220;
        towers.push([x, w, h]); x += w + 6 + hash(i, 13) * 14;
      }
      towers.splice(9, 0, [870, 180, 470]); // bank tower
      towers.forEach(([x, w, h], i) => {
        const y = 520 - h, bank = h === 470;
        svgEl("rect", { x, y, width: w, height: h, fill: "url(#bldg)", stroke: bank ? "rgba(34,211,238,0.7)" : "rgba(120,170,255,0.18)", "stroke-width": bank ? 2.5 : 1 }, city);
        if (bank) { svgEl("path", { d: `M${x - 10},${y} L${x + w / 2},${y - 40} L${x + w + 10},${y} Z`, fill: "#0d2560", stroke: "rgba(34,211,238,0.7)", "stroke-width": 2 }, city); }
        for (let wy = y + 18; wy < 500; wy += 22) for (let wx = x + 10; wx < x + w - 14; wx += 18) {
          if (hash(wx, wy) < 0.45) this.windows.push({ r: svgEl("rect", { x: wx, y: wy, width: 8, height: 10, fill: bank ? "#67e8f9" : "#93c5fd" }, city), s: hash(wy, wx) });
        }
      });
      // transaction arcs between towers
      this.arcs = [];
      const pts = [[180, 300], [520, 260], [960, 60], [1400, 250], [1760, 300]];
      [[0, 2], [1, 2], [2, 3], [2, 4], [0, 1], [3, 4]].forEach(([a, b], i) => {
        const [x1, y1] = pts[a], [x2, y2] = pts[b], mx = (x1 + x2) / 2, my = Math.min(y1, y2) - 120;
        const p = svgEl("path", { d: `M${x1},${y1} Q${mx},${my} ${x2},${y2}`, fill: "none", stroke: "rgba(34,211,238,0.45)", "stroke-width": 2, "stroke-dasharray": "6 8" }, city);
        this.arcs.push({ p, len: p.getTotalLength(), dot: svgEl("circle", { r: 6, fill: "#f5f9ff" }, city), i });
      });
    },
    fx(local, sc, api) {
      const { clamp, cueT } = api;
      for (const { r, s } of this.windows) r.setAttribute("opacity", (0.25 + 0.6 * (0.5 + 0.5 * Math.sin(local * (0.6 + s) + s * 40))).toFixed(2));
      const on = clamp((local - cueT(sc, 1)) / 1.5);
      for (const a of this.arcs) {
        const ph = ((local * 0.25 + a.i * 0.17) % 1), pt = a.p.getPointAtLength(a.len * ph);
        a.dot.setAttribute("cx", pt.x.toFixed(1)); a.dot.setAttribute("cy", pt.y.toFixed(1));
        a.dot.setAttribute("opacity", (on * Math.sin(ph * Math.PI)).toFixed(2));
        a.p.setAttribute("opacity", (0.3 + 0.7 * on).toFixed(2));
      }
    },
  };
})();
