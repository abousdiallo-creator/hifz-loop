// Line icons, 24 x 24. The ones on the top and bottom rows are from Tabler Icons (MIT), the rest are drawn for this app.
const I = {
  book: '<path d="M3 19a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6a9 9 0 0 1 9 0a9 9 0 0 1 9 0"/><path d="M3 6l0 13"/><path d="M12 6l0 13"/><path d="M21 6l0 13"/>',
  cal: '<path d="M11.5 21h-5.5a2 2 0 0 1 -2 -2v-12a2 2 0 0 1 2 -2h12a2 2 0 0 1 2 2v6"/><path d="M16 3v4"/><path d="M8 3v4"/><path d="M4 11h16"/><path d="M15 19l2 2l4 -4"/>', saved: '<path d="M18 7v14l-6 -4l-6 4v-14a4 4 0 0 1 4 -4h4a4 4 0 0 1 4 4z"/>', gear: '<path d="M10.325 4.317c.426 -1.756 2.924 -1.756 3.35 0a1.724 1.724 0 0 0 2.573 1.066c1.543 -.94 3.31 .826 2.37 2.37a1.724 1.724 0 0 0 1.065 2.572c1.756 .426 1.756 2.924 0 3.35a1.724 1.724 0 0 0 -1.066 2.573c.94 1.543 -.826 3.31 -2.37 2.37a1.724 1.724 0 0 0 -2.572 1.065c-.426 1.756 -2.924 1.756 -3.35 0a1.724 1.724 0 0 0 -2.573 -1.066c-1.543 .94 -3.31 -.826 -2.37 -2.37a1.724 1.724 0 0 0 -1.065 -2.572c-1.756 -.426 -1.756 -2.924 0 -3.35a1.724 1.724 0 0 0 1.066 -2.573c-.94 -1.543 .826 -3.31 2.37 -2.37c1 .608 2.296 .07 2.572 -1.065z"/><path d="M9 12a3 3 0 1 0 6 0a3 3 0 0 0 -6 0"/>',
  hide: '<path d="M10.585 10.587a2 2 0 0 0 2.829 2.828"/><path d="M16.681 16.673a8.717 8.717 0 0 1 -4.681 1.327c-3.6 0 -6.6 -2 -9 -6c1.272 -2.12 2.712 -3.678 4.32 -4.674m2.86 -1.146a9.055 9.055 0 0 1 1.82 -.18c3.6 0 6.6 2 9 6c-.666 1.11 -1.379 2.067 -2.138 2.87"/><path d="M3 3l18 18"/>',
  first: '<path d="M15 8a5 5 0 0 1 0 8"/><path d="M17.7 5a9 9 0 0 1 0 14"/><path d="M6 15h-2a1 1 0 0 1 -1 -1v-4a1 1 0 0 1 1 -1h2l3.5 -4.5a.8 .8 0 0 1 1.5 .5v14a.8 .8 0 0 1 -1.5 .5l-3.5 -4.5"/>',
  loop: '<path d="M17 2.500l3.500 3.500L17 9.500M20.500 6H8a4.500 4.500 0 0 0-4.500 4.500V12M7 21.500L3.500 18 7 14.500M3.500 18H16a4.500 4.500 0 0 0 4.500-4.500V12"/>',
  voice: '<path d="M3.500 14v-2a8.500 8.500 0 0 1 17 0v2"/><rect x="2.500" y="13.500" width="4.500" height="7" rx="2"/><rect x="17" y="13.500" width="4.500" height="7" rx="2"/>',
  focus: '<circle cx="12" cy="12" r=".5" fill="currentColor"/><path d="M12 12m-7 0a7 7 0 1 0 14 0a7 7 0 1 0 -14 0"/><path d="M12 3l0 2"/><path d="M3 12l2 0"/><path d="M12 19l0 2"/><path d="M19 12l2 0"/>',
  parts: '<path d="M7 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M17 17m-3 0a3 3 0 1 0 6 0a3 3 0 1 0 -6 0"/><path d="M9.15 14.85l8.85 -10.85"/><path d="M6 4l8.85 10.85"/>',
  menu: '<path d="M4 6l16 0"/><path d="M4 12l16 0"/><path d="M4 18l16 0"/>', left: '<path d="M5 12l14 0"/><path d="M5 12l6 6"/><path d="M5 12l6 -6"/>', right: '<path d="M5 12l14 0"/><path d="M13 18l6 -6"/><path d="M13 6l6 6"/>',
  hear: '<path d="M4 13m0 2a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2z"/><path d="M15 13m0 2a2 2 0 0 1 2 -2h1a2 2 0 0 1 2 2v3a2 2 0 0 1 -2 2h-1a2 2 0 0 1 -2 -2z"/><path d="M4 15v-3a8 8 0 0 1 16 0v3"/>',
  bulb: '<path d="M3 12h1m8 -9v1m8 8h1m-15.4 -6.4l.7 .7m12.1 -.7l-.7 .7"/><path d="M9 16a5 5 0 1 1 6 0a3.500 3.500 0 0 0 -1 3a2 2 0 0 1 -4 0a3.500 3.500 0 0 0 -1 -3"/><path d="M9.700 17l4.600 0"/>',
  stage: '<path d="M11 7l-5 5l5 5"/><path d="M17 7l-5 5l5 5"/>',
  back1: '<path d="M19 6v12l-8 -6z" fill="currentColor"/><path d="M6 6v12"/>', next1: '<path d="M5 6v12l8 -6z" fill="currentColor"/><path d="M18 6v12"/>',
  pause: '<path d="M8 5v14M16 5v14" stroke-width="3"/>',
  pen: '<path d="M4 20h4l10.500 -10.500a2.800 2.800 0 1 0 -4 -4l-10.500 10.500v4"/><path d="M13.500 6.500l4 4"/>',
  hl: '<path d="M3 19h4l10.500 -10.500a2.800 2.800 0 1 0 -4 -4l-10.500 10.500v4"/><path d="M12.500 5.500l4 4"/><path d="M4.500 13.500l4 4"/><path d="M21 15v4h-8l4 -4z"/>',
  test: '<path d="M12 12m-9 0a9 9 0 1 0 18 0a9 9 0 1 0 -18 0"/><path d="M12 17l0 .01"/><path d="M12 13.5a1.5 1.5 0 0 1 1 -1.5a2.6 2.6 0 1 0 -3 -4"/>',
  mic: '<path d="M9 2m0 3a3 3 0 0 1 3 -3h0a3 3 0 0 1 3 3v5a3 3 0 0 1 -3 3h0a3 3 0 0 1 -3 -3z"/><path d="M5 10a7 7 0 0 0 14 0"/><path d="M8 21l8 0"/><path d="M12 17l0 4"/>',
  any: '<circle cx="10.500" cy="10.500" r="7"/><path d="M15.700 15.700L21 21M8 9.500v2M10.500 7.500v6M13 9.500v2"/>',
  part: '<path d="M8 4H4.500v16H8M16 4h3.500v16H16M9 12h6"/>', stop: '<path d="M5 5m0 2a2 2 0 0 1 2 -2h10a2 2 0 0 1 2 2v10a2 2 0 0 1 -2 2h-10a2 2 0 0 1 -2 -2z"/>',
  again: '<path d="M4 12a8 8 0 1 0 2.500-5.800M4 4v4.500h4.500"/>', plus: '<path d="M12 5v14M5 12h14"/>', x: '<path d="M6 6l12 12M18 6L6 18"/>',
  split: '<circle cx="6" cy="6.500" r="2.500"/><circle cx="6" cy="17.500" r="2.500"/><path d="M8 8l12 9M8 16l12-9"/>', ok: '<path d="M5 12.500l4.500 4.500L19 7.500"/>',
  list: '<path d="M9 6.500h11M9 12h11M9 17.500h11M4.500 6.500v.1M4.500 12v.1M4.500 17.500v.1"/>', go: '<path d="M7 4v16l13 -8z"/>',
};
export const svg = (n) => '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' + I[n] + "</svg>";
/** A button with an icon and a tiny word under it. */
export function ib(icon, label, onclick, props = {}) { const b = Object.assign(document.createElement("button"), { className: "ib", onclick, ...props }); b.className = "ib " + (props.className || ""); face(b, icon, label); return b; }
export function face(b, icon, label) { b.dataset.k = icon; b.dataset.k = icon; b.innerHTML = svg(icon) + "<small></small>"; b.lastChild.textContent = label; }
