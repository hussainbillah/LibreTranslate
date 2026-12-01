// Scene 04 — Banking integration use cases. Each system lights up on its
// sentence. Integration is drawn through the bank's own integration layer,
// never as a drop-in for every system.
(function () {
  const I = window.ICON;
  const CARDS = [
    { ic: "hsm", bn: "HSM ও Key Management System", en: "Hardware Security Module · KMS", d: "ক্রিপ্টোগ্রাফিক কী তৈরির প্রক্রিয়ায় Entropy", on: [1, 3] },
    { ic: "cert", bn: "PKI ও ডিজিটাল সার্টিফিকেট", en: "Public Key Infrastructure", d: "কী জেনারেশন ও সার্টিফিকেট ব্যবস্থাপনা", on: [3, 5] },
    { ic: "phone", bn: "ইন্টারনেট ও মোবাইল ব্যাংকিং", en: "Auth token · Session challenge", d: "অথেনটিকেশন টোকেন, সেশন চ্যালেঞ্জ", on: [5, 7] },
    { ic: "card", bn: "পেমেন্ট গেটওয়ে", en: "Digital payment systems", d: "ডিজিটাল পেমেন্ট প্রক্রিয়ায় ক্রিপ্টোগ্রাফি", on: [5, 7] },
    { ic: "tunnel", bn: "VPN ও TLS", en: "Encrypted channels", d: "নিরাপদ নেটওয়ার্ক টানেল ও এনক্রিপ্টেড যোগাযোগ", on: [7, 8] },
    { ic: "db", bn: "ডাটাবেজ এনক্রিপশন", en: "Database encryption", d: "এনক্রিপ্টেড ডেটা ব্লক ও নিরাপদ ডাটাবেজ", on: [7, 8] },
  ];
  window.SCENE_DEFS.s04 = {
    html: `
      <div class="s04-head" data-in="0.2">
        <div class="h2">ব্যাংকের কোন কোন সিস্টেমে <b>Sonicium Entropy</b> ব্যবহার করা সম্ভব?</div>
      </div>
      <div class="s04-strip" data-in="0.8">
        <span class="node api en">${I("chip")}Sonicium Entropy API</span>
        <svg class="link" viewBox="0 0 220 40"><line x1="0" y1="20" x2="220" y2="20"/><circle class="pk" r="6" cy="20"/></svg>
        <span class="node bank">${I("server")}<span>ব্যাংকের Integration Layer<small class="en">Secure backend · Crypto library · KMS / HSM</small></span></span>
        <svg class="link" viewBox="0 0 220 40"><line x1="0" y1="20" x2="220" y2="20"/><circle class="pk" r="6" cy="20"/></svg>
        <span class="node use">ব্যবহারের ক্ষেত্র</span>
      </div>
      <div class="s04-grid" data-in="1.4">
        ${CARDS.map((c, i) => `<div class="ucard" data-i="${i}">${I(c.ic)}<div><b>${c.bn}</b><em class="en">${c.en}</em><small>${c.d}</small></div></div>`).join("")}
      </div>
      <div class="message s04-msg" data-in="c8">বিদ্যমান নিরাপত্তা অবকাঠামো বহাল রেখে — <b>উপযুক্ত ইন্টিগ্রেশনের মাধ্যমে</b> নতুন Entropy উৎস</div>`,
    setup(api, sc, el) {
      this.cards = [...el.querySelectorAll(".ucard")];
      this.pk = [...el.querySelectorAll(".s04-strip .pk")];
    },
    fx(local, sc, api) {
      const { cueT } = api;
      const c8 = cueT(sc, 8);
      this.cards.forEach((card, i) => {
        const [a, b] = CARDS[i].on;
        const active = local >= cueT(sc, a) - 0.2 && local < (b < 9 ? cueT(sc, b) - 0.2 : 1e9);
        card.classList.toggle("on", active);
        card.classList.toggle("done", !active && local >= cueT(sc, a));
        card.classList.toggle("all", local >= c8);
      });
      this.pk.forEach((p, i) => p.setAttribute("cx", (((local * 90 + i * 110) % 220)).toFixed(1)));
    },
  };
})();
