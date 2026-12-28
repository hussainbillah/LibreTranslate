// SCENE 08 — Industry Applications (03:19–03:32)
// The supplied five-panel image; a spotlight moves across each panel as it is named.
(function () {
  const PAN = [[0, 393, "Telecom", 202.3], [393, 770, "Healthcare", 204.2], [770, 1155, "E-commerce", 205.9], [1155, 1533, "Government", 207.2], [1533, 1920, "Industry", 208.2]];
  const html = `
  <div class="img" data-in="199.2" data-a="fade"><div class="kbw" data-kb="1.0 1.035 0 0 0 0" data-in="199.2" data-out="212.2" style="position:absolute;inset:0">
    <img src="../assets/img/industries.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
    ${PAN.map(([a, b]) => `<div class="dim" style="left:${a}px;width:${b - a}px"></div>`).join("")}</div></div>
  <div class="scrim" style="background:linear-gradient(180deg,rgba(8,12,31,.8) 0%,rgba(8,12,31,0) 28%),linear-gradient(0deg,rgba(8,12,31,.85) 0%,rgba(8,12,31,0) 26%)"></div>
  <div class="hl" data-in="199.4" style="top:120px">Beyond <b>Banking</b></div>
  ${PAN.map(([a, b, l, tin]) => `<div class="ind" data-in="${tin}" style="left:${a}px;width:${b - a}px">${l}</div>`).join("")}`;
  window.SCENES.push({
    id: "s08", chapter: "08 · Industries", html,
    setup(el) { this.d = [...el.querySelectorAll(".dim")]; },
    fx(t, el, A) {
      let act = -1; PAN.forEach((p, i) => { if (t >= p[3] - .1) act = i; });
      const fadeAll = A.clamp((t - 209.6) / .8);
      this.d.forEach((d, i) => (d.style.opacity = act < 0 ? 0 : (i === act ? 0 : .6 * (1 - fadeAll))));
    },
  });
})();
