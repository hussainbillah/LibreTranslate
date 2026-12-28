// Scene 04 — Banking integration use cases. Each system lights up on its
// sentence. Integration is drawn through the bank's own integration layer,
// never as a drop-in for every system.
(function () {
  const I = window.ICON;
  const CARDS = [
    { ic: "hsm", bn: "HSM & Key Management System", en: "Hardware Security Module · KMS", d: "Entropy for cryptographic key generation", on: [1, 3] },
    { ic: "cert", bn: "PKI & Digital Certificates", en: "Public Key Infrastructure", d: "Key generation and certificate management", on: [3, 5] },
    { ic: "phone", bn: "Internet & Mobile Banking", en: "Auth token · Session challenge", d: "Authentication tokens and session challenges", on: [5, 7] },
    { ic: "card", bn: "Payment Gateway", en: "Digital payment systems", d: "Cryptography in digital payment processing", on: [5, 7] },
    { ic: "tunnel", bn: "VPN & TLS", en: "Encrypted channels", d: "Secure network tunnels and encrypted communication", on: [7, 8] },
    { ic: "db", bn: "Database Encryption", en: "Encrypted data at rest", d: "Encrypted data blocks and secure databases", on: [7, 8] },
  ];
  window.SCENE_DEFS.s04 = {
    html: `
      <div class="s04-head" data-in="0.2">
        <div class="h2">Where can banks use <b>Sonicium Entropy</b>?</div>
      </div>
      <div class="s04-strip" data-in="0.8">
        <span class="node api en">${I("chip")}Sonicium Entropy API</span>
        <svg class="link" viewBox="0 0 220 40"><line x1="0" y1="20" x2="220" y2="20"/><circle class="pk" r="6" cy="20"/></svg>
        <span class="node bank">${I("server")}<span>Bank's integration layer<small class="en">Secure backend · Crypto library · KMS / HSM</small></span></span>
        <svg class="link" viewBox="0 0 220 40"><line x1="0" y1="20" x2="220" y2="20"/><circle class="pk" r="6" cy="20"/></svg>
        <span class="node use">Use cases</span>
      </div>
      <div class="s04-grid" data-in="1.4">
        ${CARDS.map((c, i) => `<div class="ucard" data-i="${i}">${I(c.ic)}<div><b>${c.bn}</b><em class="en">${c.en}</em><small>${c.d}</small></div></div>`).join("")}
      </div>
      <div class="message s04-msg" data-in="c8">Existing security infrastructure stays in place — a new entropy source <b>through appropriate integration</b></div>`,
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
