// Line icons shared by the scene modules (48×48 grid, currentColor).
window.ICON = (function () {
  const P = {
    bank: '<path d="M6 18 24 7l18 11"/><path d="M8 18h32M10 22v14M18 22v14M30 22v14M38 22v14M6 40h36"/>',
    lock: '<rect x="10" y="21" width="28" height="20" rx="4"/><path d="M16 21v-6a8 8 0 0 1 16 0v6"/><circle cx="24" cy="31" r="2.6"/>',
    key: '<circle cx="15" cy="24" r="8"/><path d="M23 24h20M37 24v7M43 24v5"/>',
    shield: '<path d="M24 5 40 11v12c0 10-7 16-16 20C15 39 8 33 8 23V11Z"/><path d="m17 24 5 5 9-10"/>',
    cert: '<rect x="6" y="8" width="36" height="26" rx="3"/><path d="M12 16h16M12 22h12"/><circle cx="34" cy="28" r="5"/><path d="m31 32-2 9 5-3 5 3-2-9"/>',
    phone: '<rect x="14" y="4" width="20" height="40" rx="4"/><path d="M21 38h6"/><path d="M19 16h10M19 22h10"/>',
    globe: '<circle cx="24" cy="24" r="17"/><path d="M7 24h34M24 7c6 6 6 28 0 34M24 7c-6 6-6 28 0 34"/>',
    card: '<rect x="5" y="11" width="38" height="26" rx="4"/><path d="M5 19h38M11 30h10"/>',
    tunnel: '<path d="M6 30c0-10 8-18 18-18s18 8 18 18"/><path d="M13 30c0-6 5-11 11-11s11 5 11 11"/><path d="M4 30h40"/><circle cx="24" cy="26" r="2.5"/>',
    db: '<ellipse cx="24" cy="10" rx="15" ry="5"/><path d="M9 10v28c0 3 7 5 15 5s15-2 15-5V10"/><path d="M9 19c0 3 7 5 15 5s15-2 15-5M9 28c0 3 7 5 15 5s15-2 15-5"/>',
    chip: '<rect x="13" y="13" width="22" height="22" rx="3"/><rect x="19" y="19" width="10" height="10" rx="1"/><path d="M18 6v7M24 6v7M30 6v7M18 35v7M24 35v7M30 35v7M6 18h7M6 24h7M6 30h7M35 18h7M35 24h7M35 30h7"/>',
    server: '<rect x="9" y="6" width="30" height="11" rx="2"/><rect x="9" y="19" width="30" height="11" rx="2"/><rect x="9" y="32" width="30" height="11" rx="2"/><path d="M15 11.5h3M15 24.5h3M15 37.5h3"/>',
    hsm: '<rect x="6" y="12" width="36" height="24" rx="3"/><path d="M12 30h6M22 30h4"/><rect x="28" y="17" width="9" height="9" rx="2"/><path d="M12 18h10M12 23h10"/>',
    browser: '<rect x="5" y="9" width="38" height="30" rx="3"/><path d="M5 16h38"/><circle cx="10" cy="12.5" r="1"/><circle cx="14" cy="12.5" r="1"/>',
    check: '<circle cx="24" cy="24" r="18"/><path d="m16 24 6 6 11-12"/>',
    dice: '<rect x="8" y="8" width="32" height="32" rx="6"/><circle cx="17" cy="17" r="2.5"/><circle cx="31" cy="31" r="2.5"/><circle cx="24" cy="24" r="2.5"/><circle cx="31" cy="17" r="2.5"/><circle cx="17" cy="31" r="2.5"/>',
    code: '<path d="M17 14 7 24l10 10M31 14l10 10-10 10M27 10l-6 28"/>',
    policy: '<rect x="10" y="5" width="28" height="38" rx="3"/><path d="M16 14h16M16 21h16M16 28h10"/><path d="m27 34 3 3 6-6"/>',
    algo: '<path d="M8 12h12v10H8zM28 26h12v10H28zM20 17h8v14"/>',
  };
  return (name, cls = "") => `<svg class="ic ${cls}" viewBox="0 0 48 48" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round">${P[name] ?? ""}</svg>`;
})();
