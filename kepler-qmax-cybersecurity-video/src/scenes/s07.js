// SCENE 07 — Banking Security Applications (02:47–03:19)
// Supplied analyst image with a tracked highlight on the alert on screen, the
// monitoring themes from the narration, then the early-detection message.
(function () {
  const html = `
  <div class="img" data-in="167.2" data-out="188.4" data-a="fade"><div class="kbw" data-in="167.2" data-out="188.4" data-kb="1.0 1.12 0 -3 0 1.5" style="position:absolute;inset:0;transform-origin:50% 40%">
    <img src="../assets/img/security-analyst.webp" style="position:absolute;inset:0;width:100%;height:100%;object-fit:cover">
    <div class="hilite" data-in="169.6" data-a="fade" style="left:772px;top:286px;width:354px;height:280px"></div></div></div>
  <div class="scrim" data-in="167.2" data-out="188.4" data-a="fade" style="background:linear-gradient(0deg,rgba(8,12,31,.9) 0%,rgba(8,12,31,0) 34%),linear-gradient(180deg,rgba(8,12,31,.75) 0%,rgba(8,12,31,0) 26%)"></div>
  <div class="hl left" data-in="167.5" data-out="188.2" style="top:130px;font-size:56px"><b>Banking</b> Security</div>
  <div style="position:absolute;left:96px;right:96px;top:900px;display:flex;gap:24px">
    <div class="tag" style="position:relative" data-in="172.5" data-out="188.2"><span class="dot"></span>Authentication Monitoring</div>
    <div class="tag" style="position:relative" data-in="175.1" data-out="188.2"><span class="dot"></span>Network Anomaly Analysis</div>
    <div class="tag" style="position:relative;border-color:#D9A726" data-in="182.9" data-out="188.2"><span class="dot" style="background:#D9A726;box-shadow:0 0 14px #D9A726"></span>Security Team Control</div>
  </div>
  <div class="img" data-in="188.4" data-a="fade"><img src="../assets/img/bank-lobby.webp" data-in="188.4" data-out="199.2" data-kb="1.12 1.04 -2 0 0 0" style="opacity:.35"></div>
  <div class="scrim all" data-in="188.4" data-a="fade" style="background:rgba(8,12,31,.5)"></div>
  <div class="hl" data-in="188.6" style="top:330px;font-size:70px"><b>Early</b> Signal Detection</div>
  <div class="sub" data-in="189.8" style="position:absolute;left:0;right:0;top:470px;text-align:center;font-size:36px;color:#dbe8ff">Responding after an attack is not enough.</div>
  <div class="sub" data-in="194.0" style="position:absolute;left:0;right:0;top:530px;text-align:center;font-size:36px;color:#5CC8FF;font-weight:600">Identifying potential risk signals early matters.</div>`;
  window.SCENES.push({
    id: "s07", chapter: "07 · Banking Security", html,
    setup(el) { this.h = el.querySelector(".hilite"); },
    fx(t) { this.h.style.boxShadow = `0 0 0 3px #D9A726, 0 0 ${20 + 18 * Math.abs(Math.sin(t * 2.2))}px rgba(217,167,38,.75)`; },
  });
})();
