// SCENE 09 — Enterprise API Integration (03:32–03:55)
// Existing infrastructure -> API request -> Kepler Q-Max endpoint (classically
// deployed model) -> classification result -> security team. Request is illustrative
// and uses the placeholder YOUR_API_KEY.
(function () {
  const html = `
  <div class="hl" data-in="213.5" data-out="230.2" style="top:120px">Simple API <b>Integration</b></div>
  <div class="hl" data-in="230.4" style="top:120px">You Stay in <b>Control</b></div>
  <div class="apic glass" style="left:96px" data-in="216.5" data-a="left"><h5>Your Existing Infrastructure</h5>
    <div class="it"><i>▤</i>Log collector</div><div class="it"><i>⛨</i>Firewall &amp; gateways</div><div class="it"><i>▦</i>Servers &amp; applications</div></div>
  <div class="apic glass mid" style="left:760px" data-in="217.4" data-a="scale"><div class="kicker" style="font-size:15px">Endpoint</div><h5 style="font-size:34px;margin-top:12px">Kepler Q-Max API</h5><p>Trained model on classical infrastructure</p></div>
  <div class="apic glass" style="left:1424px" data-in="227.8" data-a="right"><h5>Your Security Team</h5>
    <div class="face"><img src="../assets/img/security-analyst.webp"></div><p>Next step decided by your organisation's security policy</p></div>
  <div class="line l1" data-in="219.8" data-a="fade"><span>Send network logs</span></div>
  <div class="line l2" data-in="222.4" data-a="fade"><span>Receive analysis results</span></div>
  <div class="line l3" data-in="227.8" data-a="fade"><span>Allow · Review · Block</span></div>
  <div class="code glass mono" data-in="220.4" data-a="up">
<span class="c">// Illustrative request</span>
<b>POST</b> Kepler Q-Max API
Authorization: Bearer <em>YOUR_API_KEY</em>
{ "connections": [ … ] }
<span class="r">← { "result": "REVIEW" }</span></div>
  <div class="pk q1"></div><div class="pk q2"></div>`;
  window.SCENES.push({
    id: "s09", chapter: "09 · API Integration", html,
    setup(el) { this.q = [...el.querySelectorAll(".pk")]; },
    fx(t, el, A) {
      const u = (t * .8) % 1, v = (t * .8 + .5) % 1;
      this.q[0].style.left = `${A.lerp(520, 760, u)}px`; this.q[0].style.top = "392px"; this.q[0].style.opacity = t > 220.2 ? Math.sin(Math.PI * u) : 0;
      this.q[1].style.left = `${A.lerp(760, 520, v)}px`; this.q[1].style.top = "482px"; this.q[1].style.opacity = t > 222.8 ? Math.sin(Math.PI * v) : 0;
      this.q[1].style.background = "#D9A726";
    },
  });
})();
