// Scene 02 — Why randomness matters (random stream → cryptographic key;
// software-based RNG alongside quantum-sourced randomness).
(function () {
  const I = window.ICON;
  window.SCENE_DEFS.s02 = {
    html: `
      <div class="s02-q" data-in="0.2">
        <div class="eyebrow">Randomness · Entropy</div>
        <div class="h2">আপনার ক্রিপ্টোগ্রাফিক সিস্টেমে র‍্যান্ডম নম্বরের <b>উৎস কতটা নির্ভরযোগ্য?</b></div>
      </div>
      <div class="s02-keygen" data-in="0.8">
        <div class="stream" id="s02-stream"></div>
        <div class="arrow"></div>
        <div class="keybox">${I("key")}<b class="en">Cryptographic Key</b><small id="s02-keyhex" class="en mono"></small></div>
      </div>
      <div class="message s02-msg" data-in="c0+3.2" data-out="c1-0.2">শক্তিশালী ক্রিপ্টোগ্রাফির জন্য প্রয়োজন <b>নির্ভরযোগ্য Randomness</b></div>
      <div class="s02-sources" data-in="c1">
        <div class="src card">${I("code")}<b>প্রচলিত সফটওয়্যারভিত্তিক<br>র‍্যান্ডম নম্বর জেনারেশন</b><small class="en">Software RNG / DRBG</small></div>
        <div class="plus">+</div>
        <div class="src card q">${I("chip")}<b>কোয়ান্টাম প্রযুক্তিনির্ভর<br>র‍্যান্ডমনেস</b><small class="en">Quantum-sourced entropy</small></div>
      </div>`,
    setup(api, sc, el) {
      const st = el.querySelector("#s02-stream");
      this.cols = Array.from({ length: 9 }, () => { const d = document.createElement("div"); d.className = "scol en mono"; st.appendChild(d); return d; });
      this.keyhex = el.querySelector("#s02-keyhex");
    },
    fx(local, sc, api) {
      const { hash } = api;
      const hex = "0123456789abcdef";
      const tick = Math.floor(local * 8);
      this.cols.forEach((c, i) => {
        let s = "";
        for (let r = 0; r < 7; r++) s += (hash(i * 31 + r, tick + i) < 0.5 ? "0" : "1") + (r < 6 ? "\n" : "");
        c.textContent = s;
      });
      let k = "";
      const kt = Math.floor(local * 2);
      for (let i = 0; i < 32; i++) k += hex[Math.floor(hash(i, kt) * 16)];
      this.keyhex.textContent = k.slice(0, 16) + "\n" + k.slice(16);
    },
  };
})();
