// Line icons, 24 x 24, drawn for this app.
const I = {
  hide: '<path d="M4 4l16 16M9.5 5.9A9.6 9.6 0 0 1 12 5.5c6 0 9.5 6.5 9.5 6.5a16 16 0 0 1-3 3.7M6.3 7.7A15.5 15.5 0 0 0 2.5 12s3.5 6.5 9.5 6.5a9.5 9.5 0 0 0 4.2-1M10 10.1a3 3 0 0 0 4 4"/>',
  first: '<circle cx="9" cy="8" r="3.5"/><path d="M2.5 20c.4-4 3-6 6.5-6s6.100 2 6.500 6M16.500 6.200a4 4 0 0 1 0 4M19 4a7.500 7.500 0 0 1 0 8.400"/>',
  loop: '<path d="M17 2.500l3.500 3.500L17 9.500M20.500 6H8a4.500 4.500 0 0 0-4.500 4.500V12M7 21.500L3.500 18 7 14.500M3.500 18H16a4.500 4.500 0 0 0 4.500-4.500V12"/>',
  voice: '<path d="M3.500 14v-2a8.500 8.500 0 0 1 17 0v2"/><rect x="2.500" y="13.500" width="4.500" height="7" rx="2"/><rect x="17" y="13.500" width="4.500" height="7" rx="2"/>',
  focus: '<path d="M4 8.5V5.5A1.5 1.5 0 0 1 5.5 4h3M15.5 4h3A1.5 1.5 0 0 1 20 5.5v3M20 15.5v3a1.5 1.5 0 0 1-1.5 1.5h-3M8.5 20h-3A1.5 1.5 0 0 1 4 18.5v-3"/><circle cx="12" cy="12" r="3"/>',
  parts: '<path d="M4 6h16M4 12h9M17 12h3M4 18h5M13 18h7"/>',
  menu: '<path d="M4 6.500h16M4 12h16M4 17.500h16"/>', left: '<path d="M15 5l-7 7 7 7"/>', right: '<path d="M9 5l7 7-7 7"/>',
  hear: '<path d="M4 9.500v5h3.500L13 19V5L7.500 9.500zM16.500 9a4.500 4.500 0 0 1 0 6M19 6.500a8 8 0 0 1 0 11"/>',
  test: '<circle cx="12" cy="12" r="9"/><path d="M9.300 9.300a2.800 2.800 0 1 1 4 2.700c-.9.500-1.300 1-1.300 2M12 17v.1"/>',
  mic: '<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5.500 11.500a6.500 6.500 0 0 0 13 0M12 18v3"/>',
  any: '<circle cx="10.500" cy="10.500" r="7"/><path d="M15.700 15.700L21 21M8 9.500v2M10.500 7.500v6M13 9.500v2"/>',
  part: '<path d="M8 4H4.500v16H8M16 4h3.500v16H16M9 12h6"/>', stop: '<rect x="6" y="6" width="12" height="12" rx="2" fill="currentColor"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  split: '<circle cx="6" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><path d="M8 8l12 9M8 16l12-9"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  list: '<path d="M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500v.1M4.500 12v.1M4.500 17.500v.1"/>', go: '<path d="M7 4.500l12 7.500-12 7.500z"/>',
};
export const svg = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + "</svg>";
/** A button with an icon and a tiny word under it. */
export function ib(icon, label, onclick, props = {}) { const b = Object.assign(document.createElement("button"), { className: "ib", onclick, ...props }); b.className = "ib " + (props.className || ""); face(b, icon, label); return b; }
export function face(b, icon, label) { b.innerHTML = svg(icon) + "<small></small>"; b.lastChild.textContent = label; }
