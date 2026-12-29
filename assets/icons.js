/* Власний набір лінійних іконок Академії (24×24, stroke 1.6, currentColor). */
(function () {
  var P = {
    home: '<path d="M3 11 12 4l9 7"/><path d="M5 10v10h5v-6h4v6h5V10"/>',
    search: '<circle cx="11" cy="11" r="6.5"/><path d="m16 16 4.5 4.5"/>',
    user: '<circle cx="12" cy="8" r="4"/><path d="M4 21c1.2-4 4.2-6 8-6s6.8 2 8 6"/>',
    chart: '<path d="M4 20V10M10 20V4M16 20v-7M22 20H2"/>',
    back: '<path d="M15 5 8 12l7 7"/>',
    next: '<path d="m9 5 7 7-7 7"/>',
    check: '<path d="m5 12.5 4.5 4.5L19 7"/>',
    x: '<path d="M6 6l12 12M18 6 6 18"/>',
    copy: '<rect x="8" y="8" width="12" height="12" rx="2"/><path d="M16 8V5a1 1 0 0 0-1-1H5a1 1 0 0 0-1 1v10a1 1 0 0 0 1 1h3"/>',
    play: '<circle cx="12" cy="12" r="9"/><path d="m10 8.5 5.5 3.5-5.5 3.5z"/>',
    flame: '<path d="M12 21c3.9 0 6.5-2.6 6.5-6.2 0-3.9-3-5.8-4.2-9.8-2 1.6-2.8 3.8-2.6 5.8-1.3-.6-2.2-1.9-2.4-3.3C7.300 9.300 5.5 11.800 5.5 14.800 5.5 18.400 8.100 21 12 21z"/>',
    book: '<path d="M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2z"/><path d="M4 19V5M8 7h7"/>',
    store: '<path d="M3 9 5 4h14l2 5"/><path d="M3 9h18M4 9v11h16V9M9.5 20v-6h5v6"/>',
    chat: '<path d="M4 5h13a2 2 0 0 1 2 2v7a2 2 0 0 1-2 2H10l-4.5 4v-4H4a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2z"/>',
    battery: '<rect x="2.5" y="7" width="17" height="11" rx="2"/><path d="M21.5 11v3M11.5 9l-2 3.6h3.4l-2 3.4"/>',
    sine: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M5.5 12c1.2-4 2.7-4 3.6 0s2.4 4 3.6 0 2.4-4 3.6 0 1.6 2.5 2.2 1.5"/>',
    engine: '<rect x="3.5" y="8" width="17" height="11" rx="2"/><path d="M8 8V5h8v3"/><circle cx="12" cy="13.5" r="2.6"/><path d="M6.5 19v2M17.5 19v2"/>',
    cube: '<path d="M12 3 20 7.5v9L12 21l-8-4.5v-9z"/><path d="M4 7.5 12 12l8-4.5M12 12v9"/>',
    camera: '<rect x="2.5" y="7" width="19" height="13" rx="2"/><path d="m8 7 1.6-3h4.8L16 7"/><circle cx="12" cy="13.5" r="3.6"/>',
    actioncam: '<rect x="3.5" y="6" width="17" height="12" rx="2.5"/><circle cx="14.5" cy="12" r="3.2"/><path d="M6.5 9h3"/>',
    drone: '<rect x="9" y="9" width="6" height="6" rx="1.5"/><path d="M7 7l2 2M17 7l-2 2M7 17l2-2M17 17l-2-2"/><circle cx="5.5" cy="5.5" r="2.5"/><circle cx="18.5" cy="5.5" r="2.5"/><circle cx="5.5" cy="18.5" r="2.5"/><circle cx="18.5" cy="18.5" r="2.5"/>',
    phone: '<rect x="6.5" y="2.5" width="11" height="19" rx="2.5"/><path d="M10.5 18.5h3"/>',
    headphones: '<path d="M4 15v-3a8 8 0 0 1 16 0v3"/><rect x="3" y="14" width="4" height="6.5" rx="1.5"/><rect x="17" y="14" width="4" height="6.5" rx="1.5"/>',
    speaker: '<rect x="5.5" y="2.5" width="13" height="19" rx="3"/><circle cx="12" cy="14" r="3.6"/><circle cx="12" cy="7" r="1"/>',
    wifi: '<path d="M2.5 9a14 14 0 0 1 19 0M5.5 12.5a9.5 9.5 0 0 1 13 0M8.8 16a5 5 0 0 1 6.4 0"/><circle cx="12" cy="19.3" r=".9"/>',
    watch: '<rect x="6" y="6.5" width="12" height="11" rx="3"/><path d="m9 6.5 1-3.5h4l1 3.5M9 17.5l1 3.5h4l1-3.5M12 9.8V12l1.6 1"/>',
    devices: '<rect x="2" y="5" width="14" height="10" rx="1.5"/><path d="M5 19h8M9 15v4"/><rect x="17.5" y="8" width="4.5" height="11" rx="1.2"/>',
    laptop: '<rect x="4.5" y="5" width="15" height="10.5" rx="1.5"/><path d="M2 19h20"/>',
    desktop: '<rect x="2.5" y="4" width="13" height="10" rx="1.5"/><path d="M6.5 18h5M9 14v4"/><rect x="18" y="4" width="3.5" height="14" rx="1"/>',
    chip: '<rect x="6" y="6" width="12" height="12" rx="1.6"/><rect x="9.5" y="9.5" width="5" height="5" rx=".6"/><path d="M9 2.5V6M15 2.5V6M9 18v3.5M15 18v3.5M2.5 9H6M2.5 15H6M18 9h3.5M18 15h3.5"/>',
    monitor: '<rect x="2.5" y="4" width="19" height="12.5" rx="1.5"/><path d="M9 20.5h6M12 16.5v4"/>',
    tv: '<rect x="2.5" y="6.5" width="19" height="12.5" rx="1.5"/><path d="m8 2.5 4 4 4-4M7 21.5h10"/>',
    scooter: '<circle cx="5.5" cy="17.5" r="2.5"/><circle cx="18.5" cy="17.5" r="2.5"/><path d="M8 17.5h7.5L18 5h2.5M16.5 5H19"/>',
    vacuum: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="3"/><path d="M7 7.5h2.5"/>',
    gamepad: '<path d="M7.5 8h9a4.5 4.5 0 0 1 4.5 4.5v.5a3.5 3.5 0 0 1-6.3 2.1l-.7-1.1h-4l-.7 1.1A3.5 3.5 0 0 1 3 13v-.5A4.5 4.5 0 0 1 7.5 8z"/><path d="M7.5 10.5v3M6 12h3"/><circle cx="16" cy="11.2" r=".7"/><circle cx="17.6" cy="13" r=".7"/>',
    vr: '<rect x="2.5" y="7.5" width="19" height="10" rx="3"/><circle cx="8" cy="12.5" r="2"/><circle cx="16" cy="12.5" r="2"/><path d="M10 12.5h4"/>',
    bulb: '<path d="M9 18h6M10 21h4"/><path d="M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/>',
    alert: '<path d="M12 3.5 21.5 20h-19z"/><path d="M12 10v4.5M12 17.3v.2"/>',
    target: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.5"/><circle cx="12" cy="12" r=".8"/>',
    scale: '<path d="M12 3v18M7 21h10M5 7h14M12 5.5 5 7M12 5.5 19 7"/><path d="M5 7 2.5 13a3 3 0 0 0 5 0zM19 7l-2.5 6a3 3 0 0 0 5 0z"/>',
    wrench: '<path d="M14.5 6.5a4 4 0 0 0 5 5L21 13l-8.5 8.5a2.1 2.1 0 0 1-3-3L18 10l-1.5-1.5"/><path d="M14.5 6.5 13 5l1.5-1.5a4 4 0 0 1 5.5 5"/>',
    box: '<path d="M3 7.5 12 3l9 4.5v9L12 21l-9-4.5z"/><path d="M3 7.5 12 12l9-4.5M12 12v9M7.5 5.2l9 4.6"/>',
    folder: '<path d="M3 6.5a1.5 1.5 0 0 1 1.5-1.5h5l2 2.5h8a1.5 1.5 0 0 1 1.5 1.5v9a1.5 1.5 0 0 1-1.5 1.5h-15A1.5 1.5 0 0 1 3 18z"/>',
    doc: '<path d="M6 3h8l4 4v14H6z"/><path d="M14 3v4h4M9 12h6M9 16h6"/>',
    shield: '<path d="M12 3 4.5 6v5.5c0 4.6 3.2 8.4 7.5 9.5 4.3-1.1 7.5-4.9 7.5-9.5V6z"/><path d="m8.8 12 2.2 2.2 4.3-4.4"/>',
    cash: '<rect x="3" y="7" width="18" height="12" rx="1.5"/><path d="M7 7V4h10v3M7 12h4M7 15h2M15 12.5h2.5M15 15.5h2.5"/>',
    trophy: '<path d="M8 4h8v5a4 4 0 0 1-8 0z"/><path d="M8 6H4.5a3 3 0 0 0 3.5 4M16 6h3.5a3 3 0 0 1-3.5 4M12 13v4M8.5 20h7M10 17h4"/>',
    list: '<path d="M9 6h11M9 12h11M9 18h11"/><path d="m3.5 6 1.2 1.2L7 5M3.5 12l1.2 1.2L7 11M3.5 18l1.2 1.2L7 17"/>',
    award: '<circle cx="12" cy="9" r="5.5"/><path d="m8.6 13.4-1.6 7.1 5-2.6 5 2.6-1.6-7.1M10 9l1.4 1.4L14.2 7.6"/>',
    logout: '<path d="M14 4h4a2 2 0 0 1 2 2v12a2 2 0 0 1-2 2h-4M10 16l-4-4 4-4M6 12h10"/>'
  };
  var CAT = { pravyla: "list", posluhy: "shield", kasa: "cash", samovyviz: "box", perevirky: "alert", basics: "store", sales: "chat", stations: "battery", inverters: "sine", generators: "engine", printers3d: "cube", photo: "camera", action: "actioncam", drones: "drone", phones: "phone", audio: "headphones", speakers: "speaker", wifi: "wifi", gadgets: "watch", apple: "devices", laptops: "laptop", pc: "desktop", pcparts: "chip", monitors: "monitor", tv: "tv", etransport: "scooter", smallhome: "vacuum", consoles: "gamepad", vr: "vr", zpp: "scale", sm: "wrench", sklad: "box", reg: "folder", docs: "doc", "mg-role": "target", "mg-people": "user", "mg-money": "chart", "mg-process": "check", "mg-customer": "search", "mg-conflict": "chat", "mg-burnout": "battery" };
  window.JB_ICON = function (name, size) {
    var s = size || 24;
    return '<svg class="ico" width="' + s + '" height="' + s + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + (P[name] || P.book) + "</svg>";
  };
  window.JB_CATICON = function (id, size) { return window.JB_ICON(CAT[id] || "book", size); };
})();
