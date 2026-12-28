// Deterministic frame engine: window.renderAt(t) draws the frame at time t
// (seconds on the narration timeline). Nothing reads the wall clock.
//
// Scene modules push {id, chapter, html, setup?(el, api), fx?(t, el, api), mark?}
// onto window.SCENES in order; bounds come from src/timing.js (snapped to the SRT).
// Markup attributes:
//   data-in="41.9"  data-out="56"   absolute times (s) of reveal / exit
//   data-a="up|fade|left|right|scale|wipe"   entrance style (default up)
//   data-kb="s0 s1 x0 x1 y0 y1"   Ken Burns over the element's visible window
//                                 (scale, translate in % of the element)
(function () {
  const T = window.TIMING, W = 1920, H = 1080;
  const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
  const lerp = (a, b, x) => a + (b - a) * x;
  const ease = (x) => 1 - Math.pow(1 - clamp(x), 3);
  const easeIO = (x) => { x = clamp(x); return x < .5 ? 4 * x * x * x : 1 - Math.pow(-2 * x + 2, 3) / 2; };
  const hash = (a, b) => { let h = (a * 374761393 + b * 668265263) | 0; h = Math.imul(h ^ (h >>> 13), 1274126177); return ((h ^ (h >>> 16)) >>> 0) / 4294967296; };
  const prog = (t, a, d) => ease((t - a) / d);
  const api = { W, H, clamp, lerp, ease, easeIO, hash, prog };

  const stage = document.getElementById("scenes");
  const scenes = window.SCENES.map((def, i) => {
    const [start, end] = T.scenes[i];
    const el = document.createElement("section");
    el.className = "scene"; el.id = def.id; el.innerHTML = def.html;
    stage.appendChild(el);
    def.setup?.(el, api);
    const num = (v, d) => (v === undefined ? d : parseFloat(v));
    const items = [...el.querySelectorAll("[data-in],[data-out]")].map((e) => ({ e, tin: num(e.dataset.in, start), tout: num(e.dataset.out, null), a: e.dataset.a || "up" }));
    const kbs = [...el.querySelectorAll("[data-kb]")].map((e) => ({ e, k: e.dataset.kb.split(/\s+/).map(Number), tin: num(e.dataset.in, start), tout: num(e.dataset.out, end) }));
    return { def, el, start, end, items, kbs };
  });
  api.scenes = scenes;

  // background: deep-navy gradient with a faint, slowly drifting node lattice
  const cv = document.getElementById("bg"); cv.width = W; cv.height = H; const g = cv.getContext("2d");
  const DOTS = Array.from({ length: 70 }, (_, i) => ({ x: hash(i, 1) * W, y: hash(i, 2) * H, r: .6 + hash(i, 3) * 1.6, v: (hash(i, 4) - .5) * 6 }));
  function drawBg(t) {
    const gr = g.createLinearGradient(0, 0, 0, H); gr.addColorStop(0, "#080C1F"); gr.addColorStop(1, "#0F1736");
    g.fillStyle = gr; g.fillRect(0, 0, W, H);
    g.strokeStyle = "rgba(92,200,255,0.045)"; g.lineWidth = 1;
    for (let x = 0; x <= W; x += 80) { g.beginPath(); g.moveTo(x, 0); g.lineTo(x, H); g.stroke(); }
    for (let y = 0; y <= H; y += 80) { g.beginPath(); g.moveTo(0, y); g.lineTo(W, y); g.stroke(); }
    for (const d of DOTS) { g.fillStyle = `rgba(92,200,255,${.18 + .12 * Math.sin(t + d.x)})`; g.beginPath(); g.arc(((d.x + d.v * t) % W + W) % W, d.y, d.r, 0, 7); g.fill(); }
  }

  const chap = document.getElementById("chapter"), chapTxt = chap.querySelector("span"), mark = document.getElementById("mark"), fade = document.getElementById("fade");
  const XF = 0.5; // cross-dissolve between scenes
  function renderAt(t) {
    drawBg(t);
    let active = null;
    scenes.forEach((s, i) => {
      const last = i === scenes.length - 1;
      const a = Math.min(i === 0 ? 1 : ease((t - s.start) / XF), last ? 1 : 1 - easeIO((t - s.end) / XF));
      const on = t >= s.start && (last || t < s.end + XF);
      s.el.style.opacity = on ? a.toFixed(3) : 0;
      s.el.style.visibility = on && a > 0 ? "visible" : "hidden";
      if (!on || a <= 0) return;
      if (t >= s.start && t < s.end) active = s;
      for (const { e, tin, tout, a: kind } of s.items) {
        const pin = ease((t - tin) / .7), pout = tout === null ? 1 : 1 - easeIO((t - tout) / .5);
        const p = Math.min(pin, pout);
        e.style.opacity = p.toFixed(3);
        e.style.visibility = p > .001 ? "visible" : "hidden";
        const q = 1 - pin;
        if (kind === "up") e.style.translate = `0 ${(q * 26).toFixed(1)}px`;
        else if (kind === "left") e.style.translate = `${(-q * 40).toFixed(1)}px 0`;
        else if (kind === "right") e.style.translate = `${(q * 40).toFixed(1)}px 0`;
        else if (kind === "scale") e.style.scale = (0.92 + 0.08 * pin).toFixed(4);
        else if (kind === "wipe") e.style.clipPath = `inset(0 ${(q * 100).toFixed(1)}% 0 0)`;
      }
      for (const { e, k, tin, tout } of s.kbs) {
        const x = clamp((t - tin) / Math.max(.1, tout - tin));
        e.style.transform = `translate(${lerp(k[2], k[3], x).toFixed(3)}%, ${lerp(k[4], k[5], x).toFixed(3)}%) scale(${lerp(k[0], k[1], x).toFixed(4)})`;
      }
      s.def.fx?.(t, s.el, api, s);
    });
    if (active) {
      if (chapTxt.textContent !== active.def.chapter) chapTxt.textContent = active.def.chapter;
      chap.style.opacity = active.def.chapter ? 1 : 0;
      mark.style.opacity = active.def.mark === false ? 0 : .78;
    }
    fade.style.opacity = clamp((t - (T.duration - .7)) / .7).toFixed(3);
  }
  window.renderAt = renderAt;
  window.ready = document.fonts.ready.then(() => Promise.all([...document.images].map((im) => im.decode().catch(() => {})))).then(() => { renderAt(0); return true; });
  const q = new URLSearchParams(location.search);
  if (q.has("play")) { const t0 = performance.now() - 1000 * parseFloat(q.get("play") || 0); const loop = () => { renderAt(((performance.now() - t0) / 1000) % T.duration); requestAnimationFrame(loop); }; window.ready.then(loop); }
  else if (q.has("t")) window.ready.then(() => renderAt(parseFloat(q.get("t"))));
})();
