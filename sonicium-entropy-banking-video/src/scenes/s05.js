// Scene 05 — How API integration works. The bank's boundary holds its secure
// backend (where the API key lives), validation, its approved crypto library /
// DRBG / KMS / HSM and its existing security infrastructure. Sonicium Entropy
// sits outside and only answers requests with entropy. Request and response
// are two separate animated flows. No real key is ever shown.
(function () {
  const I = window.ICON;
  // geometry in stage pixels (the scene's SVG overlay uses the same space)
  const B = { backend: [160, 210, 560, 120], valid: [160, 400, 560, 110], crypto: [160, 560, 560, 120], infra: [160, 730, 560, 110] };
  const API = [1330, 250, 470, 160];
  window.SCENE_DEFS.s05 = {
    html: `
      <div class="s05-bank" data-in="0.2" data-still>
        <div class="s05-banktitle"><span class="en">BANK / FINANCIAL INSTITUTION</span><b>ব্যাংকের নিজস্ব নিয়ন্ত্রণ</b></div>
      </div>
      <div class="s05-box" style="left:${B.backend[0]}px;top:${B.backend[1]}px;width:${B.backend[2]}px;height:${B.backend[3]}px" data-in="0.6">${I("server")}<div><b>ব্যাংকের Secure Backend</b><small class="en">Bank-side server · data center</small></div></div>
      <div class="s05-keytag" data-in="c2">${I("key")}<span><b class="en">API Key</b> — শুধু Secure Backend-এ সংরক্ষিত</span></div>
      <div class="s05-box" style="left:${B.valid[0]}px;top:${B.valid[1]}px;width:${B.valid[2]}px;height:${B.valid[3]}px" data-in="c3+1.2">${I("check")}<div><b>যাচাই ও প্রসেসিং</b><small class="en">Bank-side validation &amp; processing</small></div></div>
      <div class="s05-box" style="left:${B.crypto[0]}px;top:${B.crypto[1]}px;width:${B.crypto[2]}px;height:${B.crypto[3]}px" data-in="c4+1.0">${I("hsm")}<div><b class="en">Approved Crypto Library · DRBG · KMS · HSM</b><small>ব্যাংকের অনুমোদিত ব্যবস্থা</small></div></div>
      <div class="s05-box" style="left:${B.infra[0]}px;top:${B.infra[1]}px;width:${B.infra[2]}px;height:${B.infra[3]}px" data-in="c4+2.6">${I("shield")}<div><b>ব্যাংকের বিদ্যমান নিরাপত্তা অবকাঠামো</b><small class="en">Existing security infrastructure</small></div></div>
      <div class="s05-never" data-in="c2+1.2">
        <small>API Key কখনো নয়:</small>
        <span>${I("browser")}<i class="en">Browser</i></span><span>${I("phone")}<i class="en">Mobile App</i></span><span>${I("globe")}<i class="en">Public Frontend</i></span>
      </div>
      <div class="s05-api" style="left:${API[0]}px;top:${API[1]}px;width:${API[2]}px;height:${API[3]}px" data-in="0.6">${I("chip")}<div><b class="en">SONICIUM ENTROPY API</b><small class="en">Quantum-sourced entropy</small></div></div>
      <svg class="s05-wires" viewBox="0 0 1920 1080"></svg>
      <div class="s05-reqlabel" data-in="c1+0.4"><b>HTTPS রিকোয়েস্ট + API Key</b><code class="en">GET /v1/random<br>Authorization: Bearer ‹API Key›</code></div>
      <div class="s05-reslabel" data-in="c3+0.4"><b class="en">API Response</b><code class="en">Quantum-sourced entropy (JSON)</code></div>
      <div class="s05-msgs">
        <div class="message sm" data-in="c5">Sonicium Entropy সরবরাহ করে <b>শুধু Entropy API Response</b></div>
        <div class="message sm" data-in="c6">আপনার Encryption Key এবং Key Management থাকবে <b>আপনার নিজস্ব নিয়ন্ত্রণে</b></div>
        <div class="ctrl" data-in="c6+2.5">${I("lock")}<span class="en">Encryption Key · Decryption Key · HSM · KMS · Key Management Process</span></div>
      </div>`,
    setup(api, sc, el) {
      const { svgEl } = api;
      const s = el.querySelector(".s05-wires");
      const bx = (b) => ({ l: b[0], t: b[1], r: b[0] + b[2], b: b[1] + b[3], cx: b[0] + b[2] / 2, cy: b[1] + b[3] / 2 });
      const be = bx(B.backend), va = bx(B.valid), cr = bx(B.crypto), inf = bx(B.infra), ap = bx(API);
      const path = (d, color, dash) => { const p = svgEl("path", { d, fill: "none", stroke: color, "stroke-width": 4, "stroke-dasharray": dash ?? "none", "stroke-linecap": "round" }, s); return { p, len: p.getTotalLength() }; };
      this.req = path(`M${be.r},${be.cy - 20} C${be.r + 260},${be.cy - 20} ${ap.l - 260},${ap.cy - 30} ${ap.l},${ap.cy - 30}`, "#22d3ee");
      this.res = path(`M${ap.l},${ap.cy + 40} C${ap.l - 300},${ap.cy + 60} ${va.r + 300},${va.cy} ${va.r},${va.cy}`, "#f5f9ff");
      this.chain = [path(`M${va.cx},${va.b} L${va.cx},${cr.t}`, "#93c5fd"), path(`M${cr.cx},${cr.b} L${cr.cx},${inf.t}`, "#93c5fd")];
      this.reqHead = svgEl("polygon", { points: "0,-11 20,0 0,11", fill: "#22d3ee" }, s);
      this.resHead = svgEl("polygon", { points: "0,-11 20,0 0,11", fill: "#f5f9ff" }, s);
      this.reqPk = [0, 1, 2].map(() => svgEl("circle", { r: 8, fill: "#22d3ee" }, s));
      this.resPk = [0, 1, 2].map(() => svgEl("rect", { width: 18, height: 12, rx: 3, fill: "#f5f9ff" }, s));
      this.chainPk = this.chain.map(() => svgEl("circle", { r: 7, fill: "#93c5fd" }, s));
      this.bank = el.querySelector(".s05-bank");
    },
    fx(local, sc, api) {
      const { cueT, clamp, easeInOut } = api;
      const draw = (w, head, t0, d) => {
        const g = easeInOut((local - t0) / d);
        w.p.setAttribute("stroke-dasharray", `${w.len}`); w.p.setAttribute("stroke-dashoffset", (w.len * (1 - g)).toFixed(1));
        if (head) { const L = Math.max(1, w.len * g), pt = w.p.getPointAtLength(L), pr = w.p.getPointAtLength(Math.max(0, L - 2)); head.setAttribute("transform", `translate(${pt.x.toFixed(1)},${pt.y.toFixed(1)}) rotate(${(Math.atan2(pt.y - pr.y, pt.x - pr.x) * 180 / Math.PI).toFixed(1)})`); head.setAttribute("opacity", g > 0.02 ? 1 : 0); }
        return g;
      };
      const gq = draw(this.req, this.reqHead, cueT(sc, 1) + 0.3, 1.6);
      const gr = draw(this.res, this.resHead, cueT(sc, 3) + 0.3, 1.6);
      const gc = this.chain.map((w, i) => draw(w, null, cueT(sc, 4) + 1.0 + i * 1.6, 0.8));
      const flow = (w, pks, ok, speed, off, rect) => pks.forEach((pk, i) => {
        const ph = (local * speed + i / pks.length + off) % 1, pt = w.p.getPointAtLength(w.len * ph);
        if (rect) { pk.setAttribute("x", (pt.x - 9).toFixed(1)); pk.setAttribute("y", (pt.y - 6).toFixed(1)); } else { pk.setAttribute("cx", pt.x.toFixed(1)); pk.setAttribute("cy", pt.y.toFixed(1)); }
        pk.setAttribute("opacity", ok ? (Math.sin(ph * Math.PI) * 0.95).toFixed(2) : 0);
      });
      flow(this.req, this.reqPk, gq >= 1, 0.35, 0, false);
      flow(this.res, this.resPk, gr >= 1, 0.35, 0.5, true);
      this.chainPk.forEach((pk, i) => { const w = this.chain[i], ph = (local * 0.6 + i * 0.3) % 1, pt = w.p.getPointAtLength(w.len * ph); pk.setAttribute("cx", pt.x); pk.setAttribute("cy", pt.y); pk.setAttribute("opacity", gc[i] >= 1 ? Math.sin(ph * Math.PI).toFixed(2) : 0); });
      const glow = clamp((local - cueT(sc, 6)) / 0.8);
      this.bank.style.boxShadow = `0 0 ${(20 + 60 * glow).toFixed(0)}px rgba(34,211,238,${(0.12 + 0.35 * glow).toFixed(2)}), inset 0 0 ${(40 * glow).toFixed(0)}px rgba(34,211,238,${(0.12 * glow).toFixed(2)})`;
      this.bank.style.borderColor = `rgba(34,211,238,${(0.35 + 0.55 * glow).toFixed(2)})`;
    },
  };
})();
