// Scene 06 — Security benefits, stated with care: a new entropy source inside
// the bank's existing architecture; real security still depends on the
// bank's integration, algorithms, key management, validation and policy.
(function () {
  const I = window.ICON;
  const DEPS = [["algo", "সঠিক ইন্টিগ্রেশন"], ["shield", "অনুমোদিত ক্রিপ্টোগ্রাফিক অ্যালগরিদম"], ["key", "কী ব্যবস্থাপনা"], ["check", "সিস্টেম ভ্যালিডেশন"], ["policy", "প্রতিষ্ঠানের নিজস্ব নিরাপত্তানীতি"]];
  window.SCENE_DEFS.s06 = {
    html: `
      <div class="cols">
        <div class="col">
          <div class="stack" data-in="0.3">
            <div class="layer">${I("bank")}<span>ব্যাংকিং অ্যাপ্লিকেশন ও সেবা</span></div>
            <div class="layer">${I("code")}<span class="en">Cryptographic Library · DRBG</span></div>
            <div class="layer">${I("hsm")}<span class="en">KMS · HSM</span></div>
            <div class="layer base"><span>Entropy উৎস</span><div class="srcs"><em>বিদ্যমান উৎস</em><em class="new" id="s06-new">+ Quantum-sourced</em></div></div>
          </div>
          <div class="note" data-in="1.2">ব্যাংকের বিদ্যমান স্থাপত্য অপরিবর্তিত — নতুন একটি Entropy উৎস যুক্ত</div>
        </div>
        <div class="col">
          <div class="h2" data-in="0.6">বিদ্যমান <span class="en">Cryptographic Architecture</span>-এ <b>Quantum-sourced Randomness</b></div>
          <div class="deps" data-in="c1">
            <div class="dephead">প্রকৃত নিরাপত্তা নির্ভর করে:</div>
            ${DEPS.map(([ic, t], i) => `<div class="dep" data-in="c1+${(1.2 + i * 1.6).toFixed(1)}">${I(ic)}<span>${t}</span></div>`).join("")}
          </div>
        </div>
      </div>
      <div class="message s06-msg" data-in="c2">আপনার অবকাঠামো · আপনার নিয়ন্ত্রণ · <b>নতুন Entropy Source</b></div>`,
    setup(api, sc, el) { this.nw = el.querySelector("#s06-new"); },
    fx(local) { this.nw.style.boxShadow = `0 0 ${(18 + 14 * Math.sin(local * 2.2)).toFixed(0)}px rgba(34,211,238,0.55)`; },
  };
})();
