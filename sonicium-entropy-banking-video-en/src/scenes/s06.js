// Scene 06 — Security benefits, stated with care: a new entropy source inside
// the bank's existing architecture; real security still depends on the
// bank's integration, algorithms, key management, validation and policy.
(function () {
  const I = window.ICON;
  const DEPS = [["algo", "Correct integration"], ["shield", "Approved cryptographic algorithms"], ["key", "Key management"], ["check", "System validation"], ["policy", "The institution's own security policies"]];
  window.SCENE_DEFS.s06 = {
    html: `
      <div class="cols">
        <div class="col">
          <div class="stack" data-in="0.3">
            <div class="layer">${I("bank")}<span>Banking applications &amp; services</span></div>
            <div class="layer">${I("code")}<span class="en">Cryptographic Library · DRBG</span></div>
            <div class="layer">${I("hsm")}<span class="en">KMS · HSM</span></div>
            <div class="layer base"><span>Entropy sources</span><div class="srcs"><em>Existing sources</em><em class="new" id="s06-new">+ Quantum-sourced</em></div></div>
          </div>
          <div class="note" data-in="1.2">The bank's architecture stays the same — one new entropy source is added</div>
        </div>
        <div class="col">
          <div class="h2" data-in="0.6"><b>Quantum-sourced randomness</b> in your existing cryptographic architecture</div>
          <div class="deps" data-in="c1">
            <div class="dephead">Real security depends on:</div>
            ${DEPS.map(([ic, t], i) => `<div class="dep" data-in="c1+${(1.2 + i * 1.6).toFixed(1)}">${I(ic)}<span>${t}</span></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="message s06-msg" data-in="c2">Your infrastructure · your control · <b>a new entropy source</b></div>`,
    setup(api, sc, el) { this.nw = el.querySelector("#s06-new"); },
    fx(local) { this.nw.style.boxShadow = `0 0 ${(18 + 14 * Math.sin(local * 2.2)).toFixed(0)}px rgba(34,211,238,0.55)`; },
  };
})();
