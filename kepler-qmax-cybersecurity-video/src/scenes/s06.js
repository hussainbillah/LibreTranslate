// SCENE 06 — Allow, Review, Block (02:19–02:47)
// Three classification panels, each described as the narration explains it, then
// one illustrative suspicious connection flagged for review and then for blocking
// consideration. The final action stays with the security team.
(function () {
  const P = [["allow", "ALLOW", "Connection suitable for approval", "✓", 140.6, 144.4], ["review", "REVIEW", "Requires further verification", "?", 141.6, 147.4], ["block", "BLOCK", "Flagged for blocking under security policy", "⦸", 142.6, 151.3]];
  const html = `
  <div class="hl" data-in="139.7" style="top:130px">Three Clear <b>Results</b></div>
  ${P.map(([k, l, d, ic, a, b], i) => `<div class="cpanel ${k}" style="left:${150 + i * 560}px" data-in="${a}" data-a="up"><div class="ic">${ic}</div><h3>${l}</h3><p data-in="${b}" data-a="fade">${d}</p></div>`).join("")}
  <div class="conn glass" data-in="154.2" data-a="up"><span class="kicker" style="font-size:14px">Illustrative connection</span><div class="mono">198.51.100.34 → 10.0.4.12 : 3389</div><div class="why">Repeated failed authentication</div><div class="st"></div></div>
  <div class="token"></div>
  <div class="ctl" data-in="157.3" data-a="up">Your security team reviews the result and takes action</div>`;
  window.SCENES.push({
    id: "s06", chapter: "06 · Classification", html,
    setup(el) { this.p = [...el.querySelectorAll(".cpanel")]; this.tok = el.querySelector(".token"); this.st = el.querySelector(".st"); },
    fx(t, el, A) {
      let act = -1;
      if (t >= 144.4 && t < 154) act = t < 147.4 ? 0 : t < 151.3 ? 1 : 2;
      if (t >= 155.4) act = t < 160.4 ? 1 : 2;
      this.p.forEach((p, i) => p.classList.toggle("on", i === act));
      // token: from the connection card to REVIEW, then to BLOCK
      const sx = 960, sy = 790, rx = 150 + 560 + 260, bx = 150 + 1120 + 260, py = 670;
      const u1 = A.easeIO((t - 154.8) / 1.0), u2 = A.easeIO((t - 160.2) / 1.0);
      const x = u2 > 0 ? A.lerp(rx, bx, u2) : A.lerp(sx, rx, u1), y = u2 > 0 ? py : A.lerp(sy, py, u1);
      this.tok.style.transform = `translate(${x - 14}px, ${y - 14}px)`;
      this.tok.style.opacity = t > 154.7 && t < 166.5 ? 1 : 0;
      this.tok.style.background = t > 160.2 ? "#C8232C" : "#D9A726";
      const s = t > 161.2 ? "Marked for blocking consideration" : t > 155.8 ? "Flagged for review" : "";
      if (this.st.textContent !== s) this.st.textContent = s;
      this.st.style.color = t > 161.2 ? "#F87171" : "#F2C94C";
    },
  });
})();
