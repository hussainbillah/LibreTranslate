// SCENE 01 — Banking Network Introduction (00:00–00:27)
// Supplied bank-lobby image with a slow push, animated cyan network traces, then a
// code-built map of the bank's connected systems and the opening question.
(function () {
  const NODES = [ // x,y on 1920x1080, label
    [960, 560, "Core Banking", 1], [520, 360, "Internet Banking"], [1400, 360, "Mobile Banking App"],
    [430, 720, "Payment Gateway"], [1490, 720, "Servers"], [760, 900, "Staff"], [1160, 900, "Internal Systems"]];
  const edges = NODES.slice(1).map((_, i) => [0, i + 1]).concat([[1, 3], [2, 4], [5, 6], [3, 5], [4, 6]]);
  let html = `
  <div class="img" data-in="0" data-out="15.2" data-a="fade"><img src="../assets/img/bank-lobby.webp" data-in="0" data-out="15.2" data-a="fade" data-kb="1.02 1.12 0 -2.5 0 -1"></div>
  <div class="scrim l" data-in="0" data-out="15.2" data-a="fade"></div>
  <svg class="traces" data-in="0.4" data-out="15.2" data-a="fade" width="1920" height="1080" style="position:absolute;inset:0"></svg>
  <div style="position:absolute;left:96px;top:300px;display:flex;flex-direction:column;gap:26px">
    <div class="kicker" data-in="0.3" data-out="15" data-a="left">Every day, countless connections</div>
    <div class="tag" style="position:relative" data-in="0.6" data-out="15" data-a="left"><span class="dot"></span>Banking Infrastructure</div>
    <div class="tag" style="position:relative" data-in="5.9" data-out="15" data-a="left"><span class="dot"></span>Digital Banking</div>
    <div class="tag" style="position:relative" data-in="10.5" data-out="15" data-a="left"><span class="dot"></span>Payment Gateway</div>
  </div>
  <svg class="map" width="1920" height="1080" style="position:absolute;inset:0" data-in="15.0" data-a="fade">`;
  for (const [a, b] of edges) html += `<line x1="${NODES[a][0]}" y1="${NODES[a][1]}" x2="${NODES[b][0]}" y2="${NODES[b][1]}" stroke="rgba(92,200,255,.28)" stroke-width="2"/>`;
  html += `<g class="pk"></g>`;
  NODES.forEach(([x, y, l, core], i) => {
    const w = core ? 300 : 280;
    html += `<g data-in="${15.3 + i * 0.25}" data-a="scale" style="transform-origin:${x}px ${y}px">
      <rect x="${x - w / 2}" y="${y - 34}" width="${w}" height="68" rx="12" fill="${core ? "#0056B3" : "rgba(12,22,52,.9)"}" stroke="${core ? "#5CC8FF" : "rgba(92,200,255,.5)"}" stroke-width="2"/>
      <text x="${x}" y="${y + 9}" text-anchor="middle" font-size="25" font-weight="600" fill="#fff" style="font-family:Poppins">${l}</text></g>`;
  });
  html += `<g class="intruder" data-in="21.7" data-a="fade"><circle r="13" fill="#C8232C"/><circle class="ring" r="13" fill="none" stroke="#F87171" stroke-width="3"/></g></svg>
  <div class="hl" data-in="24.1" data-a="up" style="top:150px">Who Is on Your <b>Network?</b></div>`;

  // cyan traces over the lobby photo (decorative network flow)
  const TR = [[0, 760, 520, 620, 900, 640, 1920, 470], [0, 930, 600, 850, 1100, 880, 1920, 760], [300, 1080, 700, 760, 1200, 700, 1920, 300]];
  window.SCENES.push({
    id: "s01", chapter: "01 · Banking Network", html,
    setup(el) {
      const svg = el.querySelector(".traces");
      svg.innerHTML = TR.map(([a, b, c, d, e, f, g, h]) => `<path d="M${a} ${b} C ${c} ${d}, ${e} ${f}, ${g} ${h}" fill="none" stroke="#5CC8FF" stroke-opacity=".55" stroke-width="2.2" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`).join("") +
        TR.map(() => [0, 1, 2].map(() => `<circle r="4.5" fill="#bff0ff"/>`).join("")).join("");
      this.paths = [...svg.querySelectorAll("path")]; this.dots = [...svg.querySelectorAll("circle")];
      const pk = el.querySelector(".pk");
      pk.innerHTML = edges.map(() => `<circle r="5" fill="#5CC8FF"/><circle r="5" fill="#5CC8FF"/>`).join("");
      this.pk = [...pk.children]; this.intr = el.querySelector(".intruder"); this.ring = el.querySelector(".ring");
    },
    fx(t, el, A) {
      this.paths.forEach((p, i) => { p.style.strokeDashoffset = 1 - A.ease((t - 0.6 - i * 0.5) / 2.2); });
      this.dots.forEach((d, j) => {
        const p = this.paths[Math.floor(j / 3)], L = p.getTotalLength(), u = ((t * 0.09 + (j % 3) / 3 + j * .07) % 1);
        const pt = p.getPointAtLength(u * L); d.setAttribute("cx", pt.x); d.setAttribute("cy", pt.y); d.setAttribute("opacity", A.clamp((t - 2) / 1));
      });
      this.pk.forEach((c, j) => {
        const [a, b] = edges[j >> 1], u = ((t * 0.22 + (j % 2) * .5 + A.hash(j, 9)) % 1), rev = j % 2;
        const [x1, y1] = NODES[rev ? b : a], [x2, y2] = NODES[rev ? a : b];
        c.setAttribute("cx", A.lerp(x1, x2, u)); c.setAttribute("cy", A.lerp(y1, y2, u)); c.setAttribute("opacity", A.clamp((t - 16) / 1));
      });
      // an unknown connection slipping in from the edge toward the Payment Gateway
      const u = A.easeIO((t - 21.7) / 4.5), x = A.lerp(1900, 1490 + 160, u), y = A.lerp(1010, 760, u);
      this.intr.setAttribute("transform", `translate(${x} ${y})`);
      const r = (t * 1.2) % 1; this.ring.setAttribute("r", 13 + r * 34); this.ring.setAttribute("opacity", 1 - r);
    },
  });
})();
