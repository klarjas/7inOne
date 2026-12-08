// ==========================================================================
// 7inOne Production Frontend (Supabase Auth + Authenticated Server API)
// Cleaned, modularized, and formatted for maintainability
// ==========================================================================

'use strict';

/* --------------------------------------------------------------------------
   1. Constants & Icons
   -------------------------------------------------------------------------- */
const ICON_PATHS = {
  bag: '<path d="M5 8h14l1 13H4L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  cart: '<circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2.5 3.5h2.6l2.3 11.2a1.5 1.5 0 0 0 1.5 1.2h8.7a1.5 1.5 0 0 0 1.5-1.2L20.8 8H6.1"/>',
  cleaningBottle: '<path d="M10 3h4v3h-4zM9 6h6l1 3v12H8V9l1-3Z"/><path d="M14 3h3l2 2M11 12h2m-2 3h2"/>',
  mousePad: '<rect x="2.5" y="5" width="19" height="14" rx="2"/><path d="M5 8h14"/>',
  search: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>',
  minus: '<path d="M5 12h14"/>',
  plus: '<path d="M12 5v14M5 12h14"/>',
  bell: '<path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9"/><path d="M10 21h4"/>',
  chev: '<path d="m7 10 5 5 5-5"/>',
  x: '<path d="m18 6-12 12M6 6l12 12"/>',
  heart: '<path d="M20.8 4.6a5.5 5.5 0 0 0-7.8 0L12 5.7l-1.1-1.1a5.5 5.5 0 0 0-7.8 7.8l1.1 1.1L12 21l7.8-7.5 1.1-1.1a5.5 5.5 0 0 0-.1-7.8Z"/>',
  bookmark: '<path d="M6 4.5A1.5 1.5 0 0 1 7.5 3h9A1.5 1.5 0 0 1 18 4.5V21l-6-4-6 4V4.5Z"/>',
  pin: '<path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z"/><circle cx="12" cy="10" r="2.5"/>',
  clock: '<circle cx="12" cy="12" r="9"/><path d="M12 7v5l3 2"/>',
  shield: '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  check: '<path d="m5 12 4 4L19 6"/>',
  chat: '<path d="M21 11.5a8.5 8.5 0 0 1-9 8.5 9.7 9.7 0 0 1-4-.8L3 21l1.8-4.5A8.2 8.2 0 0 1 3 11.5 8.5 8.5 0 0 1 12 3a8.5 8.5 0 0 1 9 8.5Z"/>',
  tag: '<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1"/>',
  arrow: '<path d="M5 12h14m-7-7 7 7-7 7"/>',
  grid: '<rect x="3" y="3" width="7" height="7" rx="1.5"/><rect x="14" y="3" width="7" height="7" rx="1.5"/><rect x="3" y="14" width="7" height="7" rx="1.5"/><rect x="14" y="14" width="7" height="7" rx="1.5"/>',
  phone: '<rect x="6" y="2" width="12" height="20" rx="2"/><path d="M11 18h2"/>',
  car: '<path d="m5 17-1 2v2h2v-2h12v2h2v-2l-1-2"/><path d="m4 17 1.5-6h13L20 17M7 11l1.5-4h7L17 11M7 17h.01M17 17h.01"/>',
  home: '<path d="m3 10 9-7 9 7v10a1 1 0 0 1-1 1h-6v-7h-4v7H4a1 1 0 0 1-1-1Z"/>',
  shirt: '<path d="m16 4 5 3-3 4-2-1v10H8V10l-2 1-3-4 5-3 2 2h4z"/>',
  sofa: '<path d="M4 11V7a2 2 0 0 1 2-2h12a2 2 0 0 1 2 2v4M3 12a2 2 0 0 1 4 0v3h10v-3a2 2 0 0 1 4 0v5H3zM5 17v3m14-3v3"/>',
  user: '<path d="M20 21a8 8 0 0 0-16 0"/><circle cx="12" cy="8" r="4"/>',
  camera: '<path d="M14 5 12.5 3h-5L6 5H3v14h18V5z"/><circle cx="12" cy="12" r="3.5"/>',
  image: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21"/>',
  eye: '<path d="M2 12s3.5-7 10-7 10 7 10 7-3.5 7-10 7-10-7-10-7Z"/><circle cx="12" cy="12" r="3"/>',
  star: '<path d="m12 3 2.7 5.5 6.1.9-4.4 4.3 1 6.1-5.4-2.9-5.4 2.9 1-6.1-4.4-4.3 6.1-.9Z"/>',
  send: '<path d="m22 2-7 20-4-9-9-4Z"/><path d="M22 2 11 13"/>',
  share: '<circle cx="18" cy="5" r="3"/><circle cx="6" cy="12" r="3"/><circle cx="18" cy="19" r="3"/><path d="m8.7 10.7 6.6-4.4m-6.6 7 6.6 4.4"/>',
  store: '<path d="M3 10h18l-1 11H4L3 10Z"/><path d="m3 10 2-7h14l2 7M8 10v3m8-3v3"/>',
  wallet: '<path d="M4 6h15a2 2 0 0 1 2 2v11H4a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14"/><path d="M21 11h-5a2 2 0 0 0 0 4h5"/>',
  file: '<path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z"/><path d="M14 2v6h6M8 13h8M8 17h8"/>',
  trash: '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m4 4v7m6-7v7"/>',
  edit: '<path d="m16 4 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/>',
  checkcircle: '<circle cx="12" cy="12" r="9"/><path d="m8 12 2.5 2.5L16 9"/>',
  xcircle: '<circle cx="12" cy="12" r="9"/><path d="m9 9 6 6M15 9l-6 6"/>',
  logout: '<path d="M10 17l5-5-5-5m5 5H3"/><path d="M12 3h7a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-7"/>',
  spark: '<path d="m12 3 1.8 5.2L19 10l-5.2 1.8L12 17l-1.8-5.2L5 10l5.2-1.8Z"/><path d="m19 14 1.2 2.8L23 18l-2.8 1.2L19 22l-1.2-2.8L15 18l2.8-1.2Z"/>',
  call: '<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.8.7 2.7a2 2 0 0 1-.5 2.1L8 9.8a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.8.6 2.7.7a2 2 0 0 1 1.7 2Z"/>',
  copy: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  userplus: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M19 8v6M16 11h6"/>',
  usercheck: '<circle cx="9" cy="7" r="4"/><path d="M2 21v-2a4 4 0 0 1 4-4h6a4 4 0 0 1 4 4v2M16 11l2 2 4-4"/>',
  users: '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="M20 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75"/>',
  calendar: '<rect x="3" y="4" width="18" height="17" rx="2"/><path d="M16 2v4M8 2v4M3 10h18"/>',
  refresh: '<path d="M21 12a9 9 0 0 0-9-9 9.75 9.75 0 0 0-6.74 2.74L3 8"/><path d="M3 3v5h5"/><path d="M3 12a9 9 0 0 0 9 9 9.75 9.75 0 0 0 6.74-2.74L21 16"/><path d="M16 16h5v5"/>',
  package: '<path d="m12 3 9 5-9 5-9-5 9-5Z"/><path d="M3 8v9l9 5 9-5V8M12 13v9M7.5 5.5l9 5"/>',
  mouse: '<rect x="6" y="2" width="12" height="20" rx="6"/><path d="M12 2v6m-6 0h12"/>',
  mouseWired: '<rect x="6" y="2" width="12" height="17" rx="6"/><path d="M12 2v6m-6 0h12M12 19v2m0 0 3 2"/>',
  mouseWireless: '<rect x="6" y="2" width="12" height="17" rx="6"/><path d="M12 2v6m-6 0h12M4 4a11 11 0 0 0 0 13m16-13a11 11 0 0 1 0 13"/>',
  keyboard: '<rect x="2" y="5" width="20" height="14" rx="2"/><path d="M6 9h.01M9 9h.01M12 9h.01M15 9h.01M18 9h.01M6 12h.01M9 12h.01M12 12h.01M15 12h.01M18 12h.01M8 15h8"/>',
  headphones: '<path d="M3 14v-3a9 9 0 0 1 18 0v3"/><rect x="2" y="13" width="5" height="8" rx="2"/><rect x="17" y="13" width="5" height="8" rx="2"/>',
  usb: '<path d="M12 2v15m0-15 3 3m-3-3-3 3m3 12 4 3m-4-3-4 3"/><circle cx="12" cy="19" r="1.5"/>',
  charger: '<path d="M8 2v5m8-5v5M6 7h12v5a6 6 0 0 1-12 0V7Zm6 11v4"/>',
  speaker: '<rect x="5" y="2" width="14" height="20" rx="2"/><circle cx="12" cy="9" r="2"/><circle cx="12" cy="16" r="3"/>',
  monitor: '<rect x="2" y="3" width="20" height="14" rx="2"/><path d="M8 21h8m-4-4v4"/>',
  giftbag: '<path d="M4 8h16l-1 13H5L4 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/>',
  truck: '<path d="M3 6h11v12H3zM14 10h4l3 3v5h-7z"/><circle cx="7.5" cy="18" r="2"/><circle cx="17.5" cy="18" r="2"/>',
  play: '<path d="m8 5 11 7-11 7z"/>',
  volume: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7m3-10a9 9 0 0 1 0 13"/>',
  volumeOff: '<path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/>',
  sliders: '<path d="M4 6h16M4 12h16M4 18h16"/><circle cx="8" cy="6" r="2"/><circle cx="15" cy="12" r="2"/><circle cx="10" cy="18" r="2"/>',
  maximize: '<path d="M8 3H5a2 2 0 0 0-2 2v3m13-5h3a2 2 0 0 1 2 2v3M3 16v3a2 2 0 0 0 2 2h3m8 0h3a2 2 0 0 0 2-2v-3"/>',
  clipboard: '<path d="M9 4h6a2 2 0 0 1 2 2v1h3v14H4V7h3V6a2 2 0 0 1 2-2Z"/><path d="M9 4v3h6V4M8 12h8M8 16h8"/>',
  settings: '<circle cx="12" cy="12" r="3"/><path d="m19.4 15 .1.1 1.4 1.1-1.4 2.4-1.7-.6a8 8 0 0 1-1.8 1l-.3 1.8h-2.8l-.3-1.8a8 8 0 0 1-1.8-1l-1.7.6-1.4-2.4 1.4-1.1a8 8 0 0 1 0-2l-1.4-1.1 1.4-2.4 1.7.6a8 8 0 0 1 1.8-1l.3-1.8h2.8l.3 1.8a8 8 0 0 1 1.8 1l1.7-.6 1.4 2.4-1.4 1.1a8 8 0 0 1 0 2Z"/>',
  archive: '<rect x="3" y="4" width="18" height="4" rx="1.5"/><path d="M5 8v10a2 2 0 0 0 2 2h10a2 2 0 0 0 2-2V8M10 12h4"/>',
  inbox: '<path d="M22 12h-6l-2 3h-4l-2-3H2"/><path d="M5.45 5.11 2 12v6a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-6l-3.45-6.89A2 2 0 0 0 16.76 4H7.24a2 2 0 0 0-1.79 1.11z"/>',
  briefcase: '<rect x="3" y="7" width="18" height="14" rx="2"/><path d="M8 7V5a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2M3 12h18m-11 0v2h4v-2"/>',
  arrowUpRight: '<path d="M7 17 17 7M7 7h10v10"/>',
  chevronLeft: '<path d="m15 18-6-6 6-6"/>',
  chevronRight: '<path d="m9 18 6-6-6-6"/>',
  chevronDown: '<path d="m6 9 6 6 6-6"/>',
  wrench: '<path d="m14.7 6.3 3 3M4 20l6.5-6.5m-1.2-1.2 4.8-4.8a4 4 0 0 0 5.3-5.3l-2.2 2.2-2.8-.7-.7-2.8L16 0.7a4 4 0 0 0-5.3 5.3L5.9 10.8a2.8 2.8 0 0 0 0 4L9.2 18a2.8 2.8 0 0 0 4 0l1.1-1.1"/>',
  flag: '<path d="M4 21V5"/><path d="M4 5c5-4 8 4 16 0v10c-8 4-11-4-16 0"/>',
  info: '<circle cx="12" cy="12" r="10"/><path d="M12 16v-4"/><path d="M12 8h.01"/>',
  alert: '<circle cx="12" cy="12" r="9"/><path d="M12 8v4m0 4h.01"/>',
  'chevron-right': '<path d="m9 18 6-6-6-6"/>',
  'external-link': '<path d="M14 3h7v7"/><path d="M10 14 21 3"/><path d="M19 13v6a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V7a2 2 0 0 1 2-2h6"/>',
  pencil: '<path d="m16 4 4 4M4 20l4-.8L19 8a2.8 2.8 0 0 0-4-4L4 15z"/>',
  'refresh-cw': '<path d="M20 7v5h-5M4 17v-5h5"/><path d="M5.6 9A7 7 0 0 1 18 6l2 6M4 12l2 6a7 7 0 0 0 12.4-3"/>',
  save: '<path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2Z"/><path d="M17 21v-8H7v8M7 3v5h8"/>',
  download: '<path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><path d="m7 10 5 5 5-5M12 15V3"/>',
  'shield-check': '<path d="M12 22s8-4 8-11V5l-8-3-8 3v6c0 7 8 11 8 11Z"/><path d="m9 12 2 2 4-4"/>',
  activity: '<path d="M22 12h-4l-3 9L9 3l-3 9H2"/>',
  flag: '<path d="M4 22V4m0 0h12l-2 4 2 4H4"/>',
  ban: '<circle cx="12" cy="12" r="9"/><path d="m5.6 5.6 12.8 12.8"/>',
  'user-check': '<path d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"/><circle cx="10" cy="7" r="4"/><path d="m16 11 2 2 4-4"/>',
  images: '<rect x="3" y="3" width="18" height="18" rx="2"/><circle cx="8.5" cy="8.5" r="1.5"/><path d="m21 15-5-5L5 21M7 3v-1h14v14h-1"/>',
  'trash-2': '<path d="M3 6h18M8 6V4h8v2m3 0-1 15H6L5 6m4 4v7m6-7v7"/>',
  laptop: '<rect x="4" y="4" width="16" height="11" rx="1.5"/><path d="M2 19h20l-1.5-4h-17Z"/>',
  cpu: '<rect x="6" y="6" width="12" height="12" rx="1.5"/><rect x="9.5" y="9.5" width="5" height="5"/><path d="M9 2v4m6-4v4M9 18v4m6-4v4M2 9h4m-4 6h4m12-6h4m-4 6h4"/>',
  backpack: '<path d="M6 9a6 6 0 0 1 12 0v11a1 1 0 0 1-1 1H7a1 1 0 0 1-1-1Z"/><path d="M9 4.5V3h6v1.5M9 14h6v4H9z"/>',
  link: '<path d="M10 14a4 4 0 0 0 5.7 0l3-3a4 4 0 0 0-5.7-5.7l-1 1"/><path d="M14 10a4 4 0 0 0-5.7 0l-3 3a4 4 0 0 0 5.7 5.7l1-1"/>',
  tablet: '<rect x="4" y="2" width="16" height="20" rx="2"/><path d="M11 18h2"/>',
  gamepad: '<rect x="2" y="7" width="20" height="11" rx="5"/><path d="M7 11v3m-1.5-1.5h3M15 12h.01M18 13h.01"/>',
  globe: '<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3a14 14 0 0 1 0 18M12 3a14 14 0 0 0 0 18"/>',
  printer: '<path d="M7 9V3h10v6"/><rect x="3" y="9" width="18" height="8" rx="2"/><path d="M7 14h10v7H7z"/>',
  disc: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="2.5"/>',
  motorbike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 10h5l4.5 6.5M14 10l-1.5-4H15M9 10l3 6.5h3"/>',
  tuktuk: '<path d="M3 16V9a3 3 0 0 1 3-3h7l3 5h4v5"/><path d="M3 9h10v7"/><circle cx="6.5" cy="17.5" r="2"/><circle cx="17.5" cy="17.5" r="2"/>',
  bike: '<circle cx="5.5" cy="16.5" r="3.5"/><circle cx="18.5" cy="16.5" r="3.5"/><path d="M5.5 16.5 9 9h6l3.5 7.5M12 16.5 9 9m6 0-1.5-3H11"/>',
  building: '<rect x="5" y="3" width="14" height="18" rx="1"/><path d="M9 7h.01M15 7h.01M9 11h.01M15 11h.01M9 15h.01M15 15h.01M10 21v-3h4v3"/>',
  land: '<path d="M3 20h18"/><path d="M8 20v-5M8 15a4 4 0 1 0 0-8 4 4 0 0 0 0 8ZM17 20v-3M17 17a3 3 0 1 0 0-6 3 3 0 0 0 0 6Z"/>',
  door: '<path d="M6 21V4a1 1 0 0 1 1-1h10a1 1 0 0 1 1 1v17M3 21h18M14 12h.01"/>',
  handshake: '<path d="m11 17 2 2a1.5 1.5 0 0 0 2-2l-2-2m2 2 1 1a1.5 1.5 0 0 0 2-2l-4-4-1.5 1.5a2 2 0 0 1-3-3L12 9l2-1 3 1 4 4M3 13l4-4 3-1"/><path d="m7 15 2 2a1.5 1.5 0 0 0 2-2"/>',
  dress: '<path d="M9 3h6l-1 5 5 13H5l5-13Z"/><path d="M10 8h4"/>',
  baby: '<circle cx="12" cy="8" r="4"/><path d="M6 21v-1a6 6 0 0 1 12 0v1M10.5 8h.01M13.5 8h.01"/>',
  shoe: '<path d="M3 17V8l4 1 2 3 7 2a4 4 0 0 1 4 3v1Z"/><path d="M3 20h18"/>',
  handbag: '<path d="M5 9h14l-1 12H6Z"/><path d="M9 9a3 3 0 0 1 6 0"/>',
  watch: '<circle cx="12" cy="12" r="5"/><path d="M12 10v2l1.5 1M9 7.5 9.5 3h5l.5 4.5M9 16.5l.5 4.5h5l.5-4.5"/>',
  bed: '<path d="M3 20v-9h18v9M3 16h18M7 11V8h4v3"/>',
  utensils: '<path d="M7 3v18M4 3v5a3 3 0 0 0 6 0V3M17 21V3c-2 1-3 4-3 7h3"/>',
  chair: '<path d="M7 3h10v9H7zM5 12h14M7 12v9m10-9v9M7 17h10"/>',
  frame: '<rect x="3" y="3" width="18" height="18" rx="1"/><path d="m3 17 5-5 4 4 3-3 6 6"/><circle cx="15.5" cy="8.5" r="1.5"/>',
  percent: '<path d="M19 5 5 19"/><circle cx="6.5" cy="6.5" r="2.5"/><circle cx="17.5" cy="17.5" r="2.5"/>',
  basket: '<path d="M3 10h18l-2 10H5Z"/><path d="m8 10 4-6 4 6M9 14v3m6-3v3"/>',
  layers: '<path d="m12 3 9 5-9 5-9-5Z"/><path d="m3 13 9 5 9-5"/>',
  searchHome: '<circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/>'
};

const CATEGORIES = {
  computers: 'កុំព្យូទ័រ (Computers)',
  computer_accessories: 'គ្រឿងបន្លាស់កុំព្យូទ័រ (Accessories)',
  phones: 'ទូរស័ព្ទ & អេឡិចត្រូនិក',
  vehicles: 'រថយន្ត & ម៉ូតូ',
  property: 'អចលនទ្រព្យ',
  fashion: 'សម្លៀកបំពាក់',
  furniture: 'គ្រឿងសង្ហារិម'
};

const DEFAULT_MAINTENANCE_MSG = 'ប្រព័ន្ធកំពុងធ្វើការអភិវឌ្ឍន៍ និងបន្ថែមមុខងារថ្មីៗ សូមអធ្យាស្រ័យចំពោះការរំខាន!';
const PRODUCT_DESC_SEPARATOR = '\n<!--7INONE:MORE-->\n';
// The marker splits the short caption from the full description. Edits and trimming can leave it with
// different spacing or repeated, so read it loosely and never show it to people.
const PRODUCT_DESC_MARKER_PATTERN = /\s*<!--\s*(?:7INONE:)?MORE\s*-->\s*/g;
function stripProductDescMarkers(text) { return String(text || '').replace(PRODUCT_DESC_MARKER_PATTERN, '\n').trim(); }
function composeProductDescription(short, full) {
  const head = stripProductDescMarkers(short), body = stripProductDescMarkers(full);
  return head ? head + PRODUCT_DESC_SEPARATOR + body : body;
}
const MARKETPLACE_UI_MESSAGES = Object.freeze({
  "Watermark រូបភាព": { 'zh-CN': "图片水印", en: "Image watermark" },
  "កំណត់ Watermark": { 'zh-CN': "设置水印", en: "Watermark settings" },
  "បិទ": { 'zh-CN': "关闭", en: "Close" },
  "ពង្រីករូបភាព": { 'zh-CN': "放大图片", en: "Zoom in" },
  "បង្រួមរូបភាព": { 'zh-CN': "缩小图片", en: "Zoom out" },
  "កំណត់ទំហំដើម": { 'zh-CN': "恢复原始大小", en: "Reset zoom" },
  "កំណត់រូបរាង និងទីតាំង Watermark សម្រាប់រូបភាពទាញយក": { 'zh-CN': "设置下载图片水印的样式和位置", en: "Configure the watermark style and position for downloaded images" },

  "កំណត់ Watermark សម្រាប់រូបភាពដែលអ្នកប្រើទាញយក": { 'zh-CN': "设置用户下载图片的水印", en: "Set the watermark for images users download" },
  "បើក Watermark": { 'zh-CN': "启用水印", en: "Enable watermark" },
  "អក្សរ Watermark": { 'zh-CN': "水印文字", en: "Watermark text" },
  "ទំហំអក្សរ (គោល 1440px)": { 'zh-CN': "文字大小（以短边 1440px 为基准）", en: "Font size (1440px reference)" },
  "ពណ៌": { 'zh-CN': "颜色", en: "Color" },
  "កម្រិតស្រាល (Opacity)": { 'zh-CN': "透明度", en: "Opacity" },
  "អូសអក្សរនៅក្នុង Preview ដើម្បីកំណត់ទីតាំងតាមចិត្ត។": { 'zh-CN': "拖动预览中的文字以设置水印位置。", en: "Drag the text in the preview to position the watermark." },
  "រក្សាទុក Watermark": { 'zh-CN': "保存水印", en: "Save watermark" },
  "Watermark នឹងបន្ថែមតែពេលអ្នកប្រើទាញយករូបភាពប៉ុណ្ណោះ។ រូបដើមក្នុង Telegram និងរូបលើ Website មិនត្រូវបានកែប្រែទេ។": { 'zh-CN': "水印仅在用户下载图片时添加。Telegram 中的原图和网站显示的图片不会被修改。", en: "Watermarks are added only when users download images. Telegram originals and website images remain unchanged." },
  "ប្រកាសនេះផុតរយៈពេល Renew ហើយ។": { 'zh-CN': "该帖子已超过续期期限。", en: "This post can no longer be renewed." },
  "តម្លៃដើម មុនបញ្ចុះ ត្រូវតែធំជាងតម្លៃលក់។": { 'zh-CN': "原价必须高于售价。", en: "The original price must be higher than the selling price." },
  "មិនអាចរក្សាទុកតម្លៃដើម មុនបញ្ចុះ បានទេ។": { 'zh-CN': "无法保存原价。", en: "Could not save the original price." },
  "តម្លៃដើម មុនបញ្ចុះ ($)": { 'zh-CN': "原价（折扣前）($)", en: "Original price before discount ($)" },
  "បានស្ដារសេចក្តីព្រាងដែលបានរក្សាទុក។": { 'zh-CN': "已恢复保存的草稿。", en: "Your saved draft has been restored." },
  "រូបភាពដែលបានជ្រើសរើសមុន មិនអាចស្ដារឡើងវិញបានទេ។ សូមជ្រើសរើសម្ដងទៀត។": { 'zh-CN': "之前选择的图片无法恢复，请重新选择。", en: "Previously selected images couldn't be restored. Please select them again." },
  "លុបសេចក្តីព្រាង": { 'zh-CN': "删除草稿", en: "Delete draft" },
  "តើអ្នកប្រាកដថាចង់លុបសេចក្តីព្រាងនេះមែនទេ?": { 'zh-CN': "确定要删除此草稿吗？", en: "Are you sure you want to delete this draft?" },
  "បានលុបសេចក្តីព្រាង។": { 'zh-CN': "草稿已删除。", en: "Draft deleted." },
  "ចំនួនបុគ្គលិក": { 'zh-CN': "招聘人数", en: "Positions" },
  "ថ្ងៃប្រកាស": { 'zh-CN': "发布日期", en: "Posted on" },
  "អ្នកចូលមើល": { 'zh-CN': "浏览量", en: "Views" },
  "មានក្នុងកន្ត្រក": { 'zh-CN': "已在购物车", en: "In cart" },
  "មានក្នុងកន្ត្រក · បើកកន្ត្រក": { 'zh-CN': "已在购物车 · 打开购物车", en: "In cart · open cart" },
  "បានមើល": { 'zh-CN': "浏览", en: "Viewed" },
  "បានមើលថ្មីៗ": { 'zh-CN': "最近浏览", en: "Recently viewed" },
  "ថ្ងៃនេះ": { 'zh-CN': "今天", en: "Today" },
  "ម្សិលមិញ": { 'zh-CN': "昨天", en: "Yesterday" },
  "មុននេះ": { 'zh-CN': "更早", en: "Earlier" },
  "មិនទាន់មានអ្វីដែលបានមើលទេ។": { 'zh-CN': "还没有浏览记录。", en: "Nothing viewed yet." },
  "ទំនិញ ការងារ និងអចលនទ្រព្យដែលអ្នកបើកមើល នឹងបង្ហាញនៅទីនេះ។": { 'zh-CN': "您打开过的商品、职位和房产会显示在这里。", en: "Products, jobs and properties you open will show here." },
  "សម្អាតបញ្ជីដែលបានមើល?": { 'zh-CN': "清空浏览记录？", en: "Clear recently viewed?" },
  "បញ្ជីនេះនឹងត្រូវលុបចេញពីគណនីរបស់អ្នក។": { 'zh-CN': "此记录将从您的账户中删除。", en: "This list will be removed from your account." },
  "មិនអាចផ្ទុកបញ្ជីដែលបានមើលបានទេ។": { 'zh-CN': "无法加载浏览记录。", en: "Couldn't load recently viewed." },
  "មិនអាចកត់ត្រាការមើលបានទេ។": { 'zh-CN': "无法记录浏览。", en: "Couldn't record the view." },
  "មិនអាចដកចេញបានទេ។": { 'zh-CN': "无法移除。", en: "Couldn't remove it." },
  "មិនអាចសម្អាតបញ្ជីបានទេ។": { 'zh-CN': "无法清空记录。", en: "Couldn't clear the list." },
  "មិនទាន់មានការជូនដំណឹងថ្មីទេ។": { 'zh-CN': "暂无新通知。", en: "No new notifications." },
  "ក្រោយបង្កើតគណនី អ្នកនឹងបំពេញព័ត៌មានហាង។": { 'zh-CN': "创建账户后，您将填写店铺信息。", en: "After creating the account, you'll fill in your shop details." },
  "ចង់លក់? អាចបើកហាងពេលក្រោយបាន។": { 'zh-CN': "想卖东西？之后可以随时开店。", en: "Want to sell? You can open a shop later." },
  "អ្នកបានជ្រើស «អ្នកលក់» ពេលបង្កើតគណនី។": { 'zh-CN': "您在创建账户时选择了“卖家”。", en: "You chose “Seller” when creating your account." },
  "មិនទាន់ចង់បើកហាងទេ? គណនីនៅជាអ្នកទិញ ហើយអាចបើកហាងពេលក្រោយបាន។": { 'zh-CN': "还不想开店？账户将保持为买家，之后可以再开店。", en: "Not ready to open a shop? Your account stays a buyer and you can open one later." },
  "ពេលក្រោយ": { 'zh-CN': "以后再说", en: "Later" },
  "បានបង្កើតគណនីអ្នកទិញ។ ចង់លក់? អាចបើកហាងបាននៅក្នុងគណនី។": { 'zh-CN': "买家账户已创建。想卖东西？可在账户中开店。", en: "Buyer account created. Want to sell? Open a shop from your account." },
  "ប្រភេទគណនី": { 'zh-CN': "账户类型", en: "Account type" },
  "ទិញ និងឆាតជាមួយហាង": { 'zh-CN': "购物并与店铺聊天", en: "Shop and chat with stores" },
  "បើកហាង និងលក់ទំនិញ": { 'zh-CN': "开店并销售商品", en: "Open a shop and sell" },
  "បង្កើតគណនី 7inOne": { 'zh-CN': "创建 7inOne 账户", en: "Create a 7inOne account" },
  "មានស្តុក": { 'zh-CN': "有货", en: "In stock" },
  "ឆាត": { 'zh-CN': "聊天", en: "Chat" },
  "កន្ត្រក": { 'zh-CN': "购物车", en: "Cart" },
  "កន្ត្រកទំនិញ": { 'zh-CN': "购物车", en: "Shopping cart" },
  "បញ្ចូលកន្ត្រក": { 'zh-CN': "加入购物车", en: "Add to cart" },
  "បានបញ្ចូលក្នុងកន្ត្រក": { 'zh-CN': "已加入购物车", en: "Added to cart" },
  "បន្តទៅទូទាត់": { 'zh-CN': "去结算", en: "Checkout" },
  "កន្ត្រករបស់អ្នកនៅទទេ": { 'zh-CN': "您的购物车是空的", en: "Your cart is empty" },
  "បន្តទិញទំនិញ": { 'zh-CN': "继续购物", en: "Keep shopping" },
  "តម្លៃ និងស្តុកនឹងត្រូវបានពិនិត្យម្ដងទៀតពេលបញ្ជាទិញ។": { 'zh-CN': "下单时将再次核对价格和库存。", en: "Price and stock are checked again when you order." },
  "ដកចេញ": { 'zh-CN': "移除", en: "Remove" },
  "បន្ថយ": { 'zh-CN': "减少", en: "Decrease" },
  "បន្ថែម": { 'zh-CN': "增加", en: "Increase" },
  "សរុប": { 'zh-CN': "合计", en: "Total" },
  "ដកចេញពីបញ្ជីរក្សាទុក": { 'zh-CN': "从收藏中移除", en: "Remove from saved" },
  "បានដកចេញពីបញ្ជីរក្សាទុក": { 'zh-CN': "已从收藏中移除", en: "Removed from saved" },
  "មិនអាចរក្សាទុកបានទេ។ សូមព្យាយាមម្តងទៀត។": { 'zh-CN': "无法收藏，请重试。", en: "Couldn't save. Try again." },
  "ទិដ្ឋភាពទូទៅ": { 'zh-CN': "概览", en: "Overview" },
  "សុវត្ថិភាព": { 'zh-CN': "安全", en: "Security" },
  "ចាកចេញ": { 'zh-CN': "退出登录", en: "Log out" },
  "កែប្រវត្តិរូប": { 'zh-CN': "编辑资料", en: "Edit profile" },
  "កំពុងដំណើរការ": { 'zh-CN': "进行中", en: "In progress" },
  "ការបញ្ជាទិញថ្មីៗ": { 'zh-CN': "最近订单", en: "Recent orders" },
  "បានរក្សាទុកថ្មីៗ": { 'zh-CN': "最近收藏", en: "Recently saved" },
  "មើលទាំងអស់": { 'zh-CN': "查看全部", en: "View all" },
  "ការបញ្ជាទិញ និងសំណើតថ្លៃ": { 'zh-CN': "订单与议价", en: "Orders and offers" },
  "ទំនិញដែលអ្នកទិញនឹងបង្ហាញនៅទីនេះ។": { 'zh-CN': "您购买的商品会显示在这里。", en: "Items you buy will show up here." },
  "ស្វែងរកទំនិញ": { 'zh-CN': "浏览商品", en: "Browse items" },
  "មិនអាចផ្ទុកការបញ្ជាទិញបានទេ។": { 'zh-CN': "无法加载订单。", en: "Couldn't load orders." },
  "ប្ដូររូបគម្រប": { 'zh-CN': "更换封面", en: "Change cover" },
  "រង់ចាំ": { 'zh-CN': "待处理", en: "Pending" },
  "បានបង់ប្រាក់": { 'zh-CN': "已付款", en: "Paid" },
  "កំពុងរៀបចំ": { 'zh-CN': "备货中", en: "Processing" },
  "កំពុងដឹក": { 'zh-CN': "配送中", en: "Shipping" },
  "បានទទួល": { 'zh-CN': "已收货", en: "Delivered" },
  "បានលុបចោល": { 'zh-CN': "已取消", en: "Cancelled" },
  "មុខងារនេះសម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ។": { 'zh-CN': "此功能仅限管理员使用。", en: "This feature is for Admins only." },
  "មិនអាចចម្លងលេខសម្គាល់ទំនិញបានទេ។": { 'zh-CN': "无法复制商品 ID。", en: "Could not copy Product ID." },
  "សូមជ្រើសរើសរូបភាព Story។": { 'zh-CN': "请选择动态图片。", en: "Please select a Story image." },
  "សូមប្រើរូប JPG, PNG ឬ WEBP ដែលមានទំហំមិនលើស 20MB។": { 'zh-CN': "请使用不超过 20MB 的 JPG、PNG 或 WEBP 图片。", en: "Use a JPG, PNG, or WEBP image no larger than 20MB." },
  "បានផុស Story ជោគជ័យ! Story នឹងបាត់ក្រោយ 24 ម៉ោង។": { 'zh-CN': "动态发布成功！动态将在 24 小时后消失。", en: "Story posted successfully! It will disappear after 24 hours." },
  "សូមជ្រើសរើសរូបភាពជាមុនសិន។": { 'zh-CN': "请先选择图片。", en: "Please select an image first." },
  "បានផុសរូបភាពជោគជ័យ!": { 'zh-CN': "图片发布成功！", en: "Image posted successfully!" },
  "មិនមានលេខសម្គាល់ទំនិញទេ។": { 'zh-CN': "缺少商品 ID。", en: "Product ID is missing." },
  "Google Maps តំណ មិនត្រឹមត្រូវ។": { 'zh-CN': "Google Maps 链接无效。", en: "The Google Maps link is invalid." },
  "បានចម្លង តំណ រួចរាល់!": { 'zh-CN': "链接已复制！", en: "Link copied!" },
  "មិនអាចចម្លង តំណ បានទេ។": { 'zh-CN': "无法复制链接。", en: "Could not copy the link." },
  "បានរក្សាទុកប្រកាស!": { 'zh-CN': "帖子已保存！", en: "Post saved!" },
  "បានផ្ញើរបាយការណ៍ទៅអ្នកគ្រប់គ្រងរួចរាល់។": { 'zh-CN': "举报已发送给管理员。", en: "Report sent to Admin." },
  "បានផ្ញើការវាយតម្លៃរួចរាល់។": { 'zh-CN': "评价已提交。", en: "Review submitted." },
  "មិនមានព័ត៌មានហាងនេះទេ។": { 'zh-CN': "未找到该店铺信息。", en: "Shop information is unavailable." },
  "រកមិនឃើញផលិតផលនេះទេ។": { 'zh-CN': "未找到该商品。", en: "Product not found." },
  "រូបភាពសរុបមិនអាចលើស ១០ រូបទេ។": { 'zh-CN': "图片总数不能超过 10 张。", en: "You can upload no more than 10 images." },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស ២០MB ក្នុងមួយរូប។": { 'zh-CN': "请使用 JPG、PNG 或 WEBP 图片，每张不超过 20MB。", en: "Use JPG, PNG, or WEBP images up to 20MB each." },
  "បានរក្សាទុកការកែប្រែផលិតផល។": { 'zh-CN': "商品修改已保存。", en: "Product changes saved." },
  "ហាងរបស់អ្នកបានផ្ទៀងផ្ទាត់រួចហើយ។": { 'zh-CN': "您的店铺已通过验证。", en: "Your shop is already verified." },
  "ហាងនេះត្រូវបានបិទដោយអ្នកគ្រប់គ្រង។": { 'zh-CN': "该店铺已被管理员停用。", en: "This shop has been disabled by Admin." },
  "សូមប្រើ JPG, PNG ឬ WEBP ប៉ុណ្ណោះ។": { 'zh-CN': "仅支持 JPG、PNG 或 WEBP 格式。", en: "Only JPG, PNG, or WEBP files are allowed." },
  "រូបភាពនីមួយៗមិនអាចធំជាង 20MB បានទេ។": { 'zh-CN': "每张图片不能超过 20MB。", en: "Each image must be no larger than 20MB." },
  "អាចដាក់រូបភាពបានអតិបរមា ១០ រូប។": { 'zh-CN': "最多可上传 10 张图片。", en: "You can upload up to 10 images." },
  "បានដកទីតាំងលំនាំដើមចេញ។": { 'zh-CN': "默认位置已移除。", en: "Default location removed." },
  "សូមជ្រើសរើសទីតាំងដល់កម្រិតភូមិជាមុនសិន។": { 'zh-CN': "请先选择到村级的位置。", en: "Please select a location down to the village level first." },
  "បានរក្សាទុកទីតាំងលំនាំដើមជោគជ័យ!": { 'zh-CN': "默认位置保存成功！", en: "Default location saved successfully!" },
  "បានលុប ជម្រើស។": { 'zh-CN': "变体已删除。", en: "Variant deleted." },
  "បានរក្សាទុក ជម្រើស។": { 'zh-CN': "变体已保存。", en: "Variant saved." },
  "សូមបញ្ចូលឈ្មោះ ជម្រើស និងតម្លៃលក់។": { 'zh-CN': "请输入变体名称和售价。", en: "Enter the variant name and selling price." },
  "បានបន្ថែម ជម្រើស។": { 'zh-CN': "变体已添加。", en: "Variant added." },
  "បានរក្សាទុកព័ត៌មានផលិតផល AURORA។": { 'zh-CN': "AURORA 商品信息已保存。", en: "AURORA product information saved." },
  "មិនទាន់រកឃើញហាង AURORA Computer។": { 'zh-CN': "尚未找到 AURORA Computer 店铺。", en: "AURORA Computer shop was not found." },
  "បានរក្សាទុកព័ត៌មាន AURORA Computer។": { 'zh-CN': "AURORA Computer 信息已保存。", en: "AURORA Computer information saved." },
  "ទំនិញនេះអស់ស្តុកហើយ។": { 'zh-CN': "该商品已售罄。", en: "This product is out of stock." },
  "សូមចូលគណនី 7inOne ជាមុនសិន។": { 'zh-CN': "请先登录 7inOne 账户。", en: "Please sign in to your 7inOne account first." },
  "បានចាកចេញពីគណនីរួចរាល់។": { 'zh-CN': "已成功退出账户。", en: "Signed out successfully." },
  "បានចូលគណនីជោគជ័យ!": { 'zh-CN': "登录成功！", en: "Signed in successfully!" },
  "បានរក្សាទុកទំនិញជោគជ័យ!": { 'zh-CN': "商品保存成功！", en: "Product saved successfully!" },
  "បានលុបទំនិញរួចរាល់។": { 'zh-CN': "商品已删除。", en: "Product deleted." },
  "បានផ្ញើសំណើតម្លៃជោគជ័យ!": { 'zh-CN': "报价请求已发送！", en: "Price request sent successfully!" },
  "បានដាក់ពាក្យស្នើសុំអ្នកលក់ជោគជ័យ!": { 'zh-CN': "卖家申请已提交！", en: "Seller application submitted successfully!" },
  "បានរក្សាទុកព័ត៌មានប្រវត្តិរូបជោគជ័យ!": { 'zh-CN': "个人资料保存成功！", en: "Profile saved successfully!" },
  "បានប្ដូររូបភាពប្រវត្តិរូបជោគជ័យ!": { 'zh-CN': "头像更换成功！", en: "Profile photo updated successfully!" },
  "ព័ត៌មានបន្ថែមមិនត្រឹមត្រូវទេ។": { 'zh-CN': "补充信息无效。", en: "Additional information is invalid." },
  "បានកែប្រែប្រកាសជោគជ័យ។": { 'zh-CN': "帖子更新成功。", en: "Post updated successfully." },
  "បានផ្ញើ OTP តាម Telegram។": { 'zh-CN': "验证码已通过 Telegram 发送。", en: "OTP sent via Telegram." },
  "បានប្ដូរពាក្យសម្ងាត់ជោគជ័យ!": { 'zh-CN': "密码修改成功！", en: "Password changed successfully!" },
  "បានសង្គ្រោះពាក្យសម្ងាត់ជោគជ័យ។ សូមចូលគណនីម្ដងទៀត។": { 'zh-CN': "密码重置成功。请重新登录。", en: "Password reset successfully. Please sign in again." },
  "បានធ្វើបច្ចុប្បន្នភាពសំណើតម្លៃ។": { 'zh-CN': "报价请求已更新。", en: "Price request updated." },
  "បានធ្វើបច្ចុប្បន្នភាពការបញ្ជាទិញ។": { 'zh-CN': "订单已更新。", en: "Order updated." },
  "បានរក្សាទុកព័ត៌មានហាង។": { 'zh-CN': "店铺信息已保存。", en: "Shop information saved." },
  "បានរក្សាទុក Brand ជោគជ័យ!": { 'zh-CN': "品牌保存成功！", en: "Brand saved successfully!" },
  "បានអនុម័ត និងបង្ហោះរូបទៅ Telegram រួចរាល់។": { 'zh-CN': "已批准并将图片上传至 Telegram。", en: "Image approved and uploaded to Telegram." },
  "បានបដិសេធរូបភាព។": { 'zh-CN': "图片已拒绝。", en: "Image rejected." },
  "បានបង្កើតផលិតផលអ្នកផ្គត់ផ្គង់ជោគជ័យ។": { 'zh-CN': "供应商商品创建成功。", en: "Supplier product created successfully." },
  "បានធ្វើបច្ចុប្បន្នភាពពាក្យស្នើសុំ។": { 'zh-CN': "申请已更新。", en: "Application updated." },
  "មិនអាចភ្ជាប់ប្រព័ន្ធបានទេ៖ ": { 'zh-CN': "系统连接失败：", en: "Could not connect to the system: " },
  "មិនអាចទាញការកំណត់ប្រព័ន្ធបានទេ៖ ": { 'zh-CN': "无法加载系统设置：", en: "Could not load system settings: " },
  "មិនអាចផ្ទុក Dashboard៖ ": { 'zh-CN': "无法加载控制面板：", en: "Could not load dashboard: " },
  "មិនអាចផ្ទុកអ្នកគ្រប់គ្រង៖ ": { 'zh-CN': "无法加载管理后台：", en: "Could not load Admin: " },
  "មិនអាចទាញយកការងារបានទេ៖ ": { 'zh-CN': "无法加载职位：", en: "Could not load jobs: " },
  "មិនអាចទាញយកប្រកាសបានទេ៖ ": { 'zh-CN': "无法加载帖子：", en: "Could not load posts: " },
  "បោះបង់": { 'zh-CN': "取消", en: "Cancel" },
  "មូលហេតុ": { 'zh-CN': "原因", en: "Reason" },
  "យល់ព្រម": { 'zh-CN': "确认", en: "Confirm" },
  "ផ្ញើរបាយការណ៍": { 'zh-CN': "提交举报", en: "Submit report" },
  "សរសេរមូលហេតុនៅទីនេះ...": { 'zh-CN': "请在此填写原因...", en: "Write the reason here..." },
  "បញ្ជាក់សកម្មភាព": { 'zh-CN': "确认操作", en: "Confirm action" },
  "បិទ": { 'zh-CN': "关闭", en: "Close" },
  "ទិញឥឡូវនេះ": { 'zh-CN': "立即购买", en: "Buy now" },
  "មិនបានបញ្ជាក់": { 'zh-CN': "未注明", en: "Not specified" },
  "រក្សាទុករូបភាព": { 'zh-CN': "保存图片", en: "Save image" },
  "រក្សាទុករូបភាពជា…": { 'zh-CN': "另存图片为…", en: "Save image as…" },
  "ពង្រីករូបភាព": { 'zh-CN': "放大图片", en: "Zoom image" },
  "ចូលគណនី និងទិញទំនិញពីហាងនេះ ដើម្បីអាចវាយតម្លៃអ្នកលក់បាន។": { 'zh-CN': "请登录并购买该店铺的商品后，才能评价卖家。", en: "Sign in and purchase from this shop to review the seller." },
  "ចូលគណនី": { 'zh-CN': "登录", en: "Sign in" },
  "ការវាយតម្លៃផ្កាយ": { 'zh-CN': "星级评价", en: "Star rating" },
  "សរសេរអំពីគុណភាពទំនិញ និងសេវាកម្មរបស់ហាង...": { 'zh-CN': "请描述商品质量和店铺服务...", en: "Describe the product quality and shop service..." },
  "អ្នកបានវាយតម្លៃការបញ្ជាទិញដែលមានរួចហើយ។": { 'zh-CN': "您已评价过现有订单。", en: "You have already reviewed an existing order." },
  "អាចវាយតម្លៃបានក្រោយពេលការបញ្ជាទិញពីហាងនេះត្រូវបានបញ្ចប់។": { 'zh-CN': "该店铺订单完成后即可评价。", en: "You can review after an order from this shop is completed." },
  "ទំនិញ": { 'zh-CN': "商品", en: "Product" },
  "សំណើតថ្លៃ": { 'zh-CN': "议价请求", en: "Price offer" },
  "អ្នកលក់": { 'zh-CN': "卖家", en: "Seller" },
  "អ្នកលក់បានផ្ទៀងផ្ទាត់": { 'zh-CN': "已认证卖家", en: "Verified seller" },
  "ប្រភេទ": { 'zh-CN': "类别", en: "Category" },
  "ស្ថានភាព": { 'zh-CN': "状态", en: "Condition" },
  "កាលបរិច្ឆេទបង្ហោះ": { 'zh-CN': "发布日期", en: "Date posted" },
  "រូបភាពផលិតផល": { 'zh-CN': "商品图片", en: "Product image" },
  "ហាងអ្នកលក់": { 'zh-CN': "卖家店铺", en: "Seller shop" },
  "ទាំងអស់": { 'zh-CN': "全部", en: "All" },
  "គ្រប់ផ្នែករង": { 'zh-CN': "所有子类别", en: "All subcategories" },
  "ស្តុក ": { 'zh-CN': "库存 ", en: "In stock " },
  "អស់ស្តុក": { 'zh-CN': "缺货", en: "Out of stock" },
  "កែប្រែ": { 'zh-CN': "编辑", en: "Edit" },
  "រូបថ្មីបង្ហោះតាម Telegram ដើម។ រូបចាស់មិនត្រូវបានលុបដោយស្វ័យប្រវត្តិទេ។": { 'zh-CN': "新图片将通过原有 Telegram 流程上传。旧图片不会自动删除。", en: "New images use the existing Telegram upload flow. Old images are not automatically deleted." },
  "បង្ហាញផលិតផលនៅលើហាង": { 'zh-CN': "在店铺中显示商品", en: "Show product in shop" },
  "រក្សាទុក": { 'zh-CN': "保存", en: "Save" },
  "កំពុងផ្ទុកព័ត៌មានហាង": { 'zh-CN': "正在加载店铺信息", en: "Loading shop information" },
  "មិនទាន់មានពិន្ទុ": { 'zh-CN': "暂无评分", en: "Not rated yet" },
  "មុខទំនិញ": { 'zh-CN': "件商品", en: "products" },
  "ពិនិត្យ": { 'zh-CN': "条评价", en: "reviews" },
  "ស្វែងរកទំនិញក្នុងហាង": { 'zh-CN': "搜索店铺商品", en: "Search shop products" },
  "ស្វែងរកក្នុងហាងនេះ...": { 'zh-CN': "搜索此店铺...", en: "Search this shop..." },
  "មិនអាចផ្ទុកទំនិញបន្ថែមបានទេ។ សូមព្យាយាមម្តងទៀត។": { 'zh-CN': "无法加载更多商品。请重试。", en: "Could not load more products. Please try again." },
  "អ្នកមិនទាន់រក្សាទុកទំនិញណាមួយទេ។": { 'zh-CN': "您尚未收藏任何商品。", en: "You haven't saved any products yet." },
  "មិនទាន់មានការបញ្ជាទិញ។": { 'zh-CN': "暂无订单。", en: "No orders yet." },
  "មិនទាន់មានសំណើតម្លៃ។": { 'zh-CN': "暂无报价请求。", en: "No price offers yet." },
  "ស្វែងរកប្រកាស...": { 'zh-CN': "搜索帖子...", en: "Search posts..." },
  "មុខតំណែង / Job Title": { 'zh-CN': "职位名称", en: "Job title" },
  "ចំណងជើងអចលនទ្រព្យ": { 'zh-CN': "房产标题", en: "Property title" },
  "ចំនួនត្រូវជ្រើសរើស": { 'zh-CN': "招聘人数", en: "Number of vacancies" },
  "ប្រភេទការងារ": { 'zh-CN': "工作类型", en: "Employment type" },
  "ប្រាក់ខែចាប់ពី (USD)": { 'zh-CN': "最低薪资 (USD)", en: "Salary from (USD)" },
  "ប្រាក់ខែដល់ (USD)": { 'zh-CN': "最高薪资 (USD)", en: "Salary up to (USD)" },
  "ជំនាញ (បំបែកដោយក្បៀស)": { 'zh-CN': "技能（用逗号分隔）", en: "Skills (comma-separated)" },
  "ភាសា (បំបែកដោយក្បៀស)": { 'zh-CN': "语言（用逗号分隔）", en: "Languages (comma-separated)" },
  "អត្ថប្រយោជន៍ (បំបែកដោយក្បៀស)": { 'zh-CN': "福利（用逗号分隔）", en: "Benefits (comma-separated)" },
  "មិនទាន់មានរូបភាព": { 'zh-CN': "暂无图片", en: "No images yet" },
  "រក្សារូបនេះ": { 'zh-CN': "保留此图片", en: "Keep this image" },
  "ជ្រើសរើសរូបថ្មី (JPG / PNG / WEBP · 20MB)": { 'zh-CN': "选择新图片（JPG / PNG / WEBP · 20MB）", en: "Choose new image (JPG / PNG / WEBP · 20MB)" },
  "ប្រចាំថ្ងៃ": { 'zh-CN': "每日", en: "Daily" },
  "ប្រចាំឆ្នាំ": { 'zh-CN': "每年", en: "Yearly" },
  "ប្រភេទអចលនទ្រព្យលម្អិត": { 'zh-CN': "详细房产类型", en: "Detailed property type" },
  "កុំព្យូទ័រ (Computers)": { 'zh-CN': "电脑", en: "Computers" },
  "គ្រឿងបន្លាស់កុំព្យូទ័រ (Accessories)": { 'zh-CN': "电脑配件", en: "Computer accessories" },
  "ទូរស័ព្ទ & អេឡិចត្រូនិក": { 'zh-CN': "手机与电子产品", en: "Phones & electronics" },
  "រថយន្ត & ម៉ូតូ": { 'zh-CN': "汽车与摩托车", en: "Cars & motorbikes" },
  "អចលនទ្រព្យ": { 'zh-CN': "房地产", en: "Real estate" },
  "សម្លៀកបំពាក់": { 'zh-CN': "服装", en: "Fashion" },
  "គ្រឿងសង្ហារិម": { 'zh-CN': "家具", en: "Furniture" },
  "ភ្នំពេញ": { 'zh-CN': "金边", en: "Phnom Penh" },
  "សមាជិក 7inOne": { 'zh-CN': "7inOne 会员", en: "7inOne member" },
  "អ្នកគ្រប់គ្រង": { 'zh-CN': "管理员", en: "Administrator" },
  "អ្នកលក់ទូទៅ": { 'zh-CN': "普通卖家", en: "Regular seller" },
  "មើលស្ថានភាពហាង": { 'zh-CN': "查看店铺状态", en: "View shop status" },
  "បើកហាងលក់នៅ 7inOne": { 'zh-CN': "在 7inOne 开设店铺", en: "Open a shop on 7inOne" },
  "មិនទាន់មានសំណើតថ្លៃទេ": { 'zh-CN': "暂无议价请求", en: "No price offers yet" },
  "មិនទាន់មានការបញ្ជាទិញទេ": { 'zh-CN': "暂无订单", en: "No orders yet" },
  "ទទួលយក": { 'zh-CN': "接受", en: "Accept" },
  "បដិសេធ": { 'zh-CN': "拒绝", en: "Reject" },
  "ដឹកជញ្ជូន": { 'zh-CN': "发货", en: "Ship" },
  "បញ្ចប់": { 'zh-CN': "完成", en: "Complete" },
  "អ្នកទិញ": { 'zh-CN': "买家", en: "Buyer" },
  "ប្រវត្តិការបញ្ជាទិញ": { 'zh-CN': "订单历史", en: "Order history" },
  "ប្រវត្តិសំណើតថ្លៃ": { 'zh-CN': "报价请求历史", en: "Price offer history" },
  "មើលបន្ថែម": { 'zh-CN': "View more", en: "View more" },
  "ស្នើ": { 'zh-CN': "报价", en: "Offer" },
  "មុខ": { 'zh-CN': "件", en: "items" },
  "ការបញ្ជាទិញ": { 'zh-CN': "订单", en: "Orders" },
  "សំណើ": { 'zh-CN': "请求", en: "Offers" },
  "មើលស្ថានភាព": { 'zh-CN': "查看状态", en: "View status" },
  "កំពុងផ្ទុកព័ត៌មាន": { 'zh-CN': "正在加载信息", en: "Loading information" },
  "មិនទាន់មានទំនិញទេ": { 'zh-CN': "暂无商品", en: "No products yet" },
  "មិនមានទិន្នន័យទេ": { 'zh-CN': "暂无数据", en: "No data available" },
  "ព្យាយាមម្តងទៀត": { 'zh-CN': "请重试", en: "Try again" },
  "ផ្ទុកបន្ថែម": { 'zh-CN': "加载更多", en: "Load more" },
  "សូមជ្រើសរើសទីតាំងរហូតដល់កម្រិតភូមិ។": { 'zh-CN': "请选择到村级的位置。", en: "Please select a location down to the village level." },
  "សូមជ្រើសរើសទីតាំងដល់កម្រិតភូមិ។": { 'zh-CN': "请选择到村级的位置。", en: "Please select a location down to the village level." },
  "បានទាញ និងរក្សាទុករូប ": { 'zh-CN': "已下载并保存图片 ", en: "Downloaded and saved image " },
  "មិនអាចកំណត់ទំនិញសម្រាប់សំណើតម្លៃបានទេ។": { 'zh-CN': "无法为报价请求指定商品。", en: "Could not select a product for the price offer." },
  "សូមជ្រើសរើសឯកសាររូបភាព។": { 'zh-CN': "请选择图片文件。", en: "Please select an image file." },
  "បានបង្កើតគណនី។ សូមពិនិត្យ Email ឬ SMS ដើម្បីផ្ទៀងផ្ទាត់ មុនចូលប្រើ។": { 'zh-CN': "账户创建成功。请先检查电子邮件或短信并完成验证，然后再登录。", en: "Account created. Check your email or SMS and verify before signing in." },
  "បានចូលគណនី ប៉ុន្តែព័ត៌មានប្រវត្តិរូបមិនទាន់អាចទាញបានទេ។": { 'zh-CN': "登录成功，但暂时无法加载个人资料。", en: "Signed in, but profile information could not be loaded yet." },
  "រូបភាពនីមួយៗមិនអាចធំជាង ២០MB បានទេ។": { 'zh-CN': "每张图片不能超过 20MB。", en: "Each image must not exceed 20MB." },
  "អាចដាក់រូបភាពបានអតិបរមា ១០ រូបប៉ុណ្ណោះ។": { 'zh-CN': "最多只能上传 10 张图片。", en: "You can upload a maximum of 10 images." },
  "សូមប្រើ JPG / PNG / WEBP ហើយរូបនីមួយៗមិនលើស ២០MB។": { 'zh-CN': "请使用 JPG、PNG 或 WEBP 格式，每张图片不超过 20MB。", en: "Use JPG, PNG, or WEBP images up to 20MB each." },
  "បានភ្ជាប់ Telegram Login ជាមួយគណនីនេះរួចរាល់។": { 'zh-CN': "Telegram 登录已成功关联到此账户。", en: "Telegram Login is now linked to this account." },
  "YouTube Video តំណ មិនត្រឹមត្រូវទេ។": { 'zh-CN': "YouTube 视频链接无效。", en: "The YouTube video link is invalid." },
  "បានបង្កើតតំណភ្ជាប់ Telegram។": { 'zh-CN': "Telegram 链接已创建。", en: "Telegram link created." },
  "បានស្នើសុំ OTP សង្គ្រោះតាម Telegram។": { 'zh-CN': "已通过 Telegram 请求恢复验证码。", en: "Recovery OTP requested via Telegram." },
  "កំពុងផ្ទុកទំនិញ...": { 'zh-CN': "正在加载商品...", en: "Loading products..." },
  "សូមចុះឈ្មោះបង្កើតហាងជាមុនសិន។": { 'zh-CN': "请先注册并创建店铺。", en: "Please register and create a shop first." },
  "មិនអាចផុស Story បានទេ។": { 'zh-CN': "无法发布动态。", en: "Could not post the Story." },
  "មិនអាចផុសរូបភាពបានទេ។": { 'zh-CN': "无法发布图片。", en: "Could not post the image." },
  "មិនអាច Like បានទេ។": { 'zh-CN': "无法点赞。", en: "Could not like this." },
  "មិនអាចផ្ទុកមតិយោបល់បានទេ។": { 'zh-CN': "无法加载评论。", en: "Could not load comments." },
  "មិនអាចផ្ញើមតិយោបល់បានទេ។": { 'zh-CN': "无法发送评论。", en: "Could not post the comment." },
  "មិនអាចបើកព័ត៌មានប្រកាសបានទេ។": { 'zh-CN': "无法打开帖子详情。", en: "Could not open listing details." },
  "បានរក្សាទុក": { 'zh-CN': "已收藏", en: "Saved" },
  "មិនអាចរក្សាទុកបានទេ។": { 'zh-CN': "无法收藏。", en: "Could not save." },
  "រាយការណ៍ប្រកាស": { 'zh-CN': "举报帖子", en: "Report post" },
  "សូមបញ្ជាក់មូលហេតុដែលអ្នកចង់រាយការណ៍ ដើម្បីឱ្យអ្នកគ្រប់គ្រងអាចពិនិត្យបានត្រឹមត្រូវ។": { 'zh-CN': "请说明举报原因，以便管理员准确审核。", en: "Explain why you are reporting this so Admin can review it properly." },
  "ឧ. ព័ត៌មានមិនត្រឹមត្រូវ ឬសង្ស័យថាបោកប្រាស់...": { 'zh-CN': "例如：信息不实或疑似诈骗...", en: "E.g. incorrect information or suspected fraud..." },
  "មិនអាចរាយការណ៍បានទេ។": { 'zh-CN': "无法提交举报。", en: "Could not submit the report." },
  "មិនអាចផ្ញើការវាយតម្លៃបានទេ។": { 'zh-CN': "无法提交评价。", en: "Could not submit the review." },
  "មិនអាចរក្សាទុកផលិតផលបានទេ។": { 'zh-CN': "无法保存商品。", en: "Could not save the product." },
  "មិនអាចដកទីតាំងលំនាំដើមបានទេ។": { 'zh-CN': "无法移除默认位置。", en: "Could not remove the default location." },
  "មិនអាចរក្សាទុកទីតាំងលំនាំដើមបានទេ។": { 'zh-CN': "无法保存默认位置。", en: "Could not save the default location." },
  "មិនអាចផ្ទុកទីតាំងកម្ពុជាបានទេ។": { 'zh-CN': "无法加载柬埔寨地区位置。", en: "Could not load Cambodia locations." },
  "បានបង្ហោះប្រកាសការងារជោគជ័យ!": { 'zh-CN': "职位发布成功！", en: "Job listing published successfully!" },
  "បានបង្ហោះអចលនទ្រព្យជោគជ័យ!": { 'zh-CN': "房产信息发布成功！", en: "Property listing published successfully!" },
  "មិនអាចបង្ហោះប្រកាសបានទេ។": { 'zh-CN': "无法发布帖子。", en: "Could not publish the listing." },
  "មិនអាចផ្ទុកផលិតផលបានទេ។": { 'zh-CN': "无法加载商品。", en: "Could not load products." },
  " រូបក្នុង Telegram។": { 'zh-CN': " 张图片已上传至 Telegram。", en: " images uploaded to Telegram." },
  "មិនអាចលុប ជម្រើស បានទេ។": { 'zh-CN': "无法删除变体。", en: "Could not delete the variant." },
  "មិនអាចរក្សាទុក ជម្រើស បានទេ។": { 'zh-CN': "无法保存变体。", en: "Could not save the variant." },
  "មិនអាចបន្ថែម ជម្រើស បានទេ។": { 'zh-CN': "无法添加变体。", en: "Could not add the variant." },
  "រក្សាទុកផលិតផល": { 'zh-CN': "保存商品", en: "Save product" },
  "មិនអាចរក្សាទុកព័ត៌មានហាងបានទេ។": { 'zh-CN': "无法保存店铺信息。", en: "Could not save shop information." },
  "មិនអាចឆាតជាមួយអ្នកផុសបានទេ។": { 'zh-CN': "无法与发布者聊天。", en: "Could not chat with the poster." },
  "មិនអាចឆាតជាមួយហាងបានទេ។": { 'zh-CN': "无法与店铺聊天。", en: "Could not chat with the shop." },
  "បានទទួលការបញ្ជាទិញ។ ស្ថានភាពទូទាត់កំពុងរង់ចាំការផ្ទៀងផ្ទាត់។": { 'zh-CN': "订单已收到。付款状态正在等待确认。", en: "Order received. Payment status is pending verification." },
  "បានបញ្ជាទិញជោគជ័យ!": { 'zh-CN': "下单成功！", en: "Order placed successfully!" },
  "មិនអាចចូលតាម Telegram បានទេ។": { 'zh-CN': "无法通过 Telegram 登录。", en: "Could not sign in with Telegram." },
  "មិនអាចភ្ជាប់ Telegram បានទេ។": { 'zh-CN': "无法连接 Telegram。", en: "Could not connect to Telegram." },
  "មិនអាចចូលគណនីបានទេ។": { 'zh-CN': "无法登录账户。", en: "Could not sign in." },
  "មិនអាចរក្សាទុកទំនិញបានទេ។": { 'zh-CN': "无法保存商品。", en: "Could not save the item." },
  "លុបទំនិញ": { 'zh-CN': "删除商品", en: "Delete product" },
  "តើអ្នកពិតជាចង់លុបទំនិញនេះមែនទេ? សកម្មភាពនេះមិនអាចត្រឡប់ក្រោយបានទេ។": { 'zh-CN': "确定要删除此商品吗？此操作无法撤销。", en: "Are you sure you want to delete this product? This action cannot be undone." },
  "មិនអាចផ្ញើសំណើតម្លៃបានទេ។": { 'zh-CN': "无法发送报价请求。", en: "Could not send the price offer." },
  "មិនអាចដាក់ពាក្យបានទេ។": { 'zh-CN': "无法提交申请。", en: "Could not submit the application." },
  "មិនអាចរក្សាទុកប្រវត្តិរូបបានទេ។": { 'zh-CN': "无法保存个人资料。", en: "Could not save the profile." },
  "មិនអាចបង្ហោះរូបភាពបានទេ។": { 'zh-CN': "无法上传图片。", en: "Could not upload the image." },
  "លុបប្រកាស": { 'zh-CN': "删除帖子", en: "Delete listing" },
  "បន្តសុពលភាពប្រកាស": { 'zh-CN': "续期帖子", en: "Renew listing" },
  "បញ្ចប់សុពលភាពប្រកាស": { 'zh-CN': "结束帖子有效期", en: "End listing" },
  "តើអ្នកចង់បន្តសកម្មភាពនេះមែនទេ?": { 'zh-CN': "确定要继续此操作吗？", en: "Do you want to continue this action?" },
  "បញ្ជាក់": { 'zh-CN': "确认", en: "Confirm" },
  "ប្រកាសនេះមានប្រវត្តិលក់ ដូច្នេះបានដាក់ Archive។": { 'zh-CN': "此帖子有销售记录，因此已归档。", en: "This listing has sales history, so it was archived." },
  "បានលុបប្រកាសរួចរាល់។": { 'zh-CN': "帖子已删除。", en: "Listing deleted." },
  "បានបន្តសុពលភាពប្រកាសជោគជ័យ។": { 'zh-CN': "帖子续期成功。", en: "Listing renewed successfully." },
  "បានបញ្ចប់សុពលភាពប្រកាស។": { 'zh-CN': "帖子有效期已结束。", en: "Listing has expired." },
  "មិនអាចធ្វើសកម្មភាពបានទេ។": { 'zh-CN': "无法执行此操作。", en: "Could not complete the action." },
  "មិនអាចកែប្រែប្រកាសបានទេ។": { 'zh-CN': "无法编辑帖子。", en: "Could not edit the listing." },
  "មិនអាចផ្ញើ OTP បានទេ។": { 'zh-CN': "无法发送验证码。", en: "Could not send the OTP." },
  "មិនអាចកែស្ថានភាពសំណើបានទេ។": { 'zh-CN': "无法更新请求状态。", en: "Could not update the request status." },
  "មិនអាចកែស្ថានភាពការបញ្ជាទិញបានទេ។": { 'zh-CN': "无法更新订单状态。", en: "Could not update the order status." },
  "ស្ថានភាពបច្ចុប្បន្ន៖ការថែទាំ": { 'zh-CN': "当前状态：维护中", en: "Current status: Maintenance" },
  "ស្ថានភាពបច្ចុប្បន្ន៖ កំពុងដំណើរការ": { 'zh-CN': "当前状态：运行中", en: "Current status: Operational" },
  "បានរក្សាទុកការកំណត់ការថែទាំ។": { 'zh-CN': "维护设置已保存。", en: "Maintenance settings saved." },
  "មិនអាចរក្សាទុកការកំណត់ការថែទាំបានទេ។": { 'zh-CN': "无法保存维护设置。", en: "Could not save maintenance settings." },
  "មិនអាចនាំចូលផលិតផលបានទេ។": { 'zh-CN': "无法导入商品。", en: "Could not import products." },
  "មិនអាចស្វែងរករូបបានទេ។": { 'zh-CN': "无法搜索图片。", en: "Could not search for images." },
  "មិនអាចរក្សាទុកការសម្រេចបានទេ។": { 'zh-CN': "无法保存审核决定。", en: "Could not save the decision." },
  "ការធ្វើសមកាលកម្មស្វ័យប្រវត្តិបរាជ័យ។": { 'zh-CN': "自动同步失败。", en: "Auto Sync failed." },
  "បានអនុម័តការផ្លាស់ប្តូរ។": { 'zh-CN': "更改已获批准。", en: "Changes approved." },
  "បានបដិសេធការផ្លាស់ប្តូរ។": { 'zh-CN': "更改已被拒绝。", en: "Changes rejected." },
  "មិនអាចបង្កើតផលិតផលបានទេ។": { 'zh-CN': "无法创建商品。", en: "Could not create the product." },
  "ផលិតផលមានប្រវត្តិបញ្ជាទិញ ដូច្នេះបានលាក់ជំនួសការលុប។": { 'zh-CN': "该商品有订单记录，因此已隐藏而非删除。", en: "This product has order history, so it was hidden instead of deleted." },
  "បានលុបផលិតផលរួចរាល់។": { 'zh-CN': "商品已删除。", en: "Product deleted." },
  "មិនអាចលុបផលិតផលបានទេ។": { 'zh-CN': "无法删除商品。", en: "Could not delete the product." },
  "មិនអាចពិនិត្យពាក្យស្នើសុំបានទេ។": { 'zh-CN': "无法审核申请。", en: "Could not review the application." },
  "ទំនិញដែលបានរក្សាទុក": { 'zh-CN': "已收藏商品", en: "Saved items" },
  "តម្រងទំនិញ": { 'zh-CN': "商品筛选", en: "Product filters" },
  "ការងារទាំងអស់": { 'zh-CN': "所有职位", en: "All jobs" },
  "ការិយាល័យ និង រដ្ឋបាល": { 'zh-CN': "办公室与行政", en: "Office & Administration" },
  "លក់ និង ទីផ្សារ": { 'zh-CN': "销售与市场营销", en: "Sales & Marketing" },
  "ភោជនីយដ្ឋាន និង សណ្ឋាគារ": { 'zh-CN': "餐饮与酒店", en: "Restaurant & Hotel" },
  "សំណង់ និង វិស្វកម្ម": { 'zh-CN': "建筑与工程", en: "Construction & Engineering" },
  "អប់រំ": { 'zh-CN': "教育", en: "Education" },
  "សុខាភិបាល": { 'zh-CN': "医疗保健", en: "Healthcare" },
  "រោងចក្រ និង ផលិតកម្ម": { 'zh-CN': "工厂与制造", en: "Factory & Manufacturing" },
  "កសិកម្ម": { 'zh-CN': "农业", en: "Agriculture" },
  "សម្រស់ និង សេវាកម្ម": { 'zh-CN': "美容与服务", en: "Beauty & Services" },
  "ការងារផ្សេងៗ": { 'zh-CN': "其他职位", en: "Other jobs" },
  "ប្រភេទអចលនទ្រព្យ": { 'zh-CN': "房产类别", en: "Property types" },
  "អចលនទ្រព្យទាំងអស់": { 'zh-CN': "所有房产", en: "All properties" },
  "ផ្ទះលក់": { 'zh-CN': "待售房屋", en: "Houses for sale" },
  "ផ្ទះជួល": { 'zh-CN': "出租房屋", en: "Houses for rent" },
  "ខុនដូសម្រាប់លក់": { 'zh-CN': "待售公寓", en: "Condos for sale" },
  "អាផាតមិនសម្រាប់ជួល": { 'zh-CN': "出租公寓", en: "Apartments for rent" },
  "ដីលក់": { 'zh-CN': "待售土地", en: "Land for sale" },
  "ដីសម្រាប់ជួល": { 'zh-CN': "出租土地", en: "Land for rent" },
  "អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់លក់": { 'zh-CN': "待售商业地产", en: "Commercial property for sale" },
  "អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់ជួល": { 'zh-CN': "出租商业地产", en: "Commercial property for rent" },
  "បន្ទប់ជួល": { 'zh-CN': "出租房间", en: "Rooms for rent" },
  "ត្រូវការអចលនទ្រព្យ": { 'zh-CN': "求购房产", en: "Property wanted" },
  "សេវាកម្មភ្នាក់ងារ": { 'zh-CN': "中介服务", en: "Agent services" },
  "ផ្សេងទៀត": { 'zh-CN': "其他", en: "Other" },
  "មួយទឹក / ប្រើរួច": { 'zh-CN': "二手", en: "Used" },
  "ថ្មី": { 'zh-CN': "全新", en: "New" },
  "តម្រងលក្ខណៈបច្ចេកទេស": { 'zh-CN': "规格筛选", en: "Specification filters" },
  "តម្រៀបតម្លៃ": { 'zh-CN': "价格排序", en: "Sort by price" },
  "តម្លៃទាបទៅខ្ពស់": { 'zh-CN': "价格从低到高", en: "Price: low to high" },
  "តម្លៃខ្ពស់ទៅទាប": { 'zh-CN': "价格从高到低", en: "Price: high to low" },
  "បង្ហោះថ្មីៗ": { 'zh-CN': "最新发布", en: "Newest first" },
  "រកមិនឃើញទំនិញទេ": { 'zh-CN': "未找到商品", en: "No products found" },
  "សាកល្បងពាក្យស្វែងរក ឬប្រភេទផ្សេងទៀត។": { 'zh-CN': "请尝试其他搜索词或类别。", en: "Try another search term or category." },
  "បង្ហាញទំនិញទាំងអស់": { 'zh-CN': "显示所有商品", en: "Show all products" },
  "ស្វែងរកឱកាសការងារនៅកម្ពុជា": { 'zh-CN': "在柬埔寨寻找工作机会", en: "Find job opportunities in Cambodia" },
  "ស្វែងរកការងារ ឬក្រុមហ៊ុន...": { 'zh-CN': "搜索职位或公司...", en: "Search jobs or companies..." },
  "តម្រៀបការងារ": { 'zh-CN': "职位排序", en: "Sort jobs" },
  "មិនទាន់មានការងារបង្ហោះទេ": { 'zh-CN': "暂无职位发布", en: "No jobs posted yet" },
  "ការងារថ្មីៗនឹងបង្ហាញនៅទីនេះ នៅពេលនិយោជកចាប់ផ្តើមប្រកាសជ្រើសរើសបុគ្គលិក។": { 'zh-CN': "雇主开始招聘后，最新职位将在此显示。", en: "New jobs will appear here when employers start posting openings." },
  "ទំព័រដើម": { 'zh-CN': "首页", en: "Home" },
  "ព័ត៌មានលម្អិត": { 'zh-CN': "详情", en: "Details" },
  "ហាង": { 'zh-CN': "店铺", en: "Shop" },
  "កែរូបគម្រប": { 'zh-CN': "编辑封面图片", en: "Edit cover photo" },
  "គណនីអ្នកប្រើប្រាស់": { 'zh-CN': "用户账户", en: "User account" },
  "ចុះឈ្មោះក្លាយជាអ្នកលក់": { 'zh-CN': "注册成为卖家", en: "Register as a seller" },
  "ផលិតផលដែលអ្នកចាប់អារម្មណ៍": { 'zh-CN': "您感兴趣的商品", en: "Products you're interested in" },
  "ការទិញ និងសំណើតថ្លៃ": { 'zh-CN': "购买与议价请求", en: "Purchases & price offers" },
  "តាមដានប្រតិបត្តិការរបស់អ្នក": { 'zh-CN': "跟踪您的交易", en: "Track your transactions" },
  "ស្ថានភាពហាង": { 'zh-CN': "店铺状态", en: "Shop status" },
  "គ្រប់គ្រងការផ្ទៀងផ្ទាត់អ្នកលក់": { 'zh-CN': "管理卖家验证", en: "Manage seller verification" },
  "ការកំណត់គណនី": { 'zh-CN': "账户设置", en: "Account settings" },
  "ជ្រើសរើសផ្នែកដែលអ្នកចង់កែប្រែ។": { 'zh-CN': "选择您要编辑的部分。", en: "Choose the section you want to edit." },
  "ព័ត៌មានផ្ទាល់ខ្លួន": { 'zh-CN': "个人资料", en: "Personal information" },
  "កែឈ្មោះ លេខទូរស័ព្ទ ទីតាំង និងអំពីខ្ញុំ": { 'zh-CN': "编辑姓名、电话号码、位置和个人简介", en: "Edit name, phone, location and about me" },
  "សុវត្ថិភាពគណនី": { 'zh-CN': "账户安全", en: "Account security" },
  "ភ្ជាប់ Telegram, ទទួល OTP និងប្ដូរពាក្យសម្ងាត់": { 'zh-CN': "关联 Telegram、接收验证码并更改密码", en: "Connect Telegram, receive OTP and change password" },
  "កែប្រែបាន": { 'zh-CN': "可编辑", en: "Editable" },
  "ឈ្មោះពេញ": { 'zh-CN': "姓名", en: "Full name" },
  "លេខទូរស័ព្ទ": { 'zh-CN': "电话号码", en: "Phone number" },
  "PERSONAL INFORMATION": { km: "ព័ត៌មានផ្ទាល់ខ្លួន", 'zh-CN': "个人资料", en: "PERSONAL INFORMATION" },
  "ACCOUNT SECURITY": { km: "សុវត្ថិភាពគណនី", 'zh-CN': "账户安全", en: "ACCOUNT SECURITY" },
  "ACCOUNT ACTIVITY": { km: "សកម្មភាពគណនី", 'zh-CN': "账户活动", en: "ACCOUNT ACTIVITY" },
  "SELLER CENTER": { km: "មជ្ឈមណ្ឌលអ្នកលក់", 'zh-CN': "卖家中心", en: "SELLER CENTER" },
  "ADMIN CONTROL CENTER": { km: "មជ្ឈមណ្ឌលគ្រប់គ្រងអ្នកគ្រប់គ្រង", 'zh-CN': "管理控制中心", en: "ADMIN CONTROL CENTER" },
  "AURORA COMPUTER · PRODUCT MANAGEMENT": { km: "AURORA COMPUTER · ការគ្រប់គ្រងផលិតផល", 'zh-CN': "AURORA COMPUTER · 商品管理", en: "AURORA COMPUTER · PRODUCT MANAGEMENT" },
  "SMART PRODUCT GALLERY": { km: "វិចិត្រសាលផលិតផលឆ្លាតវៃ", 'zh-CN': "智能商品图库", en: "SMART PRODUCT GALLERY" },
  "OFFICIAL SHOP MANAGEMENT": { km: "ការគ្រប់គ្រងហាងផ្លូវការ", 'zh-CN': "官方店铺管理", en: "OFFICIAL SHOP MANAGEMENT" },
  "SELLER REGISTRATION": { km: "ការចុះឈ្មោះអ្នកលក់", 'zh-CN': "卖家注册", en: "SELLER REGISTRATION" },
  "SELLER STUDIO": { km: "ផ្ទាំងការងារអ្នកលក់", 'zh-CN': "卖家工作室", en: "SELLER STUDIO" },
  "ភ្ជាប់ Telegram និងប្ដូរពាក្យសម្ងាត់": { 'zh-CN': "关联 Telegram 并更改密码", en: "Connect Telegram & change password" },
  "Telegram Login មិនទាន់ភ្ជាប់": { 'zh-CN': "Telegram 登录尚未关联", en: "Telegram Login not connected" },
  "ភ្ជាប់ Telegram ID ដើម្បីចូលគណនី 7inOne នៅពេលក្រោយ។": { 'zh-CN': "关联 Telegram ID，以便日后登录 7inOne 账户。", en: "Connect your Telegram ID to sign in to 7inOne later." },
  "Telegram បូតមិនទាន់ភ្ជាប់": { 'zh-CN': "Telegram 机器人尚未连接", en: "Telegram Bot not connected" },
  "ភ្ជាប់បូត Chat ដើម្បីទទួល OTP និងសារសុវត្ថិភាព។": { 'zh-CN': "连接机器人聊天以接收验证码和安全通知。", en: "Connect the Bot chat to receive OTPs and security messages." },
  "បើក Telegram បូតដើម្បីចុច Start": { 'zh-CN': "打开 Telegram Bot 并点击 Start", en: "Open the Telegram Bot and press Start" },
  "ពិនិត្យស្ថានភាពឡើងវិញ": { 'zh-CN': "重新检查状态", en: "Refresh status" },
  "ផ្ញើ OTP តាម Telegram": { 'zh-CN': "通过 Telegram 发送验证码", en: "Send OTP via Telegram" },
  "OTP ៦ ខ្ទង់": { 'zh-CN': "6 位验证码", en: "6-digit OTP" },
  "បញ្ចូលលេខកូដពី Telegram": { 'zh-CN': "输入 Telegram 中的验证码", en: "Enter the code from Telegram" },
  "ពាក្យសម្ងាត់ថ្មី": { 'zh-CN': "新密码", en: "New password" },
  "យ៉ាងតិច ៨ តួអក្សរ": { 'zh-CN': "至少 8 个字符", en: "At least 8 characters" },
  "ផ្ទៀងផ្ទាត់ និងប្ដូរពាក្យសម្ងាត់": { 'zh-CN': "验证并更改密码", en: "Verify & change password" },
  "សកម្មភាព និងការគ្រប់គ្រង": { 'zh-CN': "活动与管理", en: "Activity & management" },
  "ប្រវត្តិទិញ/តថ្លៃ": { 'zh-CN': "购买/议价记录", en: "Purchase/offer history" },
  "ប្រកាសរបស់ខ្ញុំ": { 'zh-CN': "我的帖子", en: "My listings" },
  "ហាងរបស់ខ្ញុំ": { 'zh-CN': "我的店铺", en: "My shop" },
  "គ្រប់គ្រងហាង & ទំនិញ": { 'zh-CN': "管理店铺和商品", en: "Manage shop & products" },
  "គ្រប់គ្រងការផ្សាយ និងតាមដានលទ្ធផលហាងរបស់អ្នក": { 'zh-CN': "管理商品发布并跟踪店铺表现", en: "Manage listings and track your shop performance" },
  "មើលផ្សារ": { 'zh-CN': "查看商城", en: "View marketplace" },
  "ហាងរបស់អ្នកមិនទាន់បានផ្ទៀងផ្ទាត់ទេ": { 'zh-CN': "您的店铺尚未通过验证", en: "Your shop is not verified yet" },
  "សូមដាក់ពាក្យស្នើសុំ ហើយរង់ចាំអ្នកគ្រប់គ្រងពិនិត្យឯកសារ។": { 'zh-CN': "请提交申请并等待管理员审核文件。", en: "Please submit an application and wait for Admin to review your documents." },
  "ចុះឈ្មោះអ្នកលក់": { 'zh-CN': "注册卖家", en: "Register as seller" },
  "ហាងរបស់អ្នកមិនទាន់បានផ្ទៀងផ្ទាត់": { 'zh-CN': "您的店铺尚未验证", en: "Your shop is not verified" },
  "អ្នកអាចបន្តដាក់លក់បានធម្មតា។ ផ្ទៀងផ្ទាត់ដោយស្ម័គ្រចិត្ត ដើម្បីបង្កើនទំនុកចិត្ត។": { 'zh-CN': "您可以继续正常销售。自愿完成验证可提升买家信任。", en: "You can continue selling as usual. Voluntary verification can increase buyer trust." },
  "ស្នើសុំផ្ទៀងផ្ទាត់": { 'zh-CN': "申请验证", en: "Request verification" },
  "ទំនិញកំពុងលក់": { 'zh-CN': "在售商品", en: "Active listings" },
  "ចំនួនអ្នកមើល": { 'zh-CN': "浏览量", en: "Views" },
  "លទ្ធភាព Upgrade និងពង្រីក": { 'zh-CN': "升级与扩展", en: "Upgrade & Expandability" },
  "ពិន្ទុផ្កាយមធ្យម": { 'zh-CN': "平均星级", en: "Average rating" },
  "លក់បានជោគជ័យ": { 'zh-CN': "成功销售", en: "Successful sales" },
  "ផលិតផលរបស់ខ្ញុំ": { 'zh-CN': "我的商品", en: "My products" },
  "ព័ត៌មានហាង": { 'zh-CN': "店铺信息", en: "Shop information" },
  "ស្វែងរកតាមឈ្មោះទំនិញ...": { 'zh-CN': "按商品名称搜索...", en: "Search by product name..." },
  "កំពុងលក់": { 'zh-CN': "在售", en: "Active" },
  "ត្រូវការបន្តសុពលភាព": { 'zh-CN': "需要续期", en: "Needs renewal" },
  "លក់រួច": { 'zh-CN': "已售出", en: "Sold" },
  "បន្ថែមទំនិញ": { 'zh-CN': "添加商品", en: "Add product" },
  "តម្លៃ": { 'zh-CN': "价格", en: "Price" },
  "ស្តុក & អ្នកមើល": { 'zh-CN': "库存和浏览量", en: "Stock & views" },
  "ស្ថានភាព & សុពលភាព": { 'zh-CN': "状态和有效期", en: "Status & validity" },
  "សកម្មភាព": { 'zh-CN': "操作", en: "Actions" },
  "ការបញ្ជាទិញ និងការដឹកជញ្ជូន": { 'zh-CN': "订单与配送", en: "Orders & delivery" },
  "សំណើតថ្លៃពីអ្នកទិញ": { 'zh-CN': "买家的议价请求", en: "Offers from buyers" },
  "រូបគម្របហាង": { 'zh-CN': "店铺封面", en: "Shop cover" },
  "រូបគម្របហាង (JPG / PNG / WEBP)": { 'zh-CN': "店铺封面图片（JPG / PNG / WEBP）", en: "Shop cover image (JPG / PNG / WEBP)" },
  "រូបសញ្ញាហាង (JPG / PNG / WEBP)": { 'zh-CN': "店铺 Logo（JPG / PNG / WEBP）", en: "Shop logo (JPG / PNG / WEBP)" },
  "ឈ្មោះហាង *": { 'zh-CN': "店铺名称 *", en: "Shop name *" },
  "ទីតាំងហាង": { 'zh-CN': "店铺位置", en: "Shop location" },
  "ឧ. បឹងកេងកង ភ្នំពេញ": { 'zh-CN': "例如：金边 BKK 区", en: "e.g. BKK, Phnom Penh" },
  "ការណែនាំហាង / ណែនាំអំពីហាង": { 'zh-CN': "店铺简介 / 店铺介绍", en: "Shop bio / About the shop" },
  "សរសេរអំពីហាងរបស់អ្នក ទំនិញដែលមានលក់ សេវាកម្ម និងអ្វីដែលអតិថិជនគួរដឹង...": { 'zh-CN': "介绍您的店铺、在售商品、服务以及客户需要了解的信息...", en: "Describe your shop, products, services, and what customers should know..." },
  "ការណែនាំនេះនឹងបង្ហាញជាសាធារណៈនៅលើទំព័រហាងរបស់អ្នក (អតិបរមា 1,000 តួអក្សរ)។": { 'zh-CN': "此简介将公开显示在您的店铺页面（最多 1,000 个字符）。", en: "This bio will be public on your shop page (maximum 1,000 characters)." },
  "រក្សាទុកព័ត៌មានហាង": { 'zh-CN': "保存店铺信息", en: "Save shop information" },
  "ផ្ទាំងគ្រប់គ្រងប្រព័ន្ធ & អ្នកលក់": { 'zh-CN': "系统与卖家管理面板", en: "System & seller dashboard" },
  "សិទ្ធិអ្នកគ្រប់គ្រង": { 'zh-CN': "管理员权限", en: "Administrator access" },
  "ស្ថានភាពប្រព័ន្ធ (របៀបថែទាំ)": { 'zh-CN': "系统状态（维护模式）", en: "System status (Maintenance Mode)" },
  "បើកមុខងារកំពុងអភិវឌ្ឍន៍": { 'zh-CN': "启用维护模式", en: "Enable maintenance mode" },
  "ពេលបើក អ្នកទិញ និងអ្នកលក់មិនអាចប្រើផ្សារបានទេ។": { 'zh-CN': "启用后，买家和卖家将无法使用 Marketplace。", en: "When enabled, buyers and sellers cannot use the Marketplace." },
  "សារជូនដំណឹង": { 'zh-CN': "通知消息", en: "Notice message" },
  "រក្សាទុកស្ថានភាព": { 'zh-CN': "保存状态", en: "Save status" },
  "ការកំណត់ Brand & Hero បដា": { 'zh-CN': "品牌与主视觉横幅设置", en: "Brand & Hero Banner settings" },
  "ផ្សារអនឡាញ": { 'zh-CN': "网上商城", en: "Online marketplace" },
  "ទិញលក់ងាយៗ នៅជិតអ្នក": { 'zh-CN': "轻松买卖，就在您身边", en: "Easy buying and selling near you" },
  "ស្វែងរកទំនិញ...": { 'zh-CN': "搜索商品...", en: "Find products..." },
  "Hero Images (1-3 រូប)": { 'zh-CN': "主视觉图片（1-3 张）", en: "Hero images (1–3 images)" },
  "ចំណងជើងបដា": { 'zh-CN': "横幅标题", en: "Banner title" },
  "អត្ថបទពិពណ៌នាបដា": { 'zh-CN': "横幅描述", en: "Banner description" },
  "លុបរូបបដាចាស់ទាំងអស់": { 'zh-CN': "删除所有旧横幅图片", en: "Remove all previous banner images" },
  "គ្រប់គ្រង Poster ខាងស្ដាំ": { 'zh-CN': "管理右侧海报", en: "Manage right-side posters" },
  "Poster ផ្ដេក ១": { 'zh-CN': "横向海报 1", en: "Horizontal poster 1" },
  "Poster ផ្ដេក ២": { 'zh-CN': "横向海报 2", en: "Horizontal poster 2" },
  "Poster បញ្ឈរ": { 'zh-CN': "竖版海报", en: "Vertical poster" },
  "តំណ ពេលចុច https://...": { 'zh-CN': "点击时打开的链接 https://...", en: "Link to open when clicked https://..." },
  "បង្ហាញ Poster": { 'zh-CN': "显示海报", en: "Show poster" },
  "លុប Poster": { 'zh-CN': "删除海报", en: "Remove poster" },
  "រក្សាទុកការកំណត់ Brand & បដា": { 'zh-CN': "保存品牌和横幅设置", en: "Save brand & banner settings" },
  "ស្ថានភាព Telegram បូត": { 'zh-CN': "Telegram Bot 状态", en: "Telegram Bot status" },
  "ពិនិត្យបូត, ឆានែលនិងសិទ្ធិផ្ទុករូបភាព។": { 'zh-CN': "检查 Bot、频道和图片上传权限。", en: "Check the Bot, channel, and image upload permissions." },
  "ពិនិត្យស្ថានភាព": { 'zh-CN': "检查状态", en: "Check status" },
  "ចុច «ពិនិត្យស្ថានភាព» ដើម្បីពិនិត្យការភ្ជាប់ Telegram។": { 'zh-CN': "点击“检查状态”以检查 Telegram 连接。", en: "Click “Check status” to test the Telegram connection." },
  "គ្រប់គ្រងផលិតផល AURORA Computer": { 'zh-CN': "管理 AURORA Computer 商品", en: "Manage AURORA Computer products" },
  "បញ្ជីផលិតផល ASUS ទាំងអស់រៀបជា List។ ចុចលើផលិតផលដើម្បីបើក Popup កែប្រែ។ ព័ត៌មានអ្នកផ្គត់ផ្គង់បង្ហាញតែអ្នកគ្រប់គ្រង។": { 'zh-CN': "所有 ASUS 商品以列表显示。点击商品打开编辑弹窗。供应商信息仅管理员可见。", en: "All ASUS products are listed. Select a product to open the edit popup. Supplier details are Admin-only." },
  "ផ្ទុកឡើងវិញ": { 'zh-CN': "刷新", en: "Refresh" },
  "នាំចូលផលិតផលពីអ្នកផ្គត់ផ្គង់តាម URL": { 'zh-CN': "通过 URL 从供应商导入商品", en: "Import products from supplier URL" },
  "ស្កេនឥឡូវនេះ": { 'zh-CN': "立即扫描", en: "Scan now" },
  "ការផ្លាស់ប្តូរដែលត្រូវការអ្នកគ្រប់គ្រងពិនិត្យ": { 'zh-CN': "需要管理员审核的变更", en: "Changes requiring Admin review" },
  "កំពុងផ្ទុក...": { 'zh-CN': "加载中...", en: "Loading..." },
  "＋ បន្ថែមផលិតផលថ្មី": { 'zh-CN': "＋ 添加新商品", en: "＋ Add new product" },
  "បង្កើតផលិតផលថ្មី": { 'zh-CN': "创建新商品", en: "Create new product" },
  "ឈ្មោះផលិតផល *": { 'zh-CN': "商品名称 *", en: "Product name *" },
  "តម្លៃលក់ដំបូង ($) *": { 'zh-CN': "初始售价 ($) *", en: "Initial sale price ($) *" },
  "ស្តុកដំបូង": { 'zh-CN': "初始库存", en: "Initial stock" },
  "ពិពណ៌នា": { 'zh-CN': "描述", en: "Description" },
  "ឈ្មោះអ្នកផ្គត់ផ្គង់": { 'zh-CN': "供应商名称", en: "Supplier name" },
  "បង្កើតផលិតផល": { 'zh-CN': "创建商品", en: "Create product" },
  "ស្វែងរកផលិតផល": { 'zh-CN': "搜索商品", en: "Search products" },
  "ស្វែងរកតាមឈ្មោះ ឬប្រភេទ...": { 'zh-CN': "按名称或类别搜索...", en: "Search by name or category..." },
  "ស្វែងរករូបផលិតផលបន្ថែម": { 'zh-CN': "搜索更多商品图片", en: "Find more product images" },
  "ស្វែងរកតាមឈ្មោះផលិតផល រួចពិនិត្យម៉ូដែល និងរូបភាពមុនអនុម័ត។ រូបដែលអនុម័តនឹងបង្ហោះទៅ Telegram មុនបង្ហាញក្នុងវិចិត្រសាលរូបភាព។": { 'zh-CN': "按商品名称搜索，然后在批准前核对型号和图片。获批图片会先上传到 Telegram，再显示在图库中。", en: "Search by product name, then verify the model and image before approval. Approved images are uploaded to Telegram before appearing in the gallery." },
  "ស្វែងរកឈ្មោះផលិតផល...": { 'zh-CN': "搜索商品名称...", en: "Search product name..." },
  "វាយឈ្មោះផលិតផលដើម្បីចាប់ផ្តើម។": { 'zh-CN': "输入商品名称以开始。", en: "Enter a product name to begin." },
  "រូបភាពរង់ចាំអ្នកគ្រប់គ្រងអនុម័ត": { 'zh-CN': "等待管理员批准的图片", en: "Images awaiting Admin approval" },
  "គ្រប់គ្រងហាងផ្លូវការ": { 'zh-CN': "管理官方店铺", en: "Manage official shop" },
  "គ្រប់គ្រង AURORA Computer ដាច់ដោយឡែកពីហាងអ្នកលក់ធម្មតា។": { 'zh-CN': "将 AURORA Computer 与普通卖家店铺分开管理。", en: "Manage AURORA Computer separately from regular seller shops." },
  "មើលទំព័រហាង": { 'zh-CN': "查看店铺页面", en: "View shop page" },
  "កំពុងផ្ទុកព័ត៌មានហាង...": { 'zh-CN': "正在加载店铺信息...", en: "Loading shop information..." },
  "ការពិពណ៌នាហាង": { 'zh-CN': "店铺描述", en: "Shop description" },
  "មិនទាន់មានរូបសញ្ញា": { 'zh-CN': "尚无 Logo", en: "No logo yet" },
  "មិនទាន់មានគម្រប": { 'zh-CN': "尚无封面", en: "No cover yet" },
  "កំពុងរង់ចាំ": { 'zh-CN': "待处理", en: "Pending" },
  "បានអនុម័ត": { 'zh-CN': "已批准", en: "Approved" },
  "បានបដិសេធ": { 'zh-CN': "已拒绝", en: "Rejected" },
  "ពាក្យស្នើសុំអ្នកលក់": { 'zh-CN': "卖家申请", en: "Seller applications" },
  "សូមស្វាគមន៍មកកាន់ 7inOne": { 'zh-CN': "欢迎来到 7inOne", en: "Welcome to 7inOne" },
  "បង្កើតគណនី": { 'zh-CN': "创建账户", en: "Create account" },
  "ឈ្មោះរបស់អ្នក": { 'zh-CN': "您的姓名", en: "Your name" },
  "លេខទូរស័ព្ទ ឬ អ៊ីមែល": { 'zh-CN': "电话号码或电子邮件", en: "Phone number or email" },
  "ពាក្យសម្ងាត់": { 'zh-CN': "密码", en: "Password" },
  "បញ្ចូលពាក្យសម្ងាត់": { 'zh-CN': "输入密码", en: "Enter password" },
  "លេខកូដផ្ទៀងផ្ទាត់ SMS": { 'zh-CN': "短信验证码", en: "SMS verification code" },
  "បញ្ចូលលេខកូដ SMS": { 'zh-CN': "输入短信验证码", en: "Enter SMS code" },
  "ឬ ចូលគណនីតាម Telegram": { 'zh-CN': "或使用 Telegram 登录", en: "Or sign in with Telegram" },
  "ប្រើលេខទូរស័ព្ទ ឬអ៊ីមែលដែលភ្ជាប់ជាមួយគណនី 7inOne របស់អ្នក។": { 'zh-CN': "使用与您的 7inOne 账户关联的电话号码或电子邮件。", en: "Use the phone number or email linked to your 7inOne account." },
  "ភ្លេចពាក្យសម្ងាត់? សង្គ្រោះតាម Telegram": { 'zh-CN': "忘记密码？通过 Telegram 找回", en: "Forgot password? Recover via Telegram" },
  "Email គណនី 7inOne": { 'zh-CN': "7inOne 账户邮箱", en: "7inOne account email" },
  "អ្នកគ្រប់គ្រងមិនទាន់ភ្ជាប់ Telegram?": { 'zh-CN': "管理员尚未连接 Telegram？", en: "Admin Telegram not connected yet?" },
  "Admin Recovery Key": { km: "សោសង្គ្រោះអ្នកគ្រប់គ្រង", 'zh-CN': "管理员恢复密钥", en: "Admin recovery key" },
  "ភ្ជាប់ Telegram ទៅអ្នកគ្រប់គ្រង": { 'zh-CN': "将 Telegram 连接到管理员", en: "Connect Telegram to Admin" },
  "បើក Telegram បូតហើយចុច Start": { 'zh-CN': "打开 Telegram Bot 并点击 Start", en: "Open Telegram Bot and press Start" },
  "ផ្ញើ OTP ទៅ Telegram": { 'zh-CN': "将验证码发送到 Telegram", en: "Send OTP to Telegram" },
  "បញ្ចូលលេខកូដ Telegram": { 'zh-CN': "输入 Telegram 验证码", en: "Enter Telegram code" },
  "ផ្ទៀងផ្ទាត់ និងសង្គ្រោះគណនី": { 'zh-CN': "验证并恢复账户", en: "Verify & recover account" },
  "ត្រឡប់ទៅចូលគណនី": { 'zh-CN': "返回登录", en: "Back to sign in" },
  "លេខទូរស័ព្ទ / Telegram *": { 'zh-CN': "电话号码 / Telegram *", en: "Phone number / Telegram *" },
  "អាសយដ្ឋានហាង *": { 'zh-CN': "店铺地址 *", en: "Shop address *" },
  "ឯកសារផ្ទៀងផ្ទាត់ (ជាជម្រើសសម្រាប់អ្នកចុះឈ្មោះថ្មី)": { 'zh-CN': "验证文件（新注册用户可选）", en: "Verification document (optional for new sellers)" },
  "ចុចដើម្បីបង្ហោះឯកសារ": { 'zh-CN': "点击上传文件", en: "Click to upload document" },
  "បង្កើតហាង / ដាក់ស្នើផ្ទៀងផ្ទាត់": { 'zh-CN': "创建店铺 / 提交验证", en: "Create shop / submit verification" },
  "បន្ថែមទំនិញថ្មី": { 'zh-CN': "添加新商品", en: "Add new product" },
  "ឈ្មោះទំនិញ *": { 'zh-CN': "商品名称 *", en: "Product name *" },
  "តម្លៃ (USD) *": { 'zh-CN': "价格 (USD) *", en: "Price (USD) *" },
  "ប្រភេទ *": { 'zh-CN': "类别 *", en: "Category *" },
  "ជ្រើសរើសប្រភេទ": { 'zh-CN': "选择类别", en: "Select category" },
  "ផ្នែករង / Subcategory": { 'zh-CN': "子类别 / Subcategory", en: "Subcategory" },
  "ជ្រើសរើសផ្នែករង": { 'zh-CN': "选择子类别", en: "Select subcategory" },
  "ប្រភេទលម្អិត / Detailed Type": { 'zh-CN': "详细类型 / Detailed Type", en: "Detailed type" },
  "ជ្រើសរើសប្រភេទលម្អិត": { 'zh-CN': "选择详细类型", en: "Select detailed type" },
  "ទីតាំងផលិតផល * (ជ្រើសរើសដល់កម្រិតភូមិ)": { 'zh-CN': "商品位置 *（请选择到村级）", en: "Product location * (select down to village level)" },
  "ជ្រើសរើសរាជធានី/ខេត្ត": { 'zh-CN': "选择首都/省", en: "Select province" },
  "ជ្រើសរើសស្រុក/ខណ្ឌ": { 'zh-CN': "选择县/区", en: "Select district" },
  "ជ្រើសរើសឃុំ/សង្កាត់": { 'zh-CN': "选择乡/分区", en: "Select commune" },
  "ជ្រើសរើសភូមិ": { 'zh-CN': "选择村", en: "Select village" },
  "កំណត់ទីតាំងនេះជាលំនាំដើម": { 'zh-CN': "将此位置设为默认位置", en: "Set this as the default location" },
  "Google Maps តំណ (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "Google Maps 链接（选填）", en: "Google Maps link (optional)" },
  "YouTube Video តំណ (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "YouTube 视频链接（选填）", en: "YouTube video link (optional)" },
  "ភ្ជាប់វីដេអូ ១ ក្នុងវិចិត្រសាលរូបភាព · គាំទ្រ YouTube Video និង Shorts": { 'zh-CN': "在图库中添加 1 个视频 · 支持 YouTube 视频和 Shorts", en: "Add 1 video to the gallery · YouTube videos and Shorts supported" },
  "ប្រើរួចស្អាត": { 'zh-CN': "二手，状态良好", en: "Used, in good condition" },
  "ថ្មី ១០០%": { 'zh-CN': "全新 100%", en: "Brand new" },
  "ល្អដូចថ្មី": { 'zh-CN': "近乎全新", en: "Like new" },
  "ការពិពណ៌នាសង្ខេប (បង្ហាញលើកាតទំនិញ) *": { 'zh-CN': "简短描述（显示在商品卡片上）*", en: "Short description (shown on product card) *" },
  "សរសេរមួយបន្ទាត់ម្តងៗ (អតិបរមា ៣ បន្ទាត់)...": { 'zh-CN': "每行填写一条（最多 3 行）...", en: "Write one item per line (maximum 3 lines)..." },
  "ការពិពណ៌នាលម្អិត": { 'zh-CN': "详细描述", en: "Detailed description" },
  "សរសេរព័ត៌មានលម្អិតពេញលេញអំពីទំនិញ...": { 'zh-CN': "填写商品的完整详细信息...", en: "Write full details about the product..." },
  "រូបភាពទំនិញ (អតិបរមា ១០ រូប)": { 'zh-CN': "商品图片（最多 10 张）", en: "Product images (up to 10)" },
  "ជ្រើសរើសរូបភាពផលិតផល": { 'zh-CN': "选择商品图片", en: "Choose product images" },
  "JPG / PNG / WEBP · រូបនីមួយៗមិនលើស ២០MB": { 'zh-CN': "JPG / PNG / WEBP · 每张图片不超过 20MB", en: "JPG / PNG / WEBP · Each image up to 20MB" },
  "បន្ថែមរូប": { 'zh-CN': "添加图片", en: "Add image" },
  "កំពុងបង្ហោះរូបភាព...": { 'zh-CN': "正在上传图片...", en: "Uploading images..." },
  "ចុច «កំណត់ជារូបមេ» លើរូបដែលអ្នកចង់ឲ្យបង្ហាញមុនគេ។ អាចដាក់បានអតិបរមា ១០ រូប។": { 'zh-CN': "点击“设为主图”以选择首先显示的图片。最多可上传 10 张。", en: "Click “Set as main image” to choose the first image shown. Up to 10 images allowed." },
  "រក្សាទុកទំនិញ": { 'zh-CN': "保存商品", en: "Save product" },
  "តើអ្នកចង់បង្ហោះអ្វី?": { 'zh-CN': "您想发布什么？", en: "What would you like to post?" },
  "ជ្រើសរើសប្រភេទប្រកាស ដើម្បីបន្ត": { 'zh-CN': "选择帖子类型以继续", en: "Choose a listing type to continue" },
  "ផលិតផល": { 'zh-CN': "商品", en: "Product" },
  "ទំនិញថ្មី និងមួយទឹក": { 'zh-CN': "全新和二手商品", en: "New and used items" },
  "ការងារ": { 'zh-CN': "职位", en: "Jobs" },
  "ជ្រើសរើសបុគ្គលិក និងប្រកាសការងារ": { 'zh-CN': "招聘员工和发布职位", en: "Recruitment and job listings" },
  "ផ្ទះ ដី ខុនដូ និងអចលនទ្រព្យផ្សេងៗ": { 'zh-CN': "房屋、土地、公寓及其他房产", en: "Houses, land, condos and other properties" },
  "បង្ហោះប្រកាសការងារ": { 'zh-CN': "发布招聘信息", en: "Post a job" },
  "បំពេញព័ត៌មានការងារ និងលក្ខខណ្ឌជ្រើសរើស": { 'zh-CN': "填写职位信息和招聘要求", en: "Enter job details and requirements" },
  "មុខតំណែង / Job Title *": { 'zh-CN': "职位名称 / Job Title *", en: "Job title *" },
  "ក្រុមហ៊ុន / អ្នកជ្រើសរើស": { 'zh-CN': "公司 / 招聘方", en: "Company / Recruiter" },
  "ឈ្មោះក្រុមហ៊ុន": { 'zh-CN': "公司名称", en: "Company name" },
  "ទីតាំងការងារ * (ជ្រើសរើសដល់កម្រិតភូមិ)": { 'zh-CN': "工作地点 *（请选择到村级）", en: "Job location * (select down to village level)" },
  "ផ្នែករង": { 'zh-CN': "子类别", en: "Subcategory" },
  "ជ្រើសរើសមុខតំណែង": { 'zh-CN': "选择职位", en: "Select position" },
  "ពេញម៉ោង": { 'zh-CN': "全职", en: "Full-time" },
  "ក្រៅម៉ោង": { 'zh-CN': "兼职", en: "Part-time" },
  "កិច្ចសន្យា": { 'zh-CN': "合同制", en: "Contract" },
  "ហាត់ការ": { 'zh-CN': "实习", en: "Internship" },
  "ម៉ោងធ្វើការ": { 'zh-CN': "工作时间", en: "Work schedule" },
  "ឧ. 8:00 ព្រឹក - 5:00 ល្ងាច": { 'zh-CN': "例如：上午 8:00 - 下午 5:00", en: "e.g. 8:00 AM - 5:00 PM" },
  "ប្រាក់ខែអប្បបរមា (USD)": { 'zh-CN': "最低薪资 (USD)", en: "Minimum salary (USD)" },
  "ប្រាក់ខែអតិបរមា (USD)": { 'zh-CN': "最高薪资 (USD)", en: "Maximum salary (USD)" },
  "របៀបបង្ហាញប្រាក់ខែ": { 'zh-CN': "薪资周期", en: "Salary period" },
  "ប្រចាំខែ": { 'zh-CN': "每月", en: "Monthly" },
  "ប្រចាំម៉ោង": { 'zh-CN': "每小时", en: "Hourly" },
  "ចរចា": { 'zh-CN': "面议", en: "Negotiable" },
  "បទពិសោធន៍": { 'zh-CN': "工作经验", en: "Experience" },
  "កម្រិតសិក្សា": { 'zh-CN': "学历要求", en: "Education level" },
  "ឧ. 1-2 ឆ្នាំ / មិនទាមទារ": { 'zh-CN': "例如：1-2 年 / 不限", en: "e.g. 1–2 years / Not required" },
  "ឧ. បរិញ្ញាបត្រ / មិនកំណត់": { 'zh-CN': "例如：学士 / 不限", en: "e.g. Bachelor's degree / Not specified" },
  "ភ្ជាប់វីដេអូណែនាំការងារ (16:9)": { 'zh-CN': "添加职位介绍视频 (16:9)", en: "Attach a job introduction video (16:9)" },
  "ព័ត៌មានលម្អិត និងតួនាទីការងារ *": { 'zh-CN': "职位详情和工作职责 *", en: "Job details and responsibilities *" },
  "ពិពណ៌នាអំពីតួនាទី ភារកិច្ច និងលក្ខខណ្ឌ...": { 'zh-CN': "描述职位、职责和要求...", en: "Describe the role, responsibilities and requirements..." },
  "ជំនាញដែលត្រូវការ (បំបែកដោយសញ្ញាក្បៀស)": { 'zh-CN': "所需技能（用逗号分隔）", en: "Required skills (comma-separated)" },
  "អត្ថប្រយោជន៍ (បំបែកដោយសញ្ញាក្បៀស)": { 'zh-CN': "福利待遇（用逗号分隔）", en: "Benefits (comma-separated)" },
  "រូបភាពការងារ / រូបសញ្ញា (JPG/PNG/WEBP · អតិបរមា ១០ រូប · 20MB/រូប)": { 'zh-CN': "职位图片 / Logo（JPG/PNG/WEBP · 最多 10 张 · 每张 20MB）", en: "Job images / Logo (JPG/PNG/WEBP · up to 10 · 20MB each)" },
  "ជ្រើសរើសរូបភាពច្រើន": { 'zh-CN': "选择多张图片", en: "Select multiple images" },
  "0 / ១០ រូបបានជ្រើសរើស": { 'zh-CN': "已选择 0 / 10 张图片", en: "0 / 10 images selected" },
  "មិនទាន់មានរូបភាពទេ": { 'zh-CN': "暂无图片", en: "No images yet" },
  "ជ្រើសរើសរូបភាពរហូតដល់ ១០ រូប": { 'zh-CN': "最多选择 10 张图片", en: "Select up to 10 images" },
  "រូបទី១ ជារូបមេ · អាចប្តូររូបមេ លុបរូប និងរៀបលំដាប់បាន": { 'zh-CN': "第 1 张为主图 · 可更换主图、删除图片和调整顺序", en: "Image 1 is the main image · Change the main image, delete and reorder images" },
  "បង្ហោះការងារ": { 'zh-CN': "发布职位", en: "Post job" },
  "បង្ហោះអចលនទ្រព្យ": { 'zh-CN': "发布房产", en: "Post property" },
  "ព័ត៌មានលក់ ជួល និងលក្ខណៈសម្បត្តិអចលនទ្រព្យ": { 'zh-CN': "填写出售、出租和房产属性信息", en: "Sale, rental and property details" },
  "ប្រភេទអចលនទ្រព្យ *": { 'zh-CN': "房产类别 *", en: "Property type *" },
  "ចំណងជើងប្រកាស *": { 'zh-CN': "帖子标题 *", en: "Listing title *" },
  "តម្លៃ (USD)": { 'zh-CN': "价格 (USD)", en: "Price (USD)" },
  "រយៈពេល / ប្រភេទតម្លៃ": { 'zh-CN': "价格周期 / 类型", en: "Price period / type" },
  "តម្លៃសរុប": { 'zh-CN': "总价", en: "Total price" },
  "ទំហំ (m²)": { 'zh-CN': "面积 (m²)", en: "Area (m²)" },
  "បន្ទប់គេង": { 'zh-CN': "卧室", en: "Bedrooms" },
  "បន្ទប់ទឹក": { 'zh-CN': "浴室", en: "Bathrooms" },
  "ទីតាំងអចលនទ្រព្យ * (ជ្រើសរើសដល់កម្រិតភូមិ)": { 'zh-CN': "房产位置 *（请选择到村级）", en: "Property location * (select down to village level)" },
  "បង្ហាញត្រឹមភូមិ": { 'zh-CN': "显示到村级", en: "Shown down to village level" },
  "ភ្ជាប់វីដេអូណែនាំអចលនទ្រព្យ (16:9)": { 'zh-CN': "添加房产介绍视频 (16:9)", en: "Attach a property introduction video (16:9)" },
  "ការពិពណ៌នាលម្អិត *": { 'zh-CN': "详细描述 *", en: "Detailed description *" },
  "ពិពណ៌នាព័ត៌មានលម្អិត...": { 'zh-CN': "填写详细信息...", en: "Describe the details..." },
  "រូបភាពអចលនទ្រព្យ (JPG/PNG/WEBP · អតិបរមា ១០ រូប · 20MB/រូប)": { 'zh-CN': "房产图片（JPG/PNG/WEBP · 最多 10 张 · 每张 20MB）", en: "Property images (JPG/PNG/WEBP · up to 10 · 20MB each)" },
  "ស្នើសុំតម្លៃរបស់អ្នក": { 'zh-CN': "提交您的报价", en: "Make your offer" },
  "តម្លៃដែលអ្នកចង់ទិញ (USD)": { 'zh-CN': "您的购买报价 (USD)", en: "Your offer price (USD)" },
  "សារជូនអ្នកលក់": { 'zh-CN': "给卖家的留言", en: "Message to seller" },
  "សួស្តី ខ្ញុំចាប់អារម្មណ៍លើទំនិញនេះ...": { 'zh-CN': "您好，我对这件商品感兴趣...", en: "Hello, I'm interested in this item..." },
  "ផ្ញើសំណើតម្លៃ": { 'zh-CN': "发送报价", en: "Send offer" },
  "ឆាតអ្នកទិញ និងអ្នកលក់": { 'zh-CN': "买家与卖家聊天", en: "Buyer & seller chat" },
  "សន្ទនាផ្ទាល់ជាមួយអ្នកលក់ និងអ្នកទិញ": { 'zh-CN': "与卖家和买家直接对话", en: "Chat directly with sellers and buyers" },
  "ត្រឡប់ទៅឆាតទាំងអស់": { 'zh-CN': "返回所有聊天", en: "Back to all chats" },
  "បិទសំឡេង": { 'zh-CN': "静音", en: "Mute" },
  "បង្រួមឆាត": { 'zh-CN': "收起聊天", en: "Minimize chat" },
  "ប្រអប់សារ": { 'zh-CN': "收件箱", en: "Inbox" },
  "ធ្វើបច្ចុប្បន្នភាព": { 'zh-CN': "刷新", en: "Refresh" },
  "កំពុងផ្ទុកសារ": { 'zh-CN': "正在加载消息", en: "Loading messages" },
  "ត្រឡប់ទៅប្រអប់សារ": { 'zh-CN': "返回收件箱", en: "Back to inbox" },
  "ជ្រើសរើសសន្ទនា": { 'zh-CN': "选择对话", en: "Select a conversation" },
  "ព័ត៌មានផលិតផលនឹងបង្ហាញនៅទីនេះ": { 'zh-CN': "商品信息将在此显示", en: "Product information will appear here" },
  "ជ្រើសរើសសន្ទនាមួយ ដើម្បីចាប់ផ្ដើម។": { 'zh-CN': "选择一个对话以开始。", en: "Select a conversation to start." },
  "ផ្ញើរូបភាព": { 'zh-CN': "发送图片", en: "Send image" },
  "សរសេរសារ…": { 'zh-CN': "输入消息...", en: "Write a message..." },
  "ផ្ញើសារ": { 'zh-CN': "发送消息", en: "Send message" },
  "មើលវីដេអូ YouTube": { 'zh-CN': "观看 YouTube 视频", en: "Watch YouTube video" },
  "វីដេអូប្រកាស": { 'zh-CN': "帖子视频", en: "Listing video" },
  "បិទវីដេអូ": { 'zh-CN': "关闭视频", en: "Close video" },
  "បិទរូបភាព": { 'zh-CN': "关闭图片", en: "Close image" },
  "រូបមុន": { 'zh-CN': "上一张", en: "Previous image" },
  "រូបបន្ទាប់": { 'zh-CN': "下一张", en: "Next image" },
  "រូបភាពទំនិញពង្រីក": { 'zh-CN': "放大的商品图片", en: "Enlarged product image" },
  "ប្រព័ន្ធកំពុងអភិវឌ្ឍន៍": { 'zh-CN': "系统正在维护", en: "System under maintenance" },
  "ទម្រង់អភិវឌ្ឍន៍ (មើលជាមុនសម្រាប់អ្នកគ្រប់គ្រង)": { 'zh-CN': "维护模式（管理员预览）", en: "Maintenance mode (Admin preview)" },
  "ម៉ាក / Brand": { 'zh-CN': "品牌", en: "Brand" },
  "ពណ៌": { 'zh-CN': "颜色", en: "Color" },
  "ម៉ូដែល / Model": { 'zh-CN': "型号", en: "Model" },
  "ផ្ទះល្វែង": { 'zh-CN': "公寓", en: "Apartment" },
  "ផ្ទះអាជីវកម្ម": { 'zh-CN': "商业房屋", en: "Commercial property" },
  "ដីពាណិជ្ជកម្ម": { 'zh-CN': "商业用地", en: "Commercial land" },
  "ចំនួនជាន់": { 'zh-CN': "楼层数", en: "Number of floors" },
  "ចរចាប្រាក់ខែ": { 'zh-CN': "薪资面议", en: "Salary negotiable" },
  "ការិយាល័យ": { 'zh-CN': "办公室", en: "Office" },
  "ឃ្លាំង": { 'zh-CN': "仓库", en: "Warehouse" },
  "វីឡា": { 'zh-CN': "别墅", en: "Villa" },
  "ជំនាញបច្ចេកទេស": { 'zh-CN': "技术技能", en: "Technical skills" },
  "ភាសា": { 'zh-CN': "语言", en: "Language" },
  "វេនការងារ": { 'zh-CN': "工作班次", en: "Work shift" },
  "ប្លង់កម្មសិទ្ធិ": { 'zh-CN': "产权证", en: "Ownership title" },
  "ប្រាក់កក់": { 'zh-CN': "押金", en: "Deposit" },
  "ជាន់ទី": { 'zh-CN': "楼层", en: "Floor" },
  "ទាក់ទងសួរតម្លៃ": { 'zh-CN': "请联系询价", en: "Contact for price" },
  "មិនទាមទារ": { 'zh-CN': "不要求", en: "Not required" },
  "មិនទាមទារបទពិសោធន៍": { 'zh-CN': "无需经验", en: "No experience required" },
  "ប្រភេទរង": { 'zh-CN': "子类别", en: "Subcategory" },
  "ទំហំ": { 'zh-CN': "尺寸", en: "Size" },
  "មិនទាន់មានការពិពណ៌នាលម្អិតទេ។": { 'zh-CN': "暂无详细说明。", en: "No detailed description yet." },
  "ចម្លងលេខសម្គាល់ទំនិញ": { 'zh-CN': "复制商品 ID", en: "Copy Product ID" },
  "ផ្សេងៗ": { 'zh-CN': "其他", en: "Other" },
  "កំពុងរក្សាទុក...": { 'zh-CN': "正在保存...", en: "Saving..." },
  "កំពុងបង្ហោះ...": { 'zh-CN': "正在上传...", en: "Uploading..." },
  "ផ្ទះ": { 'zh-CN': "房屋", en: "House" },
  "ដី": { 'zh-CN': "土地", en: "Land" },
  "ខុនដូ": { 'zh-CN': "公寓楼", en: "Condominium" },
  "ទំហំដី (m²)": { 'zh-CN': "土地面积 (m²)", en: "Land area (m²)" },
  "ទំហំសំណង់ (m²)": { 'zh-CN': "建筑面积 (m²)", en: "Building area (m²)" },
  "ប្រភេទប្លង់": { 'zh-CN': "产权类型", en: "Title type" },
  "សម្ភារៈ": { 'zh-CN': "家具", en: "Furnishing" },
  "ដីកសិកម្ម": { 'zh-CN': "农业用地", en: "Agricultural land" },
  "ដីឧស្សាហកម្ម": { 'zh-CN': "工业用地", en: "Industrial land" },
  "ដីចម្ការ": { 'zh-CN': "种植园土地", en: "Plantation land" },
  "វិញ្ញាបនបត្រ": { 'zh-CN': "证书", en: "Certificate" },
  "ប្រភេទផ្ទះ": { 'zh-CN': "房屋类型", en: "House type" },
  "ចំណតរថយន្ត": { 'zh-CN': "停车位", en: "Parking space" },
  "ទំហំមុខដី": { 'zh-CN': "土地临街宽度", en: "Land frontage" },
  "ទំហំបណ្តោយ": { 'zh-CN': "土地长度", en: "Land length" },
  "ផ្លូវចូល": { 'zh-CN': "通道", en: "Access road" },
  "ប្រភេទអាជីវកម្ម": { 'zh-CN': "业务类型", en: "Business type" },
  "ទំហំសំណង់": { 'zh-CN': "建筑面积", en: "Building size" },
  "ចំណត": { 'zh-CN': "停车位", en: "Parking" },
  "មិនអាចបើកសន្ទនាបានទេ។": { 'zh-CN': "无法打开聊天。", en: "Could not open the chat." },
  "ផលិតផលស្រដៀង": { 'zh-CN': "相似商品", en: "Similar products" },
  "ការតភ្ជាប់បង្ហោះត្រូវបានផ្អាក។": { 'zh-CN': "上传连接已暂停。", en: "The upload connection has been paused." },
  "ការបញ្ចូលរូបភាពត្រូវបានបោះបង់។": { 'zh-CN': "图片上传已取消。", en: "Image upload was cancelled." },
  "គម្របរបស់គណនី": { 'zh-CN': "账户封面", en: "Account cover" },
  "អ្នកលក់ផ្ទៀងផ្ទាត់": { 'zh-CN': "已认证卖家", en: "Verified seller" },
  "អ្នកលក់ទូទៅ · អាចផ្ទៀងផ្ទាត់ដោយស្ម័គ្រចិត្ត": { 'zh-CN': "普通卖家 · 可自愿申请认证", en: "Regular seller · Verification is optional" },
  "មិនទាន់មានការផុសទេ។ ចាប់ផ្ដើមចែករំលែកមុនគេ!": { 'zh-CN': "还没有帖子。来分享第一条吧！", en: "No posts yet. Be the first to share!" },
  "រូបភាពដែលបានផុស": { 'zh-CN': "已发布的图片", en: "Posted images" },
  "ផុស Story": { 'zh-CN': "发布动态", en: "Post a Story" },
  "ផុសរូបភាព": { 'zh-CN': "发布图片", en: "Post an image" },
  "ប្រើរួច": { 'zh-CN': "二手", en: "Used" },
  "ប្រកាសថ្មីៗទាំងអស់": { 'zh-CN': "所有最新帖子", en: "All recent posts" },
  "7inOne — ផ្សារទិញលក់អនឡាញនៅកម្ពុជា": { km: "7inOne — ផ្សារទិញលក់អនឡាញនៅកម្ពុជា", en: "7inOne — Cambodia Online Marketplace", 'zh-CN': "7inOne — 柬埔寨在线交易市场" },
  "ពណ៌ស្រស់": { km: "ពណ៌ស្រស់", en: "Colorful", 'zh-CN': "彩色模式" },
  "Favorite Deals": { km: "ការផ្តល់ជូនដែលអ្នកចូលចិត្ត", en: "Favorite Deals", 'zh-CN': "精选优惠" },
  "Brand Store": { km: "ហាងម៉ាកផ្លូវការ", en: "Brand Store", 'zh-CN': "品牌店铺" },
  "Limited Offers": { km: "ការផ្តល់ជូនមានកំណត់", en: "Limited Offers", 'zh-CN': "限时优惠" },
  "Grocery Mart": { km: "ផ្សារទំនិញប្រើប្រាស់ប្រចាំថ្ងៃ", en: "Grocery Mart", 'zh-CN': "日用杂货" },
  "By Platform": { km: "តាមវេទិកា", en: "By Platform", 'zh-CN': "按平台浏览" },
  "Style 25% Off": { km: "បញ្ចុះតម្លៃ ២៥% លើម៉ូដ", en: "Style 25% Off", 'zh-CN': "时尚商品优惠 25%" },
  "Delivery & Coupons": { km: "ការដឹកជញ្ជូន និងគូប៉ុង", en: "Delivery & Coupons", 'zh-CN': "配送与优惠券" },
  "Special Offers": { km: "ការផ្តល់ជូនពិសេស", en: "Special Offers", 'zh-CN': "特别优惠" },
  "CATEGORIES": { km: "ប្រភេទ", en: "Categories", 'zh-CN': "分类" },
  "Home": { km: "ទំព័រដើម", en: "Home", 'zh-CN': "首页" },
  "Category": { km: "ប្រភេទ", en: "Category", 'zh-CN': "分类" },
  "IT & Technology": { km: "បច្ចេកវិទ្យាព័ត៌មាន និងបច្ចេកវិទ្យា", en: "IT & Technology", 'zh-CN': "信息技术与科技" },
  "សម្អាតតម្រងទាំងអស់": { km: "សម្អាតតម្រងទាំងអស់", en: "Clear all filters", 'zh-CN': "清除所有筛选" },
  "7INONE CAREERS": { km: "ការងារ 7INONE", en: "7INONE CAREERS", 'zh-CN': "7INONE 招聘" },
  "Office & Administration": { km: "ការិយាល័យ និងរដ្ឋបាល", en: "Office & Administration", 'zh-CN': "办公室与行政" },
  "Sales & Marketing": { km: "ការលក់ និងទីផ្សារ", en: "Sales & Marketing", 'zh-CN': "销售与市场营销" },
  "Transport & Delivery": { km: "ដឹកជញ្ជូន និងចែកចាយ", en: "Transport & Delivery", 'zh-CN': "运输与配送" },
  "Restaurant & Hotel": { km: "ភោជនីយដ្ឋាន និងសណ្ឋាគារ", en: "Restaurant & Hotel", 'zh-CN': "餐饮与酒店" },
  "Construction & Engineering": { km: "សំណង់ និងវិស្វកម្ម", en: "Construction & Engineering", 'zh-CN': "建筑与工程" },
  "Education": { km: "អប់រំ", en: "Education", 'zh-CN': "教育" },
  "Healthcare": { km: "សុខាភិបាល", en: "Healthcare", 'zh-CN': "医疗健康" },
  "Factory & Manufacturing": { km: "រោងចក្រ និងផលិតកម្ម", en: "Factory & Manufacturing", 'zh-CN': "工厂与制造" },
  "Agriculture": { km: "កសិកម្ម", en: "Agriculture", 'zh-CN': "农业" },
  "Beauty & Services": { km: "សម្រស់ និងសេវាកម្ម", en: "Beauty & Services", 'zh-CN': "美容与服务" },
  "Other Jobs": { km: "ការងារផ្សេងៗ", en: "Other Jobs", 'zh-CN': "其他工作" },
  "0 ការងារ": { km: "0 ការងារ", en: "0 jobs", 'zh-CN': "0 个职位" },
  "7INONE MEMBER": { km: "សមាជិក 7INONE", en: "7INONE MEMBER", 'zh-CN': "7INONE 会员" },
  "ACCOUNT PROFILE": { km: "ប្រវត្តិរូបគណនី", en: "ACCOUNT PROFILE", 'zh-CN': "账户资料" },
  "ACCOUNT SETTINGS": { km: "ការកំណត់គណនី", en: "ACCOUNT SETTINGS", 'zh-CN': "账户设置" },
  "ទីតាំង / ខេត្ត": { km: "ទីតាំង / ខេត្ត", en: "Location / Province", 'zh-CN': "位置 / 省份" },
  "សៀមរាប": { km: "សៀមរាប", en: "Siem Reap", 'zh-CN': "暹粒" },
  "បាត់ដំបង": { km: "បាត់ដំបង", en: "Battambang", 'zh-CN': "马德望" },
  "ព្រះសីហនុ": { km: "ព្រះសីហនុ", en: "Preah Sihanouk", 'zh-CN': "西哈努克" },
  "កំពង់ចាម": { km: "កំពង់ចាម", en: "Kampong Cham", 'zh-CN': "磅 Cham" },
  "កំពត": { km: "កំពត", en: "Kampot", 'zh-CN': "贡布" },
  "តាកែវ": { km: "តាកែវ", en: "Takeo", 'zh-CN': "茶胶" },
  "កណ្តាល": { km: "កណ្តាល", en: "Kandal", 'zh-CN': "干丹" },
  "អំពីខ្ញុំ": { km: "អំពីខ្ញុំ", en: "About me", 'zh-CN': "关于我" },
  "រក្សាទុកការកែប្រែ": { km: "រក្សាទុកការកែប្រែ", en: "Save changes", 'zh-CN': "保存更改" },
  "LOGIN": { km: "ចូលគណនី", en: "LOGIN", 'zh-CN': "登录" },
  "Connect Bot": { km: "ភ្ជាប់បូត", en: "Connect Bot", 'zh-CN': "连接机器人" },
  "Brand & Hero Banner": { km: "ម៉ាកយីហោ និងបដាមេ", en: "Brand & Hero Banner", 'zh-CN': "品牌与主横幅" },
  "Official Shop Management": { km: "ការគ្រប់គ្រងហាងផ្លូវការ", en: "Official Shop Management", 'zh-CN': "官方店铺管理" },
  "Seller Verification": { km: "ការផ្ទៀងផ្ទាត់អ្នកលក់", en: "Seller Verification", 'zh-CN': "卖家认证" },
  "Header Logo": { km: "រូបសញ្ញា Header", en: "Header Logo", 'zh-CN': "页眉标志" },
  "Browser Favicon": { km: "រូបសញ្ញា Browser", en: "Browser Favicon", 'zh-CN': "浏览器图标" },
  "ឈ្មោះ Brand": { km: "ឈ្មោះម៉ាក", en: "Brand name", 'zh-CN': "品牌名称" },
  "អក្សរតូចក្រោមរូបសញ្ញា": { km: "អក្សររងក្រោមរូបសញ្ញា", en: "Logo subtitle", 'zh-CN': "标志副标题" },
  "Hero Badge": { km: "ស្លាកបដាមេ", en: "Hero Badge", 'zh-CN': "主横幅标签" },
  "Preview": { km: "មើលជាមុន", en: "Preview", 'zh-CN': "预览" },
  "ការកំណត់ Brand បច្ចុប្បន្ន": { km: "ការកំណត់ម៉ាកបច្ចុប្បន្ន", en: "Current brand settings", 'zh-CN': "当前品牌设置" },
  "កែព័ត៌មានហាង": { km: "កែព័ត៌មានហាង", en: "Edit shop information", 'zh-CN': "编辑店铺信息" },
  "កែព័ត៌មានហាងផ្លូវការ": { km: "កែព័ត៌មានហាងផ្លូវការ", en: "Edit official shop information", 'zh-CN': "编辑官方店铺信息" },
  "កែប្រែព័ត៌មានសាធារណៈរបស់ AURORA Computer": { km: "កែប្រែព័ត៌មានសាធារណៈរបស់ AURORA Computer", en: "Edit AURORA Computer public information", 'zh-CN': "编辑 AURORA Computer 公开信息" },
  "Shop ID": { km: "លេខសម្គាល់ហាង", en: "Shop ID", 'zh-CN': "店铺 ID" },
  "Official Shop": { km: "ហាងផ្លូវការ", en: "Official Shop", 'zh-CN': "官方店铺" },
  "ឈ្មោះហាង": { km: "ឈ្មោះហាង", en: "Shop name", 'zh-CN': "店铺名称" },
  "រូបសញ្ញាហាង": { km: "រូបសញ្ញាហាង", en: "Shop logo", 'zh-CN': "店铺标志" },
  "គម្របហាង": { km: "រូបភាពគម្របហាង", en: "Shop cover", 'zh-CN': "店铺封面" },
  "SELLER VERIFICATION": { km: "ការផ្ទៀងផ្ទាត់អ្នកលក់", en: "SELLER VERIFICATION", 'zh-CN': "卖家认证" },
  "ពិនិត្យ និងគ្រប់គ្រងសំណើចុះឈ្មោះអ្នកលក់": { km: "ពិនិត្យ និងគ្រប់គ្រងសំណើចុះឈ្មោះអ្នកលក់", en: "Review and manage seller registration requests", 'zh-CN': "审核和管理卖家注册申请" },
  "បែងចែកផលិតផលដែលបានផុស និងផលិតផលរង់ចាំពិនិត្យ។ បង្ហាញ ១០ ក្នុងមួយទំព័រ និងកែប្រែតាម Drawer។ ព័ត៌មានអ្នកផ្គត់ផ្គង់បង្ហាញតែអ្នកគ្រប់គ្រង។": { km: "បែងចែកផលិតផលដែលបានផុស និងផលិតផលរង់ចាំពិនិត្យ។ បង្ហាញ ១០ មុខក្នុងមួយទំព័រ និងកែតាមផ្ទាំង Drawer។ ព័ត៌មានអ្នកផ្គត់ផ្គង់បង្ហាញតែអ្នកគ្រប់គ្រងប៉ុណ្ណោះ។", en: "Separate published products from products pending review. Show 10 per page and edit in the drawer. Supplier details are Admin-only.", 'zh-CN': "区分已发布商品和待审核商品。每页显示 10 件，并通过侧边编辑面板修改。供应商信息仅管理员可见。" },
  "OpenCart Adapter": { km: "អាដាប់ទ័រ OpenCart", en: "OpenCart Adapter", 'zh-CN': "OpenCart 适配器" },
  "ស្កេន MSI, Dell និង Lenovo រៀងរាល់ ១២ ម៉ោង។ ផ្ទៀងផ្ទាត់ ៣ ដំណាក់កាល មុន Update តម្លៃ/ស្តុក។ ផលិតផលបាត់ជាប់គ្នា ១៤ ថ្ងៃ នឹងលាក់ចេញពីហាង។": { km: "ស្កេន MSI, Dell និង Lenovo រៀងរាល់ ១២ ម៉ោង។ ផ្ទៀងផ្ទាត់ ៣ ដំណាក់កាល មុនធ្វើបច្ចុប្បន្នភាពតម្លៃ/ស្តុក។ ផលិតផលដែលបាត់ជាប់គ្នា ១៤ ថ្ងៃ នឹងត្រូវលាក់ពីហាង។", en: "Scan MSI, Dell, and Lenovo every 12 hours. Verify through three stages before updating prices or stock. Products missing for 14 consecutive days will be hidden from the shop.", 'zh-CN': "每 12 小时扫描 MSI、Dell 和 Lenovo。更新价格或库存前需经过三阶段验证。连续 14 天未找到的商品将从店铺隐藏。" },
  "Category *": { km: "ប្រភេទទំនិញ *", en: "Category *", 'zh-CN': "商品分类 *" },
  "Supplier URL (Admin only)": { km: "URL របស់អ្នកផ្គត់ផ្គង់ (សម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ)", en: "Supplier URL (Admin only)", 'zh-CN': "供应商网址（仅管理员）" },
  "Supplier Price ($)": { km: "តម្លៃអ្នកផ្គត់ផ្គង់ ($)", en: "Supplier Price ($)", 'zh-CN': "供应商价格（美元）" },
  "Supplier Product Code": { km: "លេខកូដផលិតផលរបស់អ្នកផ្គត់ផ្គង់", en: "Supplier Product Code", 'zh-CN': "供应商商品编号" },
  "ផលិតផលបានផុសរួច": { km: "ផលិតផលដែលបានផុសរួច", en: "Published products", 'zh-CN': "已发布商品" },
  "ផលិតផលរង់ចាំពិនិត្យ": { km: "ផលិតផលរង់ចាំពិនិត្យ", en: "Products pending review", 'zh-CN': "待审核商品" },
  "មិនមានផលិតផលរង់ចាំអ្នកគ្រប់គ្រងពិនិត្យទេ។": { en: "No products are pending Admin review.", 'zh-CN': "没有待管理员审核的商品。" },
  "កំពុងផ្ទុកផលិតផល...": { km: "កំពុងផ្ទុកផលិតផល...", en: "Loading products...", 'zh-CN': "正在加载商品..." },
  "7inOne · ទីផ្សារទិញលក់អនឡាញទំនុកចិត្តខ្ពស់នៅកម្ពុជា": { km: "7inOne · ទីផ្សារអនឡាញដែលអាចទុកចិត្តបាននៅកម្ពុជា", en: "7inOne · Trusted online marketplace in Cambodia", 'zh-CN': "7inOne · 柬埔寨值得信赖的在线交易市场" },
  "គណនី": { km: "គណនី", en: "Account", 'zh-CN': "账户" },
  "ហាងខ្ញុំ": { km: "ហាងរបស់ខ្ញុំ", en: "My shop", 'zh-CN': "我的店铺" },
  "សារ": { km: "សារ", en: "Messages", 'zh-CN': "消息" },
  "7INONE ACCOUNT": { km: "គណនី 7INONE", en: "7INONE ACCOUNT", 'zh-CN': "7INONE 账户" },
  "បន្តជាមួយ Google": { km: "បន្តជាមួយ Google", en: "Continue with Google", 'zh-CN': "使用 Google 继续" },
  "ឬ ប្រើអ៊ីមែល / លេខទូរស័ព្ទ": { km: "ឬប្រើអ៊ីមែល / លេខទូរស័ព្ទ", en: "Or use email / phone number", 'zh-CN': "或使用电子邮箱 / 手机号码" },
  "JPG, PNG ឬ WEBP · ទំហំអតិបរមា 20MB": { km: "JPG, PNG ឬ WEBP · ទំហំអតិបរមា 20MB", en: "JPG, PNG, or WEBP · Maximum size 20MB", 'zh-CN': "JPG、PNG 或 WEBP · 最大 20MB" },
  "ប្រភព៖ DataEF / MLMUPC · Cambodia Geographical List 2025 · មិនត្រូវការលេខផ្ទះ/ផ្លូវ": { km: "ប្រភព៖ DataEF / MLMUPC · បញ្ជីភូមិសាស្ត្រកម្ពុជាឆ្នាំ ២០២៥ · មិនត្រូវការលេខផ្ទះ/ផ្លូវ", en: "Source: DataEF / MLMUPC · Cambodia Geographical List 2025 · House/street number not required", 'zh-CN': "来源：DataEF / MLMUPC · 2025 柬埔寨地理列表 · 无需填写门牌号或街道" },
  "0/140 · 1/3 ជួរ": { km: "0/140 · ជួរទី 1 ក្នុងចំណោម 3", en: "0/140 · Row 1 of 3", 'zh-CN': "0/140 · 第 1/3 行" },
  "JOB LISTING": { km: "ប្រកាសការងារ", en: "JOB LISTING", 'zh-CN': "招聘信息" },
  "ប្រភេទការងារ *": { km: "ប្រភេទការងារ *", en: "Job category *", 'zh-CN': "工作类别 *" },
  "មុខតំណែងលម្អិត": { km: "មុខតំណែងលម្អិត", en: "Specific position", 'zh-CN': "具体职位" },
  "Freelance": { km: "ការងារឯករាជ្យ", en: "Freelance", 'zh-CN': "自由职业" },
  "+ បន្ថែមរូប": { km: "+ បន្ថែមរូបភាព", en: "+ Add image", 'zh-CN': "+ 添加图片" },
  "REAL ESTATE LISTING": { km: "ប្រកាសអចលនទ្រព្យ", en: "REAL ESTATE LISTING", 'zh-CN': "房产信息" },
  "ប្រភេទលម្អិត": { km: "ប្រភេទលម្អិត", en: "Specific type", 'zh-CN': "具体类型" },
  "ប្រភព៖ DataEF / MLMUPC · Cambodia Geographical List 2025 · បង្ហាញត្រឹមភូមិ": { km: "ប្រភព៖ DataEF / MLMUPC · បញ្ជីភូមិសាស្ត្រកម្ពុជាឆ្នាំ ២០២៥ · បង្ហាញត្រឹមកម្រិតភូមិ", en: "Source: DataEF / MLMUPC · Cambodia Geographical List 2025 · Shown down to village level", 'zh-CN': "来源：DataEF / MLMUPC · 2025 柬埔寨地理列表 · 显示至村级" },
  "PRICE OFFER": { km: "ការស្នើសុំតម្លៃ", en: "PRICE OFFER", 'zh-CN': "价格报价" },
  "កំពុងផ្ទុកសារ...": { km: "កំពុងផ្ទុកសារ...", en: "Loading messages...", 'zh-CN': "正在加载消息..." },
  "7INONE · SYSTEM UPDATE": { km: "7INONE · ការធ្វើបច្ចុប្បន្នភាពប្រព័ន្ធ", en: "7INONE · SYSTEM UPDATE", 'zh-CN': "7INONE · 系统更新" },
  "Admin Login": { km: "ចូលគណនីអ្នកគ្រប់គ្រង", en: "Admin Login", 'zh-CN': "管理员登录" },
  "កំពុងស្ថិតក្នុងទម្រង់អភិវឌ្ឍន៍ (មើលជាមុនសម្រាប់អ្នកគ្រប់គ្រង)": { km: "កំពុងស្ថិតក្នុងទម្រង់សាកល្បងសម្រាប់អ្នកគ្រប់គ្រង", en: "Development mode (Admin Preview)", 'zh-CN': "当前处于开发模式（管理员预览）" },
  "7INONE PICKS": { km: "ជម្រើសពិសេសពី 7INONE", en: "7INONE PICKS", 'zh-CN': "7INONE 精选" },
  "Marketplace highlights": { km: "ចំណុចពិសេសនៃផ្សារ", en: "Marketplace highlights", 'zh-CN': "市场亮点" },
  "Featured banners": { km: "បដាពិសេស", en: "Featured banners", 'zh-CN': "精选横幅" },
  "Featured promotion placeholder": { km: "រូបភាពជំនួសសម្រាប់ប្រូម៉ូសិន", en: "Featured promotion placeholder", 'zh-CN': "促销占位图" },
  "New arrivals placeholder": { km: "រូបភាពជំនួសសម្រាប់ទំនិញថ្មី", en: "New arrivals placeholder", 'zh-CN': "新品占位图" },
  "Special offers placeholder": { km: "រូបភាពជំនួសសម្រាប់ការផ្តល់ជូនពិសេស", en: "Special offers placeholder", 'zh-CN': "特惠占位图" },
  "Previous banner": { km: "បដាមុន", en: "Previous banner", 'zh-CN': "上一个横幅" },
  "Next banner": { km: "បដាបន្ទាប់", en: "Next banner", 'zh-CN': "下一个横幅" },
  "Banner 1": { km: "បដា១", en: "Banner 1", 'zh-CN': "横幅 1" },
  "Banner 2": { km: "បដា២", en: "Banner 2", 'zh-CN': "横幅 2" },
  "Banner 3": { km: "បដា៣", en: "Banner 3", 'zh-CN': "横幅 3" },
  "Shop new arrivals placeholder": { km: "រូបភាពជំនួសសម្រាប់ទំនិញថ្មី", en: "Shop new arrivals placeholder", 'zh-CN': "新品店铺占位图" },
  "Featured deals placeholder": { km: "រូបភាពជំនួសសម្រាប់ការផ្តល់ជូន", en: "Featured deals placeholder", 'zh-CN': "精选优惠占位图" },
  "New arrivals": { km: "ទំនិញថ្មីៗ", en: "New arrivals", 'zh-CN': "新品上架" },
  "Featured finds": { km: "ទំនិញពិសេស", en: "Featured finds", 'zh-CN': "精选好物" },
  "7INONE MARKETPLACE": { km: "ទីផ្សារអនឡាញ 7INONE", en: "7INONE MARKETPLACE", 'zh-CN': "7INONE 网上商城" },
  "Discover something you’ll love.": { km: "ស្វែងរកអ្វីដែលអ្នកនឹងពេញចិត្ត។", en: "Discover something you’ll love.", 'zh-CN': "发现心仪好物。" },
  "Explore trusted shops and great finds.": { km: "ស្វែងរកហាងដែលគួរឱ្យទុកចិត្ត និងទំនិញល្អៗ។", en: "Explore trusted shops and great finds.", 'zh-CN': "探索值得信赖的店铺与精选好物。" },
  "NEW ARRIVALS": { km: "ទំនិញថ្មីៗ", en: "NEW ARRIVALS", 'zh-CN': "新品上架" },
  "Find your next favorite thing.": { km: "ស្វែងរកទំនិញដែលអ្នកចូលចិត្តបន្ទាប់។", en: "Find your next favorite thing.", 'zh-CN': "发现下一件心仪好物。" },
  "Browse new products from local sellers.": { km: "មើលទំនិញថ្មីៗពីអ្នកលក់ក្នុងស្រុក។", en: "Browse new products from local sellers.", 'zh-CN': "浏览本地卖家的新品。" },
  "Good finds. One marketplace.": { km: "ទំនិញល្អៗ នៅក្នុងផ្សារតែមួយ។", en: "Good finds. One marketplace.", 'zh-CN': "好物汇聚，一站购齐。" },
  "Shop across categories in one place.": { km: "ទិញទំនិញគ្រប់ប្រភេទនៅកន្លែងតែមួយ។", en: "Shop across categories in one place.", 'zh-CN': "一个平台，选购多个品类。" },
  "EXPLORE MORE": { km: "ស្វែងយល់បន្ថែម", en: "EXPLORE MORE", 'zh-CN': "探索更多" },
  // Shared multi-store inventory interface
  "គ្រប់គ្រងស្តុក": { km: "គ្រប់គ្រងស្តុក", en: "Stock Management", 'zh-CN': "库存管理" },
  "INVENTORY MANAGEMENT": { km: "គ្រប់គ្រងស្តុក", en: "INVENTORY MANAGEMENT", 'zh-CN': "库存管理" },
  "ការបន្តសុពលភាព": { km: "ការបន្តសុពលភាព", en: "Renewals", 'zh-CN': "商品续期" },
  "តាមដានផលិតផល និងកាលបរិច្ឆេទបន្តសុពលភាព": { km: "តាមដានផលិតផល និងកាលបរិច្ឆេទបន្តសុពលភាព", en: "Track products and listing renewal dates", 'zh-CN': "跟踪商品和续期日期" },
  "បន្ថែមផលិតផល": { km: "បន្ថែមផលិតផល", en: "Add product", 'zh-CN': "添加商品" },
  "ផលិតផលសរុប": { km: "ផលិតផលសរុប", en: "Total products", 'zh-CN': "商品总数" },
  "ដល់ពេល Renew": { km: "ដល់ពេល Renew", en: "Due to renew", 'zh-CN': "待续期" },
  "ផុតសុពលភាព": { km: "ផុតសុពលភាព", en: "Expired", 'zh-CN': "已过期" },
  "ទិន្នន័យបង្ហាញតាមហាងដែលអ្នកកំពុងគ្រប់គ្រង": { km: "ទិន្នន័យបង្ហាញតាមហាងដែលអ្នកកំពុងគ្រប់គ្រង", en: "Showing data for the shop you manage", 'zh-CN': "仅显示您所管理店铺的数据" },
  "ទិដ្ឋភាពស្តុក": { km: "ទិដ្ឋភាពស្តុក", en: "Inventory overview", 'zh-CN': "库存概览" },
  "សង្ខេបស្ថានភាពផលិតផលក្នុងហាងរបស់អ្នក": { km: "សង្ខេបស្ថានភាពផលិតផលក្នុងហាងរបស់អ្នក", en: "A summary of your shop's products", 'zh-CN': "您店铺商品状态摘要" },
  "មើលផលិតផល": { km: "មើលផលិតផល", en: "View products", 'zh-CN': "查看商品" },
  "ស្តុកជិតអស់": { km: "ស្តុកជិតអស់", en: "Low stock", 'zh-CN': "库存不足" },
  "ត្រូវការយកចិត្តទុកដាក់": { km: "ត្រូវការយកចិត្តទុកដាក់", en: "Needs attention", 'zh-CN': "需要关注" },
  "ជ្រើសរើសផលិតផលដែលអាច Renew ទាំងអស់": { km: "ជ្រើសរើសផលិតផលដែលអាច Renew ទាំងអស់", en: "Select all renewable products", 'zh-CN': "选择所有可续期商品" },
  "Renew ដែលបានជ្រើស": { km: "Renew ដែលបានជ្រើស", en: "Renew selected", 'zh-CN': "续期所选商品" },
  "មិនមានផលិតផលដល់ពេល Renew ទេ": { km: "មិនមានផលិតផលដល់ពេល Renew ទេ", en: "No products are due for renewal", 'zh-CN': "目前没有到期商品" },
  "Renew ផលិតផលជាក្រុម": { km: "Renew ផលិតផលជាក្រុម", en: "Bulk renew products", 'zh-CN': "批量续期商品" },
  "សូមជ្រើសរើសផលិតផលដែលអាច Renew បាន។": { km: "សូមជ្រើសរើសផលិតផលដែលអាច Renew បាន។", en: "Select products that are eligible for renewal.", 'zh-CN': "请选择符合续期条件的商品。" },
  "ផលិតផលអាច Renew បាន": { km: "ផលិតផលអាច Renew បាន", en: "Products eligible for renewal", 'zh-CN': "符合续期条件的商品" },
  "ជ្រើសរើសផលិតផលអាច Renew ក្នុងបញ្ជីនេះទាំងអស់": { km: "ជ្រើសរើសផលិតផលអាច Renew ក្នុងបញ្ជីនេះទាំងអស់", en: "Select all renewable products in this view", 'zh-CN': "选择此列表中所有可续期商品" },
  "មិនកំណត់ចំនួន": { km: "មិនកំណត់ចំនួន", en: "Unlimited quantity", 'zh-CN': "不限数量" },
  // Stock, store catalogue, buyer reviews
  "ស្តុក": { 'zh-CN': "库存", en: "Stock" },
  "ចំនួនស្តុក": { 'zh-CN': "库存数量", en: "Stock quantity" },
  "ចំនួនស្តុក (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "库存数量（可选）", en: "Stock quantity (optional)" },
  "មិនកំណត់": { 'zh-CN': "不限", en: "Unlimited" },
  "ឆាតជាមួយហាង": { 'zh-CN': "与店铺聊天", en: "Chat with shop" },
  "ចុចដើម្បីបើកសន្ទនា": { 'zh-CN': "点击打开对话", en: "Tap to open the conversation" },
  "ប្រភេទមេ": { 'zh-CN': "主类别", en: "Main categories" },
  "តម្រងទំនិញក្នុងហាង": { 'zh-CN': "店铺筛选", en: "Shop filters" },
  "ទំនិញក្នុងហាង": { 'zh-CN': "店铺商品", en: "Shop products" },
  "តម្លៃខ្ពស់បំផុត": { 'zh-CN': "最高价格", en: "Maximum price" },
  "មិនមានទំនិញដែលត្រូវនឹងការស្វែងរកទេ": { 'zh-CN': "没有符合搜索的商品", en: "No products match your search" },
  "សូមសាកល្បងពាក្យស្វែងរក ឬតម្រងផ្សេង។": { 'zh-CN': "请尝试其他搜索词或筛选条件。", en: "Try another search or filter." },
  "កម្ពុជា": { 'zh-CN': "柬埔寨", en: "Cambodia" },
  "រូបពីអ្នកទិញ": { 'zh-CN': "买家图片", en: "Buyer photos" },
  "មានរូបភាព": { 'zh-CN': "有图片", en: "With photos" },
  "បានទិញ": { 'zh-CN': "已购买", en: "Purchased" },
  "មិនទាន់មានការវាយតម្លៃ": { 'zh-CN': "暂无评价", en: "No reviews yet" },
  "មិនមានការវាយតម្លៃតាមតម្រងនេះទេ": { 'zh-CN': "没有符合此筛选的评价", en: "No reviews match this filter" },
  "សាកជ្រើសតម្រងផ្សេង។": { 'zh-CN': "请尝试其他筛选。", en: "Try another filter." },
  "អ្នកទិញដំបូងគេ អាចចែករំលែកបទពិសោធន៍ និងរូបភាពនៅទីនេះ។": { 'zh-CN': "成为第一位在这里分享体验和图片的买家。", en: "Be the first buyer to share your experience and photos here." },
  "ចែករំលែកបទពិសោធន៍ទិញទំនិញ": { 'zh-CN': "分享您的购物体验", en: "Share your buying experience" },
  "ជ្រើសរើសផ្កាយ ១ ដល់ ៥ និងសរសេរមតិយោបល់របស់អ្នក។": { 'zh-CN': "选择 1 至 5 星并写下您的评价。", en: "Choose 1 to 5 stars and write your review." },
  "ការបញ្ជាទិញដែលបានបញ្ចប់": { 'zh-CN': "已完成的订单", en: "Completed order" },
  "មតិយោបល់ (មិនចាំបាច់)": { 'zh-CN': "评价（可选）", en: "Review (optional)" },
  "រូបភាព (មិនចាំបាច់ · អតិបរមា ៥)": { 'zh-CN': "图片（可选 · 最多 5 张）", en: "Photos (optional · up to 5)" },
  "បន្ថែមរូបភាព": { 'zh-CN': "添加图片", en: "Add photos" },
  "ដករូបនេះចេញ": { 'zh-CN': "移除此图片", en: "Remove this photo" },
  "ផ្ញើការវាយតម្លៃ": { 'zh-CN': "提交评价", en: "Submit review" },
  "អាចដាក់រូបបានអតិបរមា ៥ រូប។": { 'zh-CN': "最多可添加 5 张图片。", en: "You can add up to 5 photos." },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។": { 'zh-CN': "请使用不超过 10MB 的 JPG / PNG / WEBP。", en: "Use JPG / PNG / WEBP up to 10MB." },
  "រូបភាពត្រូវជា JPG, PNG ឬ WEBP មិនលើស ៥ រូប និងមិនលើស 20MB ក្នុងមួយរូប។": { 'zh-CN': "图片须为 JPG、PNG 或 WEBP，最多 5 张，每张不超过 10MB。", en: "Photos must be JPG, PNG or WEBP, up to 5 photos and 10MB each." },
  "មិនអាចផ្ទុករូបភាពបានទេ។ សូមព្យាយាមម្តងទៀត។": { 'zh-CN': "无法上传图片，请重试。", en: "Could not upload the photos. Please try again." },
  // Chat: online + archive
  "អនឡាញ": { 'zh-CN': "在线", en: "Online" },
  "បណ្ណសារ": { 'zh-CN': "归档", en: "Archive" },
  "← ប្រអប់សារ": { 'zh-CN': "← 收件箱", en: "← Inbox" },
  "ដាក់ក្នុងបណ្ណសារ": { 'zh-CN': "归档", en: "Archive" },
  "យកចេញពីបណ្ណសារ": { 'zh-CN': "取消归档", en: "Unarchive" },
  "មិនមានសន្ទនាក្នុងបណ្ណសារទេ។": { 'zh-CN': "没有已归档的对话。", en: "No archived conversations." },
  "បានដាក់សន្ទនាក្នុងបណ្ណសារ។": { 'zh-CN': "对话已归档。", en: "Conversation archived." },
  "បានយកសន្ទនាចេញពីបណ្ណសារ។": { 'zh-CN': "对话已移回收件箱。", en: "Conversation moved back to the inbox." },
  "មិនអាចរក្សាទុកសន្ទនាក្នុងបណ្ណសារបានទេ។": { 'zh-CN': "无法归档对话。", en: "Could not archive the conversation." },
  "សួរអំពីផលិតផលនេះ": { 'zh-CN': "咨询此商品", en: "Ask about this product" },
  // Product types (3rd level)
  "Gaming Laptop": { 'zh-CN': "游戏本", en: "Gaming Laptop" },
  "Office / Business": { 'zh-CN': "办公 / 商务", en: "Office / Business" },
  "សម្រាប់សិស្ស": { 'zh-CN': "学生适用", en: "For students" },
  "Design & Creator": { 'zh-CN': "设计 / 创作", en: "Design & Creator" },
  "Thin & Light": { 'zh-CN': "轻薄本", en: "Thin & Light" },
  "2-in-1 / Touch": { 'zh-CN': "二合一 / 触屏", en: "2-in-1 / Touch" },
  "Workstation": { 'zh-CN': "工作站", en: "Workstation" },
  "Gaming PC": { 'zh-CN': "游戏主机", en: "Gaming PC" },
  "Office PC": { 'zh-CN': "办公主机", en: "Office PC" },
  "Mini PC": { 'zh-CN': "迷你主机", en: "Mini PC" },
  "Server": { 'zh-CN': "服务器", en: "Server" },
  "Office AIO": { 'zh-CN': "办公一体机", en: "Office AIO" },
  "Home AIO": { 'zh-CN': "家用一体机", en: "Home AIO" },
  "Touch AIO": { 'zh-CN': "触屏一体机", en: "Touch AIO" },
  "Gaming Monitor": { 'zh-CN': "电竞显示器", en: "Gaming Monitor" },
  "Office Monitor": { 'zh-CN': "办公显示器", en: "Office Monitor" },
  "Design Monitor (4K)": { 'zh-CN': "设计显示器 (4K)", en: "Design Monitor (4K)" },
  "Curved Monitor": { 'zh-CN': "曲面显示器", en: "Curved Monitor" },
  "Portable Monitor": { 'zh-CN': "便携显示器", en: "Portable Monitor" },
  "CPU": { 'zh-CN': "处理器", en: "CPU" },
  "RAM": { 'zh-CN': "内存", en: "RAM" },
  "GPU / VGA": { 'zh-CN': "显卡", en: "GPU / VGA" },
  "Motherboard": { 'zh-CN': "主板", en: "Motherboard" },
  "HDD": { 'zh-CN': "机械硬盘", en: "HDD" },
  "SATA SSD": { 'zh-CN': "SATA 固态硬盘", en: "SATA SSD" },
  "NVMe / M.2 SSD": { 'zh-CN': "NVMe / M.2 固态硬盘", en: "NVMe / M.2 SSD" },
  "External SSD": { 'zh-CN': "移动固态硬盘", en: "External SSD" },
  "USB Flash Drive": { 'zh-CN': "U 盘", en: "USB Flash Drive" },
  "Power Supply": { 'zh-CN': "电源", en: "Power Supply" },
  "Case & Cooling": { 'zh-CN': "机箱 / 散热", en: "Case & Cooling" },
  "Backpack": { 'zh-CN': "双肩包", en: "Backpack" },
  "Sleeve": { 'zh-CN': "内胆包", en: "Sleeve" },
  "Messenger Bag": { 'zh-CN': "单肩包", en: "Messenger Bag" },
  "Mechanical Keyboard": { 'zh-CN': "机械键盘", en: "Mechanical Keyboard" },
  "Wireless Keyboard": { 'zh-CN': "无线键盘", en: "Wireless Keyboard" },
  "Gaming Keyboard": { 'zh-CN': "游戏键盘", en: "Gaming Keyboard" },
  "Office Keyboard": { 'zh-CN': "办公键盘", en: "Office Keyboard" },
  "Wireless Mouse": { 'zh-CN': "无线鼠标", en: "Wireless Mouse" },
  "Gaming Mouse": { 'zh-CN': "游戏鼠标", en: "Gaming Mouse" },
  "Office Mouse": { 'zh-CN': "办公鼠标", en: "Office Mouse" },
  "Trackpad": { 'zh-CN': "触控板", en: "Trackpad" },
  "Laptop Charger": { 'zh-CN': "笔记本充电器", en: "Laptop Charger" },
  "USB-C / PD Charger": { 'zh-CN': "USB-C / PD 充电器", en: "USB-C / PD Charger" },
  "Power Bank": { 'zh-CN': "充电宝", en: "Power Bank" },
  "HDMI / DisplayPort": { 'zh-CN': "HDMI / DP 线", en: "HDMI / DisplayPort" },
  "USB-C Hub": { 'zh-CN': "USB-C 扩展坞", en: "USB-C Hub" },
  "Adapter": { 'zh-CN': "转接头", en: "Adapter" },
  "Network Cable": { 'zh-CN': "网线", en: "Network Cable" },
  "Webcam": { 'zh-CN': "摄像头", en: "Webcam" },
  "Microphone": { 'zh-CN': "麦克风", en: "Microphone" },
  "Headphones": { 'zh-CN': "头戴耳机", en: "Headphones" },
  "Earbuds": { 'zh-CN': "入耳式耳机", en: "Earbuds" },
  "Gaming Headset": { 'zh-CN': "游戏耳机", en: "Gaming Headset" },
  "Speaker": { 'zh-CN': "音箱", en: "Speaker" },
  "Laptop Stand": { 'zh-CN': "笔记本支架", en: "Laptop Stand" },
  "Mouse Pad": { 'zh-CN': "鼠标垫", en: "Mouse Pad" },
  "Cooling Pad": { 'zh-CN': "散热垫", en: "Cooling Pad" },
  "Other Accessories": { 'zh-CN': "其他配件", en: "Other Accessories" },
  "iPhone": { 'zh-CN': "iPhone", en: "iPhone" },
  "Samsung Galaxy": { 'zh-CN': "三星 Galaxy", en: "Samsung Galaxy" },
  "Xiaomi / Redmi": { 'zh-CN': "小米 / 红米", en: "Xiaomi / Redmi" },
  "OPPO": { 'zh-CN': "OPPO", en: "OPPO" },
  "Vivo": { 'zh-CN': "vivo", en: "Vivo" },
  "Huawei": { 'zh-CN': "华为", en: "Huawei" },
  "ទូរស័ព្ទផ្សេងៗ": { 'zh-CN': "其他手机", en: "Other phones" },
  "iPad": { 'zh-CN': "iPad", en: "iPad" },
  "Android Tablet": { 'zh-CN': "安卓平板", en: "Android Tablet" },
  "Kids Tablet": { 'zh-CN': "儿童平板", en: "Kids Tablet" },
  "Laptop": { 'zh-CN': "笔记本电脑", en: "Laptop" },
  "Desktop PC": { 'zh-CN': "台式电脑", en: "Desktop PC" },
  "Case & Cover": { 'zh-CN': "手机壳", en: "Case & Cover" },
  "Screen Protector": { 'zh-CN': "屏幕保护膜", en: "Screen Protector" },
  "Charger & Cable": { 'zh-CN': "充电器 / 数据线", en: "Charger & Cable" },
  "Phone Holder": { 'zh-CN': "手机支架", en: "Phone Holder" },
  "Mirrorless": { 'zh-CN': "无反相机", en: "Mirrorless" },
  "DSLR": { 'zh-CN': "单反相机", en: "DSLR" },
  "Action Camera": { 'zh-CN': "运动相机", en: "Action Camera" },
  "Camera Lens": { 'zh-CN': "镜头", en: "Camera Lens" },
  "Security Camera": { 'zh-CN': "监控摄像头", en: "Security Camera" },
  "Gaming Console": { 'zh-CN': "游戏机", en: "Gaming Console" },
  "Controller": { 'zh-CN': "手柄", en: "Controller" },
  "Games": { 'zh-CN': "游戏", en: "Games" },
  "Router": { 'zh-CN': "路由器", en: "Router" },
  "Switch": { 'zh-CN': "交换机", en: "Switch" },
  "Wi-Fi Extender": { 'zh-CN': "Wi-Fi 扩展器", en: "Wi-Fi Extender" },
  "4G / 5G Modem": { 'zh-CN': "4G / 5G 随身WiFi", en: "4G / 5G Modem" },
  "Printer": { 'zh-CN': "打印机", en: "Printer" },
  "Scanner": { 'zh-CN': "扫描仪", en: "Scanner" },
  "Ink & Toner": { 'zh-CN': "墨水 / 碳粉", en: "Ink & Toner" },
  "Software License": { 'zh-CN': "软件授权", en: "Software License" },
  "Antivirus": { 'zh-CN': "杀毒软件", en: "Antivirus" },
  "Microsoft Office": { 'zh-CN': "Microsoft Office", en: "Microsoft Office" },
  "Smartwatch": { 'zh-CN': "智能手表", en: "Smartwatch" },
  "Smart Home": { 'zh-CN': "智能家居", en: "Smart Home" },
  "TV": { 'zh-CN': "电视", en: "TV" },
  "Other Electronics": { 'zh-CN': "其他电子产品", en: "Other Electronics" },
  "Sedan": { 'zh-CN': "轿车", en: "Sedan" },
  "SUV": { 'zh-CN': "SUV", en: "SUV" },
  "Crossover": { 'zh-CN': "跨界车", en: "Crossover" },
  "Pickup": { 'zh-CN': "皮卡", en: "Pickup" },
  "Van": { 'zh-CN': "面包车", en: "Van" },
  "Luxury Car": { 'zh-CN': "豪华车", en: "Luxury Car" },
  "Electric Car": { 'zh-CN': "电动车", en: "Electric Car" },
  "Hybrid Car": { 'zh-CN': "混动车", en: "Hybrid Car" },
  "Scooter": { 'zh-CN': "踏板车", en: "Scooter" },
  "Underbone": { 'zh-CN': "弯梁摩托", en: "Underbone" },
  "Sport Motorcycle": { 'zh-CN': "跑车摩托", en: "Sport Motorcycle" },
  "Electric Motorcycle": { 'zh-CN': "电动摩托", en: "Electric Motorcycle" },
  "Tuk Tuk": { 'zh-CN': "嘟嘟车", en: "Tuk Tuk" },
  "Remork": { 'zh-CN': "摩托拖车", en: "Remork" },
  "Truck": { 'zh-CN': "卡车", en: "Truck" },
  "Mini Truck": { 'zh-CN': "小货车", en: "Mini Truck" },
  "Bus": { 'zh-CN': "客车", en: "Bus" },
  "Bicycle": { 'zh-CN': "自行车", en: "Bicycle" },
  "Mountain Bike": { 'zh-CN': "山地车", en: "Mountain Bike" },
  "E-Bike": { 'zh-CN': "电动自行车", en: "E-Bike" },
  "Kids Bike": { 'zh-CN': "儿童自行车", en: "Kids Bike" },
  "Engine Parts": { 'zh-CN': "发动机配件", en: "Engine Parts" },
  "Tires & Wheels": { 'zh-CN': "轮胎 / 轮毂", en: "Tires & Wheels" },
  "Battery": { 'zh-CN': "电瓶", en: "Battery" },
  "Helmet": { 'zh-CN': "头盔", en: "Helmet" },
  "Accessories": { 'zh-CN': "配件", en: "Accessories" },
  "អាវ": { 'zh-CN': "上衣", en: "Tops" },
  "ខោ": { 'zh-CN': "裤子", en: "Pants" },
  "អាវក្រៅ": { 'zh-CN': "外套", en: "Jackets" },
  "ឈុតកីឡា": { 'zh-CN': "运动服", en: "Sportswear" },
  "ឈុតផ្លូវការ": { 'zh-CN': "正装", en: "Formal wear" },
  "រ៉ូប": { 'zh-CN': "连衣裙", en: "Dresses" },
  "សំពត់": { 'zh-CN': "半身裙", en: "Skirts" },
  "ក្មេងប្រុស": { 'zh-CN': "男童", en: "Boys" },
  "ក្មេងស្រី": { 'zh-CN': "女童", en: "Girls" },
  "ទារក": { 'zh-CN': "婴儿", en: "Baby" },
  "ស្បែកជើងកីឡា": { 'zh-CN': "运动鞋", en: "Sneakers" },
  "ស្បែកជើងផ្លូវការ": { 'zh-CN': "正装鞋", en: "Formal shoes" },
  "ស្បែកជើងផ្ទាត់": { 'zh-CN': "凉拖鞋", en: "Sandals" },
  "ស្បែកជើងកែងចោត": { 'zh-CN': "高跟鞋", en: "High heels" },
  "កាបូបដៃ": { 'zh-CN': "手提包", en: "Handbags" },
  "កាបូបស្ពាយ": { 'zh-CN': "挎包", en: "Shoulder bags" },
  "កាបូបលុយ": { 'zh-CN': "钱包", en: "Wallets" },
  "វ៉ាលី": { 'zh-CN': "行李箱", en: "Luggage" },
  "នាឡិកា": { 'zh-CN': "手表", en: "Watches" },
  "វ៉ែនតា": { 'zh-CN': "眼镜", en: "Glasses" },
  "គ្រឿងអលង្ការ": { 'zh-CN': "首饰", en: "Jewelry" },
  "គ្រែ": { 'zh-CN': "床", en: "Beds" },
  "ពូក": { 'zh-CN': "床垫", en: "Mattresses" },
  "ទូខោអាវ": { 'zh-CN': "衣柜", en: "Wardrobes" },
  "តុតុបតែងមុខ": { 'zh-CN': "梳妆台", en: "Dressing tables" },
  "សាឡុង": { 'zh-CN': "沙发", en: "Sofas" },
  "តុកាហ្វេ": { 'zh-CN': "茶几", en: "Coffee tables" },
  "ទូទូរទស្សន៍": { 'zh-CN': "电视柜", en: "TV stands" },
  "ធ្នើរ": { 'zh-CN': "置物架", en: "Shelves" },
  "តុបាយ": { 'zh-CN': "餐桌", en: "Dining tables" },
  "កៅអី": { 'zh-CN': "椅子", en: "Chairs" },
  "ទូចាន": { 'zh-CN': "碗柜", en: "Kitchen cabinets" },
  "គ្រឿងប្រើប្រាស់ផ្ទះបាយ": { 'zh-CN': "厨房用品", en: "Kitchenware" },
  "តុការិយាល័យ": { 'zh-CN': "办公桌", en: "Office desks" },
  "កៅអីការិយាល័យ": { 'zh-CN': "办公椅", en: "Office chairs" },
  "ទូឯកសារ": { 'zh-CN': "文件柜", en: "File cabinets" },
  "ភ្លើងបំភ្លឺ": { 'zh-CN': "灯具", en: "Lighting" },
  "វាំងនន": { 'zh-CN': "窗帘", en: "Curtains" },
  "កំរាល": { 'zh-CN': "地毯", en: "Rugs" },
  "គ្រឿងតុបតែង": { 'zh-CN': "装饰品", en: "Decor" },
  // Product tags
  "តម្លៃសមរម្យ": { 'zh-CN': "实惠", en: "Budget" },
  "ថ្មីក្នុងប្រអប់": { 'zh-CN': "全新未拆", en: "New in box" },
  "មានធានា": { 'zh-CN': "有保修", en: "Warranty" },
  "ដឹកជញ្ជូនដល់ផ្ទះ": { 'zh-CN': "送货上门", en: "Home delivery" },
  "ស្រាល ងាយកាន់": { 'zh-CN': "轻薄便携", en: "Lightweight" },
  "ថ្មប្រើបានយូរ": { 'zh-CN': "长续航", en: "Long battery life" },
  "សម្រាប់ Laptop": { 'zh-CN': "笔记本适用", en: "For laptops" },
  "កាមេរ៉ាល្អ": { 'zh-CN': "拍照好", en: "Great camera" },
  "ពីរស៊ីម": { 'zh-CN': "双卡", en: "Dual SIM" },
  "សន្សំប្រេង": { 'zh-CN': "省油", en: "Fuel saving" },
  "ក្រដាសពន្ធគ្រប់": { 'zh-CN': "手续齐全", en: "Full papers" },
  "សម្រាប់គ្រួសារ": { 'zh-CN': "家用", en: "For families" },
  "បុរស": { 'zh-CN': "男士", en: "Men" },
  "នារី": { 'zh-CN': "女士", en: "Women" },
  "កុមារ": { 'zh-CN': "儿童", en: "Kids" },
  "ទៅធ្វើការ": { 'zh-CN': "通勤", en: "Workwear" },
  "កីឡា": { 'zh-CN': "运动", en: "Sports" },
  "បន្ទប់ទទួលភ្ញៀវ": { 'zh-CN': "客厅", en: "Living room" },
  "ផ្ទះបាយ": { 'zh-CN': "厨房", en: "Kitchen" },
  "កន្លែងតូច": { 'zh-CN': "小空间", en: "Small spaces" },
  "ជិតសាលារៀន": { 'zh-CN': "近学校", en: "Near schools" },
  "ជិតផ្សារ": { 'zh-CN': "近市场", en: "Near markets" },
  "មានចំណត": { 'zh-CN': "有停车位", en: "Parking" },
  "ស្លាក": { 'zh-CN': "标签", en: "Tags" },
  "ស្លាក (Tag) — ជួយអតិថិជនស្វែងរកឃើញ": { 'zh-CN': "标签 — 帮助买家找到您的商品", en: "Tags — help buyers find your product" },
  "វាយស្លាក ហើយចុច Enter": { 'zh-CN': "输入标签后按回车", en: "Type a tag and press Enter" },
  "បន្ថែមស្លាក": { 'zh-CN': "添加标签", en: "Add tag" },
  "ដកស្លាកចេញ": { 'zh-CN': "移除标签", en: "Remove tag" },
  "ជ្រើសពីស្លាកដែលគេតែងស្វែងរក៖": { 'zh-CN': "从买家常搜的标签中选择：", en: "Pick from tags buyers often search:" },
  "អាចដាក់ស្លាកបានអតិបរមា ១០។": { 'zh-CN': "最多可添加 10 个标签。", en: "You can add up to 10 tags." },
  // Home jobs box
  "ការងារថ្មីៗ": { 'zh-CN': "最新职位", en: "Latest jobs" },
  "មិនទាន់មានការងារថ្មីទេ": { 'zh-CN': "暂无新职位", en: "No new jobs yet" },
  // Job detail + location labels
  "ការពិពណ៌នាការងារ": { 'zh-CN': "职位描述", en: "Job description" },
  "ព័ត៌មានសង្ខេប": { 'zh-CN': "概要", en: "Summary" },
  "អ្នកផុសប្រកាសនេះ": { 'zh-CN': "发布者", en: "Posted by" },
  "ឆាតជាមួយអ្នកផុស": { 'zh-CN': "联系发布者", en: "Chat with poster" },
  "រូបភាព": { 'zh-CN': "图片", en: "Photos" },
  "មើលផែនទី": { 'zh-CN': "查看地图", en: "View map" },
  "រាជធានី/ខេត្ត": { 'zh-CN': "省 / 首都", en: "Province" },
  "ស្រុក/ក្រុង/ខណ្ឌ": { 'zh-CN': "区 / 县 / 市", en: "District" },
  "ឃុំ/សង្កាត់": { 'zh-CN': "乡 / 分区", en: "Commune" },
  "ភូមិ": { 'zh-CN': "村", en: "Village" },
  "ខណ្ឌ": { 'zh-CN': "区", en: "District" },
  "សង្កាត់": { 'zh-CN': "分区", en: "Commune" },
  "អាសយដ្ឋាន": { 'zh-CN': "地址", en: "Address" },
  // Jobs page
  "ប្រាក់ខែចាប់ពី ($)": { 'zh-CN': "薪资起 ($)", en: "Salary from ($)" },
  "ទីតាំង (រាជធានី/ខេត្ត)": { 'zh-CN': "地点（省）", en: "Location (province)" },
  "តាមកិច្ចសន្យា": { 'zh-CN': "合同", en: "Contract" },
  "កម្មសិក្សា": { 'zh-CN': "实习", en: "Internship" },
  "បណ្តោះអាសន្ន": { 'zh-CN': "临时", en: "Temporary" },
  "ឧ. 300": { 'zh-CN': "例如 300", en: "e.g. 300" },
  "ទម្រង់ការងារ": { 'zh-CN': "工作形式", en: "Employment type" },
  "គ្រប់រាជធានី/ខេត្ត": { 'zh-CN': "所有省份", en: "All provinces" },
  "គ្រប់ស្រុក/ក្រុង/ខណ្ឌ": { 'zh-CN': "所有区县", en: "All districts" },
  "គ្រប់ខណ្ឌ": { 'zh-CN': "所有区", en: "All khans" },
  "គ្រប់សង្កាត់": { 'zh-CN': "所有分区", en: "All sangkats" },
  "គ្រប់ឃុំ/សង្កាត់": { 'zh-CN': "所有乡/分区", en: "All communes" },
  "គ្រប់ភូមិ": { 'zh-CN': "所有村", en: "All villages" },
  "បញ្ចប់ត្រឹមនេះ": { 'zh-CN': "到此为止", en: "Stop here" },
  "សូមជ្រើសរើសទីតាំងយ៉ាងហោចណាស់ដល់ស្រុក/ខណ្ឌ។": { 'zh-CN': "请至少选择到县/区。", en: "Please choose at least the district." },
  "សូមជ្រើសរើសរាជធានី/ខេត្ត → ស្រុក/ខណ្ឌ (ឃុំ និងភូមិ មិនចាំបាច់)": { 'zh-CN': "请选择首都/省 → 县/区（乡和村可不选）", en: "Choose province → district (commune and village are optional)" },
  "ទីតាំងផលិតផល *": { 'zh-CN': "商品位置 *", en: "Product location *" },
  "ទីតាំងការងារ *": { 'zh-CN': "工作地点 *", en: "Job location *" },
  "ទីតាំងអចលនទ្រព្យ *": { 'zh-CN': "房产位置 *", en: "Property location *" },
  "ការងារផ្សេងទៀត": { 'zh-CN': "其他工作", en: "More jobs" },
  "ជំនាញដែលត្រូវការ": { 'zh-CN': "所需技能", en: "Required skills" },
  "អត្ថប្រយោជន៍": { 'zh-CN': "福利", en: "Benefits" },
  "ទិញ លក់ និងរកការងារ ក្នុងកន្លែងតែមួយ": { 'zh-CN': "买卖与求职，一站搞定", en: "Buy, sell and find jobs in one place" },
  "ភ្លេចពាក្យសម្ងាត់?": { 'zh-CN': "忘记密码？", en: "Forgot password?" },
  "ឬ": { 'zh-CN': "或", en: "or" },
  "ដំណឹង": { 'zh-CN': "通知", en: "Alerts" },
  "ហាងពេញនិយម": { 'zh-CN': "热门店铺", en: "Popular stores" },
  "មិនទាន់មានហាងទេ": { 'zh-CN': "暂无店铺", en: "No stores yet" },
  "លក់ដាច់": { 'zh-CN': "热销", en: "Best sellers" },
  "បញ្ចុះតម្លៃ": { 'zh-CN': "折扣", en: "Deals" },
  "លក់ដាច់ និងបញ្ចុះតម្លៃ": { 'zh-CN': "热销与折扣", en: "Best sellers and deals" },
  "មិនទាន់មានទំនិញបញ្ចុះតម្លៃទេ": { 'zh-CN': "暂无折扣商品", en: "No deals yet" },
  "តម្លៃដើម មុនបញ្ចុះ (USD)": { 'zh-CN': "原价（折扣前，USD）", en: "Original price before discount (USD)" },
  "មិនចាំបាច់": { 'zh-CN': "可不填", en: "Optional" },
  "បន្ទប់ជួល និងអចលនទ្រព្យ": { 'zh-CN': "出租房与房产", en: "Rentals & property" },
  "មិនទាន់មានអចលនទ្រព្យទេ": { 'zh-CN': "暂无房产", en: "No properties yet" },
  "ប្តូររូប": { 'zh-CN': "更换图片", en: "Change picture" },
  "ដករូបចេញ": { 'zh-CN': "移除图片", en: "Remove picture" },
  "បានប្តូររូបប្រភេទ": { 'zh-CN': "分类图片已更新", en: "Category picture updated" },
  "បានដករូបចេញ": { 'zh-CN': "图片已移除", en: "Picture removed" },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។": { 'zh-CN': "请使用不超过 3MB 的 JPG / PNG / WEBP。", en: "Please use JPG / PNG / WEBP up to 3MB." },
  "មិនអាចប្តូររូបបានទេ។": { 'zh-CN': "无法更换图片。", en: "Could not change the picture." },
  "មិនអាចដករូបបានទេ។": { 'zh-CN': "无法移除图片。", en: "Could not remove the picture." },
  "ប្តូររូប banner": { 'zh-CN': "更换横幅图片", en: "Change banner" },
  "បានប្តូររូប banner": { 'zh-CN': "横幅已更新", en: "Banner updated" },
  "សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។": { 'zh-CN': "请使用不超过 20MB 的 JPG / PNG / WEBP。", en: "Please use JPG / PNG / WEBP up to 20MB." },
  "ព័ត៌មានអចលនទ្រព្យ": { 'zh-CN': "房产信息", en: "Property details" },
  "អចលនទ្រព្យស្រដៀងគ្នា": { 'zh-CN': "类似房产", en: "Similar properties" },
  "ប្រាក់ខែ": { 'zh-CN': "薪资", en: "Salary" },
  "ផុសដោយ": { 'zh-CN': "发布者", en: "Posted by" },
  "លេខទូរស័ព្ទ (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "电话（可不填）", en: "Phone (optional)" },
  "Telegram (មិនបាច់បំពេញក៏បាន)": { 'zh-CN': "Telegram（可不填）", en: "Telegram (optional)" },
  "ទំនាក់ទំនង": { 'zh-CN': "联系方式", en: "Contact" },
  "ហៅទូរស័ព្ទ": { 'zh-CN': "拨打电话", en: "Call" },
  "លេខទូរស័ព្ទមិនត្រឹមត្រូវទេ។": { 'zh-CN': "电话号码无效。", en: "Invalid phone number." },
  "Telegram username មិនត្រឹមត្រូវទេ។": { 'zh-CN': "Telegram 用户名无效。", en: "Invalid Telegram username." },  "ផ្ទាំងអ្នកគ្រប់គ្រង": { 'zh-CN': "管理后台", en: "Admin dashboard" },
  "ម៉ឺនុយអ្នកគ្រប់គ្រង": { 'zh-CN': "管理菜单", en: "Admin menu" },
  "ប្រព័ន្ធ": { 'zh-CN': "系统", en: "System" },
  "ស្ថានភាពប្រព័ន្ធ": { 'zh-CN': "系统状态", en: "System status" },
  "ការផុស": { 'zh-CN': "帖子", en: "Posts" },
  "ពិនិត្យការផុស": { 'zh-CN': "帖子审核", en: "Review posts" },
  "ហាងផ្លូវការ": { 'zh-CN': "官方店铺", en: "Official shop" },
  "គេហទំព័រ": { 'zh-CN': "网站", en: "Website" },
  "Brand & បដា": { 'zh-CN': "品牌与横幅", en: "Brand & banners" },
  "ការណែនាំសុវត្ថិភាព": { 'zh-CN': "安全提示", en: "Safety tips" },
  "ពាក្យស្នើសុំ": { 'zh-CN': "申请", en: "Applications" },
  "បដា": { 'zh-CN': "横幅", en: "Banners" },
  "Watermark": { 'zh-CN': "水印", en: "Watermark" },
  "បានបដិសេធ / បិទ": { 'zh-CN': "已拒绝 / 已关闭", en: "Rejected / closed" },
  "មិនទាន់ដាក់ឯកសារ": { 'zh-CN': "未上传文件", en: "No document yet" },
  "បានបិទ": { 'zh-CN': "已关闭", en: "Closed" },
  "ឯកសារ": { 'zh-CN': "文件", en: "Document" },
  "មើលឯកសារ": { 'zh-CN': "查看文件", en: "View document" },
  "គ្មានឯកសារ": { 'zh-CN': "无文件", en: "No document" },
  "អនុម័ត": { 'zh-CN': "批准", en: "Approve" },
  "មិនមានពាក្យស្នើសុំក្នុងផ្នែកនេះទេ។": { 'zh-CN': "此处没有申请。", en: "No applications here." },
  "វាយ ID ហាង ឬកូដផុស...": { 'zh-CN': "输入店铺 ID 或帖子编号...", en: "Type a shop ID or post code..." },
  "ស្វែងរក ID ហាង ឬកូដផុស": { 'zh-CN': "搜索店铺 ID 或帖子编号", en: "Search a shop ID or post code" },
  "ស្វែងរក": { 'zh-CN': "搜索", en: "Search" },
  "ID ហាង ឧ.": { 'zh-CN': "店铺 ID 例如", en: "Shop ID e.g." },
  "កូដផុស ឧ.": { 'zh-CN': "帖子编号 例如", en: "post code e.g." },
  "(មាននៅលើទំព័រផុសនីមួយៗ)": { 'zh-CN': "（显示在每个帖子页面）", en: "(shown on every post page)" },
  "ឬឈ្មោះហាង": { 'zh-CN': "或店铺名称", en: "or a shop name" },
  "ការផុសដែលអ្នកប្រើរាយការណ៍": { 'zh-CN': "用户举报的帖子", en: "Posts reported by users" },
  "គ្មានការរាយការណ៍ថ្មីទេ 🎉": { 'zh-CN': "没有新举报 🎉", en: "No new reports 🎉" },
  "រកមិនឃើញហាង ឬការផុសនេះទេ។": { 'zh-CN': "未找到店铺或帖子。", en: "No shop or post found." },
  "រកមិនឃើញការផុសដែលមានកូដនេះទេ។": { 'zh-CN': "没有此编号的帖子。", en: "No post with this code." },
  "ហាងនេះមិនទាន់មានការផុសទេ។": { 'zh-CN': "该店铺还没有帖子。", en: "This shop has no posts yet." },
  "ជ្រើសទាំងអស់": { 'zh-CN': "全选", en: "Select all" },
  "លុបដែលបានជ្រើស": { 'zh-CN': "删除所选", en: "Delete selected" },
  "មើល": { 'zh-CN': "查看", en: "View" },
  "មិនអីទេ": { 'zh-CN': "忽略", en: "Dismiss" },
  "លុបភ្លាម": { 'zh-CN': "立即删除", en: "Delete now" },
  "លុប": { 'zh-CN': "删除", en: "Delete" },
  "បិទហាង": { 'zh-CN': "关闭店铺", en: "Close shop" },
  "បើកហាងវិញ": { 'zh-CN': "重新开放店铺", en: "Reopen shop" },
  "លុបការផុស": { 'zh-CN': "删除帖子", en: "Delete post" },
  "ពាក្យណែនាំទៅម្ចាស់ (មិនចាំបាច់)": { 'zh-CN': "给发布者的建议（可选）", en: "Advice for the owner (optional)" },
  "ឧ. សូមប្រើរូបថតពិតរបស់ទំនិញ": { 'zh-CN': "例如：请使用商品的真实照片", en: "e.g. please use real photos of the item" },
  "លុប និងជូនដំណឹង": { 'zh-CN': "删除并通知", en: "Delete and notify" },
  "ព័ត៌មានក្លែងក្លាយ / បោកប្រាស់": { 'zh-CN': "虚假信息 / 诈骗", en: "Fake info / scam" },
  "ទំនិញហាមឃាត់": { 'zh-CN': "违禁物品", en: "Prohibited item" },
  "រូបភាពមិនសមរម្យ": { 'zh-CN': "不当图片", en: "Inappropriate image" },
  "ផុសស្ទួន / Spam": { 'zh-CN': "重复 / 垃圾信息", en: "Duplicate / spam" },
  "បានលុបការផុស": { 'zh-CN': "帖子已删除", en: "Post deleted" },
  "បានបិទហាង": { 'zh-CN': "店铺已关闭", en: "Shop closed" },
  "បានបើកហាងវិញ": { 'zh-CN': "店铺已重新开放", en: "Shop reopened" },
  "ហាងនេះនឹងលែងបង្ហាញ ហើយមិនអាចលក់បានទៀតទេ។ បន្តដែរឬទេ?": { 'zh-CN': "该店铺将被隐藏且无法再销售。继续吗？", en: "This shop will be hidden and can no longer sell. Continue?" },
  "មិនអាចស្វែងរកបានទេ។": { 'zh-CN': "无法搜索。", en: "Search failed." },
  "មិនអាចផ្ទុករបាយការណ៍បានទេ។": { 'zh-CN': "无法加载举报。", en: "Could not load reports." },
  "មិនអាចលុបការផុសបានទេ។": { 'zh-CN': "无法删除帖子。", en: "Could not delete the post." },
  "សូមវាយ ID ហាង ឬកូដផុស។": { 'zh-CN': "请输入店铺 ID 或帖子编号。", en: "Type a shop ID or post code." },
  "សូមជ្រើសការផុស។": { 'zh-CN': "请选择帖子。", en: "Select a post." },
  "សូមដំណើរការ SQL migration សម្រាប់ការពិនិត្យការផុសជាមុនសិន។": { 'zh-CN': "请先运行帖子审核的 SQL 迁移。", en: "Please run the moderation SQL migration first." },
  "គណនីរបស់អ្នកត្រូវបានបិទមិនឲ្យផុស ព្រោះបំពានច្បាប់ការផុស។ សូមទាក់ទង Admin។": { 'zh-CN': "您的账户因违反发帖规则已被禁止发帖。请联系管理员。", en: "Your account can no longer post because it broke the posting rules. Please contact Admin." },
  "ផលិតផលអ្នកផ្គត់ផ្គង់": { 'zh-CN': "供应商商品", en: "Supplier products" },
  "កូដ": { 'zh-CN': "编号", en: "Code" },
  "ចម្លងកូដផុស": { 'zh-CN': "复制帖子编号", en: "Copy post code" },
  "ខ្ញុំបានអាន និងយល់ព្រមលើ": { 'zh-CN': "我已阅读并同意", en: "I have read and agree to the" },
  "ច្បាប់ការប្រើប្រាស់ 7inOne": { 'zh-CN': "7inOne 使用规则", en: "7inOne Terms of Use" },
  "ច្បាប់ការប្រើប្រាស់": { 'zh-CN': "使用规则", en: "Terms of Use" },
  "សូមអាន និងយល់ព្រមលើច្បាប់ការប្រើប្រាស់ជាមុនសិន។": { 'zh-CN': "请先阅读并同意使用规则。", en: "Please read and accept the Terms of Use first." },
  "សូមអានមុនបង្កើតគណនី និងមុនផុស": { 'zh-CN': "创建账户和发帖前请阅读", en: "Please read before creating an account and posting" },
  "ព័ត៌មានពិត": { 'zh-CN': "真实信息", en: "Real information" },
  "ឈ្មោះ តម្លៃ ស្ថានភាព និងរូបភាពទំនិញ ត្រូវតែពិត។ ប្រើរូបថតផ្ទាល់របស់ទំនិញ។": { 'zh-CN': "名称、价格、状况和图片必须真实。请使用商品的实拍照片。", en: "Name, price, condition and photos must be real. Use your own photos of the item." },
  "ទំនិញ និងសេវាហាមឃាត់": { 'zh-CN': "违禁物品和服务", en: "Prohibited items and services" },
  "ហាមផុស ឬលក់៖": { 'zh-CN': "禁止发布或销售：", en: "Do not post or sell:" },
  "គ្រឿងញៀន": { 'zh-CN': "毒品", en: "Drugs" },
  "អាវុធ / គ្រឿងផ្ទុះ": { 'zh-CN': "武器 / 爆炸物", en: "Weapons / explosives" },
  "ឯកសារក្លែង": { 'zh-CN': "伪造证件", en: "Forged documents" },
  "ទំនិញលួច / ក្លែងក្លាយ": { 'zh-CN': "赃物 / 假冒商品", en: "Stolen / counterfeit goods" },
  "សត្វព្រៃការពារ": { 'zh-CN': "受保护野生动物", en: "Protected wildlife" },
  "ថ្នាំគ្មានច្បាប់": { 'zh-CN': "无证药品", en: "Unlicensed medicine" },
  "ល្បែងស៊ីសង": { 'zh-CN': "赌博", en: "Gambling" },
  "សេវាផ្លូវភេទ": { 'zh-CN': "色情服务", en: "Sexual services" },
  "រូបភាព និងពាក្យសម្តីសមរម្យ": { 'zh-CN': "得体的图片和言辞", en: "Appropriate photos and words" },
  "គ្មានរូបអាសអាភាស ហិង្សា ឬពាក្យជេរប្រមាថ រើសអើង។": { 'zh-CN': "禁止色情、暴力图片以及辱骂或歧视言论。", en: "No explicit or violent images, insults or discrimination." },
  "គ្មាន Spam": { 'zh-CN': "禁止垃圾信息", en: "No spam" },
  "មិនផុសស្ទួន មិនផុសខុសប្រភេទ មិនដាក់តំណបោកប្រាស់។": { 'zh-CN': "禁止重复发帖、错误分类或诈骗链接。", en: "No duplicate posts, wrong categories or scam links." },
  "ទិញលក់ដោយស្មោះត្រង់": { 'zh-CN': "诚信交易", en: "Trade honestly" },
  "មិនបោកប្រាស់ មិនសុំប្រាក់កក់មុនដោយគ្មានទំនិញ។ គោរពការបញ្ជាទិញ និងអ្នកទិញ។": { 'zh-CN': "禁止诈骗，无货不得收取订金。尊重订单和买家。", en: "No scams, no deposits without goods. Respect orders and buyers." },
  "ឯកជនភាព": { 'zh-CN': "隐私", en: "Privacy" },
  "មិនផុសព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នកដទៃ ដោយគ្មានការអនុញ្ញាត។": { 'zh-CN': "未经许可不得发布他人的个人信息。", en: "Do not post other people's personal information without permission." },
  "បើបំពានច្បាប់": { 'zh-CN': "违反规则时", en: "If you break the rules" },
  "អ្នកគ្រប់គ្រងនឹងលុបការផុស ហើយផ្ញើសារជូនដំណឹងប្រាប់មូលហេតុ។": { 'zh-CN': "管理员将删除帖子并通知您原因。", en: "Admin will delete the post and send you a notice with the reason." },
  "លើកទី 1": { 'zh-CN': "第 1 次", en: "1st time" },
  "លើកទី 2": { 'zh-CN': "第 2 次", en: "2nd time" },
  "លើកទី 3": { 'zh-CN': "第 3 次", en: "3rd time" },
  "លុប + ព្រមាន": { 'zh-CN': "删除 + 警告", en: "Deleted + warning" },
  "លុប + ព្រមានចុងក្រោយ": { 'zh-CN': "删除 + 最后警告", en: "Deleted + final warning" },
  "បិទហាង / គណនី": { 'zh-CN': "关闭店铺 / 账户", en: "Shop / account closed" },
  "មានសំណួរ? សួរអ្នកគ្រប់គ្រងតាម Live Chat": { 'zh-CN': "有疑问？请通过在线客服询问管理员", en: "Questions? Ask admin in Live Chat" },
  "ខ្ញុំយល់ព្រម": { 'zh-CN': "我同意", en: "I agree" },
  "យល់ហើយ": { 'zh-CN': "知道了", en: "Got it" },
  "ការផុសរបស់អ្នកត្រូវបានលុប": { 'zh-CN': "您的帖子已被删除", en: "Your post was removed" },
  "ហាង/គណនីរបស់អ្នកត្រូវបានបិទ": { 'zh-CN': "您的店铺/账户已被关闭", en: "Your shop/account was closed" },
  "អានច្បាប់ការប្រើប្រាស់": { 'zh-CN': "阅读使用规则", en: "Read the Terms of Use" },
  "ឈប់តាមដាន": { 'zh-CN': "取消关注", en: "Unfollow" },
  "តម្រង": { 'zh-CN': "筛选", en: "Filters" },
  "ប្រភេទការផុស": { 'zh-CN': "帖子类型", en: "Post type" },
  "មិនមានការផុសដែលត្រូវនឹងការស្វែងរកទេ": { 'zh-CN': "没有符合搜索的帖子", en: "No posts match your search" },
  "កំពុងតាមដាន": { 'zh-CN': "已关注", en: "Following" },
  "តាមដាន": { 'zh-CN': "关注", en: "Follow" },
  "ម៉ាក": { 'zh-CN': "品牌", en: "Brand" },
  "ស្វែងរកក្នុងហាងនេះ": { 'zh-CN': "搜索本店", en: "Search this shop" },
  "ផ្ទាំងគ្រប់គ្រងហាង": { 'zh-CN': "店铺管理", en: "Shop dashboard" },
});
// Register the full Marketplace runtime dictionary with the shared locale gate.
// This ensures setLanguage() cannot switch to a partially translated locale.
(function registerMarketplaceRuntimeCatalogs() {
  const catalogs = { km: Object.create(null), 'zh-CN': Object.create(null), en: Object.create(null) };
  Object.entries(MARKETPLACE_UI_MESSAGES).forEach(([source, translations]) => {
    catalogs.km[source] = translations.km || source;
    catalogs['zh-CN'][source] = translations['zh-CN'] || '';
    catalogs.en[source] = translations.en || '';
  });
  if (window.SiteI18n) {
    Object.entries(catalogs).forEach(([locale, catalog]) => window.SiteI18n.registerCatalog(locale, catalog));
    window.SiteI18n.registerRequiredKeys(Object.keys(MARKETPLACE_UI_MESSAGES));
  }
})();

// Extra UI strings found by scanning every view in English/Chinese. Keys are the
// exact Khmer source text; user content (titles, names, messages) is never listed.
const MARKETPLACE_EXTRA_MESSAGES = Object.freeze({
  "ចុចអានមុនដាក់ពាក្យ": { en: "Tap to read before applying", 'zh-CN': "申请前请阅读" },
  "ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកដាក់ពាក្យ": { en: "Safety tips for applicants", 'zh-CN': "求职者安全提示" },
  "ព័ត៌មានបន្ថែម": { en: "More info", 'zh-CN': "更多信息" },
  "ឆាតសួរព័ត៌មាន": { en: "Ask in chat", 'zh-CN': "聊天咨询" },
  "តំណ": { en: "Link", 'zh-CN': "链接" },
  "បានចម្លងតំណ · បិទភ្ជាប់ក្នុង WeChat": { en: "Link copied · paste it in WeChat", 'zh-CN': "链接已复制 · 请粘贴到微信" },
  "ចម្លងតំណ": { en: "Copy link", 'zh-CN': "复制链接" },
  "ហៅ": { en: "Call", 'zh-CN': "致电" },
  "ចុចអានមុនទិញ": { en: "Tap to read before buying", 'zh-CN': "购买前请阅读" },
  "ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកទិញ": { en: "Safety tips for buyers", 'zh-CN': "买家安全提示" },
  "ដាក់ពាក្យឥឡូវនេះ": { en: "Apply now", 'zh-CN': "立即申请" },
  "ឧ. រូបសញ្ញាក្រុមហ៊ុន ឬ ប័ណ្ណប្រកាសជ្រើសរើស": { en: "E.g. company logo or hiring poster", 'zh-CN': "例如：公司标志或招聘海报" },
  "រូបភាព ១ (មិនបាច់ដាក់ក៏បាន · JPG/PNG/WEBP · 20MB)": { en: "Photo (optional · JPG/PNG/WEBP · 20MB)", 'zh-CN': "图片（可选 · JPG/PNG/WEBP · 20MB）" },
  "ជ្រើសរើសរូបភាព": { en: "Choose a photo", 'zh-CN': "选择图片" },
  "+ ដាក់រូប": { en: "+ Add photo", 'zh-CN': "+ 添加图片" },
  "មិនទាន់មានរូប": { en: "No photo yet", 'zh-CN': "尚无图片" },
  "បានជ្រើសរើស ១ រូប": { en: "1 photo selected", 'zh-CN': "已选择 1 张图片" },
  "ហាងរបស់អ្នកមិនទាន់មានផលិតផលទេ។": { en: "Your shop has no products yet.", 'zh-CN': "你的店铺还没有商品。" },
  "ដាក់លក់ផលិតផល": { en: "Sell a product", 'zh-CN': "发布商品" },
  "អំពីហាង": { en: "About the shop", 'zh-CN': "关于店铺" },
  "មើលហាងរបស់ខ្ញុំ ដូចអ្នកទិញឃើញ": { en: "View my shop as buyers see it", 'zh-CN': "以买家视角查看我的店铺" },
  "កំពុងរង់ចាំការពិនិត្យ": { en: "Waiting for review", 'zh-CN': "等待审核" },
  "ត្រូវបានបដិសេធ": { en: "Rejected", 'zh-CN': "已拒绝" },
  "ត្រូវបានបិទ": { en: "Blocked", 'zh-CN': "已封禁" },
  "ប្រកាសសកម្ម": { en: "Active posts", 'zh-CN': "在售帖子" },
  "អ្នកមើលសរុប": { en: "Total views", 'zh-CN': "总浏览量" },
  "មើលហាងរបស់ខ្ញុំ": { en: "View my shop", 'zh-CN': "查看我的店铺" },
  "គ្រប់គ្រងហាង": { en: "Manage shop", 'zh-CN': "管理店铺" },
  "សូមជ្រើសរើសជម្រើសមួយ": { en: "Please choose an option", 'zh-CN': "请选择一个选项" },
  // Admin: buyer safety tips
  "សូមសរសេរយ៉ាងហោចណាស់ ១ បន្ទាត់។": { en: "Please write at least 1 line.", 'zh-CN': "请至少填写 1 行。" },
  "អាចដាក់បានអតិបរមា ៨ បន្ទាត់។": { en: "You can add up to 8 lines.", 'zh-CN': "最多可填写 8 行。" },
  "បានរក្សាទុកការណែនាំសុវត្ថិភាព។": { en: "Safety tips saved.", 'zh-CN': "安全提示已保存。" },
  "បានប្រើអត្ថបទដើមវិញ។": { en: "Default text restored.", 'zh-CN': "已恢复默认文字。" },
  "មិនអាចរក្សាទុកការណែនាំសុវត្ថិភាពបានទេ។": { en: "Could not save the safety tips.", 'zh-CN': "无法保存安全提示。" },
  "ការណែនាំនីមួយៗ ១ បន្ទាត់ (អតិបរមា ៨) · បង្ហាញលើទំព័រផលិតផលទាំងអស់": { en: "One tip per line (up to 8) · shown on every product page", 'zh-CN': "每行一条提示（最多 8 条）· 显示在所有商品页面" },
  "ប្រើអត្ថបទដើម": { en: "Use default text", 'zh-CN': "使用默认文字" },
  "រក្សាទុកការណែនាំ": { en: "Save tips", 'zh-CN': "保存提示" },
  "វាយលេខកូដបន្ត ឧ. 34U ឬ 500H (មិនដឹងកូដ ទុកដូច្នេះក៏បាន)": { en: "Type the rest of the code, e.g. 34U or 500H (or leave it if you don't know)", 'zh-CN': "继续输入型号代码，例如 34U 或 500H（不知道可留空）" },
  // Product spec labels (form + product page)
  "Battery (Wh)": { en: "Battery (Wh)", 'zh-CN': "电池 (Wh)" },
  "ម៉ូដែល": { en: "Model", 'zh-CN': "型号" },
  "ស៊េរី": { en: "Series", 'zh-CN': "系列" },
  "អេក្រង់": { en: "Display", 'zh-CN': "屏幕" },
  "កម្រិតបង្ហាញ": { en: "Resolution", 'zh-CN': "分辨率" },
  "ក្រាហ្វិក (GPU)": { en: "Graphics (GPU)", 'zh-CN': "显卡 (GPU)" },
  "ថ្ម": { en: "Battery", 'zh-CN': "电池" },
  "សុខភាពថ្ម": { en: "Battery health", 'zh-CN': "电池健康度" },
  "អាយុកាលថ្ម": { en: "Battery life", 'zh-CN': "续航时间" },
  "ប្រព័ន្ធប្រតិបត្តិការ": { en: "Operating system", 'zh-CN': "操作系统" },
  "ការតភ្ជាប់": { en: "Connectivity", 'zh-CN': "连接" },
  "កាមេរ៉ា": { en: "Camera", 'zh-CN': "摄像头" },
  "ធន់នឹងទឹក": { en: "Water resistance", 'zh-CN': "防水" },
  "វិមាត្រ": { en: "Dimensions", 'zh-CN': "尺寸" },
  "ទំហំផ្ទុក": { en: "Storage capacity", 'zh-CN': "存储容量" },
  "ប្រើជាមួយ": { en: "Compatibility", 'zh-CN': "兼容性" },
  "ម៉ាស៊ីន": { en: "Engine", 'zh-CN': "发动机" },
  "ចម្ងាយបើកបរ": { en: "Mileage", 'zh-CN': "行驶里程" },
  "សម្រាប់ភេទ": { en: "Gender", 'zh-CN': "性别" },
  // Product spec dropdown values
  "បង្ហាញជម្រើស": { en: "Show options", 'zh-CN': "显示选项" },
  "ខ្មៅ": { en: "Black", 'zh-CN': "黑色" },
  "ស": { en: "White", 'zh-CN': "白色" },
  "ប្រផេះ": { en: "Gray", 'zh-CN': "灰色" },
  "ប្រាក់": { en: "Silver", 'zh-CN': "银色" },
  "មាស": { en: "Gold", 'zh-CN': "金色" },
  "ខៀវ": { en: "Blue", 'zh-CN': "蓝色" },
  "ក្រហម": { en: "Red", 'zh-CN': "红色" },
  "បៃតង": { en: "Green", 'zh-CN': "绿色" },
  "ផ្កាឈូក": { en: "Pink", 'zh-CN': "粉色" },
  "គ្មានធានា": { en: "No warranty", 'zh-CN': "无保修" },
  "៣ ខែ": { en: "3 months", 'zh-CN': "3 个月" },
  "៦ ខែ": { en: "6 months", 'zh-CN': "6 个月" },
  "១ ឆ្នាំ": { en: "1 year", 'zh-CN': "1 年" },
  "២ ឆ្នាំ": { en: "2 years", 'zh-CN': "2 年" },
  "នៅធានា": { en: "Under warranty", 'zh-CN': "在保修期内" },
  "អស់ធានា": { en: "Warranty expired", 'zh-CN': "已过保" },
  "ធានា ៦ ខែ": { en: "6-month warranty", 'zh-CN': "保修 6 个月" },
  "ធានា ១ ឆ្នាំ": { en: "1-year warranty", 'zh-CN': "保修 1 年" },
  "អូតូ": { en: "Automatic", 'zh-CN': "自动挡" },
  "លេខដៃ": { en: "Manual", 'zh-CN': "手动挡" },
  "សាំង": { en: "Petrol", 'zh-CN': "汽油" },
  "ម៉ាស៊ូត": { en: "Diesel", 'zh-CN': "柴油" },
  "អគ្គិសនី": { en: "Electric", 'zh-CN': "电动" },
  "ពន្ធគ្រប់": { en: "Tax paid", 'zh-CN': "已缴税" },
  "មានផ្លាកលេខ": { en: "Has plate number", 'zh-CN': "有车牌" },
  "មិនទាន់មានពន្ធ": { en: "Tax not paid", 'zh-CN': "未缴税" },
  "ប្លង់រឹង": { en: "Hard title", 'zh-CN': "硬地契" },
  "ប្លង់ទន់": { en: "Soft title", 'zh-CN': "软地契" },
  "ឈើ": { en: "Wood", 'zh-CN': "木材" },
  "ដែក": { en: "Metal", 'zh-CN': "金属" },
  "ប្លាស្ទិក": { en: "Plastic", 'zh-CN': "塑料" },
  "កញ្ចក់": { en: "Glass", 'zh-CN': "玻璃" },
  "ក្រណាត់": { en: "Fabric", 'zh-CN': "布料" },
  "ស្បែក": { en: "Leather", 'zh-CN': "皮革" },
  "កប្បាស": { en: "Cotton", 'zh-CN': "棉" },
  // Posting forms: spec fields, job categories, salary check
  "ចម្ងាយបើកបរ (km)": { en: "Mileage (km)", 'zh-CN': "行驶里程 (km)" },
  "ចំណុះម៉ាស៊ីន (cc)": { en: "Engine capacity (cc)", 'zh-CN': "发动机排量 (cc)" },
  "ឆ្នាំផលិត": { en: "Year of manufacture", 'zh-CN': "生产年份" },
  "តុ": { en: "Tables", 'zh-CN': "桌子" },
  "ទម្ងន់": { en: "Weight", 'zh-CN': "重量" },
  "ទីតាំងលម្អិត": { en: "Detailed location", 'zh-CN': "详细位置" },
  "ទូដាក់ឥវ៉ាន់": { en: "Cabinets & wardrobes", 'zh-CN': "柜子与衣柜" },
  "ទូរទស្សន៍": { en: "TVs", 'zh-CN': "电视" },
  "ទំហំ (បណ្តោយ × ទទឹង × កម្ពស់)": { en: "Dimensions (L × W × H)", 'zh-CN': "尺寸 (长 × 宽 × 高)" },
  "ទំហំ / Capacity": { en: "Capacity", 'zh-CN': "容量" },
  "ទំហំ / Size": { en: "Size", 'zh-CN': "尺码" },
  "ទំហំអេក្រង់": { en: "Screen size", 'zh-CN': "屏幕尺寸" },
  "ប្រភេទ Connection": { en: "Connection type", 'zh-CN': "连接方式" },
  "ប្រភេទប្រេង": { en: "Fuel type", 'zh-CN': "燃料类型" },
  "ប្រអប់លេខ": { en: "Transmission", 'zh-CN': "变速箱" },
  "លក្ខណៈសម្បត្តិផលិតផល": { en: "Product specifications", 'zh-CN': "商品规格" },
  "សម្រាប់ភេទ / Gender": { en: "Gender", 'zh-CN': "性别" },
  "ស្ថានភាពធានា": { en: "Warranty status", 'zh-CN': "保修状态" },
  "អគារពាណិជ្ជកម្ម": { en: "Commercial buildings", 'zh-CN': "商业楼" },
  "អាផាតមិន": { en: "Apartments", 'zh-CN': "公寓" },
  "ឯកសារពន្ធ": { en: "Tax documents", 'zh-CN': "税务文件" },
  "បច្ចេកវិទ្យាព័ត៌មាន": { en: "IT & Technology", 'zh-CN': "信息技术" },
  "ការិយាល័យ និងរដ្ឋបាល": { en: "Office & Administration", 'zh-CN': "办公与行政" },
  "លក់ និងទីផ្សារ": { en: "Sales & Marketing", 'zh-CN': "销售与市场" },
  "ភោជនីយដ្ឋាន និងសណ្ឋាគារ": { en: "Restaurants & Hotels", 'zh-CN': "餐饮与酒店" },
  "សំណង់ និងវិស្វកម្ម": { en: "Construction & Engineering", 'zh-CN': "建筑与工程" },
  "រោងចក្រ និងផលិតកម្ម": { en: "Factory & Manufacturing", 'zh-CN': "工厂与制造" },
  "សម្រស់ និងសេវាកម្ម": { en: "Beauty & Services", 'zh-CN': "美容与服务" },
  "ប្រាក់ខែអតិបរមា ត្រូវតែធំជាង ឬស្មើប្រាក់ខែអប្បបរមា។": { en: "Maximum salary must be greater than or equal to the minimum salary.", 'zh-CN': "最高薪资必须大于或等于最低薪资。" },
  "ចែករំលែក": { en: "Share", 'zh-CN': "分享" },
  "ការពិពណ៌នា": { en: "Description", 'zh-CN': "描述" },
  "លុប": { en: "Delete", 'zh-CN': "删除" },
  "ងងឹត": { en: "Dark", 'zh-CN': "深色" },
  "ពណ៌ស្រស់": { en: "Light", 'zh-CN': "浅色" },
  "ប្ដូរទៅងងឹត": { en: "Switch to dark theme", 'zh-CN': "切换到深色主题" },
  "ប្ដូរទៅពណ៌ស្រស់": { en: "Switch to light theme", 'zh-CN': "切换到浅色主题" },
  "ការវាយតម្លៃពីអ្នកទិញ": { en: "Buyer reviews", 'zh-CN': "买家评价" },
  "ការធានា": { en: "Warranty", 'zh-CN': "保修" },
  "ត្រឡប់ក្រោយ": { en: "Back", 'zh-CN': "返回" },
  "ការវាយតម្លៃ": { en: "Reviews", 'zh-CN': "评价" },
  "វាយតម្លៃ": { en: "Rate", 'zh-CN': "评价" },
  "ឆាតជាមួយអ្នកលក់": { en: "Chat with seller", 'zh-CN': "联系卖家" },
  "ទំនិញស្រដៀងគ្នា": { en: "Similar items", 'zh-CN': "相似商品" },
  "ផលិតផលដែលបានសួរ": { en: "Product asked about", 'zh-CN': "咨询的商品" },
  "ព័ត៌មានបច្ចេកទេសសំខាន់ៗ": { en: "Key specifications", 'zh-CN': "主要规格" },
  "លក្ខណៈបច្ចេកទេស": { en: "Specifications", 'zh-CN': "规格参数" },
  "មានទំនិញក្នុងស្តុក": { en: "In stock", 'zh-CN': "有货" },
  "អស់ពីស្តុក": { en: "Out of stock", 'zh-CN': "缺货" },
  "មើលហាង": { en: "View shop", 'zh-CN': "查看店铺" },
  "ម៉ាក": { en: "Brand", 'zh-CN': "品牌" },
  "ម៉ាក :": { en: "Brand:", 'zh-CN': "品牌：" },
  "រាយការណ៍": { en: "Report", 'zh-CN': "举报" },
  "កំពុងលក់": { en: "On sale", 'zh-CN': "在售" },
  "លក់ដាច់": { en: "Sold", 'zh-CN': "已售出" },
  "រង់ចាំពិនិត្យ": { en: "Pending review", 'zh-CN': "待审核" },
  "បានបដិសេធ": { en: "Rejected", 'zh-CN': "已拒绝" },
  "បានរក្សាទុក": { en: "Archived", 'zh-CN': "已归档" },
  "លាក់": { en: "Hidden", 'zh-CN': "已隐藏" },
  "អ្នកមើល": { en: "views", 'zh-CN': "浏览" },
  "ថ្មីៗ": { en: "Just now", 'zh-CN': "刚刚" },
  "បានផ្ទៀងផ្ទាត់": { en: "Verified", 'zh-CN': "已认证" },
  "ចំនួនអ្នកកំពុងអនឡាញ": { en: "People online", 'zh-CN': "在线人数" },
  "ជ្រើសរើសប្រភេទសម្រាប់ស្វែងរក": { en: "Choose a search category", 'zh-CN': "选择搜索类别" },
  "ទីតាំងរបស់អ្នក ប្រទេសកម្ពុជា": { en: "Your location: Cambodia", 'zh-CN': "您的位置：柬埔寨" },
  "ប្រភេទស្វែងរក៖ ": { en: "Search category: ", 'zh-CN': "搜索类别：" },
  "ចាប់ផ្តើម៖ ": { en: "Started: ", 'zh-CN': "开始：" },
  "ផុតកំណត់៖ ": { en: "Expires: ", 'zh-CN': "到期：" },
  "រូបសញ្ញាហាង": { en: "Shop logo", 'zh-CN': "店铺标志" },
  "រូបប្រវត្តិរូប": { en: "Profile photo", 'zh-CN': "头像" },
  "រូបអ្នកប្រើ": { en: "User photo", 'zh-CN': "用户头像" },
  "សរសេរសារទៅអ្នកលក់": { en: "Write a message to the seller", 'zh-CN': "给卖家写消息" },
  "ស្ថិតិហាង": { en: "Shop statistics", 'zh-CN': "店铺统计" },
  "ស្វែងរកទំនិញ": { en: "Search products", 'zh-CN': "搜索商品" },
  "ស្វែងរកឈ្មោះផលិតផលក្នុងវិចិត្រសាលរូបភាព": { en: "Search product names in the gallery", 'zh-CN': "在图库中搜索商品名称" },
  "អាសយដ្ឋានវេបសាយអ្នកផ្គត់ផ្គង់": { en: "Supplier website address", 'zh-CN': "供应商网站地址" },
  "ជ្រើសរើសកម្មវិធីភ្ជាប់អ្នកផ្គត់ផ្គង់": { en: "Choose supplier adapter", 'zh-CN': "选择供应商适配器" },
  "supplier_key ឧ. new_supplier": { en: "supplier_key, e.g. new_supplier", 'zh-CN': "supplier_key，例如 new_supplier" },
  "ឧ. ASUS ExpertBook B3605CCA": { en: "e.g. ASUS ExpertBook B3605CCA", 'zh-CN': "例如 ASUS ExpertBook B3605CCA" },
  "មិនទាន់មានផលិតផលដែលបានផុសទេ។": { en: "No published products yet.", 'zh-CN': "暂无已发布的商品。" },
  "មិនមានការផ្លាស់ប្តូររង់ចាំពិនិត្យទេ។": { en: "No changes waiting for review.", 'zh-CN': "没有待审核的更改。" },
  "មិនមានរូបភាពរង់ចាំអនុម័តទេ។": { en: "No images waiting for approval.", 'zh-CN': "没有待批准的图片。" },
  "រូបភាពមុន": { en: "Previous image", 'zh-CN': "上一张图片" },
  "រូបភាពបន្ទាប់": { en: "Next image", 'zh-CN': "下一张图片" },
  "លទ្ធភាព Upgrade និងពង្រីក": { en: "Upgrade & Expandability", 'zh-CN': "升级与扩展" },
  "ចំនួនអ្នកមើល": { en: "Views", 'zh-CN': "浏览量" },
  "ទំព័រដើម 7inOne": { en: "7inOne home", 'zh-CN': "7inOne 首页" },
  "តំណរហ័ស": { en: "Quick links", 'zh-CN': "快捷链接" },
  "ទីតាំងទំព័រ": { en: "Breadcrumb", 'zh-CN': "页面路径" },
  "លទ្ធផលតាមប្រភេទ": { en: "Category results", 'zh-CN': "分类结果" },
  "ចន្លោះតម្លៃ ($)": { en: "Price range ($)", 'zh-CN': "价格区间（$）" },
  "តិចបំផុត": { en: "Min", 'zh-CN': "最低" },
  "ច្រើនបំផុត": { en: "Max", 'zh-CN': "最高" },
  "លេខសម្គាល់ទំនិញ": { en: "Product ID", 'zh-CN': "商品编号" },
  "ចម្លងលេខសម្គាល់ទំនិញ": { en: "Copy product ID", 'zh-CN': "复制商品编号" },
  "នាក់អនឡាញ": { en: "online", 'zh-CN': "人在线" },
  "ត្រូវការបន្តសុពលភាព": { en: "Needs renewal", 'zh-CN': "需要续期" },
  "លេខកូដអ្នកផ្គត់ផ្គង់": { en: "Supplier key", 'zh-CN': "供应商代码" },
  "ប្រភេទទំនិញ": { en: "Product categories", 'zh-CN': "商品分类" },
  "ការងារ 7inOne": { en: "7inOne jobs", 'zh-CN': "7inOne 招聘" },
  "បញ្ជីការងារ": { en: "Job listings", 'zh-CN': "职位列表" },
  "សរសេរព័ត៌មានខ្លីៗអំពីខ្លួនអ្នក...": { en: "Write a short bio about yourself...", 'zh-CN': "简单介绍一下自己..." },
  "បិទ Popup": { en: "Close", 'zh-CN': "关闭" },
  "បញ្ចូលរូប Poster ផ្ដេក ១": { en: "Upload horizontal poster 1", 'zh-CN': "上传横幅海报 1" },
  "តំណភ្ជាប់ Poster ផ្ដេក ១": { en: "Horizontal poster 1 link", 'zh-CN': "横幅海报 1 链接" },
  "បញ្ចូលរូប Poster ផ្ដេក ២": { en: "Upload horizontal poster 2", 'zh-CN': "上传横幅海报 2" },
  "តំណភ្ជាប់ Poster ផ្ដេក ២": { en: "Horizontal poster 2 link", 'zh-CN': "横幅海报 2 链接" },
  "បញ្ចូលរូប Poster បញ្ឈរ": { en: "Upload vertical poster", 'zh-CN': "上传竖版海报" },
  "តំណភ្ជាប់ Poster បញ្ឈរ": { en: "Vertical poster link", 'zh-CN': "竖版海报链接" },
  "ផ្ទុកព័ត៌មានហាងឡើងវិញ": { en: "Reload shop information", 'zh-CN': "重新加载店铺信息" },
  "ម៉ឺនុយ": { en: "Menu", 'zh-CN': "菜单" },
  "012 345 678 ឬ name@email.com": { en: "012 345 678 or name@email.com", 'zh-CN': "012 345 678 或 name@email.com" },
  "ឧ. ហាងទូរស័ព្ទ សុភា": { en: "e.g. Sophea Phone Shop", 'zh-CN': "例如：Sophea 手机店" },
  "ផ្ទះលេខ... ផ្លូវ... ខណ្ឌ... រាជធានី/ខេត្ត": { en: "House no... Street... District... City/Province", 'zh-CN': "门牌号... 街道... 区... 城市/省" },
  "ឧ. iPhone 14 Pro Max 256GB": { en: "e.g. iPhone 14 Pro Max 256GB", 'zh-CN': "例如：iPhone 14 Pro Max 256GB" },
  "ជ្រើសរើសរាជធានី ឬខេត្ត": { en: "Choose city or province", 'zh-CN': "选择城市或省份" },
  "ជ្រើសរើសស្រុក ឬខណ្ឌ": { en: "Choose district", 'zh-CN': "选择区县" },
  "ជ្រើសរើសឃុំ ឬសង្កាត់": { en: "Choose commune", 'zh-CN': "选择乡镇" },
  "https://maps.app.goo.gl/... ឬ https://www.google.com/maps/...": { en: "https://maps.app.goo.gl/... or https://www.google.com/maps/...", 'zh-CN': "https://maps.app.goo.gl/... 或 https://www.google.com/maps/..." },
  "ឧ. IT Support": { en: "e.g. IT Support", 'zh-CN': "例如：IT 支持" },
  "ឧ. Computer, Excel, Communication": { en: "e.g. Computer, Excel, Communication", 'zh-CN': "例如：电脑、Excel、沟通" },
  "ឧ. ប្រាក់ខែបន្ថែម, ធានារ៉ាប់រង": { en: "e.g. Bonus, insurance", 'zh-CN': "例如：奖金、保险" },
  "ជ្រើសរើសរូបភាពសម្រាប់ប្រកាស": { en: "Choose images for the post", 'zh-CN': "选择帖子图片" },
  "ឧ. ផ្ទះវីឡាលក់នៅបុរី...": { en: "e.g. Villa for sale in Borey...", 'zh-CN': "例如：Borey 别墅出售..." },
  "ទំហំផ្ទៃក្រឡា": { en: "Area size", 'zh-CN': "面积" },
  "ចំនួន": { en: "Quantity", 'zh-CN': "数量" },
  "ជ្រើសរើសរូបភាពសម្រាប់ផ្ញើក្នុងសារ": { en: "Choose an image to send", 'zh-CN': "选择要发送的图片" },
  "ថែមកាដូសម្រាប់អ្នក": { en: "Free gift for you", 'zh-CN': "赠品" },
  "កំពុងផ្ទុកព័ត៌មានលម្អិត": { en: "Loading details", 'zh-CN': "正在加载详情" },
  "ផែនទីទីតាំងផលិតផល": { en: "Product location map", 'zh-CN': "商品位置地图" },
  "ការណែនាំសុវត្ថិភាពអ្នកទិញ": { en: "Buyer safety tips", 'zh-CN': "买家安全提示" },
  "ហាងបានផ្ទៀងផ្ទាត់ មានសុវត្ថិភាពនិងធានាត្រឹមត្រូវ": { en: "This shop is verified; its identity and details have been checked.", 'zh-CN': "该店铺已通过验证，身份及资料已核实。" },
  "មិនទទួលខុសត្រូវទៅលើគណនីដែលមិនមានផ្ទៀងផ្ទាត់": { en: "We are not responsible for accounts that have not been verified.", 'zh-CN': "对于未经验证的账户，我们不承担责任。" },
  "បើហាងបានផ្ទៀងផ្ទាត់មិនផ្ញើផលិតផលឱ្យ អាចរាយការណ៍មក Admin ដើម្បីធ្វើការលើករណីនេះ": { en: "If a verified shop does not deliver the product, report it to the admin for review.", 'zh-CN': "如果已验证店铺未发货，请向管理员举报以便处理。" },
  "សកម្មភាពប្រកាស": { en: "Post actions", 'zh-CN': "帖子操作" },
  "ប្រូម៉ូសិន": { en: "Promotions", 'zh-CN': "促销" },
  "លុបរូបភាព": { en: "Remove image", 'zh-CN': "删除图片" },
  "ឧ. monitor_arm": { en: "e.g. monitor_arm", 'zh-CN': "例如：monitor_arm" },
  "ឧ. Monitor Arm": { en: "e.g. Monitor Arm", 'zh-CN': "例如：Monitor Arm" },
  "លុបផលិតផល": { en: "Delete product", 'zh-CN': "删除商品" },
  "ទំព័រផលិតផល": { en: "Product page", 'zh-CN': "商品页面" },
  "ដកផលិតផលចេញ": { en: "Remove product", 'zh-CN': "移除商品" },
  "មើលរូបភាពធំ": { en: "View large image", 'zh-CN': "查看大图" },
  "កំពុងផ្ទុកសន្ទនា": { en: "Loading conversation", 'zh-CN': "正在加载对话" },
  "ឈ្មោះអ្នកទទួល": { en: "Recipient name", 'zh-CN': "收件人姓名" },
  "អាសយដ្ឋានដឹកជញ្ជូន": { en: "Delivery address", 'zh-CN': "收货地址" },
  "ចាក់វីដេអូ": { en: "Play video", 'zh-CN': "播放视频" },
  "ទីតាំងវីដេអូ": { en: "Video position", 'zh-CN': "视频进度" },
  "ចាក់ / ផ្អាក": { en: "Play / pause", 'zh-CN': "播放 / 暂停" },
  "ថយក្រោយ 10 វិនាទី": { en: "Back 10 seconds", 'zh-CN': "后退 10 秒" },
  "ទៅមុខ 10 វិនាទី": { en: "Forward 10 seconds", 'zh-CN': "前进 10 秒" },
  "បើក/បិទ Caption": { en: "Captions on/off", 'zh-CN': "字幕开/关" },
  "កម្រិតសំឡេង": { en: "Volume", 'zh-CN': "音量" },
  "ការកំណត់": { en: "Settings", 'zh-CN': "设置" },
  "ពេញអេក្រង់": { en: "Full screen", 'zh-CN': "全屏" },
  "ល្បឿនចាក់": { en: "Playback speed", 'zh-CN': "播放速度" },
  "គ្រប់ទីតាំង": { en: "All locations", 'zh-CN': "所有地点" },
  "ទីតាំង": { en: "Location", 'zh-CN': "地点" },
  "បង្ហាញបន្ថែម": { en: "Show more", 'zh-CN': "显示更多" },
  "ថ្មីបំផុត": { en: "Newest", 'zh-CN': "最新" },
  "តម្រង": { en: "Filters", 'zh-CN': "筛选" },
  "តម្រៀប": { en: "Sort", 'zh-CN': "排序" },
  "តម្លៃ ($)": { en: "Price ($)", 'zh-CN': "价格（$）" },
  "ប្រភេទរង": { en: "Sub-categories", 'zh-CN': "子分类" },
  "របៀបបង្ហាញ": { en: "View mode", 'zh-CN': "显示方式" },
  "បង្ហាញជាក្រឡា": { en: "Grid view", 'zh-CN': "网格视图" },
  "បង្ហាញជាបញ្ជី": { en: "List view", 'zh-CN': "列表视图" },
  "សម្អាតទាំងអស់": { en: "Clear all", 'zh-CN': "全部清除" },
  "តម្លៃតិចបំផុត": { en: "Minimum price", 'zh-CN': "最低价格" },
  "តម្លៃច្រើនបំផុត": { en: "Maximum price", 'zh-CN': "最高价格" },
  "Laptop, Desktop, Monitor និង Computer Hardware": { en: "Laptops, desktops, monitors and computer hardware", 'zh-CN': "笔记本、台式机、显示器和电脑硬件" },
  "Keyboard, Mouse, Chargers និង Accessories": { en: "Keyboards, mice, chargers and accessories", 'zh-CN': "键盘、鼠标、充电器和配件" },
  "Smartphones, Tablets, Cameras និង Electronics": { en: "Smartphones, tablets, cameras and electronics", 'zh-CN': "智能手机、平板、相机和电子产品" },
  "Cars, Motorcycles និង Vehicle Accessories": { en: "Cars, motorcycles and vehicle accessories", 'zh-CN': "汽车、摩托车和汽车配件" },
  "ផ្ទះ ដី ខុនដូ និងអចលនទ្រព្យផ្សេងៗ": { en: "Houses, land, condos and other property", 'zh-CN': "房屋、土地、公寓及其他房产" },
  "សម្លៀកបំពាក់ ស្បែកជើង និងគ្រឿងតុបតែង": { en: "Clothing, shoes and accessories", 'zh-CN': "服装、鞋类和配饰" },
  "គ្រឿងសង្ហារិមសម្រាប់គេហដ្ឋាន និងការិយាល័យ": { en: "Furniture for home and office", 'zh-CN': "家居和办公家具" },
  "ហាងផ្ទៀងផ្ទាត់រួច": { en: "Verified shop", 'zh-CN': "认证店铺" },
  "ប្តូររូបគម្រប": { en: "Change cover", 'zh-CN': "更换封面" },
  "ប្តូររូបសញ្ញាហាង": { en: "Change shop logo", 'zh-CN': "更换店铺标志" },
  "JPG / PNG / WEBP · ចុចលើរូបដើម្បីប្តូរ": { en: "JPG / PNG / WEBP · tap the picture to change it", 'zh-CN': "JPG / PNG / WEBP · 点击图片更换" },
  "តាមដាន": { en: "Follow", 'zh-CN': "关注" },
  "កំពុងតាមដាន": { en: "Following", 'zh-CN': "已关注" },
  "អ្នកតាមដាន": { en: "Followers", 'zh-CN': "粉丝" },
  "បានតាមដានហាង": { en: "You are following this shop", 'zh-CN': "已关注店铺" },
  "បានឈប់តាមដានហាង": { en: "You unfollowed this shop", 'zh-CN': "已取消关注" },
  "មិនអាចតាមដានហាងបានទេ សូមព្យាយាមម្តងទៀត។": { en: "Could not follow the shop. Please try again.", 'zh-CN': "无法关注店铺，请重试。" },
  "អ្នកមិនអាចតាមដានហាងខ្លួនឯងបានទេ។": { en: "You cannot follow your own shop.", 'zh-CN': "不能关注自己的店铺。" },
  "មិនទាន់ផ្ទៀងផ្ទាត់": { en: "Not verified", 'zh-CN': "未认证" },
  "កែព័ត៌មានហាង": { en: "Edit shop info", 'zh-CN': "编辑店铺信息" },
  "មិនទាន់មានការណែនាំហាង · ចុច «កែព័ត៌មានហាង» ដើម្បីសរសេរ": { en: "No shop description yet · tap «Edit shop info» to add one", 'zh-CN': "暂无店铺介绍 · 点击「编辑店铺信息」添加" },
  "ផ្កាយ": { en: "rating", 'zh-CN': "评分" },
  "អ្នកមើល": { en: "views", 'zh-CN': "浏览" },
  "លក់បាន": { en: "sold", 'zh-CN': "已售" },
  "សម័យចូលគណនីបានផុតកំណត់ សូមចូលគណនីម្តងទៀត។": { en: "Your session has expired. Please log in again.", 'zh-CN': "登录已过期，请重新登录。" },
  "ផ្ទាំងដើម": { en: "Dashboard", 'zh-CN': "概览" },
  "ការលក់": { en: "Sales", 'zh-CN': "销售" },
  "បន្តសុពលភាព": { en: "Renewals", 'zh-CN': "续期" },
  "ចែករំលែកហាង": { en: "Share shop", 'zh-CN': "分享店铺" },
  "បញ្ជាទិញ": { en: "Orders", 'zh-CN': "订单" },
  "តម្រៀប៖": { en: "Sort:", 'zh-CN': "排序：" },
  "អ្នកមើលច្រើន": { en: "Most viewed", 'zh-CN': "浏览最多" },
  "ជិតផុតកំណត់": { en: "Expiring soon", 'zh-CN': "即将到期" },
  "ផុតកំណត់": { en: "Expires", 'zh-CN': "到期" },
  "ផ្ទៀងផ្ទាត់": { en: "Verify", 'zh-CN': "认证" },
  "ម៉ឺនុយហាង": { en: "Shop menu", 'zh-CN': "店铺菜单" },
  "ផ្នែក": { en: "Sections", 'zh-CN': "分区" },
  "ទូទៅ": { en: "General", 'zh-CN': "常规" },
  "ការប្រកាស": { en: "Posts", 'zh-CN': "帖子" },
  "មិនទាន់មានការងារទេ": { en: "No jobs yet", 'zh-CN': "暂无职位" },
  "តើអ្នកចង់លុបប្រកាសនេះមែនទេ?": { en: "Delete this post?", 'zh-CN': "确定删除此帖子吗？" },
  "បានលុបប្រកាស": { en: "Post deleted", 'zh-CN': "帖子已删除" },
  "មិនអាចលុបប្រកាសបានទេ": { en: "Could not delete the post", 'zh-CN': "无法删除帖子" },
  "កំពុងផ្សាយ": { en: "Active", 'zh-CN': "发布中" },
  "ជួលរួច": { en: "Rented", 'zh-CN': "已出租" },
  "បានបិទ": { en: "Closed", 'zh-CN': "已关闭" },
  "តាមការចរចា": { en: "Negotiable", 'zh-CN': "面议" },
  "មើល": { en: "View", 'zh-CN': "查看" },
  "ប្រភេទ៖": { en: "Category:", 'zh-CN': "分类：" },
  "ស្វែងរកការងារ...": { en: "Search jobs...", 'zh-CN': "搜索职位..." },
  "ស្វែងរកអចលនទ្រព្យ...": { en: "Search real estate...", 'zh-CN': "搜索房产..." },
  "ថ្មីថ្ងៃនេះ": { en: "New today", 'zh-CN': "今日新订单" },
  "ត្រូវរៀបចំ/ដឹក": { en: "To prepare/ship", 'zh-CN': "待备货/配送" },
  "បញ្ចប់ខែនេះ": { en: "Completed this month", 'zh-CN': "本月完成" },
  "ចំណូលខែនេះ": { en: "Revenue this month", 'zh-CN': "本月收入" },
  "ស្វែងរកលេខបញ្ជាទិញ ឈ្មោះ ឬទូរស័ព្ទ...": { en: "Search order no., name or phone...", 'zh-CN': "搜索订单号、姓名或电话..." },
  "រយៈពេល៖": { en: "Period:", 'zh-CN': "期间：" },
  "7 ថ្ងៃចុងក្រោយ": { en: "Last 7 days", 'zh-CN': "最近7天" },
  "30 ថ្ងៃចុងក្រោយ": { en: "Last 30 days", 'zh-CN': "最近30天" },
  "90 ថ្ងៃចុងក្រោយ": { en: "Last 90 days", 'zh-CN': "最近90天" },
  "ការទូទាត់៖": { en: "Payment:", 'zh-CN': "付款：" },
  "បានបង់": { en: "Paid", 'zh-CN': "已付款" },
  "មិនទាន់បង់": { en: "Unpaid", 'zh-CN': "未付款" },
  "បង់ពេលទទួល": { en: "Pay on delivery", 'zh-CN': "货到付款" },
  "រង់ចាំផ្ទៀងផ្ទាត់": { en: "Awaiting check", 'zh-CN': "待核实" },
  "បានសងវិញ": { en: "Refunded", 'zh-CN': "已退款" },
  "លេខ": { en: "No.", 'zh-CN': "编号" },
  "ការទូទាត់": { en: "Payment", 'zh-CN': "付款" },
  "ទាញយក Excel": { en: "Download Excel", 'zh-CN': "下载 Excel" },
  "KHQR / ផ្ទេរប្រាក់": { en: "KHQR / bank transfer", 'zh-CN': "KHQR / 银行转账" },
  "ប្រាក់សុទ្ធពេលទទួល": { en: "Cash on delivery", 'zh-CN': "货到付款" },
  "ថែម៖": { en: "Gift:", 'zh-CN': "赠品：" },
  "វិធី": { en: "Method", 'zh-CN': "方式" },
  "ថ្ងៃបញ្ជាទិញ": { en: "Order date", 'zh-CN': "下单日期" },
  "បោះពុម្ព": { en: "Print", 'zh-CN': "打印" },
  "ចម្លង": { en: "Copy", 'zh-CN': "复制" },
  "ចម្លងលេខ": { en: "Copy number", 'zh-CN': "复制号码" },
  "បានចម្លង": { en: "Copied", 'zh-CN': "已复制" },
  "បោះបង់ការបញ្ជាទិញ": { en: "Cancel order", 'zh-CN': "取消订单" },
  "តើអ្នកចង់បោះបង់ការបញ្ជាទិញនេះមែនទេ?": { en: "Cancel this order?", 'zh-CN': "确定取消此订单吗？" },
  "មិនមានការបញ្ជាទិញក្នុងបញ្ជីនេះទេ": { en: "No orders in this list", 'zh-CN': "此列表中没有订单" },
  "សាកប្តូរតម្រង ឬរយៈពេល": { en: "Try another filter or period", 'zh-CN': "请尝试其他筛选或期间" },
  "ភ្ជាប់តាំងពី": { en: "Linked since", 'zh-CN': "关联于" },
  "បានភ្ជាប់": { en: "Connected", 'zh-CN': "已连接" },
  "ជូនដំណឹងតាម Telegram": { en: "Telegram notifications", 'zh-CN': "Telegram 通知" },
  "ការបញ្ជាទិញរបស់ខ្ញុំ": { en: "My orders", 'zh-CN': "我的订单" },
  "បញ្ជាក់ការបញ្ជាទិញ · ទទួលយក · កំពុងដឹក · បានបញ្ចប់": { en: "Confirmation · accepted · shipping · completed", 'zh-CN': "下单确认 · 已接受 · 配送中 · 已完成" },
  "ការបញ្ជាទិញថ្មីក្នុងហាងខ្ញុំ": { en: "New orders in my shop", 'zh-CN': "我店铺的新订单" },
  "មានប៊ូតុង «ទទួលយក» ក្នុង Telegram ភ្លាម": { en: "With an «Accept» button right in Telegram", 'zh-CN': "在 Telegram 中直接「接受」" },
  "សំណើតថ្លៃថ្មី": { en: "New price offers", 'zh-CN': "新的议价" },
  "ពេលអ្នកទិញស្នើតថ្លៃ": { en: "When a buyer makes an offer", 'zh-CN': "买家议价时" },
  "បើក Bot ក្នុង Telegram": { en: "Open the bot in Telegram", 'zh-CN': "在 Telegram 中打开机器人" },
  "ផ្តាច់": { en: "Disconnect", 'zh-CN': "断开" },
  "តាមដានការបញ្ជាទិញតាម Telegram": { en: "Track orders on Telegram", 'zh-CN': "在 Telegram 跟踪订单" },
  "ទទួលដំណឹងភ្លាមៗ គ្រប់ពេលការបញ្ជាទិញប្តូរស្ថានភាព": { en: "Get an instant message whenever an order changes", 'zh-CN': "订单状态变化时立即通知" },
  "ភ្ជាប់ Telegram": { en: "Connect Telegram", 'zh-CN': "连接 Telegram" },
  "ចុច → បើក Telegram → ចុច Start → រួចរាល់": { en: "Tap → Telegram opens → tap Start → done", 'zh-CN': "点击 → 打开 Telegram → 点 Start → 完成" },
  "សូមចុច Start ក្នុង Telegram ដើម្បីបញ្ចប់ការភ្ជាប់។": { en: "Tap Start in Telegram to finish connecting.", 'zh-CN': "请在 Telegram 中点 Start 完成连接。" },
  "បានភ្ជាប់ Telegram រួចរាល់": { en: "Telegram connected", 'zh-CN': "Telegram 已连接" },
  "ផ្តាច់ Telegram": { en: "Disconnect Telegram", 'zh-CN': "断开 Telegram" },
  "អ្នកនឹងលែងទទួលដំណឹងការបញ្ជាទិញតាម Telegram។ បន្តដែរឬទេ?": { en: "You will stop getting order messages on Telegram. Continue?", 'zh-CN': "您将不再在 Telegram 收到订单消息。继续吗？" },
  "បានផ្តាច់ Telegram": { en: "Telegram disconnected", 'zh-CN': "已断开 Telegram" },
  "មិនអាចផ្តាច់បានទេ": { en: "Could not disconnect", 'zh-CN': "无法断开" },
  "មិនអាចរក្សាទុកបានទេ": { en: "Could not save", 'zh-CN': "无法保存" },
  "Bot តាមដានការបញ្ជាទិញមិនទាន់កំណត់នៅ Render ទេ។": { en: "The order bot is not set up yet.", 'zh-CN': "订单机器人尚未配置。" },
  "សូមដំណើរការ SQL migration សម្រាប់ Bot ការបញ្ជាទិញជាមុនសិន។": { en: "Please run the order bot SQL migration first.", 'zh-CN': "请先运行订单机器人的 SQL 迁移。" },
  "ផ្ទាំងអ្នកគ្រប់គ្រង": { en: "Admin dashboard", 'zh-CN': "管理员后台" },
  "មិនទាន់មានអ្វីបានរក្សាទុកទេ": { en: "Nothing saved yet", 'zh-CN': "还没有收藏" },
  "ចុច ♡ លើទំនិញ ការងារ ឬអចលនទ្រព្យ ដើម្បីរក្សាទុកនៅទីនេះ": { en: "Tap ♡ on a product, job or property to save it here", 'zh-CN': "点击商品、职位或房产上的 ♡ 即可收藏到这里" },
  "មិនអាចផ្ទុកបានទេ": { en: "Could not load", 'zh-CN': "无法加载" },
  "ត្រូវវាយតម្លៃ": { en: "To review", 'zh-CN': "待评价" },
  "ហាងដែលខ្ញុំតាមដាន": { en: "Shops I follow", 'zh-CN': "我关注的店铺" },
  "រៀបចំ": { en: "Preparing", 'zh-CN': "备货" },
  "🚚 កំពុងដំណើរការ": { en: "🚚 In progress", 'zh-CN': "🚚 进行中" },
  "⭐ ត្រូវវាយតម្លៃ": { en: "⭐ To review", 'zh-CN': "⭐ 待评价" },
  "🔁 ទិញម្តងទៀត": { en: "🔁 Buy again", 'zh-CN': "🔁 再次购买" },
  "🆕 ថ្មីពីហាងដែលខ្ញុំតាមដាន": { en: "🆕 New from shops I follow", 'zh-CN': "🆕 关注店铺的新品" },
  "ការបញ្ជាទិញទាំងអស់": { en: "All orders", 'zh-CN': "全部订单" },
  "ហាងទាំងអស់": { en: "All shops", 'zh-CN': "全部店铺" },
  "ទិញម្តងទៀត": { en: "Buy again", 'zh-CN': "再次购买" },
  "គ្មានអ្វីត្រូវវាយតម្លៃទេ": { en: "Nothing to review", 'zh-CN': "暂无待评价" },
  "ទំនិញដែលបានទទួលរួច នឹងបង្ហាញនៅទីនេះ ដើម្បីវាយតម្លៃហាង។": { en: "Items you received will show here so you can review the shop.", 'zh-CN': "已收货的商品会显示在这里，方便评价店铺。" },
  "កន្លែងធ្វើការ": { en: "Work", 'zh-CN': "公司" },
  "ផ្ទះលេខ ផ្លូវ សង្កាត់ ខណ្ឌ ខេត្ត": { en: "House no., street, commune, district, province", 'zh-CN': "门牌、街道、区、省" },
  "ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)": { en: "Note for the courier (optional)", 'zh-CN': "给快递员的备注（可选）" },
  "ឧ. ទូរស័ព្ទមុនដឹក": { en: "e.g. call before delivery", 'zh-CN': "例如：送货前来电" },
  "លំនាំដើម": { en: "Default", 'zh-CN': "默认" },
  "ដាក់លំនាំដើម": { en: "Set as default", 'zh-CN': "设为默认" },
  "កែ": { en: "Edit", 'zh-CN': "编辑" },
  "បន្ថែមអាសយដ្ឋាន": { en: "Add address", 'zh-CN': "添加地址" },
  "រក្សាទុកអាសយដ្ឋាន ដើម្បីរើសម្តងបាន ពេលបញ្ជាទិញ។": { en: "Save an address to pick it in one tap at checkout.", 'zh-CN': "保存地址，下单时一键选择。" },
  "មិនទាន់តាមដានហាងណាទេ": { en: "You don't follow any shops yet", 'zh-CN': "还没有关注任何店铺" },
  "ចុច «តាមដាន» នៅទំព័រហាង ដើម្បីឃើញទំនិញថ្មីៗរបស់ហាងនោះនៅទីនេះ។": { en: "Tap «Follow» on a shop page to see its new products here.", 'zh-CN': "在店铺页点「关注」，即可在这里看到新品。" },
  "ទំនិញក្នុងការបញ្ជាទិញនេះលែងមានលក់ ឬអស់ស្តុកហើយ។": { en: "The items in this order are no longer for sale or out of stock.", 'zh-CN': "此订单的商品已下架或缺货。" },
  "បានដាក់ចូលកន្ត្រក": { en: "Added to cart", 'zh-CN': "已加入购物车" },
  "លុបអាសយដ្ឋាន": { en: "Delete address", 'zh-CN': "删除地址" },
  "តើអ្នកចង់លុបអាសយដ្ឋាននេះមែនទេ?": { en: "Delete this address?", 'zh-CN': "确定删除此地址吗？" },
  "បានលុបអាសយដ្ឋាន": { en: "Address deleted", 'zh-CN': "地址已删除" },
  "បានរក្សាទុកអាសយដ្ឋាន": { en: "Address saved", 'zh-CN': "地址已保存" },
  "មិនអាចរក្សាទុកអាសយដ្ឋានបានទេ។": { en: "Could not save the address.", 'zh-CN': "无法保存地址。" },
  "អាសយដ្ឋានដែលបានរក្សាទុក": { en: "Saved addresses", 'zh-CN': "已保存的地址" },
  "ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)": { en: "Note for the courier (optional)", 'zh-CN': "给快递员的备注（可选）" },
  "សូមបញ្ចូលឈ្មោះអ្នកទទួល។": { en: "Please enter the recipient name.", 'zh-CN': "请输入收件人姓名。" },
  "លេខទូរស័ព្ទមិនត្រឹមត្រូវ។": { en: "Invalid phone number.", 'zh-CN': "电话号码无效。" },
  "សូមបញ្ចូលអាសយដ្ឋានឲ្យបានច្បាស់។": { en: "Please enter a clear address.", 'zh-CN': "请填写详细地址。" },
  "រក្សាទុកអាសយដ្ឋានបានច្រើនបំផុត 3 ប៉ុណ្ណោះ។": { en: "You can save up to 3 addresses.", 'zh-CN': "最多保存 3 个地址。" },
  "រកមិនឃើញអាសយដ្ឋាននេះទេ។": { en: "Address not found.", 'zh-CN': "找不到该地址。" },
  "សូមដំណើរការ SQL migration សម្រាប់អាសយដ្ឋានជាមុនសិន។": { en: "Please run the address SQL migration first.", 'zh-CN': "请先运行地址的 SQL 迁移。" },
  "មិនអាចធ្វើបានទេ": { en: "Could not do that", 'zh-CN': "无法完成" },
  "បើក Bot": { en: "Open bot", 'zh-CN': "打开机器人" },
  "ភ្ជាប់": { en: "Connect", 'zh-CN': "连接" },
  "ការជូនដំណឹង": { en: "Notifications", 'zh-CN': "通知" },
  "កែប្រែប្រកាស": { en: "Edit post", 'zh-CN': "编辑帖子" },
  "មិនទាន់មាន": { en: "Not set", 'zh-CN': "未设置" },
  "ការណែនាំហាង": { en: "About the shop", 'zh-CN': "店铺介绍" },
  "សូមបញ្ចូលឈ្មោះហាង។": { en: "Please enter the shop name.", 'zh-CN': "请输入店铺名称。" },
  "ផ្ទាំងគ្រប់គ្រងហាង": { en: "Shop dashboard", 'zh-CN': "店铺管理" },
  "ហាងរបស់ខ្ញុំ": { en: "My shop", 'zh-CN': "我的店铺" },
  "ត្រូវធ្វើ": { en: "To do", 'zh-CN': "待办" },
  "ស្ថានភាពស្តុក": { en: "Stock status", 'zh-CN': "库存状态" },
  "ផលិតផលមានអ្នកមើលច្រើន": { en: "Most viewed products", 'zh-CN': "浏览最多的商品" },
  "ការបញ្ជាទិញថ្មី": { en: "New orders", 'zh-CN': "新订单" },
  "សំណើតថ្លៃរង់ចាំឆ្លើយ": { en: "Offers waiting for reply", 'zh-CN': "待回复的议价" },
  "គ្មានអ្វីត្រូវធ្វើទេ · ហាងរបស់អ្នករៀបរយ": { en: "Nothing to do · your shop is all set", 'zh-CN': "暂无待办 · 店铺一切正常" },
  "ជ្រើសទាំងអស់ដែលអាច Renew": { en: "Select all renewable", 'zh-CN': "全选可续期商品" },
  "រង់ចាំឆ្លើយ": { en: "Waiting", 'zh-CN': "待回复" },
  "កំពុងរៀបចំ": { en: "Preparing", 'zh-CN': "备货中" },
  "កំពុងដឹក": { en: "Shipping", 'zh-CN': "配送中" },
  "បានបញ្ចប់": { en: "Completed", 'zh-CN': "已完成" },
  "បានបោះបង់": { en: "Cancelled", 'zh-CN': "已取消" },
  "មិនទាន់មានសំណើតថ្លៃទេ": { en: "No offers yet", 'zh-CN': "暂无议价" },
  "ពេលអ្នកទិញស្នើតថ្លៃ វានឹងបង្ហាញនៅទីនេះ": { en: "Offers from buyers will show here", 'zh-CN': "买家的议价会显示在这里" },
  "មិនទាន់មានការបញ្ជាទិញទេ": { en: "No orders yet", 'zh-CN': "暂无订单" },
  "ការបញ្ជាទិញថ្មីនឹងបង្ហាញនៅទីនេះ": { en: "New orders will show here", 'zh-CN': "新订单会显示在这里" },
  "មិនមានទំនិញក្នុងបញ្ជីនេះទេ": { en: "No products in this list", 'zh-CN': "此列表中没有商品" },
  "មិនទាន់មានផលិតផលទេ": { en: "No products yet", 'zh-CN': "暂无商品" },
  "សាកប្តូរតម្រង ឬពាក្យស្វែងរក": { en: "Try another filter or search", 'zh-CN': "请尝试其他筛选或搜索词" },
  "ចុច «បន្ថែមផលិតផល» ដើម្បីចាប់ផ្តើមលក់": { en: "Tap «Add product» to start selling", 'zh-CN': "点击「添加商品」开始销售" },
  "អ្នកអាចបន្តដាក់លក់បានធម្មតា។ ផ្ទៀងផ្ទាត់ ដើម្បីទទួលបានសញ្ញា ✓ និងការទុកចិត្តពីអ្នកទិញ។": { en: "You can keep selling. Verify to get the ✓ badge and more buyer trust.", 'zh-CN': "您可以继续销售。完成认证可获得 ✓ 标志和买家信任。" },
  "ពិន្ទុផ្កាយមធ្យម": { en: "Average rating", 'zh-CN': "平均评分" },
  "លក់បានជោគជ័យ": { en: "Completed sales", 'zh-CN': "成交数" },
  "បន្តសុពលភាព · ៧ ថ្ងៃ": { en: "Renew · 7 days", 'zh-CN': "续期 · 7 天" },
});

// Taxonomy labels (categories / sub-categories) are registered at startup from
// MARKETPLACE_TAXONOMY using its English labels and this Chinese table.
const MARKETPLACE_DYNAMIC_MESSAGES = Object.create(null);
const MARKETPLACE_ZH_BY_EN = {
  'Computers':'电脑','Computer Accessories':'电脑配件','Phones & Electronics':'手机与电子产品','Vehicles':'汽车与摩托车','Property':'房地产','Fashion':'服装','Furniture':'家具',
  'Laptops':'笔记本电脑','Desktop PCs':'台式电脑','All-in-One PCs':'一体机','Monitors':'显示器','Computer Hardware':'电脑硬件',
  'Laptop Bags':'电脑包','Keyboards':'键盘','Computer Mice':'鼠标','Chargers':'充电器','Cables & Adapters':'线材与转接头','Webcams':'摄像头','Headphones & Speakers':'耳机与音箱','Other Accessories':'其他配件',
  'Smartphones':'智能手机','Tablets & iPad':'平板与 iPad','Computers & Laptops':'电脑与笔记本','Phone Accessories':'手机配件','Cameras':'相机','Audio':'音频设备','Gaming':'游戏','Network & Internet':'网络设备','Printers & Scanners':'打印机与扫描仪','Software & Licenses':'软件与授权','Other Electronics':'其他电子产品',
  'Cars':'汽车','Motorcycles':'摩托车','Tuk-Tuks':'嘟嘟车','Trucks':'卡车','Bicycles':'自行车','Vehicle Parts & Accessories':'汽车配件',
  'Houses for Sale':'房屋出售','Houses for Rent':'房屋出租','Condos for Sale':'公寓出售','Apartments for Rent':'公寓出租','Land for Sale':'土地出售','Land for Rent':'土地出租','Commercial Property for Sale':'商业地产出售','Commercial Property for Rent':'商业地产出租','Rooms for Rent':'房间出租','Property Wanted':'求购房产','Agent Services':'中介服务','Other Properties':'其他房产',
  'Men’s Clothing':'男装','Women’s Clothing':'女装','Kids’ Clothing':'童装','Shoes':'鞋类','Bags':'包袋','Watches & Jewelry':'手表与珠宝',
  'Bedroom':'卧室','Living Room':'客厅','Kitchen':'厨房','Office':'办公室','Home Decor':'家居装饰'
};
function registerTaxonomyTranslations(label_km, label_en) {
  const km = String(label_km || '').trim(), en = String(label_en || '').trim();
  if (!km || !en || km === en || MARKETPLACE_DYNAMIC_MESSAGES[km]) return;
  MARKETPLACE_DYNAMIC_MESSAGES[km] = { en, 'zh-CN': MARKETPLACE_ZH_BY_EN[en] || en };
}

// Strings built with numbers or names: translate the template, keep the values.
const MARKETPLACE_MESSAGE_PATTERNS = [
  [/^([\d,]+) មុខទំនិញ$/, (m, l) => l === 'en' ? m[1] + ' items' : m[1] + ' 件商品'],
  [/^(\d+) ការងារ$/, (m, l) => l === 'en' ? m[1] + ' jobs' : m[1] + ' 个工作'],
  [/^(\d+) ការផុស$/, (m, l) => l === 'en' ? m[1] + ' posts' : m[1] + ' 个帖子'],
  [/^([^()]+) \((\d+)\)$/, (m, l) => { const label = marketplaceUiTextForLocale(m[1], l); return (label && label !== m[1] ? label : m[1]) + ' (' + m[2] + ')'; }],
  [/^ការព្រមាន (\d+)\/(\d+)$/, (m, l) => l === 'en' ? 'Warning ' + m[1] + '/' + m[2] : '警告 ' + m[1] + '/' + m[2]],
  [/^(\d+) ផុស$/, (m, l) => l === 'en' ? m[1] + ' posts' : m[1] + ' 个帖子'],
  [/^(\d+) រាយការណ៍$/, (m, l) => l === 'en' ? m[1] + ' reports' : m[1] + ' 次举报'],
  [/^រកឃើញការផុស (\d+)$/, (m, l) => l === 'en' ? 'Found ' + m[1] + ' post(s)' : '找到 ' + m[1] + ' 个帖子'],
  [/^រកឃើញហាង (\d+)$/, (m, l) => l === 'en' ? 'Found ' + m[1] + ' shops' : '找到 ' + m[1] + ' 家店铺'],
  [/^លុបការផុស (\d+)$/, (m, l) => l === 'en' ? 'Delete ' + m[1] + ' posts' : '删除 ' + m[1] + ' 个帖子'],
  [/^(\d+) ការផុស$/, (m, l) => l === 'en' ? m[1] + ' posts' : m[1] + ' 个帖子'],
  [/^ហាង (.+)$/, (m, l) => (l === 'en' ? 'Shop ' : '店铺 ') + m[1]],
  [/^គណនី (.+)$/, (m, l) => (l === 'en' ? 'Account ' : '账户 ') + m[1]],
  [/^មូលហេតុ៖ (.+)$/, (m, l) => (l === 'en' ? 'Reason: ' : '原因：') + m[1]],
  [/^បានចម្លងកូដ (.+)$/, (m, l) => (l === 'en' ? 'Copied ' : '已复制 ') + m[1]],
  [/^ចម្លងកូដផុស (.+)$/, (m, l) => (l === 'en' ? 'Copy post code ' : '复制帖子编号 ') + m[1]],
  [/^បានលុប និងជូនដំណឹង · ការព្រមាន (\d+)\/(\d+)$/, (m, l) => l === 'en' ? 'Deleted and notified · warning ' + m[1] + '/' + m[2] : '已删除并通知 · 警告 ' + m[1] + '/' + m[2]],
  [/^បានលុប · ហាង\/គណនីត្រូវបានបិទ \(លើកទី (\d+)\)$/, (m, l) => l === 'en' ? 'Deleted · shop/account closed (' + m[1] + ' strikes)' : '已删除 · 店铺/账户已关闭（第 ' + m[1] + ' 次）'],
  [/^⚠️ ការព្រមាន (\d+)\/(\d+) · បើបំពានដល់ (\d+) ដង ហាងនឹងត្រូវបិទ$/, (m, l) => l === 'en' ? '⚠️ Warning ' + m[1] + '/' + m[2] + ' · at ' + m[3] + ' violations your shop will be closed' : '⚠️ 警告 ' + m[1] + '/' + m[2] + ' · 违规 ' + m[3] + ' 次店铺将被关闭'],
  [/^⛔ បំពានច្បាប់ (\d+) ដង · សូមទាក់ទងអ្នកគ្រប់គ្រង$/, (m, l) => l === 'en' ? '⛔ ' + m[1] + ' violations · please contact admin' : '⛔ 违规 ' + m[1] + ' 次 · 请联系管理员'],
  [/^នេះជាការព្រមានលើកទី (\d+)\/(\d+) · លើកទី (\d+) ហាងនឹងត្រូវបិទ$/, (m, l) => l === 'en' ? 'This is warning ' + m[1] + '/' + m[2] + ' · at ' + m[3] + ' the shop will be closed' : '这是第 ' + m[1] + '/' + m[2] + ' 次警告 · 第 ' + m[3] + ' 次店铺将被关闭'],
  [/^លើកទី (\d+) — ហាង\/គណនីនឹងត្រូវបិទដោយស្វ័យប្រវត្តិ$/, (m, l) => l === 'en' ? 'Strike ' + m[1] + ' — the shop/account will be closed automatically' : '第 ' + m[1] + ' 次 — 店铺/账户将被自动关闭'],
  [/^([\d,]+) កំពុងលក់ · ([\d,]+) អ្នកមើល · ([\d,]+) អ្នកតាមដាន$/, (m, l) => l === 'en' ? m[1] + ' on sale · ' + m[2] + ' views · ' + m[3] + ' followers' : m[1] + ' 在售 · ' + m[2] + ' 浏览 · ' + m[3] + ' 关注者'],
  [/^@(\S+) · ([\d,]+) កំពុងលក់ · ([\d,]+) អ្នកមើល · ([\d,]+) អ្នកតាមដាន$/, (m, l) => '@' + m[1] + ' · ' + (l === 'en' ? m[2] + ' on sale · ' + m[3] + ' views · ' + m[4] + ' followers' : m[2] + ' 在售 · ' + m[3] + ' 浏览 · ' + m[4] + ' 关注者')],
  [/^ទទួលបាន (.+)$/, (m, l) => (l === 'en' ? 'Received ' : '收货于 ') + m[1]],
  [/^បានបញ្ចប់ (.+)$/, (m, l) => (l === 'en' ? 'Completed ' : '完成于 ') + m[1]],
  [/^(\d+) ហាង$/, (m, l) => l === 'en' ? m[1] + ' shops' : m[1] + ' 家店铺'],
  [/^(\d+) ថ្មី$/, (m, l) => l === 'en' ? m[1] + ' new' : m[1] + ' 新品'],
  [/^បានដាក់ចូលកន្ត្រក · (\d+) មុខអស់ស្តុក$/, (m, l) => l === 'en' ? 'Added to cart · ' + m[1] + ' out of stock' : '已加入购物车 · ' + m[1] + ' 件缺货'],
  [/^ភ្ជាប់តាំងពី (.+)$/, (m, l) => (l === 'en' ? 'Linked since ' : '关联于 ') + m[1]],
  [/^\+(\d+) មុខទៀត$/, (m, l) => l === 'en' ? '+' + m[1] + ' more' : '另 ' + m[1] + ' 件'],
  [/^ថ្ងៃនេះ (\d\d:\d\d)$/, (m, l) => (l === 'en' ? 'Today ' : '今天 ') + m[1]],
  [/^ម្សិលមិញ (\d\d:\d\d)$/, (m, l) => (l === 'en' ? 'Yesterday ' : '昨天 ') + m[1]],
  [/^ថែម៖ (.+)$/, (m, l) => (l === 'en' ? 'Gift: ' : '赠品：') + m[1]],
  [/^ទាំងអស់ \((\d+)\)$/, (m, l) => (l === 'en' ? 'All (' : '全部 (') + m[1] + ')'],
  [/^Renew (\d+) មុខ$/, (m, l) => l === 'en' ? 'Renew ' + m[1] + ' items' : '续期 ' + m[1] + ' 件'],
  [/^បទពិសោធន៍ (.+)$/, (m, l) => (l === 'en' ? 'Experience ' : '经验 ') + m[1].replace(' ឆ្នាំ', l === 'en' ? ' yrs' : ' 年')],
  [/^(\d+) ការណែនាំ$/, (m, l) => m[1] + (l === 'en' ? ' tips' : ' 条提示')],
  [/^([\d,០-៩]+) ផលិតផល$/, (m, l) => m[1] + (l === 'en' ? ' products' : ' 件商品')],
  [/^មើលទាំង ([\d,០-៩]+) ផលិតផល$/, (m, l) => l === 'en' ? 'View all ' + m[1] + ' products' : '查看全部 ' + m[1] + ' 件商品'],
  [/^([\d,០-៩]+) ប្រកាសសកម្ម$/, (m, l) => m[1] + (l === 'en' ? ' active posts' : ' 个在售帖子')],
  [/^សូមជ្រើសរើស (.+)$/, (m, l) => (l === 'en' ? 'Please choose ' : '请选择') + marketplaceUiTextForLocale(m[1], l)],
  // Spec labels on the product page end in " :" (e.g. "ថ្ម :"); translate the label, keep the colon.
  [/^([^:：]+?) :$/, (m, l) => { const label = marketplaceUiTextForLocale(m[1], l); return (label === m[1] && /[\u1780-\u17FF]/.test(m[1])) ? m[0] : label + (l === 'en' ? ':' : '：'); }],
  [/^៣ បន្ទាត់ · (.+) · កំណត់តាមទំហំកាត$/, (m, l) => {
    const lines = m[1].replace(/បន្ទាត់ (\d+): (\d+)/g, (_, n, c) => l === 'en' ? `Line ${n}: ${c}` : `第 ${n} 行：${c}`);
    return l === 'en' ? `3 lines · ${lines} · fits the card` : `3 行 · ${lines} · 按卡片尺寸限制`;
  }],
  [/^(\d[\d,]*) ទំនិញ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'item' : 'items'}` : `${m[1]} 件商品`],
  [/^(\d[\d,]*) ការងារ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'job' : 'jobs'}` : `${m[1]} 个职位`],
  [/^ត្រូវការ (\d+) នាក់$/, (m, l) => l === 'en' ? `Hiring ${m[1]}` : `招聘 ${m[1]} 人`],
  [/^\$([\d,.]+) \/ (ម៉ោង|ថ្ងៃ|ខែ|ឆ្នាំ)$/, (m, l) => '$' + m[1] + ' / ' + (l === 'en' ? ({ម៉ោង:'hour',ថ្ងៃ:'day',ខែ:'month',ឆ្នាំ:'year'})[m[2]] : ({ម៉ោង:'小时',ថ្ងៃ:'天',ខែ:'月',ឆ្នាំ:'年'})[m[2]])],
  [/^\$([\d,]+) - \$([\d,]+)( \/ (ម៉ោង|ថ្ងៃ|ខែ))?$/, (m, l) => '$' + m[1] + ' - $' + m[2] + (m[4] ? (l === 'en' ? ' / ' + ({ម៉ោង:'hour',ថ្ងៃ:'day',ខែ:'month'})[m[4]] : ' / ' + ({ម៉ោង:'小时',ថ្ងៃ:'天',ខែ:'月'})[m[4]]) : '')],
  [/^បណ្ណសារ \((\d+)\)$/, (m, l) => l === 'en' ? `Archive (${m[1]})` : `归档 (${m[1]})`],
  [/^នៅសល់ (\d+)$/, (m, l) => l === 'en' ? `${m[1]} left` : `剩余 ${m[1]}`],
  [/^នៅសល់ត្រឹម (\d+) ប៉ុណ្ណោះ។$/, (m, l) => l === 'en' ? `Only ${m[1]} left.` : `仅剩 ${m[1]} 件。`],
  [/^(\d+) ការវាយតម្លៃ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'review' : 'reviews'}` : `${m[1]} 条评价`],
  [/^(\d+) ក្នុង 5 ផ្កាយ$/, (m, l) => l === 'en' ? `${m[1]} out of 5 stars` : `${m[1]} / 5 星`],
  [/^កំពុងផ្ញើ (\d+)%$/, (m, l) => l === 'en' ? `Sending ${m[1]}%` : `正在发送 ${m[1]}%`],
  [/^កំពុងបង្ហោះរូបភាព (?:(\d+) រូប · )?(\d+)%$/, (m, l) => {
    if (m[1]) return l === 'en'
      ? `Uploading ${m[1]} ${m[1] === '1' ? 'image' : 'images'} · ${m[2]}%`
      : `正在上传 ${m[1]} 张图片 · ${m[2]}%`;
    return l === 'en' ? `Uploading ${m[2]}%` : `正在上传 ${m[2]}%`;
  }],
  [/^រើស (\d+) នាក់$/, (m, l) => l === 'en' ? `Hiring ${m[1]}` : `招聘 ${m[1]} 人`],
  [/^(\d+) នាក់$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'person' : 'people'}` : `${m[1]} 人`],
  [/^(\d+) នាទីមុន$/, (m, l) => l === 'en' ? `${m[1]} min ago` : `${m[1]} 分钟前`],
  [/^បានជ្រើសរើស (\d+)$/, (m, l) => l === 'en' ? `${m[1]} selected` : `已选择 ${m[1]} 项`],
  [/^ស្តុកនៅសល់ (\d+)$/, (m, l) => l === 'en' ? `${m[1]} left in stock` : `库存剩余 ${m[1]}`],
  [/^Renew បាន (\d+)\/(\d+) ផលិតផល(?: · បរាជ័យ (\d+) មុខ)?$/, (m, l) => l === 'en' ? `Renewed ${m[1]} of ${m[2]} products${m[3] ? ` · ${m[3]} failed` : ""}` : `已续期 ${m[1]}/${m[2]} 件商品${m[3] ? ` · ${m[3]} 件失败` : ""}`],
  [/^តើអ្នកចង់ Renew ផលិតផលចំនួន (\d+) មុខ រយៈពេល ៧ ថ្ងៃទៀតមែនទេ\?$/, (m, l) => l === 'en' ? `Renew ${m[1]} products for another 7 days?` : `要将 ${m[1]} 件商品再续期 7 天吗？`],
  [/^Renew (\d+) ផលិតផល$/, (m, l) => l === 'en' ? `Renew ${m[1]} products` : `续期 ${m[1]} 件商品`],
  [/^(\d+) ម៉ោងមុន$/, (m, l) => l === 'en' ? `${m[1]} h ago` : `${m[1]} 小时前`],
  [/^(\d+) ថ្ងៃមុន$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'day' : 'days'} ago` : `${m[1]} 天前`],
  [/^(\d+) សប្តាហ៍មុន$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'week' : 'weeks'} ago` : `${m[1]} 周前`],
  [/^(\d+) ស្តុក$/, (m, l) => l === 'en' ? `${m[1]} in stock` : `库存 ${m[1]}`],
  [/^(\d+) មុខ$/, (m, l) => l === 'en' ? `${m[1]} items` : `${m[1]} 件`],
  [/^នៅសល់ (\d+) ថ្ងៃ$/, (m, l) => l === 'en' ? `${m[1]} ${m[1] === '1' ? 'day' : 'days'} left` : `剩余 ${m[1]} 天`],
  [/^ផ្អែកលើ (\d+) នាក់$/, (m, l) => l === 'en' ? `Based on ${m[1]} ${m[1] === '1' ? 'review' : 'reviews'}` : `基于 ${m[1]} 条评价`],
  [/^បង្ហាញ (\d+) ក្នុង (\d+) ផលិតផល$/, (m, l) => l === 'en' ? `Showing ${m[1]} of ${m[2]} products` : `显示 ${m[1]} / ${m[2]} 件商品`],
  [/^↻ បន្តសុពលភាព · ([០-៩\d]+) ថ្ងៃ$/, (m, l) => { const n = m[1].replace(/[០-៩]/g, d => '០១២៣៤៥៦៧៨៩'.indexOf(d)); return l === 'en' ? `↻ Renew · ${n} days` : `↻ 续期 · ${n} 天`; }],
  [/^(\d[\d,]*) (ផលិតផល|ប្រកាស)$/, (m, l) => l === 'en' ? `${m[1]} ${m[2] === 'ប្រកាស' ? 'listings' : (m[1] === '1' ? 'product' : 'products')}` : `${m[1]} ${m[2] === 'ប្រកាស' ? '条信息' : '件商品'}`],
  [/^(.+) · (\d[\d,]*) (ផលិតផល|ប្រកាស)$/, (m, l) => marketplaceUiTextForLocale(m[1], l) + ' · ' + marketplaceUiTextForLocale(m[2] + ' ' + m[3], l)],
  [/^\+ (\d+) ទៀត$/, (m, l) => l === 'en' ? `+ ${m[1]} more` : `+ 还有 ${m[1]} 个`],
  [/^ជ្រើសរើស (.+)$/, (m, l) => (l === 'en' ? 'Choose ' : '选择 ') + marketplaceUiTextForLocale(m[1], l)],
  [/^ការបញ្ជាទិញ #(.+)$/, (m, l) => (l === 'en' ? 'Order #' : '订单 #') + m[1]],
  [/^មើល (.+)$/, (m, l) => (l === 'en' ? 'View ' : '查看 ') + m[1]],
  [/^\+ (.+)$/, (m, l) => '+ ' + marketplaceUiTextForLocale(m[1], l)],
  [/^#(.+)$/, (m, l) => '#' + marketplaceUiTextForLocale(m[1], l)],
];

function marketplaceUiText(value) {
  const source = String(value ?? '');
  const locale = window.SiteI18n?.locale || 'km';
  return marketplaceUiTextForLocale(source, locale);
}

/* --------------------------------------------------------------------------
   2. Application State
   -------------------------------------------------------------------------- */
const CATEGORY_PAGE_SIZE = 20;
// Products appear 20 at a time; scrolling near the end shows the next 20.
const PRODUCT_PAGE_SIZE = 20;
const state = {
  activeLocation: '',
  activeLocationDistrict: '',
  categoryVisibleCount: 20,
  categoryGridMode: 'grid',
  supabase: null,
  session: null,
  sessionRefreshPromise: null,
  authRevision: 0,
  me: null,
  routeAccessReady: false,
  routeSyncGuardKey: '',
  routeSyncGuardTimer: null,
  routeSyncNavigationId: 0,
  scrollSaveTimer: null,

  // Marketplace
  products: [],
  productsRequestId: 0,
  productsAbortController: null,
  jobs: [],
  jobsRequestId: 0,
  activeJobCategory: 'all',
  activeJobSubcategory: 'all',
  jobsSort: 'newest',
  savedIds: new Set(),
  savedListingKeys: new Set(),
  savedListings: [],
  favoritePending: new Set(),
  activeCategory: 'all',
  activeListingType: 'all',
  activeCondition: 'all',
  marketplaceSort: 'newest',
  searchTerm: '',
  currentProduct: null,
  currentVendor: null,
  detailRequestId: 0,
  detailHydratedKey: null,
  currentVariantId: null,
  activeSpecFilters: {},
  activeSubcategory: 'all',
  activeDetailType: 'all',
  specPriceMin: '',
  specPriceMax: '',
  currentMarketplaceListing: null,
  productGalleryIndex: 0,
  productGalleryVideoActive: false,
  productLightboxOpen: false,
  productLightboxZoom: 1,
  productLightboxPanX: 0,
  productLightboxPanY: 0,

  // Storefront
  currentStoreId: null,
  currentStoreData: null,
  currentStoreProducts: [],
  currentStoreCategoryData: [],
  currentStoreCategory: 'all',
  currentStoreSubcategory: 'all',
  currentStoreSearch: '',
  currentStorePage: 1,
  currentStoreLimit: 50,
  currentStoreTotal: 0,
  currentStoreLoading: false,
  currentStoreSkeletonVisible: false,
  currentStoreLoadError: false,
  currentStoreMoreLoading: false,
  currentStoreMoreError: false,

  // Profile & Auth
  profileTab: 'overview',
  authMode: 'login',
  pendingPhone: null,
  telegramBotUsername: '',
  telegramLoginWidgetMounted: false,
  telegramProfileWidgetMounted: false,
  telegramAuthPending: false,
  myOrders: [],
  myPosts: [],
  myPostEditing: null,

  // Seller
  sellerProductCache: [],
  sellerActiveFilter: 'all',
  sellerSelectedProductIds: [],
  sellerInventoryView: 'overview',
  sellerActiveTab: 'shop',
  currentOfferProduct: null,
  selectedProductImages: [],
  sellerDocPreviewUrl: null,

  // Branding & Maintenance
  maintenanceMode: false,
  maintenanceMessage: DEFAULT_MAINTENANCE_MSG,
  faviconUrl: '',
  siteBranding: {
    siteTitle: '7inOne',
    siteSubtitle: 'ផ្សារទិញលក់កម្ពុជា',
    heroBadge: 'ផ្សារអនឡាញសម្រាប់អ្នកទាំងអស់គ្នា',
    heroTitle: 'ទិញលក់ងាយៗ នៅជិតអ្នក',
    heroSubtitle: 'ស្វែងរកទំនិញដែលអ្នកស្រឡាញ់ ឬដាក់លក់របស់ដែលអ្នកមិនប្រើ។ ភ្ជាប់អ្នកទិញ និងអ្នកលក់នៅទូទាំងប្រទេសកម្ពុជា។',
    siteLogoUrl: '',
    faviconUrl: '',
    heroImages: []
  },
  brandingLogoPreviewUrl: null,
  brandingFaviconPreviewUrl: null,
  brandingHeroPreviewUrls: [],
  siteBrandingRefreshTimer: null,

  // Presence & Realtime
  sitePresenceStarted: false,
  homeVendorMediaTimer: null,
  sitePresenceTimer: null,
  sitePresenceVisitorId: '',
  vendorPresenceIds: new Set(),
  vendorPresenceAnnouncedId: null,
  vendorPresencePollTimer: null,
  vendorPresenceHeartbeatTimer: null,
  vendorPresenceStarted: false,
  vendorPresenceTabId: (() => {
    try { return crypto.randomUUID(); }
    catch { return Date.now().toString(36) + '-' + Math.random().toString(36).slice(2); }
  })(),
  productRealtimeChannel: null,
  productRealtimeRefreshTimer: null,
  productRealtimeFallbackTimer: null,
  productRealtimePendingRefresh: false,

  // Unified Chat
  chatChannel: null,
  chatPollTimer: null,
  chatInboxPollTimer: null,
  sellerInboxPollTimer: null,
  chatConversationId: null,
  chatMode: 'buyer',
  chatInbox: [],
  chatMuted: false,
  chatLastMessageId: null,
  chatInboxUnreadSnapshot: {},
  chatInboxInitialized: false,
  chatInboxUserId: null,
  chatLoadedMessages: [],
  chatPendingMedia: [],
  chatDraftProduct: null,
  chatConversation: null
};

/* --------------------------------------------------------------------------
   3. DOM & Formatting Utilities
   -------------------------------------------------------------------------- */
const $ = (id) => document.getElementById(id);

const ic = (name, size = 17, extra = '') =>
  `<svg aria-hidden="true" width="${size}" height="${size}" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" class="${extra}">${ICON_PATHS[name] || ICON_PATHS.spark}</svg>`;

// Category/sub-category emoji are kept in the data for readability but rendered
// as monochrome line icons (same style as the notification bell).
const EMOJI_LINE_ICONS = {
  '💻':'laptop','🖥️':'monitor','🧩':'cpu','🎒':'backpack','⌨️':'keyboard','🖱️':'mouse','🔌':'charger','🔗':'link',
  '📷':'camera','🎧':'headphones','📱':'phone','📲':'tablet','🎮':'gamepad','🌐':'globe','🖨️':'printer','💿':'disc',
  '🚗':'car','🏍️':'motorbike','🛺':'tuktuk','🚚':'truck','🚲':'bike','⚙️':'settings',
  '🏠':'home','🏘️':'home','🏢':'building','🏬':'store','🏡':'home','🌳':'land','🚪':'door','🔎':'searchHome','🤝':'handshake',
  '👔':'shirt','👗':'dress','🧒':'baby','👟':'shoe','👜':'handbag','⌚':'watch',
  '🛏️':'bed','🛋️':'sofa','🍽️':'utensils','🪑':'chair','🖼️':'frame'
};
const lineIcon = (glyph, size = 22) => {
  const name = EMOJI_LINE_ICONS[glyph] || (ICON_PATHS[glyph] ? glyph : 'grid');
  return ic(name, size);
};

const esc = (v) =>
  String(v ?? '').replace(/[&<>"']/g, (c) => ({
    '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'
  }[c]));

const renderTelegramDiagnostics = (payload) => {
  const data = payload && typeof payload === 'object' ? payload : {};
  const readPath = (source, path) => path.split('.').reduce((value, key) => value && typeof value === 'object' ? value[key] : undefined, source);
  const findValue = (paths) => {
    for (const path of paths) {
      const value = readPath(data, path);
      if (value !== undefined && value !== null) return value;
    }
    return undefined;
  };
  const statusInfo = (value) => {
    if (typeof value === 'boolean') return { ok: value, text: value ? 'ភ្ជាប់រួចរាល់' : 'មិនទាន់ភ្ជាប់' };
    if (typeof value === 'string') {
      const normalized = value.toLowerCase();
      const ok = /^(ok|success|connected|active|ready|available|running|healthy|true)$/i.test(value) || /connected|ready|active|success|running|ដំណើរការ|រួចរាល់/.test(normalized);
      const failed = /^(error|failed|disconnected|inactive|false|unavailable)$/i.test(value) || /error|fail|disconnect|inactive|unavailable|មិនដំណើរការ|បរាជ័យ/.test(normalized);
      return { ok: failed ? false : ok ? true : null, text: value };
    }
    if (value && typeof value === 'object') {
      const flag = value.ok ?? value.success ?? value.connected ?? value.available ?? value.active ?? value.running;
      const detail = value.status ?? value.message ?? value.name ?? value.title;
      if (typeof flag === 'boolean') return { ok: flag, text: detail ? String(detail) : flag ? 'ភ្ជាប់រួចរាល់' : 'មិនទាន់ភ្ជាប់' };
      if (typeof detail === 'string') return statusInfo(detail);
    }
    return { ok: null, text: 'មិនមានព័ត៌មាន' };
  };
  const rows = [
    { label: 'Bot Status', value: findValue(['bot.status','botStatus','bot_status','bot_connected','botConnected','bot']) },
    { label: 'Channel', value: findValue(['channel.status','channelStatus','channel_status','channel_accessible','channelAccessible','channel']) },
    { label: 'សិទ្ធិផ្ញើរូបភាព', value: findValue(['photoUpload','photo_upload','canSendPhotos','can_send_photos','permissions.can_send_photos','permissions.photos']) }
  ];
  const availableRows = rows.map((row) => ({ ...row, status: statusInfo(row.value) }));
  const details = findValue(['message','detail','description']);
  return '<div class="admin-telegram-diagnostics-list">' +
    availableRows.map((row) => {
      const status = row.status;
      const icon = status.ok === true ? '✓' : status.ok === false ? '✕' : '•';
      const stateClass = status.ok === true ? 'is-success' : status.ok === false ? 'is-error' : 'is-neutral';
      return '<div class="admin-telegram-diagnostics-row ' + stateClass + '"><span class="admin-telegram-diagnostics-label">' + esc(row.label) + '</span><strong><span class="admin-telegram-diagnostics-icon" aria-hidden="true">' + icon + '</span>' + esc(status.text) + '</strong></div>';
    }).join('') +
    (details ? '<p class="admin-telegram-diagnostics-note">' + esc(details) + '</p>' : '') +
    '</div>';
};

const money = (v) => '$' + Number(v || 0).toLocaleString('en-US', { minimumFractionDigits: 0, maximumFractionDigits: 2 });

const fmtDate = (v) => v ? new Date(v).toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) : '—';

function timeAgoKm(dateStr) {
  if (!dateStr) return 'ថ្មីៗ';
  const timestamp = new Date(dateStr).getTime();
  if (!Number.isFinite(timestamp)) return 'ថ្មីៗ';
  const diff = Math.max(1, Math.floor((Date.now() - timestamp) / 60000));
  if (diff < 60) return `${diff} នាទីមុន`;
  const hrs = Math.floor(diff / 60);
  if (hrs < 24) return `${hrs} ម៉ោងមុន`;
  const days = Math.floor(hrs / 24);
  if (days < 7) return `${days} ថ្ងៃមុន`;
  return `${Math.floor(days / 7)} សប្តាហ៍មុន`;
}

function formatViews(value) {
  const num = Number(value || 0);
  return num >= 1000 ? (num / 1000).toFixed(1).replace(/\.0$/, '') + 'K' : String(num);
}


// Translate exact UI-owned text and accessible labels after dynamic views render.
// User-entered product, shop, profile, and chat content is intentionally excluded.
// Preserve each UI node's original source so locale changes can move in both directions.
const marketplaceOriginalText = new WeakMap();
const marketplaceOriginalAttributes = new WeakMap();
const marketplaceAppliedText = new WeakMap();
const MARKETPLACE_USER_CONTENT_SELECTOR = '[data-user-content], [contenteditable="true"], .product-title, .product-description, .storefront-title, .profile-display-name, .chat-message, .post-user-content, .user-generated';

function applyMarketplaceDynamicTranslations(root = document) {
  const locale = window.SiteI18n?.locale || 'km';
  if (!root) return;
  const walker = document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
  const nodes = [];
  while (walker.nextNode()) nodes.push(walker.currentNode);
  nodes.forEach(node => {
    if (node.parentElement?.closest(MARKETPLACE_USER_CONTENT_SELECTOR)) return;
    // If the app rewrote this node after our last pass, its new text is the source.
    if (!marketplaceOriginalText.has(node) || marketplaceAppliedText.get(node) !== node.nodeValue) marketplaceOriginalText.set(node, node.nodeValue || '');
    const original = marketplaceOriginalText.get(node);
    const trimmed = original.trim();
    if (!trimmed) return;
    const translated = marketplaceUiTextForLocale(trimmed, locale);
    const next = original.replace(trimmed, translated);
    if (node.nodeValue !== next) node.nodeValue = next; // avoid self-triggering characterData loops
    marketplaceAppliedText.set(node, next);
  });

  const attributeSelector = '[placeholder], [title], [aria-label]';
  const elements = [];
  if (root.nodeType === Node.ELEMENT_NODE && root.matches(attributeSelector)) elements.push(root);
  root.querySelectorAll?.(attributeSelector).forEach(el => elements.push(el));
  elements.forEach(el => {
    if (el.closest(MARKETPLACE_USER_CONTENT_SELECTOR)) return;
    let originals = marketplaceOriginalAttributes.get(el);
    if (!originals) {
      originals = Object.create(null);
      marketplaceOriginalAttributes.set(el, originals);
    }
    ['placeholder', 'title', 'aria-label'].forEach(attr => {
      const current = el.getAttribute(attr);
      if (current === null) return;
      // A value we did not write ourselves is a new source string from the app.
      if (!Object.prototype.hasOwnProperty.call(originals, attr) || originals['applied:' + attr] !== current) originals[attr] = current;
      const original = originals[attr];
      const translated = marketplaceUiTextForLocale(original, locale);
      originals['applied:' + attr] = translated;
      if (translated !== current) el.setAttribute(attr, translated);
    });
  });
}

function marketplaceUiTextForLocale(value, locale) {
  const source = String(value ?? '');
  const direct = MARKETPLACE_UI_MESSAGES[source]?.[locale];
  if (typeof direct === 'string' && direct) return direct;
  // The extra/taxonomy/pattern tables translate Khmer source text into en/zh only;
  // Khmer itself still goes through the registered catalog below (English keys -> Khmer).
  if (locale !== 'km') {
    const extra = MARKETPLACE_EXTRA_MESSAGES[source]?.[locale] || MARKETPLACE_DYNAMIC_MESSAGES[source]?.[locale];
    if (typeof extra === 'string' && extra) return extra;
    for (const [pattern, render] of MARKETPLACE_MESSAGE_PATTERNS) {
      const match = source.match(pattern);
      if (match) return render(match, locale);
    }
  }
  try {
    const registered = window.SiteI18n?.t(source, undefined, locale);
    if (typeof registered === 'string' && registered) return registered;
  } catch (_) {}
  const prefixSources = locale === 'km' ? [MARKETPLACE_UI_MESSAGES] : [MARKETPLACE_UI_MESSAGES, MARKETPLACE_EXTRA_MESSAGES];
  for (const dict of prefixSources) {
    const prefix = Object.keys(dict).find(key => key.endsWith('៖ ') && source.startsWith(key));
    if (prefix) return (dict[prefix][locale] || prefix) + marketplaceUiTextForLocale(source.slice(prefix.length), locale);
  }
  return source;
}

function installMarketplaceDynamicTranslations() {
  const run = () => {
    applyMarketplaceDynamicTranslations(document.body);
    if (window.__7inoneLocaleObserver) window.__7inoneLocaleObserver.disconnect();
    window.__7inoneLocaleObserver = new MutationObserver(records => {
      records.forEach(record => {
        record.addedNodes.forEach(node => {
          if (node.nodeType === Node.ELEMENT_NODE) applyMarketplaceDynamicTranslations(node);
          else if (node.nodeType === Node.TEXT_NODE && !node.parentElement?.closest('[data-user-content], [contenteditable="true"], .product-title, .product-description, .storefront-title, .profile-display-name, .chat-message, .post-user-content, .user-generated')) {
            if (!marketplaceOriginalText.has(node)) marketplaceOriginalText.set(node, node.nodeValue || '');
            const original = marketplaceOriginalText.get(node);
            const trimmed = original.trim();
            const locale = window.SiteI18n?.locale || 'km';
            const translated = marketplaceUiTextForLocale(trimmed, locale);
            if (trimmed) { const next = original.replace(trimmed, translated); if (node.nodeValue !== next) node.nodeValue = next; marketplaceAppliedText.set(node, next); }
          }
        });
      });
    });
    window.__7inoneLocaleObserver.observe(document.body, { childList: true, subtree: true });
    // aria-label/title/placeholder set after render (e.g. Save toggles) and text
    // rewritten in place must be translated too.
    if (window.__7inoneLocaleAttrObserver) window.__7inoneLocaleAttrObserver.disconnect();
    window.__7inoneLocaleAttrObserver = new MutationObserver(records => {
      const seen = new Set();
      records.forEach(record => {
        const el = record.type === 'characterData' ? record.target.parentElement : record.target;
        if (el && !seen.has(el)) { seen.add(el); applyMarketplaceDynamicTranslations(el); }
      });
    });
    window.__7inoneLocaleAttrObserver.observe(document.body, { subtree: true, characterData: true, attributes: true, attributeFilter: ['aria-label', 'title', 'placeholder'] });
  };
  if (document.body) run();
  else document.addEventListener('DOMContentLoaded', run, { once: true });
}
window.addEventListener('7inone:locale-change', () => {
  applyMarketplaceDynamicTranslations(document.body);
  const languageSelect = $('siteLanguageSelect');
  if (languageSelect && window.SiteI18n) languageSelect.value = window.SiteI18n.locale;
});
installMarketplaceDynamicTranslations();

function toast(message, type = 'success') {
  message = marketplaceUiText(message);
  const area = $('toastArea');
  if (!area) return;
  area.innerHTML = '';
  const el = document.createElement('div');
  const kind = type === 'error' ? 'error' : type === 'warning' ? 'warning' : 'success';
  const icon = kind === 'error' ? 'x' : kind === 'warning' ? 'alert' : 'check';
  el.className = 'toast toast--' + kind;
  el.innerHTML = `<span class="toast-icon" aria-hidden="true">${ic(icon, 14)}</span><span class="toast-text">${esc(message)}</span><button type="button" class="toast-close" aria-label="${esc(marketplaceUiText('បិទ'))}">${ic('x', 14)}</button>`;
  el.querySelector('button').onclick = () => el.remove();
  area.appendChild(el);
  setTimeout(() => { el.classList.add('is-leaving'); setTimeout(() => el.remove(), 200); }, 3200);
}

function syncBodyScrollLock() {
  const shouldLock = Boolean(document.querySelector(
    '.modal.open, .admin-aurora-modal, .aurora-edit-overlay, ' +
    'dialog[open]:not(#homeShortsPopup), .product-lightbox.open, .seller-chat-image-preview, .pv-viewer'
  ));
  document.body.classList.toggle('overflow-hidden', shouldLock);
}

function openModal(id) {
  closeDropdowns();
  const modal = $(id);
  if (!modal) return;
  modal.classList.add('open');
  modal.setAttribute('aria-hidden', 'false');
  syncBodyScrollLock();
}

function closeModal(id) {
  const el = $(id);
  if (!el) return;
  el.classList.remove('open');
  el.setAttribute('aria-hidden', 'true');
  syncBodyScrollLock();
}

function appDialog({ mode = 'confirm', title = 'បញ្ជាក់សកម្មភាព', message = '', placeholder = 'សរសេរមូលហេតុនៅទីនេះ...', confirmLabel, danger = false } = {}) {
  title = marketplaceUiText(title);
  message = marketplaceUiText(message);
  placeholder = marketplaceUiText(placeholder);
  confirmLabel = confirmLabel ? marketplaceUiText(confirmLabel) : confirmLabel;
  return new Promise(resolve => {
    const id = 'appDialogModal';
    const previous = $(id);
    if (previous) previous.remove();
    const wrap = document.createElement('div');
    wrap.id = id;
    wrap.className = 'modal app-dialog-modal';
    wrap.setAttribute('aria-hidden', 'true');
    const isPrompt = mode === 'prompt';
    const field = isPrompt
      ? `<label class="app-dialog-field"><span>${esc(marketplaceUiText('មូលហេតុ'))}</span><textarea id="appDialogInput" class="field" rows="4" maxlength="1200" placeholder="${esc(placeholder)}"></textarea></label>`
      : '';
    wrap.innerHTML = `<section class="modal-box app-dialog-box" role="dialog" aria-modal="true" aria-labelledby="appDialogTitle" aria-describedby="appDialogMessage">
      <div class="app-dialog-heading"><span class="app-dialog-icon">${ic(isPrompt ? 'flag' : 'alert', 19)}</span><div><h2 id="appDialogTitle">${esc(title)}</h2><p id="appDialogMessage">${esc(message)}</p></div></div>
      <form id="appDialogForm" class="app-dialog-form" novalidate>${field}
        <div class="app-dialog-actions">
          <button type="button" class="app-dialog-cancel" id="appDialogCancel">${esc(marketplaceUiText('បោះបង់'))}</button>
          <button type="submit" class="app-dialog-submit ${danger ? 'is-danger' : ''}">${esc(confirmLabel || marketplaceUiText(isPrompt ? 'ផ្ញើរបាយការណ៍' : 'យល់ព្រម'))}</button>
        </div>
      </form>
    </section>`;
    document.body.appendChild(wrap);
    let settled = false;
    const finish = value => {
      if (settled) return;
      settled = true;
      closeModal(id);
      wrap.remove();
      document.removeEventListener('keydown', onKeyDown);
      resolve(value);
    };
    const onKeyDown = event => {
      if (event.key === 'Escape') finish(isPrompt ? null : false);
    };
    $('appDialogCancel').addEventListener('click', () => finish(isPrompt ? null : false));
    $('appDialogForm').addEventListener('submit', event => {
      event.preventDefault();
      const value = isPrompt ? $('appDialogInput').value.trim() : true;
      if (isPrompt && value.length < 3) { $('appDialogInput').setAttribute('aria-invalid','true'); $('appDialogInput').focus(); return; }
      finish(value);
    });
    wrap.addEventListener('click', event => {
      if (event.target === wrap) finish(isPrompt ? null : false);
    });
    document.addEventListener('keydown', onKeyDown);
    openModal(id);
    if (isPrompt) $('appDialogInput')?.focus();
  });
}

function closeDropdowns() {
  document.querySelectorAll('.dropdown').forEach((x) => x.classList.remove('open'));
}

function toggleDrop(id) {
  const el = $(id);
  if (!el) return;
  const open = el.classList.contains('open');
  closeDropdowns();
  if (!open) el.classList.add('open');
}

/* --------------------------------------------------------------------------
   4. API & Authentication Helpers
   -------------------------------------------------------------------------- */
// ---- Action feedback («ប្រតិកម្ម»): every save/upload/delete shows a spinner on the button the person
// pressed, then ✓ (or a shake on error). Works for every api() call that changes something.
const uxAction = { el: null, at: 0 };
document.addEventListener('pointerdown', event => { const el = event.target.closest?.('button, a[href], [role="button"]'); if (el) { uxAction.el = el; uxAction.at = performance.now(); } }, true);
document.addEventListener('click', event => { const el = event.target.closest?.('button, a[href], [role="button"]'); if (el) { uxAction.el = el; uxAction.at = performance.now(); } }, true);
document.addEventListener('submit', event => { const el = event.submitter || event.target.querySelector?.('[type="submit"]'); if (el) { uxAction.el = el; uxAction.at = performance.now(); } }, true);
const uxReduced = () => window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
function uxBusy(el) {
  if (!el?.isConnected || el.classList.contains('ux-busy')) return null;
  if (getComputedStyle(el).position === 'static') { el.style.position = 'relative'; el.dataset.uxPos = '1'; }
  el.classList.add('ux-busy'); el.setAttribute('aria-busy', 'true');
  return el;
}
function uxDone(el, ok = true) {
  if (!el) return;
  el.classList.remove('ux-busy'); el.removeAttribute('aria-busy');
  if (!el.isConnected) return;
  el.classList.remove('ux-ok', 'ux-fail'); void el.offsetWidth;
  el.classList.add(ok ? 'ux-ok' : 'ux-fail');
  setTimeout(() => { el.classList.remove('ux-ok', 'ux-fail'); if (el.dataset.uxPos) { el.style.position = ''; delete el.dataset.uxPos; } }, ok ? 900 : 600);
}
// Soft highlight on a row/card that just changed.
function uxFlash(target) {
  const el = typeof target === 'string' ? document.querySelector(target) : target;
  if (!el) return;
  el.classList.remove('ux-flash'); void el.offsetWidth; el.classList.add('ux-flash');
  setTimeout(() => el.classList.remove('ux-flash'), 1400);
}
// Fade a row out before it is removed.
function uxRemove(el) {
  return new Promise(resolve => {
    if (!el || uxReduced()) { resolve(); return; }
    el.style.height = el.offsetHeight + 'px'; void el.offsetWidth;
    el.classList.add('ux-out'); setTimeout(resolve, 260);
  });
}
// New content (a tab, a list) eases in instead of popping.
function uxIn(el) { if (!el || uxReduced()) return; el.classList.remove('ux-in'); void el.offsetWidth; el.classList.add('ux-in'); }
async function api(path, options = {}) {
  const method = String(options.method || 'GET').toUpperCase();
  const fresh = method !== 'GET' && !options.silent && uxAction.el && performance.now() - uxAction.at < 1200;
  const busy = fresh ? uxBusy(uxAction.el) : null;
  if (fresh) uxAction.el = null;
  try { const result = await apiRequest(path, options); uxDone(busy, true); return result; }
  catch (error) { uxDone(busy, false); throw error; }
}
async function apiRequest(path, options = {}) {
  const { authToken, silent, ...fetchOptions } = options;
  const sessionAtRequest = state.session;
  const headers = new Headers(fetchOptions.headers || {});
  const requestToken = authToken !== undefined ? authToken : sessionAtRequest?.access_token;
  if (requestToken) headers.set('Authorization', 'Bearer ' + requestToken);
  else headers.delete('Authorization');

  if (fetchOptions.body && !(fetchOptions.body instanceof FormData) && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  const requestOptions = { ...fetchOptions, headers, cache: 'no-store' };
  let response = await fetch(path, requestOptions);
  let payload = {};
  try { payload = await response.json(); } catch {}

  if (response.status === 401 && sessionAtRequest?.refresh_token && state.supabase &&
      state.session?.user?.id === sessionAtRequest.user?.id &&
      (authToken === undefined || authToken === sessionAtRequest.access_token)) {
    try {
      if (!state.sessionRefreshPromise) {
        // The Supabase client may already have refreshed the token in the background (e.g. after the
        // phone woke up); refreshing again with the old refresh token then fails as «already used».
        // So: use the client's current session if it is newer, else refresh, else re-read the session.
        const currentSession = async () => {
          const { data } = await state.supabase.auth.getSession();
          const s = data?.session;
          return s?.access_token && s.access_token !== sessionAtRequest.access_token ? s : null;
        };
        state.sessionRefreshPromise = (async () => {
          let next = await currentSession().catch(() => null);
          if (!next) {
            const { data, error } = await state.supabase.auth.refreshSession();
            next = !error && data.session?.access_token ? data.session : await currentSession().catch(() => null);
          }
          if (!next) throw new Error('Invalid refreshed session');
          state.session = next;
          return next;
        })().finally(() => { state.sessionRefreshPromise = null; });
      }
      const refreshed = await state.sessionRefreshPromise;
      headers.set('Authorization', 'Bearer ' + refreshed.access_token);
      response = await fetch(path, requestOptions);
      payload = {};
      try { payload = await response.json(); } catch {}
    } catch (err) {
      console.warn('Session refresh failed:', err.message);
    }
  }

  if (response.status === 401 && requestToken) throw new Error('សម័យចូលគណនីបានផុតកំណត់ សូមចូលគណនីម្តងទៀត។');
  if (!response.ok) throw new Error(payload.error || `សំណើមិនជោគជ័យ (${response.status})`);
  return payload;
}

async function apiUploadWithProgress(path, formData, onProgress, allowRefresh = true) {
  const busy = allowRefresh && uxAction.el && performance.now() - uxAction.at < 1200 ? uxBusy(uxAction.el) : null;
  if (busy) uxAction.el = null;
  try { const result = await apiUploadRequest(path, formData, onProgress, allowRefresh); uxDone(busy, true); return result; }
  catch (error) { uxDone(busy, false); throw error; }
}
async function apiUploadRequest(path, formData, onProgress, allowRefresh = true) {
  const send = () => new Promise((resolve, reject) => {
    const xhr = new XMLHttpRequest();
    xhr.open('POST', path, true);
    if (state.session?.access_token) xhr.setRequestHeader('Authorization', 'Bearer ' + state.session.access_token);
    xhr.upload.addEventListener('progress', event => { if (event.lengthComputable && typeof onProgress === 'function') onProgress(Math.min(100, Math.round(event.loaded / event.total * 100))); });
    xhr.onload = () => { let payload = {}; try { payload = JSON.parse(xhr.responseText || '{}'); } catch {} resolve({ status: xhr.status, payload }); };
    xhr.onerror = () => reject(new Error('ការតភ្ជាប់បង្ហោះត្រូវបានផ្អាក។'));
    xhr.onabort = () => reject(new Error('ការបញ្ចូលរូបភាពត្រូវបានបោះបង់។'));
    xhr.send(formData);
  });
  let response = await send();
  if (response.status === 401 && allowRefresh && state.session?.refresh_token && state.supabase) {
    try { const { data, error } = await state.supabase.auth.refreshSession(); if (!error && data.session?.access_token) { state.session = data.session; response = await send(); } }
    catch (error) { console.warn('Upload session refresh failed:', error.message); }
  }
  if (response.status < 200 || response.status >= 300) throw new Error(response.payload.error || `បង្ហោះមិនជោគជ័យ (${response.status})`);
  return response.payload;
}

const isAdmin = () => Boolean(state.me?.isAdmin);
const isSellerAccount = () => Boolean(state.me?.vendor && state.me.vendor.status !== 'blocked');
// An account that opened a shop is shown as the shop (name, logo, cover), not as a person.
// Admins are an admin account, not a shop account (their shop is in «ផ្ទាំងគ្រប់គ្រងហាង»).
const shopAccount = () => (isSellerAccount() && !isAdmin() && state.me.vendor.store_name ? state.me.vendor : null);
const accountDisplayName = () => shopAccount()?.store_name || profileName();
const accountAvatarUrl = () => { const shop = shopAccount(); return shop ? (shop.store_logo_url || '') : (state.me?.profile?.avatar_url || ''); };
async function openShopSettings() {
  await showView('seller');
  document.querySelector('[data-seller-tab="shop"]')?.click();
}
const isVerifiedSeller = () => state.me?.vendor?.status === 'approved';
const isInternalAuthEmail = (email) => /@auth\.7inone\.invalid$/i.test(String(email || '').trim());
const profileName = () => state.me?.profile?.display_name || state.session?.user?.user_metadata?.display_name || (isInternalAuthEmail(state.session?.user?.email) ? '' : state.session?.user?.email?.split('@')[0]) || 'គណនីអ្នកប្រើប្រាស់';

function requireLogin() {
  if (state.session) return true;
  openAuth();
  return false;
}

async function loadIdentity(sessionSnapshot = state.session, revision = state.authRevision) {
  if (!sessionSnapshot?.access_token) {
    if (revision === state.authRevision) state.me = null;
    return null;
  }

  const res = await api('/api/me', { authToken: sessionSnapshot.access_token });
  // Ignore a delayed profile response after the user switches accounts or signs out.
  if (revision !== state.authRevision ||
      state.session?.user?.id !== sessionSnapshot.user?.id) return null;

  state.me = res.data;
  return res.data;
}

function withTimeout(promise, timeoutMs, message) {
  let timeoutId;
  const timeout = new Promise((_, reject) => {
    timeoutId = window.setTimeout(() => reject(new Error(message)), timeoutMs);
  });
  return Promise.race([Promise.resolve(promise), timeout]).finally(() => {
    window.clearTimeout(timeoutId);
  });
}

async function refreshSession() {
  if (!state.supabase) {
    state.session = null;
    state.me = null;
    syncHeader();
    applyMaintenanceUI();
    return false;
  }

  try {
    const { data, error } = await withTimeout(
      state.supabase.auth.getSession(),
      8000,
      'Session restoration timed out after 8 seconds'
    );
    if (error) throw error;
    state.session = data.session || null;
  } catch (error) {
    console.warn('Could not restore Supabase session:', error.message);
    state.session = null;
  }

  const revision = ++state.authRevision;
  const sessionSnapshot = state.session;

  if (sessionSnapshot) {
    try {
      await withTimeout(
        loadIdentity(sessionSnapshot, revision),
        8000,
        'Profile restoration timed out after 8 seconds'
      );
    } catch (error) {
      // A profile/API hiccup must not invalidate a valid Supabase login or block the storefront.
      if (revision === state.authRevision &&
          state.session?.user?.id === sessionSnapshot.user?.id) {
        console.warn('Could not load account profile:', error.message);
        state.me = {
          user: {
            id: sessionSnapshot.user?.id,
            email: sessionSnapshot.user?.email || null,
            phone: sessionSnapshot.user?.phone || null
          },
          profile: {
            display_name: sessionSnapshot.user?.user_metadata?.display_name
              || (isInternalAuthEmail(sessionSnapshot.user?.email) ? '' : sessionSnapshot.user?.email?.split('@')[0])
              || 'គណនីអ្នកប្រើប្រាស់'
          },
          vendor: null,
          isAdmin: false
        };
      }
    }
  } else {
    state.me = null;
  }

  syncHeader();
  applyMaintenanceUI();
  if (state.session) void syncVendorPresence();
  return Boolean(state.session);
}

/* --------------------------------------------------------------------------
   5. Navigation & Routing
   -------------------------------------------------------------------------- */
function restoreCategoryLayoutToHome() {
  const root = $('marketplaceCategoryPage');
  const mount = $('categoryViewMount');
  const anchor = $('homeCategoryReturnPoint');
  const layout = mount?.querySelector('.home-layout-shell')
    || document.querySelector('#view-home > .home-layout-shell');

  // Category navigation moves the shared Home layout into categoryViewMount.
  // Always put it back before showing Home, including Detail -> Home history navigation.
  if (root && anchor?.parentElement) {
    anchor.after(root);
    if (layout) root.after(layout);
  }

  if (root) root.hidden = true;
  if (layout) {
    layout.hidden = false;
    layout.classList.remove('is-category-results');
  }
  document.querySelector('.home-top-sections')?.classList.remove('is-category-hidden');
  state.activeCategory = 'all';
  state.activeSubcategory = 'all';
}

function showView(name, options = {}) {
  const previousView = document.querySelector('.view.active')?.id?.replace(/^view-/, '') || '';
  if (name !== 'product') closeProductSheet();
  const leavingCategoryPage = name === 'home' && document.querySelector('.view.active')?.id === 'view-category';
  if (name === 'home') {
    // A job-category page can be left open underneath a detail route.
    // Clear that stale state whenever Home is shown, not only on Category -> Home.
    // Also when a category filter is still set after a Category -> Product -> Home trip:
    // restoreCategoryLayoutToHome() below only resets the state, it does not reload the product list.
    const homeFilterDirty = leavingCategoryPage || state.jobsPage
      || state.activeCategory !== 'all' || state.activeSubcategory !== 'all' || state.activeListingType !== 'all'
      || state.categoryUnsortedOnly || state.activeDetailType !== 'all'
      || state.specPriceMin || state.specPriceMax || Object.keys(state.activeSpecFilters || {}).length > 0;
    if (homeFilterDirty) {
      state.jobsPage = null;
      state.categoryUnsortedOnly = false;
      $('view-category')?.classList.remove('is-jobs-page', 'is-subcategory-page');
      setListingType('all');
    }
    // Also restore the Home layout when returning from a product/detail route.
    restoreCategoryLayoutToHome();
  }
  const allowed = ['home', 'profile', 'seller', 'admin', 'product', 'store', 'category'];
  if (!allowed.includes(name)) name = 'home';

  if (!options.optimistic) {
    if (['profile', 'seller'].includes(name) && !state.session) {
      openAuth();
      return Promise.resolve(false);
    }
    if (name === 'admin' && !isAdmin()) {
      if (options.fromHistory) name = 'home';
      else { toast('មុខងារនេះសម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ។', 'error'); return Promise.resolve(false); }
    }
    if (name === 'seller' && !isSellerAccount()) {
      if (options.fromHistory) name = 'home';
      else {
        toast(state.me?.vendor?.status === 'blocked' ? 'ហាងនេះត្រូវបានបិទដោយអ្នកគ្រប់គ្រង។' : 'សូមចុះឈ្មោះបង្កើតហាងជាមុនសិន។', 'warning');
        if (!state.me?.vendor) openSellerModal();
        return Promise.resolve(false);
      }
    }
  }

  document.querySelectorAll('.view').forEach((v) => v.classList.remove('active'));
  $('view-' + name)?.classList.add('active');
  document.querySelectorAll('#mobileMarketNav [data-view]').forEach((btn) => {
    btn.classList.toggle('active', btn.dataset.view === name);
  });
  document.documentElement.dataset.initialView = name;
  if (name === 'home' && previousView !== 'home') {
    void Promise.all([loadHomeJobs(), loadHomeProperties(), loadHomeHighlights()]);
  }
  const routeHash = name === 'category'
    ? (state.jobsPage ? jobsRoute() : categoryRoute(state.activeCategory, state.activeSubcategory))
    : name === 'product'
    ? (state.currentProduct?.listing_type && ['job', 'real_estate'].includes(state.currentProduct.listing_type)
      ? 'product/' + encodeURIComponent(state.currentProduct.listing_type) + '/' + encodeURIComponent(state.currentProduct.id)
      : (state.currentProduct?.id ? 'product/' + encodeURIComponent(state.currentProduct.id) : (options.optimistic ? String(window.location.hash || '#product').replace(/^#/, '') : 'product')))
    : name === 'store'
      ? (state.currentStoreId ? 'store/' + encodeURIComponent(state.currentStoreId) : (options.optimistic ? String(window.location.hash || '#store').replace(/^#/, '') : 'store'))
      : name;

  try {
    sessionStorage.setItem('ecomstore.activeView', name);
    if (name === 'product' && state.currentProduct?.id) sessionStorage.setItem('ecomstore.currentProductId', String(state.currentProduct.id));
    if (name === 'store' && state.currentStoreId) sessionStorage.setItem('ecomstore.currentStoreId', String(state.currentStoreId));
    if (name === 'category' && state.activeCategory) sessionStorage.setItem('ecomstore.currentCategory', String(state.activeCategory));
  } catch {}

  if (!options.fromHistory && window.location.hash !== '#' + routeHash) {
    try { window.location.hash = '#' + routeHash; } catch {}
  }

  closeDropdowns();
  if (!options.preserveScroll) window.scrollTo({ top: 0, behavior: (name === 'store' || name === 'product') ? 'instant' : 'smooth' });

  const tasks = [];
  if (!options.deferLoad) {
    if (name === 'profile') tasks.push(renderProfile());
    if (name === 'seller') tasks.push(renderSeller());
    if (name === 'admin') tasks.push(renderAdmin());
    if (name === 'product') tasks.push(Promise.resolve().then(() => renderProductDetail()));
    if (name === 'store') tasks.push(Promise.resolve().then(() => renderStorefront()));
  }
  return Promise.all(tasks).then(() => true);
}

/* --------------------------------------------------------------------------
   6. Header, Branding & Maintenance UI
   -------------------------------------------------------------------------- */
function avatarFallbackMarkup(name = '') {
  const initial = Array.from(String(name || '').trim())[0] || '7';
  return `<svg viewBox="0 0 100 100" width="100%" height="100%" aria-hidden="true" xmlns="http://www.w3.org/2000/svg"><defs><linearGradient id="themeAvatarGradient" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="var(--theme-accent-strong)"/><stop offset="1" stop-color="var(--theme-accent)"/></linearGradient></defs><rect width="100" height="100" rx="24" fill="url(#themeAvatarGradient)"/><circle cx="50" cy="36" r="17" fill="var(--theme-surface-raised)"/><path d="M16 94c3-21 16-32 34-32s31 11 34 32" fill="var(--theme-surface-soft)"/><text x="50" y="91" text-anchor="middle" font-family="Arial,sans-serif" font-size="11" font-weight="800" fill="var(--theme-on-accent)">${esc(initial)}</text></svg>`;
}

function setAvatar(target, url, name = '') {
  if (!target) return;
  const fallback = () => {
    target.classList.remove('shimmer-scan', 'is-loaded');
    target.classList.add('is-failed');
    target.innerHTML = avatarFallbackMarkup(name);
  };
  if (!url) { fallback(); return; }
  target.classList.add('img-scan-wrap', 'shimmer-scan');
  target.classList.remove('is-loaded', 'is-failed');
  target.innerHTML = `<img src="${esc(url)}" alt="" class="h-full w-full object-cover">`;
  const img = target.querySelector('img');
  if (img) {
    img.addEventListener('load', () => {
      target.classList.remove('shimmer-scan');
      target.classList.add('is-loaded');
    }, { once: true });
    img.addEventListener('error', fallback, { once: true });
    if (img.complete && img.naturalWidth > 0) {
      target.classList.remove('shimmer-scan');
      target.classList.add('is-loaded');
    }
  }
}

function setProfileCover(target, url = '') {
  if (!target) return;
  const current = target.querySelector(':scope > .profile-cover-image');
  if (!url) {
    current?.remove();
    target.style.backgroundImage = '';
    target.style.backgroundSize = '';
    target.style.backgroundPosition = '';
    target.style.backgroundRepeat = '';
    target.classList.remove('has-profile-cover');
    return;
  }
  target.style.backgroundImage = 'none';
  target.classList.add('has-profile-cover');
  const img = document.createElement('img');
  img.className = 'profile-cover-image';
  img.alt = 'គម្របរបស់គណនី';
  img.decoding = 'async';
  img.loading = 'eager';
  img.src = String(url);
  img.addEventListener('load', () => target.classList.add('has-profile-cover'), { once: true });
  img.addEventListener('error', () => {
    img.remove();
    target.style.backgroundImage = '';
    target.classList.remove('has-profile-cover');
    console.warn('Profile cover image failed to load:', String(url).slice(0, 180));
  }, { once: true });
  if (current) current.replaceWith(img);
  else target.insertBefore(img, target.firstChild);
}

function syncHeader() {
  void loadNotices();
  // Opened straight on #admin: the page showed before the session was known, so load it now.
  if (isAdmin() && document.querySelector('#view-admin.active') && state.adminLoadedFor !== state.session?.user?.id) void renderAdmin();
  const logged = Boolean(state.session);
  const seller = isSellerAccount();
  const verified = isVerifiedSeller();
  const admin = isAdmin();
  document.body.classList.toggle('is-site-admin', admin);

  $('supportChatLauncher')?.classList.toggle('hidden', !logged);
  document.body.classList.toggle('is-shop-account', Boolean(logged && shopAccount()));
  $('navName').textContent = logged ? accountDisplayName() : 'ភ្ញៀវ';
  $('menuUserName').textContent = logged ? accountDisplayName() : 'សួស្តី!';
  $('menuUserStatus').textContent = admin ? 'អ្នកគ្រប់គ្រង' : verified ? 'អ្នកលក់ផ្ទៀងផ្ទាត់' : seller ? 'អ្នកលក់ទូទៅ · អាចផ្ទៀងផ្ទាត់ដោយស្ម័គ្រចិត្ត' : logged ? 'អ្នកទិញ' : 'មិនទាន់ចូលគណនី';
  $('navRole').textContent = admin ? 'Admin' : seller ? 'Seller' : logged ? 'Buyer' : 'Guest';
  setAvatar($('navAvatar'), accountAvatarUrl(), accountDisplayName());

  $('postAdBtn').classList.toggle('hidden', !logged);
  document.querySelectorAll('[data-home-side="viewed"]').forEach(button => button.classList.toggle('hidden', !logged));
  $('mobilePostBtn').classList.toggle('hidden', !logged);

  const menu = $('profileMenu');
  // Shop accounts: «គណនីរបស់ខ្ញុំ» is already the shop (with «គ្រប់គ្រងហាង» on the account page), so no second item.
  menu.querySelector('[data-action="seller-dashboard"]').classList.toggle('hidden', !seller);
  menu.querySelector('[data-action="admin"]').classList.toggle('hidden', !admin);
  menu.querySelector('[data-action="profile"]').classList.toggle('hidden', !logged);

  const accountAction = menu.querySelector('[data-action="login"],[data-action="logout"]');
  if (accountAction) {
    accountAction.textContent = logged ? 'ចាកចេញ' : 'ចូលគណនី';
    accountAction.dataset.action = logged ? 'logout' : 'login';
  }
  continueSellerSignup();
  syncCartToAccount();
}
function syncCartToAccount() {
  const owner = state.session?.user?.id || null;
  if (state.cartOwner === owner && state.cart) return;
  state.cartOwner = owner;
  state.cart = loadCart();
  updateCartCount();
  if ($('cartDrawer')?.classList.contains('open')) { if (owner) renderCart(); else closeModal('cartDrawer'); }
}

function applyMaintenanceUI() {
  const adminPreview = state.maintenanceMode && isAdmin();
  const blocked = state.maintenanceMode && !isAdmin();
  document.body.classList.toggle('maintenance-active', blocked);
  $('maintenanceOverlay').classList.toggle('hidden', !blocked);
  $('maintenanceOverlay').setAttribute('aria-hidden', String(!blocked));
  $('maintenanceOverlayMessage').textContent = state.maintenanceMessage;
  $('maintenanceAdminPill').classList.toggle('hidden', !adminPreview);
  document.body.classList.add('maintenance-ready');
}

const DEFAULT_FAVICON_URL = "data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 64 64'%3E%3Crect width='64' height='64' rx='14' fill='%232B74B8'/%3E%3Ctext x='32' y='47' font-family='Arial,sans-serif' font-size='44' font-weight='700' text-anchor='middle' fill='%23fff'%3E7%3C/text%3E%3C/svg%3E";

function applyFavicon(url) {
  let link = document.querySelector('link[data-site-favicon]');
  if (!link) {
    link = document.createElement('link');
    link.rel = 'icon';
    link.dataset.siteFavicon = 'true';
    document.head.appendChild(link);
  }

  // Keep an immediate local fallback while the Admin-configured icon loads.
  if (!url) {
    link.type = 'image/svg+xml';
    link.href = DEFAULT_FAVICON_URL;
    return;
  }

  state.faviconUrl = url;
  link.onerror = () => {
    if (link.href !== DEFAULT_FAVICON_URL) {
      link.type = 'image/svg+xml';
      link.href = DEFAULT_FAVICON_URL;
    }
  };
  link.removeAttribute('type');
  link.href = url;
}

function applySiteBranding(data = {}) {
  state.siteBranding = { ...state.siteBranding, ...data };
  const b = state.siteBranding;
  const title = String(b.siteTitle || '7inOne');
  const subtitle = String(b.siteSubtitle || 'ផ្សារទិញលក់កម្ពុជា');

  document.title = `${title} · ${subtitle}`;
  if ($('siteTitle')) $('siteTitle').textContent = title;
  if ($('siteSubtitle')) $('siteSubtitle').textContent = subtitle;
  if ($('footerSiteTitle')) $('footerSiteTitle').textContent = title;
  if ($('footerSiteSubtitle')) $('footerSiteSubtitle').textContent = subtitle;

  const mark = $('siteLogoMark');
  if (mark) {
    if (b.siteLogoUrl) {
      mark.innerHTML = `<img src="${esc(b.siteLogoUrl)}" alt="" class="h-full w-full object-contain bg-white p-1">`;
      mark.querySelector('img')?.addEventListener('error', () => { mark.innerHTML = ic('bag', 20); }, { once: true });
    } else {
      mark.innerHTML = ic('bag', 20);
    }
  }

  const footerMark = $('footerLogoMark');
  if (footerMark) {
    footerMark.innerHTML = b.siteLogoUrl ? `<img src="${esc(b.siteLogoUrl)}" alt="" class="h-full w-full object-contain rounded-lg bg-white p-1">` : '7';
  }

  if (b.faviconUrl) applyFavicon(b.faviconUrl);

  syncHomeHeroImagesFromProducts();
  renderHomeSidePosters();
}

function renderHomeSidePosters() {
  const rail = $('homeJobsRail');
  if (!rail) return;

  ['top', 'middle', 'tall'].forEach((slot) => {
    const target = rail.querySelector('[data-promo-slot="' + slot + '"]');
    if (!target) return;

    const item = state.siteBranding.sidePosters?.[slot];
    if (!item?.url || item.enabled === false) {
      target.hidden = true;
      target.replaceChildren();
      return;
    }

    const content = `<img src="${esc(item.url)}" alt="${esc(item.alt || '7inOne promotion')}" loading="lazy" />`;
    target.innerHTML = item.link
      ? `<a href="${esc(item.link)}" target="_blank" rel="noopener noreferrer">${content}</a>`
      : content;
    target.hidden = false;
    target.querySelector('img')?.addEventListener('error', () => {
      target.hidden = true;
    }, { once: true });
  });
}

/* --------------------------------------------------------------------------
   7. Marketplace & Product Cards
   -------------------------------------------------------------------------- */
function productImage(p) {
  return (p.product_images || []).slice().sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0)).find((x) => x.image_url)?.image_url || '';
}

function productCardShortCaption(product = {}) {
  let caption = productDescriptionParts(product).short;
  const title = String(product.title || '').trim();
  if (!caption || !title) return caption;

  const normalize = value => String(value || '').normalize('NFKC').toLowerCase()
    .replace(/[\s\p{P}\p{S}]+/gu, ' ').trim();
  const normalizedTitle = normalize(title);
  const leadingText = caption.slice(0, title.length);
  const afterTitle = caption.slice(title.length);

  if (normalize(leadingText) === normalizedTitle && (!afterTitle || /^[\s\-–—:|•]/u.test(afterTitle))) {
    caption = afterTitle.replace(/^\s*(?:[-–—:|•]\s*)?/, '').trim();
  }

  return caption.split(/\r?\n/)
    .filter(line => normalize(line) !== normalizedTitle)
    .join('\n').trim();
}

function productDescriptionParts(product = {}) {
  const raw = String(product.description || '');
  if (/<!--\s*(?:7INONE:)?MORE\s*-->/.test(raw)) {
    const parts = raw.split(PRODUCT_DESC_MARKER_PATTERN).map(part => part.trim());
    const head = parts[0];
    const rest = parts.slice(1).filter(Boolean).join('\n\n');
    return {
      short: stripProductDescMarkers(product.short_description || head),
      full: rest
    };
  }
  const legacyShort = String(product.short_description || raw.split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 3).join('\n')).trim();
  const chars = Array.from(legacyShort);
  if (chars.length <= 140) return { short: legacyShort, full: raw };
  // Cut on a word/line boundary instead of mid-word, and mark the cut.
  const clipped = chars.slice(0, 140).join('');
  const boundary = Math.max(clipped.lastIndexOf(' '), clipped.lastIndexOf('\n'));
  const short = (boundary > 80 ? clipped.slice(0, boundary) : clipped).replace(/[\s,;:|\-–—]+$/u, '') + '…';
  return { short, full: raw };
}

function normalizedProductSpecs(product = {}) {
  const listingSpecs = product.listing_details?.specifications && typeof product.listing_details.specifications === 'object'
    ? product.listing_details.specifications : {};
  const productSpecs = product.specifications && typeof product.specifications === 'object' ? product.specifications : {};
  const specs = { ...listingSpecs, ...productSpecs };
  const detailType = String(product.detail_type || product.listing_details?.detail_type || '');
  const legacyKeys = detailType === 'Laptop'
    ? { cpu_model:'spec_0', ram_type_capacity:'spec_1', gpu_model_vram:'spec_2', storage_type_capacity:'spec_3', screen_size:'spec_4', battery_health:'spec_5' }
    : detailType === 'Desktop PC'
      ? { cpu_model:'spec_0', ram_type_capacity:'spec_1', gpu_model_vram:'spec_2', storage_type_capacity:'spec_3' }
      : {};
  for (const [key, legacy] of Object.entries(legacyKeys)) if (specs[key] == null && specs[legacy] != null) specs[key] = specs[legacy];
  // Category fields used to be saved as spec_<index> only; give them their named key so they show.
  if (!PRODUCT_DETAIL_SPEC_FIELDS[detailType]) {
    (PRODUCT_SPEC_FIELDS[String(product.category || '')] || []).forEach((label, index) => {
      const key = PRODUCT_SPEC_KEYS[label];
      if (key && specs[key] == null && specs['spec_' + index] != null && String(specs['spec_' + index]).trim()) specs[key] = specs['spec_' + index];
    });
  }
  return specs;
}
function supplierCaptionSpecs(product = {}) {
  const caption = productCardShortCaption(product);
  const aliases = {
    brand:'brand',manufacturer:'brand',make:'brand',model:'model',productmodel:'model',series:'series',
    cpu:'cpu',processor:'cpu',cpumodel:'cpu',processormodel:'cpu',
    ram:'ram',memory:'ram',memoryram:'ram',ramtypecapacity:'ram',
    ssd:'storage',storage:'storage',harddrive:'storage',hdd:'storage',storagetypecapacity:'storage',
    display:'display',displaysize:'display',screen:'display',screensize:'display',
    resolution:'resolution',displayresolution:'resolution',
    gpu:'gpu',graphics:'gpu',graphicscard:'gpu',graphicsprocessor:'gpu',gpumodelvram:'gpu',
    color:'color',colour:'color',battery:'battery',batterycapacity:'battery',
    batterylife:'battery_life',batteryhealth:'battery_health',weight:'weight',dimensions:'dimensions',size:'size',
    os:'os',operatingsystem:'os',warranty:'warranty',connectivity:'connectivity',
    capacity:'capacity',power:'power',material:'material',condition:'condition',
    voltage:'voltage',frequency:'frequency',speed:'speed',torque:'torque',mileage:'mileage',
    fueltype:'fuel_type',transmission:'transmission',engine:'engine',year:'year',
    gender:'gender',style:'style',fit:'fit',fabric:'material',
    storagecapacity:'storage_capacity',camera:'camera',cameras:'camera',
    waterresistance:'water_resistance',compatibility:'compatibility',warrantyperiod:'warranty'
  };
  const parsed = {};
  const add = (rawLabel, rawValue) => {
    const key = String(rawLabel || '').toLowerCase().replace(/[^a-z0-9]/g, '');
    const canonical = aliases[key];
    const value = String(rawValue || '').replace(/^[\s:：=-]+|[\s,;]+$/g, '').trim();
    if (canonical && value && !parsed[canonical]) parsed[canonical] = value;
  };
  for (const rawLine of caption.split(/\r?\n/)) {
    const line = rawLine.replace(/^\s*[-•*]\s*/, '').trim();
    if (!line) continue;
    for (const part of line.split(/\s*[|｜]\s*/)) {
      const match = part.match(/^([^:：=]+)\s*[:：=]\s*(.+)$/);
      if (match) add(match[1], match[2]);
    }
  }
  return parsed;
}


function productDetailSpecEntries(product = {}) {
  // Technical specifications must come from explicit structured fields only.
  // Do not infer specs from the narrative description or supplier marketing copy.
  const raw = {
    ...normalizedProductSpecs(product),
    ...(product.listing_details?.specifications || {}),
    ...(product.specifications || {})
  };
  const aliases = {
    condition:'condition', brand:'brand', manufacturer:'brand', make:'brand',
    model:'model', productmodel:'model', series:'series',
    cpu:'cpu', processor:'cpu', cpumodel:'cpu', processormodel:'cpu',
    ram:'ram', memory:'ram', memoryram:'ram', ramtypecapacity:'ram',
    storage:'storage', ssd:'storage', hdd:'storage', harddrive:'storage',
    storagetypecapacity:'storage', storagecapacity:'storage',
    display:'display', screen:'display', screensize:'display', displaysize:'display',
    resolution:'resolution', displayresolution:'resolution',
    gpu:'gpu', graphics:'gpu', graphicscard:'gpu', graphicsprocessor:'gpu',
    gpumodel:'gpu', gpumodelvram:'gpu',
    battery:'battery', batterycapacity:'battery', batterylife:'battery_life',
    batteryhealth:'battery_health', weight:'weight', color:'color', colour:'color',
    os:'os', operatingsystem:'os', warranty:'warranty', warrantyperiod:'warranty',
    dimensions:'dimensions', size:'size', connectivity:'connectivity',
    camera:'camera', cameras:'camera', material:'material', waterresistance:'water_resistance',
    capacity:'capacity', compatibility:'compatibility', year:'year', engine:'engine', transmission:'transmission',
    fueltype:'fuel_type', mileage:'mileage', taxdocuments:'tax_documents', gender:'gender'
  };
  const cleanKey = key => String(key || '').toLowerCase().replace(/[^a-z0-9]/g, '');
  const values = new Map();
  for (const [key, value] of Object.entries(raw)) {
    if (value == null || typeof value === 'object' ||
        ['fullspecs','fullspecification','specificationsfull','description'].includes(cleanKey(key))) continue;
    const canonical = aliases[cleanKey(key)];
    if (!canonical) continue;
    const parts = String(value).split(/\s*[|｜]\s*/);
    let parsedPair = false;
    for (const part of parts) {
      const pair = part.match(/^([^:：=]+)\s*[:：=]\s*(.+)$/);
      const pairKey = pair ? aliases[cleanKey(pair[1])] : '';
      const text = String(pair?.[2] ?? '').trim().replace(/^[:：=\-\s]+|[,;\s]+$/g, '');
      if (pairKey && text && !/^(?:n\/a|none|null|undefined|មិនបានបញ្ជាក់|not specified)$/i.test(text) && !values.has(pairKey)) {
        values.set(pairKey, text);
        parsedPair = true;
      }
    }
    const text = String(value).trim().replace(/^[:：=\-\s]+|[,;\s]+$/g, '');
    if (!parsedPair && text && !/^(?:n\/a|none|null|undefined|មិនបានបញ្ជាក់|not specified)$/i.test(text) && !values.has(canonical)) {
      values.set(canonical, text);
    }
  }
  const labels = {
    condition:'ស្ថានភាព', brand:'ម៉ាក', model:'ម៉ូដែល', series:'ស៊េរី',
    cpu:'CPU', ram:'RAM', storage:'SSD', display:'អេក្រង់',
    resolution:'កម្រិតបង្ហាញ', gpu:'ក្រាហ្វិក (GPU)', battery:'ថ្ម',
    battery_health:'សុខភាពថ្ម', battery_life:'អាយុកាលថ្ម', weight:'ទម្ងន់',
    color:'ពណ៌', os:'ប្រព័ន្ធប្រតិបត្តិការ', connectivity:'ការតភ្ជាប់',
    camera:'កាមេរ៉ា', water_resistance:'ធន់នឹងទឹក', material:'សម្ភារៈ',
    warranty:'ការធានា', dimensions:'វិមាត្រ', size:'ទំហំ', capacity:'ទំហំផ្ទុក', compatibility:'ប្រើជាមួយ',
    year:'ឆ្នាំផលិត', engine:'ម៉ាស៊ីន', transmission:'ប្រអប់លេខ', fuel_type:'ប្រភេទប្រេង', mileage:'ចម្ងាយបើកបរ',
    tax_documents:'ឯកសារពន្ធ', gender:'សម្រាប់ភេទ'
  };
  const order = [
    'condition','brand','model','series','cpu','ram','storage','display',
    'resolution','gpu','battery','battery_health','battery_life','weight',
    'capacity','year','engine','transmission','fuel_type','mileage','tax_documents',
    'size','gender','color','os','connectivity','compatibility','camera','water_resistance','material',
    'dimensions','warranty'
  ];
  const seen = new Set();
  return order.filter(key => {
    const value = values.get(key);
    if (!value || seen.has(value.toLowerCase())) return false;
    seen.add(value.toLowerCase());
    return true;
  }).map(key => [labels[key], values.get(key)]);
}

function productDetailContentParts(description = '') {
  const narrative = [];
  const promotions = [];
  const freeGifts = [];
  const warranty = [];
  const lines = String(description || '').replace(/\r/g, '').split('\n');
  for (const rawLine of lines) {
    const line = rawLine.trim();
    if (!line) { narrative.push(''); continue; }
    const clean = line.replace(/^[-•*]\s*/, '').replace(/^\*\*(.*?)\*\*\s*/, '$1 ').trim();
    const freeMatch = clean.match(/^(?:free|free gift|gift|កាដូ|អំណោយ|ឈុតពិសេសក្នុងប្រអប់|របស់មានក្នុងប្រអប់|included in (?:the )?box)\s*[:：-]\s*(.+)$/i);
    const promotionMatch = clean.match(/^(?:promotion|offer|upgrade|ប្រូម៉ូសិន|ការផ្តល់ជូន|ការដំឡើងបន្ថែម)\s*[:：-]\s*(.+)$/i);
    const warrantyMatch = clean.match(/^(?:warranty|ការធានា|រយៈពេលធានា)\s*[:：-]\s*(.+)$/i);
    if (freeMatch) freeGifts.push(freeMatch[1].trim());
    else if (promotionMatch) promotions.push(promotionMatch[1].trim());
    else if (warrantyMatch) warranty.push(warrantyMatch[1].trim());
    else narrative.push(rawLine);
  }
  return {
    narrative: narrative.join('\n').replace(/\n{3,}/g, '\n\n').trim(),
    promotions: [...new Set(promotions.filter(Boolean))],
    freeGifts: [...new Set(freeGifts.filter(Boolean))],
    warranty: [...new Set(warranty.filter(Boolean))]
  };
}

function productGiftIcon(giftName = '') {
  const value = String(giftName || '').toLowerCase();
  if (/mouse\s*pad|mousepad|ម៉ៅស៍\s*ផេត|បន្ទះ\s*(?:ម៉ៅស៍|កណ្ដុរ)/.test(value)) return 'mousePad';
  if (/cleaning\s*kit|cleaner|cleaning|សម្អាត|ដប/.test(value)) return 'cleaningBottle';
  const wireless = /wireless|bluetooth|2\.?4\s*(?:ghz|g)|ឥតខ្សែ|គ្មានខ្សែ/.test(value);
  const wired = /\bwired\b|usb[- ]?cable|with cable|មានខ្សែ|ខ្សែភ្ជាប់/.test(value);
  if (/mouse|ម៉ៅស៍|កណ្ដុរ/.test(value)) return wireless === wired ? 'mouse' : wireless ? 'mouseWireless' : 'mouseWired';
  if (/keyboard|ក្ដារចុច/.test(value)) return 'keyboard';
  if (/headset|headphone|earphone|កាស/.test(value)) return 'headphones';
  if (/usb|flash drive|memory stick|ថាសចល័ត/.test(value)) return 'usb';
  if (/charger|adapter|ឆ្នាំងសាក/.test(value)) return 'charger';
  if (/speaker|បំពងសំឡេង/.test(value)) return 'speaker';
  if (/monitor|screen|អេក្រង់/.test(value)) return 'monitor';
  if (/bag|backpack|កាបូប/.test(value)) return 'bag';
  return 'package';
}

/* Right side of the specifications card: free gifts only. */
function renderProductSpecSidePanel(product = {}, gifts = []) {
  // Only free gifts here; the "Upgrade & Expandability" panel was removed from the product page.
  const giftCard = renderProductGiftCard(gifts);
  return giftCard ? `<aside class="product-spec-side">${giftCard}</aside>` : '';
}
function renderProductGiftCard(gifts = []) {
  if (!Array.isArray(gifts) || !gifts.length) return '';
  const expandedGifts = gifts.flatMap(gift => {
    const value = String(gift || '').trim();
    if (!value) return [];
    const combo = value.match(/^(.*?)\b(Keyboard)\s*&\s*(Mouse)$/i);
    if (combo) {
      const sharedPrefix = combo[1];
      return [sharedPrefix + combo[2], sharedPrefix + combo[3]];
    }
    return value
      .split(/[,;|\n]+/)
      .flatMap(part => part.trim().split(/(?=Cleaning\s*Kit\b|Mouse\s*Pad\b)/i))
      .map(part => part.trim())
      .filter(Boolean);
  });
  const items = expandedGifts.map((gift, index) => {
    const item = '<span class="product-gift-entry">' +
      '<span class="product-gift-name">' + esc(gift) + '</span></span>';
    const plus = index < expandedGifts.length - 1
      ? '<span class="product-gift-plus" aria-hidden="true">' + ic('plus', 13) + '</span>'
      : '';
    return item + plus;
  }).join('');
  const animatedGiftBox = '<svg class="product-gift-heading-icon" viewBox="0 0 28 28" fill="none" aria-hidden="true">' +
    '<path class="gift-box-body" d="M4.5 12.2h19v12h-19zM3.5 9h21v4h-21z" />' +
    '<path class="gift-box-ribbon" d="M14 9v15M14 8.8C10.2 8.8 7.8 7.5 7.8 5.5c0-1.4 1.1-2.3 2.5-2.3 2.2 0 3.7 2.4 3.7 5.6ZM14 8.8c3.8 0 6.2-1.3 6.2-3.3 0-1.4-1.1-2.3-2.5-2.3-2.2 0-3.7 2.4-3.7 5.6Z" />' +
    '<path class="gift-box-lid" d="M3.5 8.8 6 5.8l8 2.8 8-2.8 2.5 3" />' +
    '</svg>';
  return '<section class="product-short-gift-card" aria-label="ថែមកាដូសម្រាប់អ្នក"><h3>' +
    animatedGiftBox + ' ថែមកាដូសម្រាប់អ្នក</h3><div class="product-gift-flow">' + items + '</div></section>';
}
function renderProductDescriptionHtml(value = '') {
  const lines = String(value || '').replace(/\r/g, '').split('\n');
  const renderInline = text => esc(text).replace(/\*\*(.+?)\*\*/g, '<strong>$1</strong>');
  const blocks = [];
  let paragraph = [];
  let bullets = [];
  const flushParagraph = () => {
    if (paragraph.length) blocks.push('<p>' + paragraph.map(renderInline).join('<br>') + '</p>');
    paragraph = [];
  };
  const flushBullets = () => {
    if (bullets.length) blocks.push('<ul>' + bullets.map(item => '<li>' + renderInline(item) + '</li>').join('') + '</ul>');
    bullets = [];
  };
  for (const line of lines) {
    const trimmed = line.trim();
    const bullet = trimmed.match(/^[-•]\s+(.+)$/);
    if (!trimmed) { flushParagraph(); flushBullets(); continue; }
    if (bullet) { flushParagraph(); bullets.push(bullet[1]); }
    else { flushBullets(); paragraph.push(trimmed); }
  }
  flushParagraph();
  flushBullets();
  return blocks.join('');
}

function productCardSpecs(product = {}) {
  const specs = { ...supplierCaptionSpecs(product), ...normalizedProductSpecs(product) };
  const entries = Object.entries(specs).filter(([key, value]) => {
    const normalizedKey = String(key).toLowerCase().replace(/[^a-z0-9]/g, '');
    return value !== undefined && value !== null && typeof value !== 'object' && String(value).trim() &&
      !['googlemapurl','url','imageurl','videourl'].includes(normalizedKey) &&
      !/^spec[0-9]+$/.test(normalizedKey);
  });
  const normalized = Object.fromEntries(entries.map(([key, value]) => [String(key).toLowerCase().replace(/[^a-z0-9]/g, ''), String(value).trim()]));
  const find = keys => {
    for (const key of keys) {
      const value = normalized[key.replace(/[^a-z0-9]/gi, '').toLowerCase()];
      if (value) return value;
    }
    return '';
  };
  const detailType = String(product.detail_type || product.listing_details?.detail_type || '').toLowerCase();
  const isComputer = /laptop|desktop|computer|pc/.test(detailType) ||
    String(product.category || '').toLowerCase() === 'computers';
  if (isComputer) {
    const cpu = find(['cpu_model','processor_model','cpu','processor']);
    const ram = find(['ram_type_capacity','memory_ram','ram','memory']);
    const storage = find(['storage_type_capacity','hard_drive','storage','ssd','hdd']);
    const display = find(['display_size','screen_size','display','screen']);
    const gpu = find(['gpu_model_vram','graphics_card','graphics_processor','gpu','graphics']);
    const ramLine = [ram, storage ? 'SSD: ' + storage : ''].filter(Boolean).join(' | ');
    return [
      ['CPU', cpu],
      [ram ? 'RAM' : (storage ? 'SSD' : ''), ramLine],
      ['Display', display],
      ['GPU', gpu]
    ].filter(([, value]) => value).slice(0, 4);
  }
  const labels = {
    brand:'Brand', manufacturer:'Brand', model:'Model', color:'Color', colour:'Color',
    cpu:'CPU', processor:'CPU', cpumodel:'CPU', processormodel:'CPU',
    ram:'RAM', memory:'RAM', memoryram:'RAM', ramtypecapacity:'RAM',
    storage:'Storage', ssd:'SSD', hdd:'HDD', harddrive:'Storage', storagetypecapacity:'Storage',
    display:'Display', displaysize:'Display', screen:'Display', screensize:'Display',
    gpu:'GPU', graphics:'Graphics', graphicscard:'Graphics', graphicsprocessor:'Graphics', gpumodelvram:'GPU',
    battery:'Battery', batterycapacity:'Battery', batterylife:'Battery Life', batteryhealth:'Battery Health',
    weight:'Weight', dimensions:'Dimensions', material:'Material', size:'Size',
    resolution:'Resolution', displayresolution:'Resolution', operatingsystem:'OS', os:'OS',
    warranty:'Warranty', connectivity:'Connectivity', capacity:'Capacity', power:'Power'
  };
  return entries.map(([key, value]) => {
    const normalizedKey = String(key).toLowerCase().replace(/[^a-z0-9]/g, '');
    const label = labels[normalizedKey] || String(key).replace(/([a-z])([A-Z])/g, '$1 $2').replace(/[_-]+/g, ' ').replace(/\s+/g, ' ').trim().replace(/\b\w/g, char => char.toUpperCase());
    return [label, String(value).trim()];
  }).filter(([label, value]) => label && value).slice(0, 4);
}
function specFilterValue(product, keys) {
  const specs = normalizedProductSpecs(product);
  const normalized = Object.fromEntries(Object.entries(specs).map(([key, value]) => [String(key).toLowerCase().replace(/[^a-z0-9]/g, ''), value]));
  for (const key of keys) {
    const value = normalized[key.replace(/[^a-z0-9]/gi, '').toLowerCase()];
    if (value !== undefined && value !== null && String(value).trim()) return String(value).trim();
  }
  return '';
}
// Brands: seller-entered brand, or recognised from the product name.
const KNOWN_BRANDS = {
  computers: ['ASUS', 'Acer', 'Apple', 'Dell', 'HP', 'Lenovo', 'MSI', 'Microsoft', 'Samsung', 'LG', 'Gigabyte', 'Huawei', 'Razer', 'Intel', 'AMD', 'NVIDIA', 'Kingston', 'Corsair', 'Western Digital', 'Seagate', 'Crucial', 'ADATA', 'ViewSonic', 'BenQ', 'AOC'],
  computer_accessories: ['Logitech', 'Razer', 'HyperX', 'SteelSeries', 'Corsair', 'ASUS', 'Anker', 'Ugreen', 'Baseus', 'JBL', 'Sony', 'Apple', 'Microsoft', 'Targus', 'Rapoo', 'Fantech', 'Edifier'],
  phones: ['Apple', 'Samsung', 'Xiaomi', 'OPPO', 'Vivo', 'Huawei', 'Realme', 'Honor', 'Google', 'OnePlus', 'Nokia', 'Tecno', 'Infinix', 'Canon', 'Nikon', 'Sony', 'Fujifilm', 'GoPro', 'DJI', 'JBL', 'TP-Link', 'Epson', 'Brother', 'Nintendo', 'PlayStation'],
  vehicles: ['Toyota', 'Lexus', 'Honda', 'Ford', 'Hyundai', 'Kia', 'Mazda', 'Nissan', 'Mitsubishi', 'Suzuki', 'Isuzu', 'Yamaha', 'BYD', 'Tesla', 'Mercedes-Benz', 'BMW', 'Audi', 'Range Rover', 'Kawasaki', 'Vespa', 'Giant', 'Trek'],
  fashion: ['Nike', 'Adidas', 'Puma', 'New Balance', 'Converse', 'Vans', 'Uniqlo', 'Zara', 'H&M', 'Gucci', 'Louis Vuitton', 'Chanel', 'Coach', 'Casio', 'Seiko', 'Rolex', 'Fossil', 'Ray-Ban'],
  furniture: ['IKEA', 'Index Living Mall', 'SB Furniture', 'Ashley', 'Philips', 'Xiaomi']
};
const BRAND_HINTS = [[/\b(macbook|iphone|ipad|imac|airpods)\b/, 'Apple'], [/\b(rog|tuf|zenbook|vivobook|expertbook|proart)\b/, 'ASUS'], [/\b(thinkpad|ideapad|legion|yoga)\b/, 'Lenovo'], [/\b(pavilion|omen|victus|elitebook|probook|envy|spectre)\b/, 'HP'], [/\b(xps|inspiron|latitude|alienware|vostro|precision)\b/, 'Dell'], [/\b(predator|nitro|aspire|swift)\b/, 'Acer'], [/\b(galaxy)\b/, 'Samsung'], [/\b(redmi|poco)\b/, 'Xiaomi'], [/\b(surface)\b/, 'Microsoft'], [/\b(ps5|ps4)\b/, 'PlayStation']];
function productBrandOf(item) {
  const list = KNOWN_BRANDS[String(item?.category || '')] || [];
  const all = [...new Set(Object.values(KNOWN_BRANDS).flat())];
  const entered = specFilterValue(item, ['brand', 'manufacturer', 'spec_0']);
  if (entered) return all.find(b => b.toLowerCase() === entered.toLowerCase()) || entered;
  const title = ' ' + String(item?.title || '').toLowerCase() + ' ';
  const match = [...list, ...all].find(b => new RegExp('(^|[^a-z0-9])' + b.toLowerCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&') + '([^a-z0-9]|$)').test(title));
  if (match) return match;
  for (const [pattern, brand] of BRAND_HINTS) if (pattern.test(title)) return brand;
  return '';
}

// Category location filter: two dropdowns, province then district (it stops at district).
function listingProvinceDistrict(item) {
  const loc = parseCambodiaLocation(item?.location);
  return { province: String(loc.province || '').trim(), district: String(loc.district || '').trim() };
}
function locationFilterSelectsHtml({ provinces, districts, province, district, attr }) {
  const pp = isPhnomPenh(province);
  const option = (value, label, count, on) => '<option value="' + esc(value) + '"' + (on ? ' selected' : '') + '>' + esc(label) + ' (' + count + ')</option>';
  const provinceSelect = '<div class="spec-location-select"><span>រាជធានី/ខេត្ត</span><select ' + attr + '="province" aria-label="រាជធានី/ខេត្ត"><option value="">គ្រប់ទីតាំង</option>' +
    provinces.map(([value, count]) => option(value, provinceLabel(value), count, value === province)).join('') + '</select></div>';
  const districtSelect = province && districts.length ? '<div class="spec-location-select"><span>' + (pp ? 'ខណ្ឌ' : 'ស្រុក/ក្រុង/ខណ្ឌ') + '</span><select ' + attr + '="district" aria-label="' + (pp ? 'ខណ្ឌ' : 'ស្រុក/ក្រុង/ខណ្ឌ') + '"><option value="">' + (pp ? 'គ្រប់ខណ្ឌ' : 'គ្រប់ស្រុក/ក្រុង') + '</option>' +
    districts.map(([value, count]) => option(value, value, count, value === district)).join('') + '</select></div>' : '';
  return '<div class="spec-filter-field spec-location-filter"><b>' + ic('pin', 14) + ' ទីតាំង</b><div class="spec-location-selects">' + provinceSelect + districtSelect + '</div></div>';
}
function countValues(values) {
  const counts = new Map();
  values.filter(Boolean).forEach(value => counts.set(value, (counts.get(value) || 0) + 1));
  return [...counts.entries()].sort((a, b) => a[0].localeCompare(b[0], 'km'));
}
function renderCategorySpecFilters() {
  const root = $('specificationFilters');
  const group = $('specificationFilterGroup');
  if (!root || !group) return;
  const definitions = [
    ['brand','ម៉ាក',['brand','manufacturer']],['ram','RAM',['ram','memory','memory_ram','ram_type_capacity']],
    ['storage','Storage',['storage','ssd','hard_drive','capacity','storage_type_capacity']],['cpu','CPU',['cpu','processor','cpu_model','processor_model']],
    ['display','Display Size',['display','display_size','screen','screen_size']],['gpu','GPU',['gpu','graphics','graphics_card','graphics_processor','gpu_model_vram']],
    ['color','Color',['color','colour']],['resolution','Resolution',['resolution','display_resolution']],['os','Operating System',['operating_system','os']]
  ];
  const products = state.products.filter(item => item.listing_type === 'product');
  const subcategoryProducts = state.activeSubcategory === 'all' ? products : products.filter(item => inferMarketplaceSubcategory(item) === state.activeSubcategory);
  // Sub-categories with their own type list show it in the sidebar tree instead of this select.
  const hasTypeTree = subcategoryTypes(state.activeCategory, state.activeSubcategory).length > 0;
  const detailTypes = hasTypeTree ? [] : [...new Set(subcategoryProducts.map(item => productTypeOf(item)).filter(Boolean))].sort((a,b) => a.localeCompare(b));
  const scopedProducts = state.activeDetailType === 'all' ? subcategoryProducts : subcategoryProducts.filter(item => productTypeOf(item) === state.activeDetailType);
  const sections = definitions.map(([key,label,aliases]) => {
    const counts = new Map();
    scopedProducts.forEach(item => { const value = key === 'brand' ? productBrandOf(item) : specFilterValue(item,aliases); if (value) counts.set(value, (counts.get(value) || 0) + 1); });
    const values = [...counts.keys()].sort((a,b) => a.localeCompare(b));
    if (!values.length) return '';
    const selected = new Set(state.activeSpecFilters[key] || []);
    const option = value => `<label><input type="checkbox" data-spec-filter="${key}" value="${esc(value)}" ${selected.has(value) ? 'checked' : ''}><span>${esc(value)}</span><small>${counts.get(value).toLocaleString('km-KH')}</small></label>`;
    const visible = values.slice(0, 6), hidden = values.slice(6);
    const more = hidden.length ? `<details class="spec-filter-more"${hidden.some(v => selected.has(v)) ? ' open' : ''}><summary>+ ${hidden.length.toLocaleString('km-KH')} ទៀត</summary>${hidden.map(option).join('')}</details>` : '';
    return `<div class="spec-filter-field"><b>${label}</b><div>${visible.map(option).join('')}${more}</div></div>`;
  }).join('');
  const hasPrice = scopedProducts.some(item => Number.isFinite(Number(item.display_price ?? item.price)) && Number(item.display_price ?? item.price) > 0);
  const detailTypeSelect = detailTypes.length ? '<div class="spec-filter-field"><b>ប្រភេទលម្អិត / Detailed Type</b><div><select data-detail-type-filter><option value="all">ទាំងអស់</option>' + detailTypes.map(value => '<option value="' + esc(value) + '"' + (state.activeDetailType === value ? ' selected' : '') + '>' + esc(value) + '</option>').join('') + '</select></div></div>' : '';

  const prices = scopedProducts.map(item => Number(item.display_price ?? item.price)).filter(value => Number.isFinite(value) && value > 0);
  const priceFloor = prices.length ? Math.floor(Math.min(...prices)) : 0, priceCeil = prices.length ? Math.ceil(Math.max(...prices)) : 0;
  const priceBlock = hasPrice ? '<div class="spec-filter-field spec-price-filter"><b>តម្លៃ ($)</b><div class="spec-price-inputs"><input type="number" min="0" step="1" data-price-filter="min" placeholder="' + priceFloor + '" value="' + esc(state.specPriceMin) + '"><span>–</span><input type="number" min="0" step="1" data-price-filter="max" placeholder="' + priceCeil + '" value="' + esc(state.specPriceMax) + '"></div>' +
    (priceCeil > priceFloor ? '<div class="spec-price-range"><input type="range" data-price-range="min" min="' + priceFloor + '" max="' + priceCeil + '" step="1" value="' + esc(state.specPriceMin || priceFloor) + '" aria-label="តម្លៃតិចបំផុត"><input type="range" data-price-range="max" min="' + priceFloor + '" max="' + priceCeil + '" step="1" value="' + esc(state.specPriceMax || priceCeil) + '" aria-label="តម្លៃច្រើនបំផុត"></div>' : '') + '</div>' : '';
  // Products and properties share it; jobs have their own filter panel.
  const placed = state.products.filter(item => item.listing_type !== 'job').map(listingProvinceDistrict);
  const provinces = countValues(placed.map(loc => loc.province));
  const districts = state.activeLocation ? countValues(placed.filter(loc => loc.province === state.activeLocation).map(loc => loc.district)) : [];
  const locationBlock = provinces.length > 1 || state.activeLocation ? locationFilterSelectsHtml({ provinces, districts, province: state.activeLocation, district: state.activeLocationDistrict, attr: 'data-location-filter' }) : '';
  // Brand first (most used), then price and the other specifications.
  const brandIndex = (sections || '').indexOf('data-spec-filter="brand"');
  let brandBlock = '', otherSections = sections || '';
  if (brandIndex >= 0) {
    const start = otherSections.lastIndexOf('<div class="spec-filter-field">', brandIndex);
    const next = otherSections.indexOf('<div class="spec-filter-field">', brandIndex);
    brandBlock = otherSections.slice(start, next < 0 ? undefined : next);
    otherSections = otherSections.slice(0, start) + (next < 0 ? '' : otherSections.slice(next));
  }
  root.innerHTML = brandBlock + priceBlock + detailTypeSelect + otherSections + locationBlock;
  group.hidden = !sections && !hasPrice && !detailTypeSelect && !locationBlock;
}
function verifiedStoreBadge(vendorId, showKhmerLabel = false) {
  const id = String(vendorId || '');
  const onlineClass = id && state.vendorPresenceIds.has(id) ? ' is-online' : '';
  const label = showKhmerLabel ? '<span class="verified-store-label">បានផ្ទៀងផ្ទាត់</span>' : '';
  const points = Array.from({ length: 24 }, (_, idx) => {
    const angle = (-90 + idx * 15) * Math.PI / 180;
    const radius = idx % 2 === 0 ? 10.7 : 9.45;
    return `${idx === 0 ? 'M' : 'L'}${(12 + Math.cos(angle) * radius).toFixed(2)} ${(12 + Math.sin(angle) * radius).toFixed(2)}`;
  }).join(' ') + ' Z';

  return `<span class="verified-store-badge${onlineClass}" data-vendor-id="${esc(id)}"><span class="badge-container" tabindex="0" aria-label="បានផ្ទៀងផ្ទាត់"><svg class="verified-icon" viewBox="0 0 24 24" aria-hidden="true"><path d="${points}" fill="currentColor" stroke="currentColor" stroke-width=".45" stroke-linejoin="round"/><path d="m7.8 12.2 2.7 2.7 5.8-6" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/></svg><span class="badge-tooltip" role="tooltip">បានផ្ទៀងផ្ទាត់</span></span></span>${label}`;
}

function displayProductCode(product = {}) {
  const savedCode=String(product.product_code||'').trim();
  if(savedCode)return savedCode;
  const compact=String(product.id||'').replace(/-/g,'').toUpperCase();
  return compact ? 'P-'+compact.slice(0,12) : 'P-UNKNOWN';
}
async function copyProductCode(button) {
  const code=String(button?.dataset.copyProductCode||'').trim();
  if(!code)return;
  try{
    if(navigator.clipboard?.writeText)await navigator.clipboard.writeText(code);
    else{
      const field=document.createElement('textarea');field.value=code;field.style.position='fixed';field.style.opacity='0';document.body.appendChild(field);field.select();
      const copied=document.execCommand('copy');field.remove();if(!copied)throw new Error('Copy unavailable');
    }
    const original=button.innerHTML;
    const originalLabel=button.getAttribute('aria-label');
    const originalTitle=button.getAttribute('title');
    button.innerHTML=ic('check',13);
    button.setAttribute('aria-label','បានចម្លងលេខសម្គាល់ទំនិញ');
    button.setAttribute('title','បានចម្លង');
    button.classList.add('is-copied');
    setTimeout(()=>{
      if(!button.isConnected)return;
      button.innerHTML=original;
      if(originalLabel===null)button.removeAttribute('aria-label');else button.setAttribute('aria-label',originalLabel);
      if(originalTitle===null)button.removeAttribute('title');else button.setAttribute('title',originalTitle);
      button.classList.remove('is-copied');
    },1200);
  }catch{toast('មិនអាចចម្លងលេខសម្គាល់ទំនិញបានទេ។','error')}
}

// Handle marketplace card image states without inline HTML event attributes.
document.addEventListener('load', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches('.cd-main, .cd-secondary')) return;
  image.parentElement?.classList.add('is-loaded');
}, true);

document.addEventListener('error', (event) => {
  const image = event.target;
  if (!(image instanceof HTMLImageElement) || !image.matches('.cd-main, .cd-secondary')) return;
  // The image server can be busy when a whole page of cards loads at once:
  // try again 3 times (after 2s, 5s, 10s) before giving up, then show a picture icon.
  const tries = Number(image.dataset.retryCount || 0);
  if (tries < 3) {
    image.dataset.retryCount = String(tries + 1);
    setTimeout(() => {
      if (!image.isConnected) return;
      const base = image.src.replace(/([?&])r=\d+(&|$)/, '$1').replace(/[?&]$/, '');
      image.src = base + (base.includes('?') ? '&' : '?') + 'r=' + (tries + 1);
    }, [2000, 5000, 10000][tries]);
    return;
  }
  const wrap = image.parentElement;
  wrap?.classList.add('is-failed', 'image-failed');
  image.style.display = 'none';
  if (wrap && image.matches('.cd-main') && !wrap.querySelector('.cd-failed-icon')) wrap.insertAdjacentHTML('beforeend', '<span class="cd-failed-icon" aria-hidden="true">' + ic('image', 32) + '</span>');
}, true);

// Whole percent off when original_price is higher than the selling price (else 0).
function discountPercent(original, price) {
  const o = Number(original), p = Number(price);
  return Number.isFinite(o) && Number.isFinite(p) && o > p && p >= 0 ? Math.round((1 - p / o) * 100) : 0;
}
function productCard(p, index) {
  const images = (p.product_images || []).filter((item) => item.image_url).sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0));
  const image = images[0]?.image_url || '';
  const secondImage = images[1]?.image_url || '';
  const saved = state.savedIds.has(p.id);
  const vendorName = p.vendors?.store_name || 'ហាងអ្នកលក់';
  const vendorLogo = p.vendors?.store_logo_url || '';
  const verified = p.vendors?.status === 'approved';
  const cardSpecs = productCardSpecs(p);
  const description = productCardShortCaption(p) || cardSpecs.map(([label, value]) => `${label}: ${value}`).join('\n');
  const cardPrice = p.display_price ?? p.price;

  const location = normalizeKhLocation(p.location, normalizeKhLocation(p.vendors?.store_location));
  const specLine = cardSpecs.slice(0, 3).map(([, value]) => String(value).trim()).filter(Boolean).join(' · ');
  return `
  <article class="cd" style="animation-delay:${Math.min(index, 12) * 30}ms">
    <div class="ph im">
      <button class="absolute inset-0 z-[1] h-full w-full" type="button" data-action="view" data-id="${esc(p.id)}" aria-label="មើល ${esc(p.title)}"></button>
      ${image
        ? `<span class="img-scan-wrap shimmer-scan cd-image-wrap cd-main-wrap"><img src="${esc(image)}" alt="${esc(p.title)}" loading="lazy" decoding="async" class="cd-main"></span>${secondImage ? `<span class="img-scan-wrap shimmer-scan cd-image-wrap cd-secondary-wrap"><img src="${esc(secondImage)}" alt="" loading="lazy" decoding="async" class="cd-secondary"></span>` : ''}`
        : ic('image', 36)}
      ${images.length > 1 ? `<span class="cd-photo-count" aria-label="${images.length} រូប">${ic('camera', 12)}<b>${images.length}</b></span>` : ''}
    </div>
    <div class="cb">
      <h3 class="cursor-pointer theme-accent-hover" data-action="view" data-id="${esc(p.id)}">${esc(p.title)}</h3>
      ${specLine ? `<p class="cd-spec-line">${esc(specLine)}</p>` : ''}
      <div class="cd-price-save-row"><p class="pr"><span>${money(cardPrice)}</span>${discountPercent(p.original_price, cardPrice) ? `<s>${money(p.original_price)}</s><em class="pr-off">-${discountPercent(p.original_price, cardPrice)}%</em>` : ''}</p>${saveHeartButton('product', p.id)}</div>
      ${description ? `<p class="cd-description">${description.split(/\r?\n/).map(line => line.trim()).filter(Boolean).slice(0, 1).map(line => `<span class="cd-caption-line">${esc(line)}</span>`).join('')}</p>` : ''}
      <div class="sh">
        <span class="sp" role="img" aria-label="រូបសញ្ញាហាង">
          <span class="sp-fallback">${ic('user', 15)}</span>
          ${vendorLogo ? `<img src="${esc(vendorLogo)}" alt="${esc(vendorName)}" loading="lazy" decoding="async">` : ''}
        </span>
        <button type="button" class="sn text-left hover:underline" data-action="store" data-vendor-id="${esc(p.vendor_id)}">${esc(vendorName)}</button>
        ${verified ? verifiedStoreBadge(p.vendor_id) : ''}
      </div>
      <p class="mt">
        <span class="cd-clock" aria-hidden="true">${ic('clock', 11)}</span><span class="cd-time-meta">${timeAgoKm(p.created_at)}</span>
        <span class="cd-location-meta">${ic('pin', 11)}<span>${esc(location)}</span></span>
        <span class="vw" title="ចំនួនអ្នកមើល">${ic('eye', 13)}${formatViews(p.view_count)}</span>
      </p>
    </div>
  </article>`;
}


function marketplaceCard(item, index) {
  if (item.listing_type === 'product') return productCard(item, index);
  const labels = { job: 'ការងារ', real_estate: 'អចលនទ្រព្យ' };
  const image = item.image_url || '';
  const period = item.listing_type === 'job'
    ? ({hourly:' / ម៉ោង',daily:' / ថ្ងៃ',monthly:' / ខែ',negotiable:''}[item.salary_period] || '')
    : item.real_estate_type?.endsWith('_rent')
      ? ({daily:' / ថ្ងៃ',monthly:' / ខែ',yearly:' / ឆ្នាំ'}[item.rent_period] || '') : '';
  const price = item.listing_type === 'job'
    ? (item.price_label === 'ចរចា' ? 'ចរចាប្រាក់ខែ' : '$' + String(item.price_label).replace(' - ', ' - $') + period)
    : item.listing_type === 'real_estate' && item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + period;
  const description = String(item.short_description || item.description || '').trim().split(/\s+/).slice(0, 28).join(' ');
  return `
  <article class="cd marketplace-extra-card" style="animation-delay:${Math.min(index, 12) * 30}ms">
    <div class="ph im">
      <button class="absolute inset-0 z-[1] h-full w-full" type="button" data-action="view-listing" data-id="${esc(item.id)}" data-type="${esc(item.listing_type)}" aria-label="មើល ${esc(item.title)}"></button>
      ${image ? `<span class="img-scan-wrap shimmer-scan cd-image-wrap cd-main-wrap"><img src="${esc(image)}" alt="${esc(item.title)}" loading="lazy" decoding="async" class="cd-main"></span>` : ic('image', 36)}
    </div>
    <div class="cb">
      <h3 class="cursor-pointer theme-accent-hover" data-action="view-listing" data-id="${esc(item.id)}" data-type="${esc(item.listing_type)}">${esc(item.title)}</h3>
      <div class="cd-price-save-row"><p class="pr"><span>${esc(price)}</span></p>${saveHeartButton(item.listing_type, item.id)}</div>
      ${description ? `<p class="cd-description">${esc(description)}</p>` : ''}
      <div class="sh listing-poster-row">
        <span class="listing-poster-avatar">${item.poster?.avatar_url ? `<img src="${esc(item.poster.avatar_url)}" alt="">` : esc(Array.from(item.poster?.display_name || '7')[0])}</span>
        <span class="listing-poster-name">${esc(item.poster?.display_name || 'អ្នកប្រើប្រាស់')}</span>
        <span class="listing-poster-kind">${esc(item.listing_subtitle || labels[item.listing_type] || '7inOne')}</span>
      </div>
      <p class="mt"><span class="cd-time-meta">${timeAgoKm(item.created_at)}</span><span class="cd-location-meta">${ic('pin', 11)}<span>${esc(normalizeKhLocation(item.location))}</span></span></p>
    </div>
  </article>`;
}

function normalizeTaxonomyText(value) {
  return String(value || '').normalize('NFKC').toLowerCase().replace(/[\s_.\/-]+/g, ' ').trim();
}
function inferMarketplaceSubcategory(item) {
  const category = String(item.category || '').trim();
  const options = getMarketplaceSubcategories(category);
  if (!options.length) return '';
  const saved = String(item.subcategory || '').trim();
  const savedMatch = options.find(option => normalizeTaxonomyText(option.value) === normalizeTaxonomyText(saved));
  if (savedMatch) return savedMatch.value;

  const detail = normalizeTaxonomyText(item.detail_type || item.listing_details?.detail_type);
  const title = normalizeTaxonomyText([item.title, item.description, item.short_description].filter(Boolean).join(' '));
  const detailRules = {
    computers: [
      [/^laptop$|notebook|chromebook/, 0], [/desktop pc|desktop computer|tower pc/, 1],
      [/all in one|aio/, 2], [/^monitor$|display/, 3],
      [/cpu|ram|gpu|vga|motherboard|hdd|ssd|flash drive|power supply/, 4]
    ],
    computer_accessories: [
      [/computer bag|laptop bag/, 0], [/keyboard/, 1], [/mouse/, 2], [/charger|power adapter/, 3],
      [/cable|adapter/, 4], [/webcam/, 5], [/headphone|speaker/, 6]
    ],
    phones: [
      [/iphone|smartphone|samsung galaxy|xiaomi|redmi|oppo|vivo|huawei/, 0],
      [/ipad|tablet/, 1], [/laptop|notebook|desktop pc|all in one|computer/, 2],
      [/cpu|ram|gpu|vga|motherboard|hdd|ssd|flash drive/, 3],
      [/phone accessory|phone case|screen protector|phone charger/, 4],
      [/camera|lens/, 5], [/audio|headphone|speaker|earbud/, 6], [/gaming|console|playstation|xbox/, 7],
      [/router|switch|network/, 8], [/printer|scanner/, 9], [/software|license/, 10]
    ],
    vehicles: [
      [/sedan|suv|crossover|pickup|van|luxury car|electric car|hybrid car/, 0],
      [/motorcycle|scooter|underbone/, 1], [/tuk tuk|tuk-tuk/, 2], [/truck|bus/, 3],
      [/bicycle|bike/, 4], [/engine part|tire|wheel|vehicle accessory|battery/, 5]
    ],
    fashion: [
      [/men clothing|shirt|trouser|menswear/, 0], [/women clothing|dress|skirt|womenswear/, 1],
      [/kids clothing|children clothing/, 2], [/shoe|sneaker|footwear/, 3], [/bag|handbag|backpack/, 4],
      [/watch|jewelry|jewellery|glasses/, 5]
    ],
    furniture: [
      [/bed|mattress|wardrobe/, 0], [/sofa|couch|living room/, 1], [/kitchen|dining table/, 2],
      [/office desk|office chair|office furniture/, 3], [/decor|lighting|curtain/, 4]
    ]
  };
  const rules = detailRules[category] || [];
  for (const [pattern, index] of rules) {
    if (pattern.test(detail)) return options[index]?.value || '';
  }
  // Use conservative title/description clues only when the detailed type is missing.
  if (!detail) {
    const titleRules = {
      computers: [[/\b(laptop|notebook|chromebook)\b|កុំព្យូទ័រយួរដៃ/,0],[/\b(desktop|tower pc)\b/,1],[/all in one|\baio\b/,2],[/\bmonitor\b/,3],[/\b(cpu|ram|gpu|vga|ssd|hdd|motherboard)\b/,4]],
      computer_accessories: [[/laptop bag|computer bag/,0],[/keyboard/,1],[/mouse/,2],[/charger|adapter/,3],[/cable/,4],[/webcam/,5],[/headphone|speaker/,6]],
      phones: [[/iphone|smartphone|galaxy|redmi|\boppo\b|\bvivo\b/,0],[/ipad|tablet/,1],[/laptop|notebook|desktop pc/,2],[/cpu|ram|gpu|ssd|hdd|motherboard/,3],[/phone case|screen protector/,4],[/camera|lens/,5],[/headphone|speaker|earbud/,6],[/playstation|xbox|gaming/,7],[/router|switch/,8],[/printer|scanner/,9],[/software|license/,10]]
    };
    for (const [pattern, index] of titleRules[category] || []) {
      if (pattern.test(title)) return options[index]?.value || '';
    }
  }
  return '';
}
// Types (3rd level) listed under the chosen sub-category in the category sidebar.
const CATEGORY_OTHER = '__other';
function renderCategoryTypeTree(root) {
  if (!root) return;
  root.querySelector('.category-type-tree')?.remove();
  const sub = state.activeSubcategory;
  const types = sub && sub !== 'all' ? subcategoryTypes(state.activeCategory, sub) : [];
  const anchor = [...root.querySelectorAll('[data-category-sub]')].find(el => el.dataset.categorySub === sub);
  if (!types.length || !anchor) return;
  const inSub = state.products.filter(item => item.listing_type === 'product' && item.category === state.activeCategory && inferMarketplaceSubcategory(item) === sub);
  const counts = new Map();
  inSub.forEach(item => { const t = productTypeOf(item, sub); if (t) counts.set(t, (counts.get(t) || 0) + 1); });
  // Products without a type go in "ផ្សេងៗ" so the numbers always add up to the sub-category total.
  const untyped = inSub.filter(item => !types.includes(productTypeOf(item, sub))).length;
  const tree = document.createElement('div');
  tree.className = 'category-type-tree';
  tree.setAttribute('role', 'group');
  tree.setAttribute('aria-label', 'ជ្រើសរើសប្រភេទ');
  tree.innerHTML = types.map(type => {
    const count = counts.get(type) || 0;
    const on = state.activeDetailType === type;
    return '<button type="button" class="category-type-link' + (on ? ' active' : '') + (count ? '' : ' is-empty') + '" data-category-type="' + esc(type) + '" aria-pressed="' + on + '"><span>' + esc(type) + '</span><small>' + count + '</small></button>';
  }).join('') + (untyped ? '<button type="button" class="category-type-link is-other' + (state.activeDetailType === CATEGORY_OTHER ? ' active' : '') + '" data-category-type="' + CATEGORY_OTHER + '" aria-pressed="' + (state.activeDetailType === CATEGORY_OTHER) + '"><span>ផ្សេងៗ</span><small>' + untyped + '</small></button>' : '');
  anchor.after(tree);
}

function listingCategoryKey(item) { return item?.listing_type === 'real_estate' ? 'property' : String(item?.category || ''); }
function updateMarketplaceSubcategoryCounts() {
  const counts = new Map();
  // Count every listing in the category. Properties are real_estate rows whose own "category" is the
  // property type (house_sale…), so they count under "property" by real_estate_type.
  state.products.filter(item => item.listing_type !== 'job').forEach(item => {
    const key = listingCategoryKey(item);
    const inferred = item.listing_type === 'real_estate' ? String(item.real_estate_type || item.category || '') : inferMarketplaceSubcategory(item);
    if (inferred) counts.set(key + '::' + inferred, (counts.get(key + '::' + inferred) || 0) + 1);
  });
  const chipRoot = $('categorySubFilter');
  renderCategoryTypeTree(chipRoot);
  if (chipRoot) {
    chipRoot.querySelector('[data-category-unsorted]')?.remove();
    const unsorted = state.products.filter(item => item.listing_type === 'product' && item.category === state.activeCategory && !inferMarketplaceSubcategory(item)).length;
    if (unsorted) {
      const last = [...chipRoot.querySelectorAll('[data-category-sub]')].pop();
      last?.insertAdjacentHTML('afterend', '<button type="button" class="store-filter-link category-sub-link' + (state.categoryUnsortedOnly ? ' active' : '') + '" data-category-unsorted aria-pressed="' + Boolean(state.categoryUnsortedOnly) + '"><span>ផ្សេងៗ</span><small class="chip-count">' + unsorted + '</small></button>');
    }
    chipRoot.querySelectorAll('[data-category-sub]').forEach(link => { if (state.categoryUnsortedOnly) link.classList.remove('active'); });
    const inCategory = state.products.filter(item => item.listing_type !== 'job' && listingCategoryKey(item) === state.activeCategory).length;
    chipRoot.querySelectorAll('[data-chip-count]').forEach(badge => {
      const value = badge.dataset.chipCount;
      const count = value === 'all' ? inCategory : (counts.get(state.activeCategory + '::' + value) || 0);
      badge.textContent = count.toLocaleString('km-KH');
      badge.closest('[data-category-sub]')?.classList.toggle('is-empty', count === 0 && value !== 'all');
    });
  }
  document.querySelectorAll('[data-category-sub]').forEach(input => {
    if (input.classList.contains('category-subcategory-tile') || input.closest('#categorySubFilter')) return;
    const key = input.dataset.category + '::' + input.dataset.categorySub;
    const count = counts.get(key) || 0;
    const wrapper = input.closest('.checkbox-wrapper-4');
    if (wrapper) wrapper.hidden = count === 0;
    const label = wrapper?.querySelector('.category-checkbox-option');
    if (label) {
      let badge = label.querySelector('.category-subcategory-count');
      if (!badge) {
        badge = document.createElement('span');
        badge.className = 'category-subcategory-count';
        label.appendChild(badge);
      }
      badge.textContent = count.toLocaleString('km-KH');
    }
  });
}
function renderMarketplaceSubcategoryFilters() {
  const root = $('marketplaceSubcategoryFilters');
  if (!root) return;
  const options = getMarketplaceSubcategories(state.activeCategory);
  if (state.activeListingType !== 'product' || !options.length) {
    root.innerHTML = '';
    root.hidden = true;
    return;
  }
  const populated = options.map(item => ({
    ...item,
    count: state.products.filter(product => product.listing_type === 'product' && product.category === state.activeCategory && inferMarketplaceSubcategory(product) === item.value).length
  })).filter(item => item.count > 0);
  root.hidden = false;
  root.innerHTML = '<span class="marketplace-subcategory-label">ផ្នែករង</span>' +
    [{value:'all',label:'ទាំងអស់',count:state.products.filter(product => product.listing_type === 'product' && product.category === state.activeCategory).length}, ...populated].map(item =>
      '<button type="button" class="store-filter-link' + (state.activeSubcategory === item.value ? ' active' : '') + '" data-marketplace-subcategory="' + esc(item.value) + '">' + esc(item.label) + ' <span class="category-subcategory-count">' + Number(item.count || 0).toLocaleString('km-KH') + '</span></button>'
    ).join('');
}

// Category page: result count in the header, removable "active filter" tags and the
// filter-count badge on the mobile filter button.
function renderCategoryActiveFilters(resultCount) {
  const inCategory = document.querySelector('.view.active')?.id === 'view-category';
  const root = $('categoryActiveFilters');
  const description = $('categoryPageDescription');
  if (description && inCategory) {
    const base = description.dataset.base || '';
    // Header shows the size of the whole category; the toolbar shows the filtered result count.
    const categoryTotal = state.products.filter(item => item.category === state.activeCategory || (state.activeCategory === 'property' && item.listing_type === 'real_estate')).length || Number(resultCount || 0);
    const countText = categoryTotal.toLocaleString('km-KH') + (state.activeCategory === 'property' ? ' ប្រកាស' : ' ផលិតផល');
    description.textContent = base ? base + ' · ' + countText : countText;
  }
  if (!root) return;
  const tags = [];
  Object.entries(state.activeSpecFilters || {}).forEach(([key, values]) => (values || []).forEach(value => tags.push({ type: 'spec', key, value, label: value })));
  if (state.activeCondition && state.activeCondition !== 'all') tags.push({ type: 'condition', label: state.activeCondition === 'new' ? 'ថ្មី' : 'មួយទឹក / ប្រើរួច' });
  if (state.activeLocation) tags.push({ type: 'location', label: provinceLabel(state.activeLocation) + (state.activeLocationDistrict ? ' · ' + state.activeLocationDistrict : '') });
  if (state.specPriceMin || state.specPriceMax) tags.push({ type: 'price', label: '$' + (state.specPriceMin || '0') + ' – ' + (state.specPriceMax ? '$' + state.specPriceMax : '…') });
  const badge = $('categoryFilterBadge');
  if (badge) { badge.textContent = String(tags.length); badge.hidden = tags.length === 0; }
  root.hidden = !inCategory || tags.length === 0;
  root.innerHTML = tags.map(tag => '<button type="button" class="category-filter-tag" data-remove-filter="' + tag.type + '"' + (tag.key ? ' data-key="' + esc(tag.key) + '"' : '') + (tag.type === 'spec' ? ' data-value="' + esc(tag.value) + '"' : '') + '><span>' + esc(tag.label) + '</span>' + ic('x', 12) + '</button>').join('') +
    (tags.length ? '<button type="button" class="category-filter-clear" data-remove-filter="all">សម្អាតទាំងអស់</button>' : '');
}
function removeCategoryFilter(button) {
  const type = button.dataset.removeFilter;
  if (type === 'spec' || type === 'all') {
    const selector = type === 'spec'
      ? '[data-spec-filter="' + CSS.escape(button.dataset.key || '') + '"]'
      : '[data-spec-filter]';
    document.querySelectorAll(selector).forEach(input => {
      if (type === 'spec' && input.value !== button.dataset.value) return;
      input.checked = false;
    });
    if (type === 'spec') {
      const values = new Set(state.activeSpecFilters[button.dataset.key] || []);
      values.delete(button.dataset.value);
      state.activeSpecFilters[button.dataset.key] = [...values];
    } else state.activeSpecFilters = {};
  }
  if (type === 'condition' || type === 'all') {
    state.activeCondition = 'all';
    const allCondition = document.querySelector('[data-condition-filter][value="all"]');
    if (allCondition) allCondition.checked = true;
  }
  if (type === 'location' || type === 'all') { state.activeLocation = ''; state.activeLocationDistrict = ''; }
  if (type === 'price' || type === 'all') {
    state.specPriceMin = ''; state.specPriceMax = '';
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
  }
  renderProducts();
}

function renderProducts() {
  const list = state.products.filter((item) => {
    if (state.jobsPage) return jobMatchesFilters(item);
    // Jobs live on their own page; never mix them into product grids.
    if (item.listing_type === 'job') return false;
    if (item.listing_type === 'product' && state.activeCondition !== 'all') {
      const condition = String(item.condition || '').toLowerCase();
      const isNew = condition.includes('new') || condition.includes('ថ្មី');
      const isUsed = condition.includes('used') || condition.includes('second') || condition.includes('មួយទឹក') || condition.includes('ប្រើរួច');
      if (!(state.activeCondition === 'new' ? isNew : isUsed)) return false;
    }
    if (item.listing_type !== 'job' && state.activeLocation) {
      const loc = listingProvinceDistrict(item);
      if (loc.province !== state.activeLocation) return false;
      if (state.activeLocationDistrict && loc.district !== state.activeLocationDistrict) return false;
    }
    if (item.listing_type === 'product') {
      if (state.activeSubcategory !== 'all' && inferMarketplaceSubcategory(item) !== state.activeSubcategory) return false;
      if (state.categoryUnsortedOnly && inferMarketplaceSubcategory(item)) return false;
      if (state.activeDetailType === CATEGORY_OTHER) { if (subcategoryTypes(item.category, inferMarketplaceSubcategory(item)).includes(productTypeOf(item))) return false; }
      else if (state.activeDetailType !== 'all' && productTypeOf(item) !== state.activeDetailType) return false;
      for (const [key, selected] of Object.entries(state.activeSpecFilters || {})) {
        if (!selected?.length) continue;
        const aliases = {
          brand:['brand','manufacturer'],cpu:['cpu','processor','cpu_model','processor_model'],
          ram:['ram','memory','memory_ram'],storage:['storage','ssd','hard_drive','capacity'],
          display:['display','display_size','screen','screen_size'],gpu:['gpu','graphics','graphics_card','graphics_processor'],
          color:['color','colour'],resolution:['resolution','display_resolution'],os:['operating_system','os']
        }[key] || [key];
        if (!selected.includes(key === 'brand' ? productBrandOf(item) : specFilterValue(item,aliases))) return false;
      }
      const price = Number(item.display_price ?? item.price);
      if (state.specPriceMin !== '' && price < Number(state.specPriceMin)) return false;
      if (state.specPriceMax !== '' && price > Number(state.specPriceMax)) return false;
    }
    return true;
  });
  const getSortPrice = (item) => {
    const rawPrice = item.price_label ?? item.display_price ?? item.price ?? '';
    const match = String(rawPrice).replace(/,/g, '').match(/-?\d+(?:\.\d+)?/);
    return match ? Number(match[0]) : Number.POSITIVE_INFINITY;
  };
  list.sort((a, b) => {
    if (state.marketplaceSort === 'low' || state.marketplaceSort === 'high') {
      const priceA = getSortPrice(a);
      const priceB = getSortPrice(b);
      const hasPriceA = Number.isFinite(priceA);
      const hasPriceB = Number.isFinite(priceB);
      if (hasPriceA !== hasPriceB) return hasPriceA ? -1 : 1;
      if (!hasPriceA) return 0;
      return state.marketplaceSort === 'low' ? priceA - priceB : priceB - priceA;
    }
    return new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime();
  });
  // Refresh renders cached listings first, then fresh ones. Only touch the DOM when
  // the markup actually changed so cards and images do not flash or jump.
  // Category pages show the results in pages of CATEGORY_PAGE_SIZE with a "show more" button.
  const inCategoryView = document.querySelector('.view.active')?.id === 'view-category';
  // New filters/sort/route start again at the first 20.
  const filterSignature = [state.productsWantedKey, inCategoryView, JSON.stringify(state.jobsPage || null), Boolean(state.categoryUnsortedOnly), state.activeCondition, state.activeSubcategory, state.activeDetailType, JSON.stringify(state.activeSpecFilters || {}), state.activeLocation, state.activeLocationDistrict, state.specPriceMin, state.specPriceMax, state.marketplaceSort].join('|');
  if (filterSignature !== state.productFilterSignature) {
    state.productFilterSignature = filterSignature;
    state.categoryVisibleCount = PRODUCT_PAGE_SIZE;
  }
  const visibleList = list.slice(0, state.categoryVisibleCount || PRODUCT_PAGE_SIZE);
  state.productListTotal = list.length;
  const moreButton = $('categoryShowMore');
  if (moreButton) moreButton.hidden = true;
  $('productGrid').classList.toggle('is-list', inCategoryView && state.categoryGridMode === 'list' && !state.jobsPage);
  $('productGrid').classList.toggle('is-job-list', Boolean(state.jobsPage && inCategoryView));
  $('productGrid').classList.toggle('job-card-grid', Boolean(state.jobsPage && inCategoryView));
  // Jobs category page: soft cards (title, poster, 2-line summary, salary + place).
  const productGridHtml = state.jobsPage && inCategoryView ? visibleList.map(job => jobCardHtml(job)).join('') : visibleList.map(marketplaceCard).join('');
  if (productGridHtml !== state.lastProductGridHtml) {
    const previous = state.lastProductGridHtml || '';
    const grid = $('productGrid');
    if (previous && productGridHtml.startsWith(previous) && grid.children.length) {
      // Scrolled for more: add only the new cards (existing cards and images stay put).
      const before = grid.children.length;
      grid.insertAdjacentHTML('beforeend', productGridHtml.slice(previous.length));
      [...grid.children].slice(before).forEach((card) => card.classList.add('cd-enter'));
    } else {
      grid.innerHTML = productGridHtml;
    }
    state.lastProductGridHtml = productGridHtml;
  }
  updateProductGridFooter();
  const categoryCount=$('categoryResultCount');
  if(categoryCount && document.querySelector('.view.active')?.id==='view-category') categoryCount.textContent=list.length.toLocaleString('km-KH')+(state.jobsPage?' ការងារ':state.activeCategory==='property'?' ប្រកាស':' ផលិតផល');
  if (state.jobsPage && inCategoryView) {
    renderJobsSidebar();
    if (!document.activeElement?.matches?.('[data-jobs-salary]')) renderJobsFilters();
  } else {
    updateMarketplaceSubcategoryCounts();
    renderMarketplaceSubcategoryFilters();
    renderCategorySpecFilters();
  }
  renderCategoryActiveFilters(list.length);
  $('emptyHome').classList.toggle('hidden', list.length > 0);
  $('productGrid').classList.toggle('hidden', list.length === 0);

  $('skeletonGrid').classList.add('hidden');
  
}

/* Infinite scroll: show 20 more when the end of the grid comes into view; on
   the home feed, fetch the next page from the server when the loaded list runs out. */
function updateProductGridFooter() {
  const grid = $('productGrid');
  const shown = grid && !grid.classList.contains('hidden') ? grid.children.length : 0;
  const total = state.productListTotal || 0;
  const end = $('productGridEnd');
  if (end) end.hidden = !(shown > PRODUCT_PAGE_SIZE && shown >= total && !state.listingsHasMore && !state.listingsLoadingMore);
  const more = $('productLoadMore');
  if (more) more.hidden = !state.listingsLoadingMore;
}

async function showMoreProducts() {
  const grid = $('productGrid');
  if (!grid || grid.classList.contains('hidden') || !$('skeletonGrid')?.classList.contains('hidden')) return;
  const shown = grid.children.length;
  if (shown < (state.productListTotal || 0)) {
    state.categoryVisibleCount = shown + PRODUCT_PAGE_SIZE;
    renderProducts();
    return;
  }
  if (!state.listingsHasMore || state.listingsLoadingMore || !state.listingsMoreParams) return;
  const key = state.lastRenderedProductsKey;
  const params = new URLSearchParams(state.listingsMoreParams);
  params.set('offset', String(state.listingsNextOffset || 0));
  state.listingsLoadingMore = true;
  updateProductGridFooter();
  try {
    const page = await api('/api/marketplace/listings?' + params.toString());
    if (key !== state.lastRenderedProductsKey) return;
    const rows = Array.isArray(page.data) ? page.data : [];
    const seen = new Set(state.products.map((item) => (item.listing_type || 'product') + ':' + item.id));
    const fresh = rows.filter((item) => !seen.has((item.listing_type || 'product') + ':' + item.id));
    state.listingsNextOffset = (state.listingsNextOffset || 0) + 50;
    state.listingsHasMore = rows.length >= 50 && fresh.length > 0;
    if (fresh.length) {
      state.products = [...state.products, ...fresh];
      state.productsCacheByKey?.set(key, { savedAt: Date.now(), data: state.products, hasMore: state.listingsHasMore, nextOffset: state.listingsNextOffset });
      state.categoryVisibleCount = grid.children.length + PRODUCT_PAGE_SIZE;
      renderProducts();
    }
  } catch (error) {
    console.warn('Could not load more listings:', error.message);
    state.listingsHasMore = false;
  } finally {
    state.listingsLoadingMore = false;
    updateProductGridFooter();
  }
}

function initProductInfiniteScroll() {
  const sentinel = $('productGridSentinel');
  if (!sentinel || !('IntersectionObserver' in window)) return;
  const observer = new IntersectionObserver((entries) => {
    if (entries.some((entry) => entry.isIntersecting)) void showMoreProducts();
  }, { rootMargin: '0px 0px 700px 0px' });
  observer.observe(sentinel);
  // After each batch, keep filling if the sentinel is still on screen (tall screens).
  const nearEnd = () => sentinel.getBoundingClientRect().top < window.innerHeight + 700;
  new MutationObserver(() => {
    if (nearEnd()) requestAnimationFrame(() => void showMoreProducts());
  }).observe($('productGrid'), { childList: true, attributes: true, attributeFilter: ['class'] });
  // Backup for when the sentinel stays in view (the observer only fires on enter).
  let scrollTimer = null;
  window.addEventListener('scroll', () => {
    if (scrollTimer) return;
    scrollTimer = setTimeout(() => { scrollTimer = null; if (nearEnd()) void showMoreProducts(); }, 150);
  }, { passive: true });
}

function setSelectedMarketplaceCard(type, id) {
  const grid = $('productGrid');
  if (!grid) return;
  const targetId = String(id ?? '');
  const targetType = String(type || 'product');
  grid.querySelectorAll('.cd').forEach(card => {
    const action = card.querySelector('[data-action="view"],[data-action="view-listing"]');
    const matches = action &&
      String(action.dataset.id || '') === targetId &&
      (targetType === 'product'
        ? action.dataset.action === 'view'
        : action.dataset.action === 'view-listing' && String(action.dataset.type || '') === targetType);
    card.classList.toggle('is-selected', Boolean(matches));
  });
}

async function loadProducts(options = {}) {
  const grid = $('productGrid');
  const emptyHome = $('emptyHome');
  const skeleton = $('skeletonGrid');

  const params = new URLSearchParams({ limit: '50', type: state.activeListingType || 'all' });
  const pageSize = 50;
  if (state.searchTerm) params.set('q', state.searchTerm);
  if (state.activeListingType === 'product' && state.activeCategory !== 'all') params.set('category', state.activeCategory);
  if (state.activeListingType === 'real_estate') params.set('property_type', state.activeSubcategory || 'all');

  const cacheKey = params.toString();

  // Real data only: on a page load we wait for the server behind the skeleton
  // (no old cached list that later swaps). Results fetched moments ago in this
  // visit (home <-> category) are still current, so they show at once.
  const FRESH_MS = 60 * 1000;
  const memory = state.productsCacheByKey?.get(cacheKey);
  const memoryIsFresh = Boolean(memory && Date.now() - memory.savedAt < FRESH_MS && memory.data.length);
  const alreadyShowingThisList = state.lastRenderedProductsKey === cacheKey && state.products.length > 0 && !grid.classList.contains('hidden');
  if (!options.force && memoryIsFresh) {
    // A slower request for other filters must not overwrite what we show now.
    state.productsAbortController?.abort();
    state.productsAbortController = null;
    state.productsPendingCacheKey = null;
    state.productsRequestId++;
    $('skeletonGrid').classList.add('hidden');
    grid.setAttribute('aria-busy', 'false');
    state.productsWantedKey = cacheKey;
    // Same server list (e.g. only the sub-category or a filter changed): re-filter what is on screen.
    if (alreadyShowingThisList) requestAnimationFrame(() => { if (state.productsWantedKey === cacheKey) renderProducts(); });
    if (!alreadyShowingThisList) {
      // Render after the route switch finishes (leaving a category page calls this before the home view is active).
      requestAnimationFrame(() => {
        if (state.productsWantedKey !== cacheKey) return;
        state.products = memory.data;
        state.listingsHasMore = Boolean(memory.hasMore);
        state.listingsMoreParams = memory.hasMore ? cacheKey : null;
        state.listingsNextOffset = memory.nextOffset || 50;
        grid.classList.add('is-revalidating');
        renderProducts();
        syncHomeHeroImagesFromProducts();
        state.lastRenderedProductsKey = cacheKey;
      });
    }
    return;
  }
  state.productsWantedKey = cacheKey;
  // A forced refresh must replace an in-flight request for the same filters too.
  if (!options.force && state.productsPendingCacheKey === cacheKey) return;

  // Stop an older listing request as soon as a newer filter, forced refresh or route replaces it.
  state.productsAbortController?.abort();
  const controller = new AbortController();
  state.productsAbortController = controller;
  state.productsPendingCacheKey = cacheKey;
  const requestId = ++state.productsRequestId;

  const requestWithTimeout = (url) => {
    let timeoutId;
    const timeoutPromise = new Promise((_, reject) => {
      timeoutId = window.setTimeout(() => {
        const error = new Error('Marketplace listings request timed out after 20 seconds');
        error.code = 'MARKETPLACE_TIMEOUT';
        reject(error);
        controller.abort();
      }, 20000);
    });
    return Promise.race([api(url, { signal: controller.signal }), timeoutPromise])
      .finally(() => window.clearTimeout(timeoutId));
  };

  const ensureCurrentRequest = () => {
    if (requestId !== state.productsRequestId) {
      const error = new Error('Marketplace listings request was superseded');
      error.code = 'REQUEST_SUPERSEDED';
      throw error;
    }
  };

  grid.setAttribute('aria-busy', 'true');
  if (alreadyShowingThisList) {
    // Products are on screen: revalidate silently. Later renders must not replay the entrance animation.
    skeleton.classList.add('hidden');
    grid.classList.add('is-revalidating');
    renderProducts();
  } else {
    // Nothing to show yet for these filters: show the skeleton once; the first real render animates in.
    grid.classList.add('hidden');
    grid.classList.remove('is-revalidating');
    emptyHome.classList.add('hidden');
    skeleton.classList.remove('hidden');
  }

  let hasError = false;
  // Declared outside try so the catch block can keep partially loaded pages.
  let loadedListings = [];
  try {
    if (state.activeListingType === 'product') {
      for (let offset = 0; offset < 5000; offset += pageSize) {
        const pageParams = new URLSearchParams(params);
        pageParams.set('offset', String(offset));
        const page = await requestWithTimeout('/api/marketplace/listings?' + pageParams.toString());
        ensureCurrentRequest();
        const rows = Array.isArray(page.data) ? page.data : [];
        loadedListings.push(...rows);

        // Reveal each completed page immediately instead of waiting for every page.
        if (rows.length) {
          state.products = loadedListings;
          renderProducts();
          syncHomeHeroImagesFromProducts();
          state.lastRenderedProductsKey = cacheKey;
          // Page 2+ re-renders the grid: keep cards still instead of animating them all again.
          grid.classList.add('is-revalidating');
        }
        if (rows.length < pageSize) break;
      }
    } else {
      const res = await requestWithTimeout('/api/marketplace/listings?' + cacheKey);
      ensureCurrentRequest();
      loadedListings = Array.isArray(res.data) ? res.data : [];
    }

    state.products = loadedListings;
    // Product listings are fetched in full above; the mixed home feed is paged on scroll.
    state.listingsMoreParams = state.activeListingType === 'product' ? null : cacheKey;
    state.listingsNextOffset = 50;
    state.listingsHasMore = state.activeListingType !== 'product' && loadedListings.length >= 50;
    state.productsCacheByKey ||= new Map();
    state.productsCacheByKey.set(cacheKey, { savedAt: Date.now(), data: loadedListings, hasMore: state.listingsHasMore, nextOffset: state.listingsNextOffset });
    if (state.productsCacheByKey.size > 12) state.productsCacheByKey.delete(state.productsCacheByKey.keys().next().value);
    try { sessionStorage.removeItem('7inone.marketplace.products.v1'); } catch {}

    if (typeof state.productsEmptyHomeOriginal === 'string') {
      emptyHome.innerHTML = state.productsEmptyHomeOriginal;
    }
    renderProducts();
    syncHomeHeroImagesFromProducts();
    state.lastRenderedProductsKey = cacheKey;
    grid.classList.add('is-revalidating');
  } catch (error) {
    if (requestId !== state.productsRequestId || error?.code === 'REQUEST_SUPERSEDED') {
      console.debug('Marketplace listings request superseded:', requestId);
    } else if (loadedListings.length > 0) {
      // Keep already-rendered products visible if a later page fails.
      state.products = loadedListings;
      renderProducts();
      syncHomeHeroImagesFromProducts();
      console.warn('Marketplace listings partially loaded:', error);
    } else {
      hasError = true;
      if (typeof state.productsEmptyHomeOriginal !== 'string') {
        state.productsEmptyHomeOriginal = emptyHome.innerHTML;
      }
      emptyHome.innerHTML = '<div class="marketplace-load-error" role="alert"><h3>មិនអាចទាញយកផលិតផលបានទេ</h3><p></p><button type="button" class="btn btn-primary" data-marketplace-retry>ព្យាយាមម្តងទៀត</button></div>';
      const message = error?.code === 'MARKETPLACE_TIMEOUT'
        ? 'ការភ្ជាប់ចំណាយពេលលើស 20 វិនាទី។ សូមពិនិត្យអ៊ីនធឺណិត រួចព្យាយាមម្តងទៀត។'
        : 'មានបញ្ហាក្នុងការទាញយកទិន្នន័យ។ សូមព្យាយាមម្តងទៀត។';
      const errorMessage = emptyHome.querySelector('.marketplace-load-error p');
      if (errorMessage) errorMessage.textContent = message;
      emptyHome.querySelector('[data-marketplace-retry]')?.addEventListener('click', () => {
        void loadProducts();
      }, { once: true });
      grid.classList.add('hidden');
      emptyHome.classList.remove('hidden');
    }
  } finally {
    // Only the newest request may change loading UI or release the pending cache key.
    if (requestId === state.productsRequestId) {
      skeleton.classList.add('hidden');
      grid.setAttribute('aria-busy', 'false');
      if (hasError) {
        grid.classList.add('hidden');
        emptyHome.classList.remove('hidden');
      } else if (!state.products.length) {
        emptyHome.classList.remove('hidden');
      }
      if (state.productsPendingCacheKey === cacheKey) {
        state.productsPendingCacheKey = null;
      }
      if (state.productsAbortController === controller) {
        state.productsAbortController = null;
      }
    }
  }
}
function syncHomeHeroImagesFromProducts() {
  const root = $('homeTopCarousel');
  if (!root) return;

  const configured = Array.isArray(state.siteBranding.heroImages) ? state.siteBranding.heroImages : [];
  const candidates = state.products.filter((product) =>
    product.product_images?.some((image) => image.image_url)
  ).slice(0, 3);
  const slides = Array.from(root.querySelectorAll('.home-hero-slide'));
  const resolved = [];

  slides.forEach((slide, index) => {
    const target = slide.querySelector('img');
    if (!target) return;

    const item = configured[index];
    const configuredUrl = typeof item === 'string' ? item : (item?.url || item?.image_url || '');
    const productImage = candidates[index]?.product_images?.find((image) => image.image_url)?.image_url;
    const imageUrl = configuredUrl || productImage;
    if (!imageUrl) return;

    // Re-assigning the same URL restarts decoding and makes the banner blink.
    if (target.getAttribute('src') !== imageUrl) target.src = imageUrl;
    resolved[index] = imageUrl;
    if (item && typeof item === 'object' && item.alt) target.alt = String(item.alt);
  });
  try { localStorage.setItem(HERO_CACHE_KEY, JSON.stringify(resolved)); } catch {}
}

// Show the last banner images immediately on refresh instead of flashing the
// placeholder artwork and then swapping to the real banner a moment later.
const HERO_CACHE_KEY = '7inone.hero.images.v1';
(function restoreCachedHeroImages() {
  try {
    const urls = JSON.parse(localStorage.getItem(HERO_CACHE_KEY) || '[]');
    if (!Array.isArray(urls)) return;
    document.querySelectorAll('#homeTopCarousel .home-hero-slide img').forEach((img, index) => {
      const url = urls[index];
      if (typeof url === 'string' && /^(https?:|\/|data:image\/)/.test(url) && img.getAttribute('src') !== url) img.src = url;
    });
  } catch {}
})();


function renderCategoryNotFound(category, subcategory='') {
 const root=$('marketplaceCategoryPage');
 const mount=$('categoryViewMount');
 const layout=document.querySelector('#view-home > .home-layout-shell') || mount?.querySelector('.home-layout-shell');
 if(root && layout && mount){ mount.append(root,layout); root.hidden=false; }
 if(!root) return;
 if(layout) layout.hidden=true;
 root.querySelector('.category-page-breadcrumb')?.setAttribute('hidden','');
 $('categoryResultsBar')?.setAttribute('hidden','');
 $('categorySubcategoryTiles')?.setAttribute('hidden','');
 const error=$('categoryNotFound');
 if(error){ error.hidden=false; error.textContent='រកមិនឃើញប្រភេទឬផ្នែករងនេះទេ ('+[category,subcategory].filter(Boolean).join(' / ')+')។ សូមពិនិត្យតំណភ្ជាប់ ឬត្រឡប់ទៅទំព័រដើម។'; }
 void showView('category',{fromHistory:true,preserveScroll:true});
}
// Top row of main categories (shared by category pages and the jobs page).
function mainCategoryChipsHtml(active) {
  const order = ['computers', 'computer_accessories', 'phones', 'jobs', 'vehicles', 'property', 'fashion', 'furniture'];
  return order.map(id => {
    if (id === 'jobs') { const on = active === 'jobs'; return '<button type="button" class="category-subcategory-tile category-main-tile' + (on ? ' active' : '') + '" data-category-jobs aria-pressed="' + on + '"><span class="category-subcategory-icon">' + ic('briefcase', 17) + '</span><span>ការងារ</span></button>'; }
    const m = MARKETPLACE_TAXONOMY[id]; if (!m) return '';
    const on = id === active;
    return '<button type="button" class="category-subcategory-tile category-main-tile' + (on ? ' active' : '') + '" data-category="' + esc(id) + '" aria-pressed="' + on + '">' + (m.icon ? '<span class="category-subcategory-icon">' + m.icon + '</span>' : '') + '<span>' + esc(m.label_km || m.title) + '</span></button>';
  }).join('');
}

// ---- Jobs page: category-page layout, results as a list ----------------------
function jobsRoute(category = state.jobsPage?.category || 'all') {
  return 'category/jobs' + (category && category !== 'all' ? '/' + encodeURIComponent(category) : '');
}
function jobCategoryLabel(id) { return LISTING_TAXONOMY.jobs?.[id]?.label_km || id; }
const JOB_EMPLOYMENT_LABELS = { full_time: 'ពេញម៉ោង', part_time: 'ក្រៅម៉ោង', contract: 'តាមកិច្ចសន្យា', internship: 'កម្មសិក្សា', temporary: 'បណ្តោះអាសន្ន', freelance: 'Freelance' };
function openJobsPage(category = 'all', options = {}) {
  const cat = category && LISTING_TAXONOMY.jobs?.[category] ? category : 'all';
  const keep = state.jobsPage && options.keepFilters ? state.jobsPage : {};
  state.jobsPage = { category: cat, employment: keep.employment || 'all', province: keep.province || '', district: keep.district || '', commune: keep.commune || '', village: keep.village || '', salaryMin: keep.salaryMin || '' };
  state.categoryUnsortedOnly = false; state.activeSpecFilters = {}; state.activeDetailType = 'all'; state.specPriceMin = ''; state.specPriceMax = ''; state.activeLocation = ''; state.activeLocationDistrict = '';
  state.activeCondition = 'all'; state.activeCategory = 'all'; state.activeSubcategory = 'all'; state.activeListingType = 'job'; state.searchTerm = '';
  state.categoryVisibleCount = CATEGORY_PAGE_SIZE;
  if ($('searchInput')) $('searchInput').value = '';
  // The header category picker shows "ការងារ" on the jobs page (it showed "ប្រភេទទាំងអស់").
  if ($('searchCategory')) { $('searchCategory').value = [...$('searchCategory').options].some(o => o.value === 'jobs') ? 'jobs' : 'all'; syncSearchCategoryPicker(); }
  const root = $('marketplaceCategoryPage'); const mount = $('categoryViewMount');
  const layout = document.querySelector('#view-home > .home-layout-shell') || mount?.querySelector('.home-layout-shell');
  if (root && layout && mount) { mount.append(root, layout); root.hidden = false; layout.hidden = false; }
  $('view-category')?.classList.add('is-jobs-page');
  $('view-category')?.classList.toggle('is-subcategory-page', cat !== 'all');
  root?.querySelector('.category-page-breadcrumb')?.removeAttribute('hidden');
  const error = $('categoryNotFound'); if (error) error.hidden = true;
  const crumb = $('categoryPageBreadcrumb'); if (crumb) { crumb.textContent = 'ការងារ'; crumb.removeAttribute('data-category'); crumb.dataset.jobsCrumb = ''; }
  const crumbSub = $('categoryPageBreadcrumbSub'); if (crumbSub) { crumbSub.textContent = cat === 'all' ? '' : jobCategoryLabel(cat); crumbSub.hidden = cat === 'all'; }
  const sep = $('categoryPageBreadcrumbSeparator'); if (sep) sep.hidden = cat === 'all';
  const tiles = $('categorySubcategoryTiles'); if (tiles) { tiles.innerHTML = mainCategoryChipsHtml('jobs'); tiles.hidden = false; }
  const resultsBar = $('categoryResultsBar'); if (resultsBar) resultsBar.hidden = false;
  renderJobsSidebar();
  void showView('category', { fromHistory: true, preserveScroll: options.preserveScroll === true });
  const route = jobsRoute(cat);
  if (!options.fromHistory) window.location.hash = route;
  else if (String(window.location.hash || '').replace(/^#/, '') !== route) history.replaceState(null, '', '#' + route);
  void loadProducts();
}
const JOB_LOCATION_LEVELS = ['province', 'district', 'commune', 'village'];
function jobMatchesFilters(item, ignore = '') {
  const page = state.jobsPage || {};
  if (item.listing_type !== 'job') return false;
  if (ignore !== 'category' && page.category && page.category !== 'all' && String(item.category || '') !== page.category) return false;
  if (ignore !== 'employment' && page.employment && page.employment !== 'all' && String(item.employment_type || '') !== page.employment) return false;
  // Location levels: ignoring a level also ignores the levels below it.
  const stop = JOB_LOCATION_LEVELS.indexOf(ignore);
  const loc = parseCambodiaLocation(item.location);
  for (let i = 0; i < JOB_LOCATION_LEVELS.length && (stop < 0 || i < stop); i++) {
    const level = JOB_LOCATION_LEVELS[i];
    if (page[level] && loc[level] !== page[level]) return false;
  }
  if (page.salaryMin !== '' && page.salaryMin != null && Number(item.salary_max || item.salary_min || 0) < Number(page.salaryMin)) return false;
  return true;
}
function renderJobsSidebar() {
  const sub = $('categorySubFilter');
  if (!sub || !state.jobsPage) return;
  const jobs = state.products.filter(item => item.listing_type === 'job');
  const page = state.jobsPage;
  const inScope = jobs.filter(item => jobMatchesFilters(item, 'category'));
  const count = id => inScope.filter(item => id === 'all' || String(item.category || '') === id).length;
  sub.innerHTML = '<h3>ប្រភេទការងារ</h3>' + [['all', 'ទាំងអស់'], ...Object.keys(LISTING_TAXONOMY.jobs || {}).map(id => [id, jobCategoryLabel(id)])].map(([id, label]) => {
    const n = count(id), on = page.category === id;
    return '<button type="button" class="store-filter-link category-sub-link' + (on ? ' active' : '') + (n || id === 'all' ? '' : ' is-empty') + '" data-jobs-category="' + esc(id) + '" aria-pressed="' + on + '"><span>' + esc(label) + '</span><small class="chip-count">' + n + '</small></button>';
  }).join('');
  sub.hidden = false;
}
function renderJobsFilters() {
  const root = $('specificationFilters'), group = $('specificationFilterGroup');
  if (!root || !group || !state.jobsPage) return;
  const page = state.jobsPage;
  const jobs = state.products.filter(item => item.listing_type === 'job');
  const empScope = jobs.filter(item => jobMatchesFilters(item, 'employment'));
  const empKeys = [...new Set(jobs.map(item => String(item.employment_type || '')).filter(Boolean))];
  const employment = empKeys.length ? '<div class="spec-filter-field job-filter"><b>ទម្រង់ការងារ</b><div class="tag-list">' + [['all', 'ទាំងអស់'], ...empKeys.map(k => [k, JOB_EMPLOYMENT_LABELS[k] || k])].map(([k, label]) => '<button type="button" class="tag-chip' + (page.employment === k ? ' is-active' : '') + '" data-jobs-employment="' + esc(k) + '">' + esc(label) + ' <small>' + (k === 'all' ? empScope.length : empScope.filter(i => i.employment_type === k).length) + '</small></button>').join('') + '</div></div>' : '';
  const salary = '<div class="spec-filter-field job-filter"><b>ប្រាក់ខែចាប់ពី ($)</b><div><input type="number" min="0" step="10" class="job-salary-input" data-jobs-salary placeholder="ឧ. 300" value="' + esc(page.salaryMin || '') + '"></div></div>';
  // Location: province then district dropdowns (stops at district).
  const valuesAt = i => {
    const level = JOB_LOCATION_LEVELS[i];
    return countValues(jobs.filter(item => jobMatchesFilters(item, level)).map(item => parseCambodiaLocation(item.location)[level]));
  };
  const province = locationFilterSelectsHtml({ provinces: valuesAt(0), districts: page.province ? valuesAt(1) : [], province: page.province, district: page.district, attr: 'data-jobs-loc-select' }).replace('spec-location-filter', 'spec-location-filter job-filter job-location-filter');
  root.innerHTML = province + employment + salary;
  group.hidden = false;
}
// Jobs show the poster's profile photo (falls back to the first letter of their name).
// Standard job row, used everywhere jobs are listed (home «ការងារថ្មីៗ», «ការងារផ្សេងទៀត»):
// title + salary, one-line summary, place, then the poster's photo + name.
// Standard job card everywhere (home, similar jobs, category page).
function jobStdRowHtml(job, dataAttr = '') { return jobCardHtml(job, dataAttr); }
// Standard job card: title → summary (1 line) → salary · place → poster photo + name.
// Fresh posts: "5 នាទីមុន / 3 ម៉ោងមុន / 2 ថ្ងៃមុន"; a week or older: day.month.year (12.10.26).
function jobPostedLabel(value) {
  const t = new Date(value).getTime();
  if (!Number.isFinite(t)) return '';
  if (Date.now() - t < 7 * 86400000) return timeAgoKm(value);
  const d = new Date(t), two = n => String(n).padStart(2, '0');
  return two(d.getDate()) + '.' + two(d.getMonth() + 1) + '.' + two(d.getFullYear() % 100); // 12.10.26
}
function jobCardHtml(job, dataAttr = '') {
  dataAttr = typeof dataAttr === 'string' ? dataAttr : '';
  const posterName = job.poster?.display_name || job.company_name || 'អ្នកប្រើប្រាស់';
  const avatar = job.poster?.avatar_url
    ? '<img src="' + esc(job.poster.avatar_url) + '" alt="" loading="lazy">'
    : esc(Array.from(posterName)[0] || '7');
  const summary = String(job.short_description || job.description || '').split(/\n/).map(line => line.trim()).filter(Boolean).join(' ');
  const place = cardLocation(job.location) || '';
  const posted = job.created_at ? jobPostedLabel(job.created_at) : '';
  const views = job.view_count != null
    ? '<span class="jcb-views" title="អ្នកចូលមើល">' + ic('eye', 12) + '<span>' + Number(job.view_count || 0).toLocaleString('en-US') + ' views</span></span>'
    : '';
  const meta = [posted ? '<span class="jcb-posted">' + esc(posted) + '</span>' : '', views].filter(Boolean).join('<span class="jcb-meta-dot">·</span>');
  const photo = job.image_url || (Array.isArray(job.image_urls) ? job.image_urls[0] : '') || '';
  const tag = JOB_EMPLOYMENT_LABELS[job.employment_type] || '';
  const thumb = '<span class="jcb-thumb' + (photo ? '' : ' is-letter') + '">' + (photo ? '<img src="' + esc(photo) + '" alt="" loading="lazy" decoding="async">' : ic('briefcase', 30)) + '</span>';
  return '<button type="button" class="job-card-b has-thumb" ' + (dataAttr || 'data-action="view-listing" data-id="' + esc(job.id) + '" data-type="job"') + '>'
    + thumb + '<span class="jcb-body">'
    + '<b class="jcb-title jcb-t2" data-user-content>' + esc(job.title || 'ការងារ') + '</b>'
    + '<span class="jcb-line">' + ic('clock', 12) + '<span>' + esc([posted, place].filter(Boolean).join(' · ')) + '</span></span>'
    + ([tag, jobExperienceLabel(job)].filter(Boolean).length ? '<span class="jcb-line jcb-sub">' + esc([tag, jobExperienceLabel(job)].filter(Boolean).join(' · ')) + '</span>' : '')
    + '<span class="jcb-sal jcb-sal2">' + esc(jobSalaryLabel(job)) + '</span>'
    + '</span>'
    + '<span class="jcb-classic">'
    + '<span class="jcb-head"><span class="jcb-av">' + avatar + '</span>'
    + '<span class="jcb-title-wrap"><b class="jcb-title" data-user-content>' + esc(job.title || 'ការងារ') + '</b>'
    + '<span class="jcb-byline"><span class="jcb-name" data-user-content>' + esc(posterName) + '</span>'
    + (meta ? '<span class="jcb-meta-dot">·</span><span class="jcb-stats">' + meta + '</span>' : '') + '</span></span>'
    + '<span class="jcb-open" aria-hidden="true">' + ic('chevronRight', 16) + '</span></span>'
    + (summary ? '<span class="jcb-sum" data-user-content>' + esc(summary) + '</span>' : '')
    + '<span class="jcb-foot"><span class="jcb-sal">' + esc(jobSalaryLabel(job)) + '</span>'
    + (Number(job.vacancies) > 0 ? '<span class="jcb-fact" title="ចំនួនបុគ្គលិក"><span>រើស ' + Number(job.vacancies) + ' នាក់</span></span>' : '')
    + (place ? '<span class="jcb-place">' + ic('pin', 12) + '<span>' + esc(place) + '</span></span>' : '') + '</span>'
    + '</span></button>';
}
// "បទពិសោធន៍ 2 ឆ្នាំ" for job rows (no company name, like Khmer24).
function jobExperienceLabel(job) {
  const raw = String(job?.experience ?? '').trim();
  if (!raw || /^(none|entry|0)$/i.test(raw) || raw === 'មិនទាមទារ') return '';
  return 'បទពិសោធន៍ ' + (/^\d+$/.test(raw) ? raw + ' ឆ្នាំ' : raw);
}
function jobPosterAvatarHtml(job, cls = 'job-avatar') {
  const name = job.poster?.display_name || job.company_name || 'អ្នកប្រើប្រាស់';
  const url = job.poster?.avatar_url || '';
  return '<span class="' + cls + '">' + (url ? '<img src="' + esc(url) + '" alt="' + esc(name) + '" loading="lazy">' : '<b>' + esc(Array.from(name)[0] || '7') + '</b>') + '</span>';
}
function jobListRowHtml(job) {
  // Compact card: poster's profile photo, title, salary, caption, then company / location / time.
  const caption = String(job.short_description || job.description || '').split(/\n/).map(line => line.trim()).find(Boolean) || '';
  const who = job.company_name || job.poster?.display_name || '';
  const tag = JOB_EMPLOYMENT_LABELS[job.employment_type] || (job.category ? jobCategoryLabel(job.category) : '');
  const saved = isItemSaved('job', job.id);
  return '<article class="job-list-row">' +
    '<button type="button" class="job-list-open" data-action="view-listing" data-id="' + esc(job.id) + '" data-type="job" aria-label="មើល ' + esc(job.title || 'ការងារ') + '"></button>' +
    '<div class="job-list-head">' + jobPosterAvatarHtml(job, 'job-avatar job-list-avatar') +
      '<div class="job-list-title"><h3>' + esc(job.title || 'ការងារ') + '</h3>' + (who ? '<small>' + esc(who) + '</small>' : '') + '</div>' +
      '<button type="button" class="job-list-save' + (saved ? ' is-saved' : '') + '" data-action="save-listing" data-save-type="job" data-save-id="' + esc(job.id) + '" aria-pressed="' + saved + '" aria-label="' + (saved ? 'បានរក្សាទុក' : 'រក្សាទុក') + '">' + ic('heart', 17) + '</button></div>' +
    '<strong class="job-list-salary">' + esc(jobSalaryLabel(job)) + '</strong>' +
    '<p class="job-list-caption">' + esc(caption) + '</p>' +
    '<p class="job-list-meta">' + (tag ? '<span class="job-list-tag">' + esc(tag) + '</span>' : '') + '<span>' + ic('pin', 12) + ' ' + esc(cardLocation(job.location) || 'កម្ពុជា') + '</span>' + (job.created_at ? '<span class="job-list-time">' + timeAgoKm(job.created_at) + '</span>' : '') + '</p>' +
  '</article>';
}

function renderCategoryPage(category) {
 const root=$('marketplaceCategoryPage');
 if(!root) return;
 const meta=MARKETPLACE_TAXONOMY[category];
 const selected=resolveMarketplaceSubcategory(category,state.activeSubcategory);
 if(!meta || !selected){ renderCategoryNotFound(category,state.activeSubcategory); return; }
 root.hidden=false;
 root.querySelector('.category-page-breadcrumb')?.removeAttribute('hidden');
 $('view-category')?.classList.toggle('is-subcategory-page',selected.value!=='all');
 
 const error=$('categoryNotFound'); if(error) error.hidden=true;
 
 const crumbCategory=$('categoryPageBreadcrumb');
 crumbCategory.textContent=meta.label_km || meta.title; crumbCategory.dataset.category=category;
 crumbCategory.setAttribute('aria-current',selected.value==='all'?'page':'false');
 const crumbSub=$('categoryPageBreadcrumbSub');
 if(crumbSub){ crumbSub.textContent=selected.value==='all'?'':selected.label; crumbSub.hidden=selected.value==='all'; crumbSub.dataset.category=category; crumbSub.dataset.categorySub=selected.value; crumbSub.setAttribute('aria-current',selected.value!=='all'?'page':'false'); }
 const crumbSeparator=$('categoryPageBreadcrumbSeparator'); if(crumbSeparator) crumbSeparator.hidden=selected.value==='all';
 
 const tiles=$('categorySubcategoryTiles');
 if(tiles){ tiles.setAttribute('aria-label','ប្រភេទមេ'); tiles.innerHTML=mainCategoryChipsHtml(category); tiles.hidden=false; }
 const subFilter=$('categorySubFilter');
 if(subFilter){
   const items=[{value:'all',label:'ទាំងអស់'},...getMarketplaceSubcategories(category)];
   subFilter.innerHTML='<h3>ប្រភេទរង</h3>'+items.map(item=>'<button type="button" class="store-filter-link category-sub-link'+(item.value===selected.value?' active':'')+'" data-category="'+esc(category)+'" data-category-sub="'+esc(item.value)+'" aria-pressed="'+(item.value===selected.value)+'"><span>'+esc(item.label)+'</span><small class="chip-count" data-chip-count="'+esc(item.value)+'"></small></button>').join('');
   subFilter.hidden=false;
 }
 const pageIcon=$('categoryPageIcon'); if(pageIcon) pageIcon.innerHTML=meta.icon||'';
 const pageDescription=$('categoryPageDescription'); if(pageDescription){ pageDescription.dataset.base=String(meta.description||''); pageDescription.textContent=pageDescription.dataset.base; }
 const resultsBar=$('categoryResultsBar'); if(resultsBar) resultsBar.hidden=false;
 const resultsTitle=$('categoryResultsTitle'); if(resultsTitle) resultsTitle.textContent=selected.value==='all'?(meta.label_km||meta.title):selected.label;
 const sortSelect=$('categorySortSelect'); if(sortSelect) sortSelect.value=state.marketplaceSort||'newest';
 updateMarketplaceCategoryHeading();
 document.querySelectorAll('[data-category]').forEach(button=>{
   const sameCategory=button.dataset.category===category;
   const isSub=button.hasAttribute('data-category-sub');
   const isSelected=isSub ? (sameCategory && button.dataset.categorySub===selected.value) : sameCategory;
   button.classList.toggle('active',isSelected);
   const checkbox=button.classList.contains('category-checkbox-option') ? document.getElementById('category-'+button.dataset.category+'-'+button.dataset.categorySub) : null;
   if(checkbox) checkbox.checked=isSelected;
 });
 document.querySelectorAll('[data-property-type]').forEach(button=>button.classList.toggle('active',button.dataset.propertyType===(category==='property'?state.activeSubcategory:'all')));
 renderMarketplaceSubcategoryFilters();
}
function openCategoryPage(category, subcategory='all', options={}) {
 if(category==='jobs') return openJobsPage(subcategory, options);
 const selected=resolveMarketplaceSubcategory(category,subcategory);
 if(!MARKETPLACE_TAXONOMY[category] || !selected){ renderCategoryNotFound(category,subcategory); return; }
 state.jobsPage=null; $('view-category')?.classList.remove('is-jobs-page'); const crumbReset=$('categoryPageBreadcrumb'); if(crumbReset) delete crumbReset.dataset.jobsCrumb;
 state.categoryUnsortedOnly=false; state.activeSpecFilters={}; state.activeDetailType='all'; state.specPriceMin=''; state.specPriceMax=''; state.activeLocation=''; state.activeLocationDistrict=''; state.categoryVisibleCount=CATEGORY_PAGE_SIZE;
 state.activeCategory=category; state.activeSubcategory=selected.value;
  state.activeCondition='all'; state.activeListingType=category==='property'?'real_estate':'product'; state.searchTerm='';
 if($('searchInput')) $('searchInput').value=''; if($('searchCategory')) $('searchCategory').value=category; syncSearchCategoryPicker();
 const root=$('marketplaceCategoryPage'); const mount=$('categoryViewMount');
 const layout=document.querySelector('#view-home > .home-layout-shell') || mount?.querySelector('.home-layout-shell');
 if(root && layout && mount){ mount.append(root,layout); root.hidden=false; layout.hidden=false; }
 renderCategoryPage(category);
 void showView('category',{fromHistory:true,preserveScroll:options.preserveScroll===true});
 const canonicalRoute=categoryRoute(category,selected.value);
 if(!options.fromHistory) window.location.hash=canonicalRoute;
 else if(String(window.location.hash||'').replace(/^#/,'')!==canonicalRoute) history.replaceState(null,'','#'+canonicalRoute);
 void loadProducts();
}
function leaveCategoryPage(options={}) {
 if(!options.fromHistory) window.location.hash='home';
 void showView('home',{fromHistory:true,preserveScroll:options.preserveScroll===true});
}
function updateMarketplaceCategoryHeading() {
  const titles = {
    all: 'ប្រភេទទាំងអស់',
    product: 'ប្រភេទផលិតផល',
    job: 'ប្រភេទការងារ',
    real_estate: 'ប្រភេទអចលនទ្រព្យ'
  };
  const heading = $('marketplaceCategoryHeading');
  if (heading) heading.textContent = titles[state.activeListingType] || titles.all;
  document.querySelectorAll('[data-marketplace-category-group]').forEach((group) => {
    group.hidden = state.activeListingType === 'all' || group.dataset.marketplaceCategoryGroup !== state.activeListingType;
  });
}

function setCategory(category) {
  state.activeSpecFilters = {};
  state.activeSubcategory = 'all';
  state.activeDetailType = 'all';
  state.specPriceMin = '';
  state.specPriceMax = '';
  state.activeCategory = category;
  if (category !== 'all') state.activeListingType = 'product';
  document.querySelector('.home-top-sections')?.classList.remove('is-category-hidden');
  document.querySelector('.home-layout-shell')?.classList.remove('is-category-results');
  $('marketplaceCategoryPage')?.setAttribute('hidden','');
  updateMarketplaceCategoryHeading();
  $('searchCategory').value = category;
  syncSearchCategoryPicker();
  document.querySelectorAll('[data-category]').forEach((b) => b.classList.toggle('active', b.dataset.category === category));
  document.querySelectorAll('[data-listing-type]').forEach((b) => b.classList.toggle('active', b.dataset.listingType === state.activeListingType));
  void loadProducts();
}

function setListingType(type) {
  state.activeSpecFilters = {};
  state.activeSubcategory = 'all';
  state.activeDetailType = 'all';
  state.specPriceMin = '';
  state.specPriceMax = '';
  state.activeListingType = ['all','product','job','real_estate'].includes(type) ? type : 'all';
  state.activeCategory = 'all';
  updateMarketplaceCategoryHeading();
  $('searchCategory').value = 'all';
  syncSearchCategoryPicker();
  document.querySelectorAll('[data-category]').forEach((b) => b.classList.toggle('active', b.dataset.category === 'all'));
  document.querySelectorAll('[data-listing-type]').forEach((b) => b.classList.toggle('active', b.dataset.listingType === state.activeListingType));
  document.querySelectorAll('[data-property-type]').forEach((b) => b.classList.toggle('active', b.dataset.propertyType === state.activeSubcategory));
  void loadProducts();
}

function setPropertyType(type) {
  const selected=resolveMarketplaceSubcategory('property',type);
  if(!selected) return;
  state.activeSubcategory=selected.value;
  document.querySelectorAll('[data-property-type]').forEach((b) => b.classList.toggle('active', b.dataset.propertyType === state.activeSubcategory));
  if (document.querySelector('.view.active')?.id === 'view-category' && state.activeCategory === 'property') {
    window.location.hash=categoryRoute('property',state.activeSubcategory);
    renderCategoryPage('property');
  }
  void loadProducts();
}

// Stock is an availability flag: a product stays in stock until the seller marks it out of stock.
function isInStock(value, quantity = null) {
  const flag = value === undefined || value === null || value === '' ? true : Number(value) > 0;
  if (!flag) return false;
  return quantity === undefined || quantity === null || quantity === '' || Number(quantity) > 0;
}
// Optional counted stock: empty = unlimited.
function stockQuantityOf(item) {
  const q = item?.stock_quantity;
  return q === undefined || q === null || q === '' ? null : Number(q);
}
function stockQuantityInputMarkup(attrs, value) {
  const v = value === undefined || value === null || value === '' ? '' : String(Number(value));
  return '<input ' + attrs + ' type="number" min="0" step="1" inputmode="numeric" placeholder="មិនកំណត់" value="' + v + '">';
}
// Form value -> API value ('' means unlimited).
function stockQuantityPayload(value) {
  const v = String(value ?? '').trim();
  return v === '' ? null : Math.max(0, Math.floor(Number(v)) || 0);
}
function stockSelectMarkup(attrs, value) {
  const inStock = isInStock(value);
  return '<select ' + attrs + '><option value="1"' + (inStock ? ' selected' : '') + '>មានស្តុក</option><option value="0"' + (inStock ? '' : ' selected') + '>អស់ស្តុក</option></select>';
}

// Buyer reviews: rating summary with bars, buyers' photos, filter, review cards with photos.
function reviewStars(value, size = 14) {
  const n = Math.max(0, Math.min(5, Math.round(Number(value) || 0)));
  return '<span class="rv-stars" aria-label="' + n + ' ក្នុង 5 ផ្កាយ" style="--rv-star:' + size + 'px">' + '★'.repeat(n) + '<span class="rv-stars-off">' + '★'.repeat(5 - n) + '</span></span>';
}
function renderProductReviewsSection(v, formHtml) {
  const reviews = Array.isArray(v.reviews) ? v.reviews : [];
  const total = Number(v.review_count || reviews.length || 0);
  const average = Number(v.rating || 0);
  const dist = Array.isArray(v.distribution) && v.distribution.length === 5 ? v.distribution : [1,2,3,4,5].map(n => reviews.filter(r => Number(r.rating) === n).length);
  const photos = reviews.flatMap(r => (r.images || []).map(url => ({ url, review: r })));
  const filter = state.reviewFilter || 'all';
  const shown = reviews.filter(r => filter === 'all' || (filter === 'photos' ? (r.images || []).length : Number(r.rating) === Number(filter)));
  const bars = [5,4,3,2,1].map(n => {
    const count = Number(dist[n - 1] || 0);
    const pct = total ? Math.round(count / total * 100) : 0;
    return '<button type="button" class="rv-bar' + (String(filter) === String(n) ? ' active' : '') + '" data-review-filter="' + n + '"><span>' + n + ' ★</span><i><b style="width:' + pct + '%"></b></i><small>' + count + '</small></button>';
  }).join('');
  const chips = [['all', 'ទាំងអស់', total], ['photos', 'មានរូបភាព', reviews.filter(r => (r.images || []).length).length]]
    .map(([key, label, count]) => '<button type="button" class="rv-chip' + (filter === key ? ' active' : '') + '" data-review-filter="' + key + '">' + (key === 'photos' ? ic('camera', 14) : '') + '<span>' + label + '</span><small>' + count + '</small></button>').join('');
  const card = r => {
    const name = String(r.buyer_name || 'អ្នកទិញ');
    const date = r.created_at ? new Date(r.created_at).toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
    const imgs = (r.images || []).map((url, index) => '<button type="button" class="rv-photo" data-review-photo="' + esc(url) + '" data-review-id="' + esc(r.id || '') + '" data-photo-index="' + index + '"><img src="' + esc(url) + '" alt="រូបពីអ្នកទិញ" loading="lazy"></button>').join('');
    return '<article class="rv-card"><div class="rv-card-head"><span class="rv-avatar">' + esc(Array.from(name)[0] || 'អ') + '</span><div><b>' + esc(name) + '</b><div class="rv-card-meta">' + reviewStars(r.rating, 13) + (date ? '<time>' + esc(date) + '</time>' : '') + '<span class="rv-verified">' + ic('checkcircle', 12) + ' បានទិញ</span></div></div></div>' +
      (r.comment ? '<p class="rv-text">' + esc(r.comment) + '</p>' : '') + (imgs ? '<div class="rv-photos">' + imgs + '</div>' : '') + '</article>';
  };
  const list = shown.length ? shown.map(card).join('') : '<div class="rv-empty">' + ic('star', 26) + '<b>' + (total ? 'មិនមានការវាយតម្លៃតាមតម្រងនេះទេ' : 'មិនទាន់មានការវាយតម្លៃ') + '</b><p>' + (total ? 'សាកជ្រើសតម្រងផ្សេង។' : 'អ្នកទិញដំបូងគេ អាចចែករំលែកបទពិសោធន៍ និងរូបភាពនៅទីនេះ។') + '</p></div>';
  return '<section class="product-reviews rv-section" id="productReviews">' +
    '<div class="rv-head"><h2>ការវាយតម្លៃពីអ្នកទិញ</h2><span>' + total + ' ការវាយតម្លៃ</span></div>' +
    '<div class="rv-layout"><aside class="rv-summary"><div class="rv-score"><strong' + (average ? '' : ' class="is-empty"') + '>' + (average ? average.toFixed(1) : '0.0') + '</strong><div>' + reviewStars(average, 18) + '<small>ផ្អែកលើ ' + total + ' នាក់</small></div></div><div class="rv-bars">' + bars + '</div>' + formHtml + '</aside>' +
    '<div class="rv-main">' +
      (photos.length ? '<div class="rv-gallery"><b>រូបពីអ្នកទិញ <small>' + photos.length + '</small></b><div class="rv-gallery-strip">' + photos.slice(0, 12).map((p, index) => '<button type="button" class="rv-photo" data-review-photo="' + esc(p.url) + '" data-review-id="' + esc(p.review.id || '') + '" data-photo-index="' + (p.review.images || []).indexOf(p.url) + '"><img src="' + esc(p.url) + '" alt="" loading="lazy"></button>').join('') + '</div></div>' : '') +
      (total ? '<div class="rv-chips">' + chips + '</div>' : '') +
      '<div class="rv-list">' + list + '</div>' +
    '</div></div></section>';
}
// One image-zoom controller shared by product, job, property and review photo viewers.
function createDetailImageZoomController(viewer, onChange = () => {}) {
  let image = null, zoom = 1, panX = 0, panY = 0, drag = null;
  let pinchDistance = 0, pinchZoom = 1;
  const apply = () => {
    if (!image) return;
    image.style.transform = `translate3d(${panX}px, ${panY}px, 0) scale(${zoom})`;
    image.style.cursor = zoom > 1 ? (drag ? 'grabbing' : 'grab') : 'zoom-in';
    viewer.querySelectorAll('[data-detail-zoom="reset"]').forEach(button => { button.disabled = zoom === 1; });
    onChange({ zoom, panX, panY });
  };
  const setZoom = (value, resetPan = false) => {
    zoom = Math.min(5, Math.max(1, Number(value) || 1));
    if (resetPan || zoom === 1) { panX = 0; panY = 0; }
    apply();
  };
  const reset = () => setZoom(1, true);
  viewer.addEventListener('wheel', event => {
    if (!image || event.target !== image) return;
    event.preventDefault();
    setZoom(zoom * (event.deltaY < 0 ? 1.15 : 1 / 1.15));
  }, { passive: false });
  viewer.addEventListener('click', event => {
    const control = event.target.closest('[data-detail-zoom]');
    if (!control || !viewer.contains(control)) return;
    event.preventDefault();
    event.stopPropagation();
    if (control.dataset.detailZoom === 'in') setZoom(zoom + 0.5);
    else if (control.dataset.detailZoom === 'out') setZoom(zoom - 0.5);
    else reset();
  });
  const setImage = nextImage => {
    image = nextImage || null;
    drag = null; pinchDistance = 0;
    reset();
    if (!image || image.dataset.detailZoomBound === 'true') return;
    image.dataset.detailZoomBound = 'true';
    image.style.touchAction = 'none';
    image.style.userSelect = 'none';
    image.draggable = false;
    image.addEventListener('pointerdown', event => {
      if (zoom <= 1 || event.pointerType === 'touch' || event.button !== 0) return;
      drag = { id: event.pointerId, x: event.clientX, y: event.clientY, panX, panY };
      try { image.setPointerCapture(event.pointerId); } catch {}
      event.preventDefault();
    });
    image.addEventListener('pointermove', event => {
      if (!drag || drag.id !== event.pointerId) return;
      panX = drag.panX + event.clientX - drag.x;
      panY = drag.panY + event.clientY - drag.y;
      apply();
    });
    ['pointerup', 'pointercancel', 'lostpointercapture'].forEach(name => image.addEventListener(name, event => {
      if (!drag || drag.id === event.pointerId) { drag = null; apply(); }
    }));
    image.addEventListener('dblclick', event => {
      event.preventDefault();
      setZoom(zoom > 1 ? 1 : 2, true);
    });
    image.addEventListener('touchstart', event => {
      if (event.touches.length !== 2) return;
      const dx = event.touches[0].clientX - event.touches[1].clientX;
      const dy = event.touches[0].clientY - event.touches[1].clientY;
      pinchDistance = Math.hypot(dx, dy);
      pinchZoom = zoom;
      event.preventDefault();
    }, { passive: false });
    image.addEventListener('touchmove', event => {
      if (event.touches.length !== 2 || !pinchDistance) return;
      const dx = event.touches[0].clientX - event.touches[1].clientX;
      const dy = event.touches[0].clientY - event.touches[1].clientY;
      setZoom(pinchZoom * Math.hypot(dx, dy) / pinchDistance);
      event.preventDefault();
    }, { passive: false });
    ['touchend', 'touchcancel'].forEach(name => image.addEventListener(name, () => { pinchDistance = 0; }));
  };
  return { setImage, reset, setZoom, zoomIn: () => setZoom(zoom + 0.5), zoomOut: () => setZoom(zoom - 0.5) };
}

function openReviewPhotoViewer(urls, index = 0) {
  // Full-screen photo viewer like a phone gallery: black background, the photo as wide as the
  // screen, ← and "1 / 4" on top, swipe sideways between photos, pinch or double-tap to zoom.
  const list = (urls || []).filter(Boolean);
  if (!list.length) return;
  let current = Math.max(0, Math.min(list.length - 1, index));
  document.getElementById('reviewPhotoViewer')?.remove();
  const box = document.createElement('div');
  box.id = 'reviewPhotoViewer';
  box.className = 'pv-viewer';
  box.setAttribute('role', 'dialog');
  box.setAttribute('aria-modal', 'true');
  box.setAttribute('aria-label', 'មើលរូបភាព');
  box.innerHTML = `<div class="pv-top"><button type="button" class="pv-btn" data-pv-close aria-label="បិទ">${ic('chevronLeft', 26)}</button><span class="pv-count">${list.length > 1 ? `${current + 1} / ${list.length}` : ''}</span><span class="pv-top-gap"></span></div>
    <div class="pv-track">${list.map((url, i) => `<div class="pv-slide" data-pv-slide="${i}"><img src="${esc(url)}" alt="រូបភាព ${i + 1}" draggable="false" ${Math.abs(i - current) > 1 ? 'loading="lazy"' : ''}></div>`).join('')}</div>
    ${list.length > 1 ? `<button type="button" class="pv-btn pv-nav pv-prev" data-pv-step="-1" aria-label="រូបមុន">${ic('chevronLeft', 24)}</button><button type="button" class="pv-btn pv-nav pv-next" data-pv-step="1" aria-label="រូបបន្ទាប់">${ic('chevronRight', 24)}</button>` : ''}`;
  const track = box.querySelector('.pv-track');
  const count = box.querySelector('.pv-count');
  const slides = Array.from(box.querySelectorAll('.pv-slide'));
  let zoom = { scale: 1, x: 0, y: 0 };
  const img = () => slides[current]?.querySelector('img');
  const applyZoom = (animate = false) => {
    const el = img(); if (!el) return;
    el.style.transition = animate ? 'transform .22s ease' : 'none';
    el.style.transform = zoom.scale > 1 ? `translate3d(${zoom.x}px,${zoom.y}px,0) scale(${zoom.scale})` : '';
    box.classList.toggle('is-zoomed', zoom.scale > 1);
  };
  const resetZoom = (animate = true) => { zoom = { scale: 1, x: 0, y: 0 }; applyZoom(animate); };
  const clampPan = () => {
    const el = img(); if (!el) return;
    const maxX = Math.max(0, (el.clientWidth * zoom.scale - box.clientWidth) / 2), maxY = Math.max(0, (el.clientHeight * zoom.scale - box.clientHeight) / 2);
    zoom.x = Math.max(-maxX, Math.min(maxX, zoom.x)); zoom.y = Math.max(-maxY, Math.min(maxY, zoom.y));
  };
  const goTo = (i, smooth = true) => {
    const next = (i + list.length) % list.length;
    if (next !== current) resetZoom(false);
    current = next;
    track.scrollTo({ left: current * track.clientWidth, behavior: smooth ? 'smooth' : 'instant' });
    if (count && list.length > 1) count.textContent = `${current + 1} / ${list.length}`;
  };
  track.addEventListener('scroll', () => {
    const i = Math.round(track.scrollLeft / Math.max(1, track.clientWidth));
    if (i !== current && i >= 0 && i < list.length) { resetZoom(false); current = i; if (count && list.length > 1) count.textContent = `${current + 1} / ${list.length}`; }
  }, { passive: true });
  // Double-tap / double-click: zoom in on that spot, again to zoom out.
  let lastTap = 0;
  const toggleZoomAt = (clientX, clientY) => {
    if (zoom.scale > 1) { resetZoom(); return; }
    const rect = box.getBoundingClientRect();
    zoom.scale = 2.5;
    zoom.x = (rect.width / 2 - (clientX - rect.left)) * (zoom.scale - 1);
    zoom.y = (rect.height / 2 - (clientY - rect.top)) * (zoom.scale - 1);
    clampPan(); applyZoom(true);
  };
  track.addEventListener('dblclick', event => { event.preventDefault(); toggleZoomAt(event.clientX, event.clientY); });
  // Pinch to zoom and drag to move while zoomed (touch).
  let pinch = null, pan = null;
  const dist = t => Math.hypot(t[0].clientX - t[1].clientX, t[0].clientY - t[1].clientY);
  track.addEventListener('touchstart', event => {
    if (event.touches.length === 2) { pinch = { d: dist(event.touches), scale: zoom.scale }; pan = null; }
    else if (event.touches.length === 1) {
      const now = Date.now();
      if (now - lastTap < 280) { toggleZoomAt(event.touches[0].clientX, event.touches[0].clientY); lastTap = 0; event.preventDefault(); return; }
      lastTap = now;
      if (zoom.scale > 1) pan = { x: event.touches[0].clientX - zoom.x, y: event.touches[0].clientY - zoom.y };
    }
  }, { passive: false });
  track.addEventListener('touchmove', event => {
    if (pinch && event.touches.length === 2) {
      event.preventDefault();
      zoom.scale = Math.max(1, Math.min(4, pinch.scale * dist(event.touches) / pinch.d));
      clampPan(); applyZoom();
    } else if (pan && zoom.scale > 1 && event.touches.length === 1) {
      event.preventDefault();
      zoom.x = event.touches[0].clientX - pan.x; zoom.y = event.touches[0].clientY - pan.y;
      clampPan(); applyZoom();
    }
  }, { passive: false });
  track.addEventListener('touchend', event => {
    if (event.touches.length < 2) pinch = null;
    if (!event.touches.length) { pan = null; if (zoom.scale < 1.05) resetZoom(); }
  });
  // PC: mouse wheel zooms, drag moves while zoomed.
  track.addEventListener('wheel', event => {
    if (!event.ctrlKey && Math.abs(event.deltaY) < Math.abs(event.deltaX)) return;
    event.preventDefault();
    zoom.scale = Math.max(1, Math.min(4, zoom.scale * (event.deltaY < 0 ? 1.15 : 0.87)));
    if (zoom.scale === 1) zoom.x = zoom.y = 0;
    clampPan(); applyZoom(true);
  }, { passive: false });
  let mouse = null;
  track.addEventListener('mousedown', event => { if (zoom.scale > 1) { mouse = { x: event.clientX - zoom.x, y: event.clientY - zoom.y }; event.preventDefault(); } });
  window.addEventListener('mousemove', event => { if (!mouse) return; zoom.x = event.clientX - mouse.x; zoom.y = event.clientY - mouse.y; clampPan(); applyZoom(); });
  window.addEventListener('mouseup', () => { mouse = null; });
  const close = () => { box.classList.remove('open'); setTimeout(() => { box.remove(); syncBodyScrollLock(); }, 180); document.removeEventListener('keydown', onKey); };
  const onKey = e => {
    if (e.target.closest?.('input, textarea, select, [contenteditable="true"]')) return;
    if (e.key === 'Escape') { close(); return; }
    if (e.key === 'ArrowRight' && list.length > 1) { e.preventDefault(); goTo(current + 1); }
    if (e.key === 'ArrowLeft' && list.length > 1) { e.preventDefault(); goTo(current - 1); }
  };
  box.addEventListener('click', e => {
    if (e.target.closest('[data-pv-close]')) { close(); return; }
    const step = e.target.closest('[data-pv-step]');
    if (step) goTo(current + Number(step.dataset.pvStep));
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(box);
  syncBodyScrollLock();
  requestAnimationFrame(() => { goTo(current, false); box.classList.add('open'); });
}

// Product tags: suggestions per category (Khmer is stored; translations live in MARKETPLACE_UI_MESSAGES).
const PRODUCT_TAG_SUGGESTIONS = {
  _common: ['តម្លៃសមរម្យ', 'ថ្មីក្នុងប្រអប់', 'មានធានា', 'ដឹកជញ្ជូនដល់ផ្ទះ'],
  computers: ['សម្រាប់សិស្ស', 'ការិយាល័យ', 'Gaming', 'Design & Editing', 'Coding', 'ស្រាល ងាយកាន់', 'ថ្មប្រើបានយូរ', 'Copilot+ PC', 'Touchscreen', '2-in-1'],
  computer_accessories: ['Wireless', 'Gaming', 'ការិយាល័យ', 'USB-C', 'RGB', 'សម្រាប់ Laptop'],
  phones: ['កាមេរ៉ាល្អ', 'ថ្មប្រើបានយូរ', 'Gaming', 'សម្រាប់សិស្ស', '5G', 'ពីរស៊ីម'],
  vehicles: ['សន្សំប្រេង', 'ក្រដាសពន្ធគ្រប់', 'សម្រាប់គ្រួសារ', 'សម្រាប់សិស្ស', 'EV / Hybrid'],
  fashion: ['បុរស', 'នារី', 'កុមារ', 'ទៅធ្វើការ', 'កីឡា'],
  furniture: ['បន្ទប់គេង', 'បន្ទប់ទទួលភ្ញៀវ', 'ការិយាល័យ', 'ផ្ទះបាយ', 'កន្លែងតូច'],
  property: ['ជិតសាលារៀន', 'ជិតផ្សារ', 'មានចំណត']
};
const PRODUCT_TAG_LIMIT = 10;
function productTagSuggestions(category) {
  return [...new Set([...(PRODUCT_TAG_SUGGESTIONS[category] || []), ...PRODUCT_TAG_SUGGESTIONS._common])];
}
function productTagsOf(item) {
  return Array.isArray(item?.tags) ? item.tags.filter(Boolean) : [];
}
function cleanProductTag(value) {
  return String(value || '').replace(/[%_(),{}"\\#]/g, '').replace(/\s+/g, ' ').trim().slice(0, 30);
}
function renderProductTagPicker() {
  const chosenEl = $('productTagChosen'), suggestEl = $('productTagSuggest');
  if (!chosenEl || !suggestEl) return;
  const tags = state.productFormTags || [];
  const lower = new Set(tags.map(t => t.toLowerCase()));
  chosenEl.innerHTML = tags.map((tag, index) => '<span class="tag-chip is-chosen">' + esc(tag) + '<button type="button" data-tag-remove="' + index + '" aria-label="ដកស្លាកចេញ">' + ic('x', 12) + '</button></span>').join('');
  chosenEl.hidden = !tags.length;
  const full = tags.length >= PRODUCT_TAG_LIMIT;
  suggestEl.innerHTML = productTagSuggestions($('productCategory')?.value).filter(t => !lower.has(t.toLowerCase()))
    .map(tag => '<button type="button" class="tag-chip" data-tag-add="' + esc(tag) + '"' + (full ? ' disabled' : '') + '>+ ' + esc(tag) + '</button>').join('');
  const count = $('productTagCount'); if (count) count.textContent = tags.length + '/' + PRODUCT_TAG_LIMIT;
  const input = $('productTagInput'); if (input) input.disabled = full;
}
function addProductFormTag(value) {
  const tag = cleanProductTag(value);
  const tags = state.productFormTags || (state.productFormTags = []);
  if (!tag || tags.some(t => t.toLowerCase() === tag.toLowerCase())) return;
  if (tags.length >= PRODUCT_TAG_LIMIT) { toast('អាចដាក់ស្លាកបានអតិបរមា ១០។', 'warning'); return; }
  tags.push(tag);
  renderProductTagPicker();
  if ($('productForm')) schedulePostingDraftSave($('productForm'), 'product');
}

function renderProductDetailMarkup(root, markup, options = {}) {
  if (!root) return;
  const isHydration = options.isBackgroundHydration === true;
  const previousImage = isHydration ? root.querySelector('#productMainImage, .product-listing-main-image') : null;
  const previousSrc = previousImage?.getAttribute('src') || '';
  const scrollContainer = root;
  const previousScrollTop = isHydration ? scrollContainer.scrollTop : 0;
  const template = document.createElement('template');
  template.innerHTML = markup;
  if (previousImage && previousSrc) {
    const nextImage = template.content.querySelector('#productMainImage, .product-listing-main-image');
    const nextSrc = nextImage?.getAttribute('src') || '';
    let sameImage = nextSrc === previousSrc;
    if (!sameImage && nextSrc) {
      try { sameImage = new URL(nextSrc, document.baseURI).href === new URL(previousSrc, document.baseURI).href; } catch {}
    }
    if (nextImage && sameImage) nextImage.replaceWith(previousImage);
  }
  root.replaceChildren(template.content);
  if (isHydration) scrollContainer.scrollTop = previousScrollTop;
}

function renderProductDetailSkeleton(kind = 'product') {
  const root = $('productDetail');
  if (!root) return;
  const bar = (className = '') => `<div class="skeleton ${className}"></div>`;
  if (kind === 'job') {
    // Same blocks as a job page: header card + description on the left, salary card on the right.
    root.innerHTML = `
    <div class="product-detail-page job-detail-page job-detail-skeleton" aria-busy="true" aria-label="កំពុងផ្ទុកព័ត៌មានលម្អិត">
      <div class="job-body job-layout-a">
        <div class="job-main">
          <section class="job-card job-main-card">
            <div class="job-head-mini">${bar('sk-job-logo')}<div class="job-head-copy">${bar('sk-title')}${bar('sk-line short')}</div></div>
            <div class="sk-job-lines">${bar('sk-line')}${bar('sk-line')}${bar('sk-line short')}${bar('sk-line')}${bar('sk-line shorter')}</div>
          </section>
          <section class="job-card">${bar('sk-section-title')}<div class="sk-job-similar">${Array.from({ length: 2 }, () => `<div>${bar('sk-job-thumb')}<span>${bar('sk-line')}${bar('sk-line short')}</span></div>`).join('')}</div></section>
        </div>
        <aside class="job-side"><section class="job-card">${bar('sk-line shorter')}${bar('sk-price')}${bar('sk-action')}${bar('sk-line')}${bar('sk-line short')}</section></aside>
      </div>
    </div>`;
    return;
  }
  root.innerHTML = `
    <div class="product-detail-page product-detail-skeleton-page" aria-busy="true" aria-label="កំពុងផ្ទុកព័ត៌មានលម្អិត">
      <section class="product-hero-grid product-detail-skeleton-hero">
        <div class="product-detail-gallery product-detail-skeleton-gallery">
          <div class="product-gallery-thumbs product-detail-skeleton-thumbs">
            ${Array.from({ length: 4 }, () => bar('sk-thumb')).join('')}
          </div>
          <div class="product-gallery-stage skeleton sk-main-image"></div>
        </div>
        <div class="product-detail-info product-detail-skeleton-info">
          <div class="product-heading-block">
            ${bar('sk-title')}${bar('sk-title medium')}
            <div class="product-top-meta product-top-meta--under-title">${bar('sk-meta')} ${bar('sk-meta short')}</div>
            <div class="product-price-stock-row">${bar('sk-price')} ${bar('sk-stock')}</div>
            <div class="product-detail-skeleton-variant">${bar('sk-variant')}</div>
            ${bar('sk-summary')}${bar('sk-summary short')}
          </div>
          <div class="product-detail-skeleton-actions">${bar('sk-action')}${bar('sk-action secondary')}</div>
          <div class="product-detail-skeleton-seller">
            ${bar('sk-avatar')}
            <div class="sk-seller-copy">${bar('sk-line')}${bar('sk-line short')}</div>
            ${bar('sk-store-button')}
          </div>
          <section class="product-detail-skeleton-panel">
            ${bar('sk-section-title')}
            <div class="sk-spec-grid">${Array.from({ length: 6 }, () => `<div>${bar('sk-line short')}${bar('sk-line')}</div>`).join('')}</div>
          </section>
          <section class="product-detail-skeleton-panel">
            ${bar('sk-section-title')}${bar('sk-paragraph')}${bar('sk-paragraph')}${bar('sk-paragraph short')}
          </section>
        </div>
      </section>
      <section class="product-trust-reviews-grid product-detail-skeleton-lower">
        <div class="product-detail-skeleton-panel">
          ${bar('sk-section-title')}
          <div class="sk-review-layout">${bar('sk-rating')}${bar('sk-review-lines')}</div>
        </div>
        <div class="product-detail-skeleton-panel">
          ${bar('sk-section-title')}${bar('sk-paragraph')}${bar('sk-paragraph')}${bar('sk-paragraph')}
        </div>
      </section>
      <section class="product-detail-skeleton-related">
        ${bar('sk-section-title')}
        <div class="sk-related-grid">${Array.from({ length: 4 }, () => `<div>${bar('sk-related-image')}${bar('sk-line')}${bar('sk-line short')}</div>`).join('')}</div>
      </section>
    </div>`;
}

// Shared detail-page lifecycle: one route context and shell for every listing type.
const DETAIL_PAGE_TYPES = new Set(['product', 'job', 'real_estate']);
function createDetailPageContext(type, id, options = {}, cachedItem = null) {
  const listingId = String(id || '');
  if (!DETAIL_PAGE_TYPES.has(type) || !listingId) return null;
  setSelectedMarketplaceCard(type, listingId);
  const detailKey = type + ':' + listingId;
  const requestId = ++state.detailRequestId;
  const isCurrent = () => requestId === state.detailRequestId &&
    (options.routeSyncNavigationId == null || options.routeSyncNavigationId === state.routeSyncNavigationId) &&
    String(state.currentProduct?.id || '') === listingId &&
    state.currentProduct?.listing_type === type;
  state.detailHydratedKey = null;
  // Product, job and real-estate details all start from an empty shell: the skeleton is shown
  // until the real record arrives, so cached card data is never rendered as the detail page.
  state.currentProduct = { id: listingId, listing_type: type };
  state.currentMarketplaceListing = null;
  state.currentVendor = null;
  state.productGalleryIndex = 0;
  state.productGalleryVideoActive = false;
  // A detail route must never inherit variant selection from the previously opened product.
  state.currentVariantId = null;
  return { type, listingId, detailKey, requestId, options, cachedItem, isCurrent };
}


/* iPhone-style product detail transition. Source elements are captured before the
   route changes so the same card can be measured again when returning. */
const PHONE_DETAIL_SLIDE = true;
let productDetailTransition = null;
let productDetailTransitionTimer = null;

function captureProductDetailTransitionSource(sourceElement) {
  const card = sourceElement?.closest('.cd, .jobs-result-card, .job-card-b, .home-prop-row');
  const image = card?.querySelector('.cd-main, .jobs-result-image, .home-prop-img, .jcb-av') || card;
  const sourceView = card?.closest('.view') || sourceElement?.closest('.view');
  if (!card || !image || !sourceView || !sourceView.classList.contains('active')) return null;
  const rect = image.getBoundingClientRect();
  if (rect.width < 2 || rect.height < 2) return null;
  return {
    sourceElement: card,
    image,
    sourceView,
    sourceViewName: sourceView.id.replace(/^view-/, ''),
    scrollY: window.scrollY,
    rect: { left: rect.left, top: rect.top, width: rect.width, height: rect.height }
  };
}

function resetProductDetailTransitionView() {
  const view = $('view-product');
  if (!view) return;
  view.classList.remove(
    'is-product-transition-active',
    'is-product-transition-content-hidden',
    'is-product-transition-desktop-enter',
    'is-product-transition-done',
    'is-product-transition-exiting',
    'is-product-slide-enter'
  );
  ['width', 'height', 'overflow', 'position', 'z-index', 'transform-origin', 'transform', 'border-radius', 'transition']
    .forEach(property => view.style.removeProperty(property));
}

function clearProductDetailTransition() {
  if (productDetailTransitionTimer) clearTimeout(productDetailTransitionTimer);
  productDetailTransitionTimer = null;
  resetProductDetailTransitionView();
  const previousSourceView = productDetailTransition?.sourceView;
  previousSourceView?.classList.remove('is-product-transition-underlay', 'is-product-transition-returning', 'is-product-transition-settled');
  previousSourceView?.style.removeProperty('--product-transition-scroll-offset');
  productDetailTransition = null;
  document.body.classList.remove('product-transition-lock');
}

function finishProductDetailOpen() {
  const view = $('view-product');
  view?.classList.remove('is-product-transition-active', 'is-product-transition-content-hidden', 'is-product-transition-desktop-enter');
  view?.classList.add('is-product-transition-done');
  if (view) {
    ['width', 'height', 'overflow', 'position', 'z-index', 'transform-origin', 'transform', 'border-radius', 'transition']
      .forEach(property => view.style.removeProperty(property));
  }
  document.body.classList.remove('product-transition-lock');
  if (productDetailTransition?.canReturn) {
    productDetailTransition.sourceView.classList.add('is-product-transition-settled');
  }
  if (productDetailTransition?.sourceView?.id === 'view-product') productDetailTransition = null;
}

function startProductDetailTransition(source) {
  const view = $('view-product');
  if (!source || !view || window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.remove('product-transition-lock');
    return;
  }

  if (window.innerWidth > 860) {
    // Keep the original desktop behavior: only product cards use the subtle enter effect.
    if (source.sourceElement?.matches('.cd')) {
      view.classList.add('is-product-transition-desktop-enter');
      productDetailTransitionTimer = setTimeout(finishProductDetailOpen, 450);
    } else {
      document.body.classList.remove('product-transition-lock');
    }
    return;
  }

  // Phones: the page slides in from the right like an app (Khmer24-style) instead of
  // zooming out of the card. The zoom showed the photo, hid it, then showed it again.
  if (PHONE_DETAIL_SLIDE) {
    const under = source.sourceView && source.sourceView !== view ? source.sourceView : null;
    if (under) { under.style.setProperty('--product-transition-scroll-offset', '-' + source.scrollY + 'px'); under.classList.add('is-product-slide-under'); }
    view.classList.remove('is-product-slide-enter');
    void view.offsetWidth;
    view.classList.add('is-product-slide-enter');
    productDetailTransitionTimer = setTimeout(() => {
      under?.classList.remove('is-product-slide-under');
      under?.style.removeProperty('--product-transition-scroll-offset');
      view.classList.remove('is-product-slide-enter');
      document.body.classList.remove('product-transition-lock');
      productDetailTransitionTimer = null;
    }, 300);
    return;
  }

  const canReturn = source.sourceView?.id !== 'view-product' && source.sourceElement?.isConnected;
  productDetailTransition = { ...source, canReturn };
  if (canReturn) {
    source.sourceView.style.setProperty('--product-transition-scroll-offset', '-' + source.scrollY + 'px');
    source.sourceView.classList.add('is-product-transition-underlay');
  }

  view.style.width = '100vw';
  view.style.height = '100vh';
  view.style.overflow = 'hidden';
  view.style.position = 'relative';
  view.style.zIndex = '79';
  view.style.transformOrigin = '0 0';
  view.style.transition = 'none';
  view.classList.add('is-product-transition-active', 'is-product-transition-content-hidden');

  const target = view.getBoundingClientRect();
  const scaleX = source.rect.width / Math.max(1, target.width);
  const scaleY = source.rect.height / Math.max(1, target.height);
  view.style.transform = 'translate3d(' + (source.rect.left - target.left) + 'px,' +
    (source.rect.top - target.top) + 'px,0) scale(' + scaleX + ',' + scaleY + ')';
  view.style.borderRadius = '16px';
  void view.offsetWidth;

  const duration = '.5s';
  const timeout = 520;
  requestAnimationFrame(() => {
    view.style.transition = 'transform ' + duration + ' cubic-bezier(.32,.72,0,1), border-radius ' + duration + ' cubic-bezier(.32,.72,0,1)';
    view.style.transform = 'none';
    view.style.borderRadius = '0';
    view.classList.remove('is-product-transition-content-hidden');
  });
  productDetailTransitionTimer = setTimeout(finishProductDetailOpen, timeout);
}

function beginProductDetailBack(targetName, fromHistory = false) {
  const source = productDetailTransition;
  const view = $('view-product');
  if (!source?.canReturn || source.sourceViewName !== targetName ||
      !source.sourceElement?.isConnected || !view?.classList.contains('active') ||
      window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return false;

  const image = source.sourceElement.querySelector('.cd-main, .jobs-result-image, .home-prop-img, .jcb-av') || source.image;
  source.sourceView.style.removeProperty('--product-transition-scroll-offset');
  window.scrollTo({ top: source.scrollY, behavior: 'instant' });
  const measuredRect = image?.getBoundingClientRect();
  if (!measuredRect || measuredRect.width < 2 || measuredRect.height < 2) return false;
  const underlayScale = window.innerWidth <= 860 ? .94 : .98;
  const rect = {
    left: measuredRect.left - (measuredRect.width * (1 / underlayScale - 1) / 2),
    top: measuredRect.top,
    width: measuredRect.width / underlayScale,
    height: measuredRect.height / underlayScale
  };

  if (productDetailTransitionTimer) clearTimeout(productDetailTransitionTimer);
  document.body.classList.add('product-transition-lock');
  const isDesktop = window.innerWidth > 860;
  const detailRect = view.getBoundingClientRect();
  view.style.width = isDesktop ? detailRect.width + 'px' : '100vw';
  view.style.height = isDesktop ? detailRect.height + 'px' : '100vh';
  view.style.overflow = 'hidden';
  view.style.position = 'relative';
  view.style.zIndex = '79';
  view.style.transformOrigin = '0 0';
  view.style.transition = 'none';
  view.style.transform = 'none';
  view.style.borderRadius = '0';
  view.classList.add('is-product-transition-active', 'is-product-transition-exiting');
  source.sourceView.classList.remove('is-product-transition-settled');
  source.sourceView.classList.add('is-product-transition-returning');
  void view.offsetWidth;

  requestAnimationFrame(() => {
    const target = view.getBoundingClientRect();
    const scaleX = rect.width / Math.max(1, target.width);
    const scaleY = rect.height / Math.max(1, target.height);
    const duration = isDesktop ? '.45s' : '.5s';
    view.style.transition = 'transform ' + duration + ' cubic-bezier(.32,.72,0,1), border-radius ' + duration + ' cubic-bezier(.32,.72,0,1)';
    view.style.transform = 'translate3d(' + (rect.left - target.left) + 'px,' +
      (rect.top - target.top) + 'px,0) scale(' + scaleX + ',' + scaleY + ')';
    view.style.borderRadius = '16px';
  });

  productDetailTransitionTimer = setTimeout(() => {
    const destination = source.sourceView;
    resetProductDetailTransitionView();
    destination.classList.remove('is-product-transition-underlay', 'is-product-transition-returning', 'is-product-transition-settled');
    destination.style.removeProperty('--product-transition-scroll-offset');
    productDetailTransition = null;
    productDetailTransitionTimer = null;
    document.body.classList.remove('product-transition-lock');
    void showView(targetName, { fromHistory, preserveScroll: true });
  }, isDesktop ? 470 : 520);
  return true;
}

function bindProductDetailTransitionNavigation() {
  document.addEventListener('click', event => {
    if (document.body.classList.contains('product-transition-lock')) {
      event.preventDefault();
      event.stopImmediatePropagation();
      return;
    }
    const detailBack = event.target.closest('#view-product [data-view]');
    const returnView = productDetailTransition?.sourceViewName;
    if (detailBack && returnView && beginProductDetailBack(returnView, false)) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}

async function showDetailPageShell(context) {
  if (!context) return false;
  await showView('product', {
    preserveScroll: Boolean(context.options.preserveScroll),
    deferLoad: true
  });
  if (!context.isCurrent()) return false;
  renderProductDetailSkeleton(context.type === 'job' ? 'job' : 'product');
  if (context.options.transitionSource) {
    startProductDetailTransition(context.options.transitionSource);
  }
  return context.isCurrent();
}

function persistDetailPageRoute(context) {
  if (!context) return;
  try {
    sessionStorage.setItem('ecomstore.activeView', 'product');
    sessionStorage.setItem('ecomstore.currentProductId', context.listingId);
    if (context.type !== 'product') {
      sessionStorage.setItem('ecomstore.currentListingType', context.type);
      sessionStorage.setItem('ecomstore.currentListingId', context.listingId);
    } else {
      sessionStorage.removeItem('ecomstore.currentListingType');
      sessionStorage.removeItem('ecomstore.currentListingId');
    }
  } catch {}
}

async function openMarketplaceListing(type, id, options = {}) {
  if (document.body.classList.contains('product-transition-lock')) return false;
  // Opened from «similar» on a detail page (the detail view is already showing).
  const fromDetailPage = Boolean($('view-product')?.classList.contains('active')) && !options.fromHistory;
  if (!id || !['job', 'real_estate'].includes(type)) return false;
  const transitionSource = (options.fromHistory || options.routeSyncNavigationId != null)
    ? null : (options.transitionSource || captureProductDetailTransitionSource(options.sourceElement));
  clearProductDetailTransition();
  if (transitionSource && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('product-transition-lock');
  }
  const cachedItem = state.products.find(row => row.listing_type === type && String(row.id) === String(id))
    || state.jobs.find(row => row.listing_type === type && String(row.id) === String(id));
  const context = createDetailPageContext(type, id, { ...options, transitionSource }, cachedItem);
  if (!context) { clearProductDetailTransition(); return false; }
  const { listingId, detailKey, isCurrent } = context;

  const shellReady = await showDetailPageShell(context);
  recordRecentlyViewed(type, listingId);
  if (type === 'job') countJobView(listingId);
  if (!shellReady || !isCurrent()) {
    if (!isCurrent()) clearProductDetailTransition();
    return false;
  }
  persistDetailPageRoute(context);

  // Speed: the card already holds this listing (same rows as the list API), so show it at once and
  // refresh from the server in the background; only a deep link has to wait for the request.
  const showListing = item => {
    state.currentMarketplaceListing = item;
    state.currentProduct = item;
    state.detailHydratedKey = detailKey;
    renderProductDetail();
  };
  // "Similar" lists come from recentJobs / recentProperties; until the refresh lands, use what the page already has.
  const similarKey = type === 'job' ? 'recentJobs' : 'recentProperties';
  if (!(state[similarKey] || []).length) state[similarKey] = state.products.filter(row => row.listing_type === type);
  const similarCountAtFirstRender = (state[similarKey] || []).length;
  // Until the list arrives, the «similar» section shows placeholders (like products) instead of nothing.
  state.similarLoadingType = type;
  // Opened from «similar» on a detail page: show the loading placeholders first (like products),
  // then the listing - as soon as fresh data arrives, or after 450ms from what we already have.
  const holdUntil = fromDetailPage ? Date.now() + 450 : 0;
  let latestItem = null, holdTimer = 0;
  const present = item => {
    latestItem = item;
    const wait = holdUntil - Date.now();
    if (wait <= 0) { showListing(item); return; }
    if (!holdTimer) holdTimer = setTimeout(() => { if (isCurrent() && latestItem) showListing(latestItem); }, wait);
  };
  if (fromDetailPage) window.scrollTo({ top: 0, behavior: 'instant' });
  if (cachedItem) present({ ...cachedItem, listing_type: type });
  try {
    const result = await api('/api/marketplace/listings?limit=100&type=' + encodeURIComponent(type)).finally(() => { if (state.similarLoadingType === type) state.similarLoadingType = null; });
    if (!isCurrent()) return Boolean(cachedItem);
    if (type === 'job') state.recentJobs = result.data || [];
    if (type === 'real_estate') state.recentProperties = result.data || [];
    const freshItem = (result.data || []).find(row => String(row.id) === listingId);
    if (!freshItem && !cachedItem) throw new Error('មិនមានព័ត៌មានប្រកាសនេះទេ។');
    const merged = { ...(cachedItem || {}), ...(freshItem || {}), listing_type: type };
    if (!isCurrent()) return Boolean(cachedItem);
    if (!cachedItem || JSON.stringify(merged) !== JSON.stringify(state.currentProduct) || (result.data || []).length !== similarCountAtFirstRender || !similarCountAtFirstRender || holdTimer) present(merged);
    return true;
  } catch (error) {
    if (!isCurrent()) return false;
    if (!cachedItem) {
      clearProductDetailTransition();
      toast(error.message || 'មិនអាចបើកព័ត៌មានប្រកាសបានទេ។', 'error');
      void showView('home');
      return false;
    }
    // The request failed, but the listing from the card is already on screen.
    console.warn('Could not refresh listing:', error);
    return true;
  }
}

// Start loading a product (and its seller's ratings) as soon as the pointer rests on or presses its
// card, so the detail page is often ready by the time the click lands. Entries live 20 seconds.
const detailPrefetch = new Map();
function takeDetailPrefetch(key) {
  const entry = detailPrefetch.get(key);
  if (!entry) return null;
  detailPrefetch.delete(key);
  return Date.now() - entry.at < 20000 ? entry.promise : null;
}
function prefetchProductDetail(id) {
  const productId = String(id || '');
  if (!productId || detailPrefetch.has('p:' + productId)) return;
  const at = Date.now();
  detailPrefetch.set('p:' + productId, { at, promise: api('/api/products/' + encodeURIComponent(productId)).catch(() => null) });
  const card = state.products.find(row => row.listing_type === 'product' && String(row.id) === productId);
  const vendor = String(card?.vendor_id || card?.vendors?.id || '');
  if (vendor && !detailPrefetch.has('v:' + vendor)) detailPrefetch.set('v:' + vendor, { at, promise: api('/api/vendors/' + encodeURIComponent(vendor) + '/ratings').catch(() => null) });
  setTimeout(() => { for (const [key, entry] of detailPrefetch) if (Date.now() - entry.at >= 20000) detailPrefetch.delete(key); }, 21000);
}
{
  const productIdFrom = target => target?.closest?.('[data-action="view"][data-id], [data-open-product], [data-home-product]');
  const idOf = node => node.dataset.id || node.dataset.openProduct || node.dataset.homeProduct;
  let hoverTimer = 0;
  document.addEventListener('pointerdown', event => { const node = productIdFrom(event.target); if (node) prefetchProductDetail(idOf(node)); }, { capture: true, passive: true });
  document.addEventListener('pointerover', event => {
    if (event.pointerType !== 'mouse') return;
    const node = productIdFrom(event.target);
    clearTimeout(hoverTimer);
    if (node) hoverTimer = setTimeout(() => prefetchProductDetail(idOf(node)), 120);
  }, { passive: true });
}
const productDetailMemory = new Map();
async function openProduct(id, options = {}) {
  if (document.body.classList.contains('product-transition-lock')) return false;
  state.reviewFilter = 'all';
  if (!id) { toast('មិនមានលេខសម្គាល់ទំនិញទេ។', 'warning'); return false; }
  const productId = String(id);
  const transitionSource = (options.fromHistory || options.routeSyncNavigationId != null)
    ? null : (options.transitionSource || captureProductDetailTransitionSource(options.sourceElement));
  clearProductDetailTransition();
  if (transitionSource && !window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) {
    document.body.classList.add('product-transition-lock');
  }
  // Opened from «similar» on a detail page: start the new product at the top (not where the old one was scrolled).
  if ($('view-product')?.classList.contains('active') && !options.fromHistory) window.scrollTo({ top: 0, behavior: 'instant' });
  const cachedItem = state.products.find(row => row.listing_type === 'product' && String(row.id) === productId) || null;
  const context = createDetailPageContext('product', productId, { ...options, transitionSource }, cachedItem);
  if (!context) { clearProductDetailTransition(); return false; }
  const { detailKey, isCurrent } = context;

  // Product detail waits for its authoritative product and seller data the first time.
  // A product opened before is shown at once from memory (no placeholder, so its photos don't
  // blink), then refreshed quietly.
  const shellReady = await showDetailPageShell(context);
  if (!shellReady || !isCurrent()) { clearProductDetailTransition(); return false; }
  persistDetailPageRoute(context);
  const remembered = productDetailMemory.get(productId);
  if (remembered) {
    state.currentProduct = { ...remembered.product };
    state.currentVendor = { ...remembered.vendor };
    state.currentVariantId = remembered.product.variants?.[0]?.id || null;
    state.detailHydratedKey = detailKey;
    renderProductDetail();
  }

  try {
    // Speed: fetch the product and (when the card already names the seller) the seller's ratings at the
    // same time. Order history is only for the review form, so it loads in the background.
    const ratingsFor = vendor => takeDetailPrefetch('v:' + vendor) || api('/api/vendors/' + encodeURIComponent(vendor) + '/ratings').catch(error => { console.warn('Seller ratings failed:', error); return null; });
    const guessedVendor = String(cachedItem?.vendor_id || cachedItem?.vendors?.id || '');
    const earlyRatings = guessedVendor ? ratingsFor(guessedVendor) : null;
    const ordersLoad = state.session ? loadOrders().catch(() => state.myOrders || []) : null;
    const productResult = (await takeDetailPrefetch('p:' + productId)) || await api('/api/products/' + encodeURIComponent(productId));
    if (!isCurrent()) return false;

    const fetched = productResult?.data;
    if (!fetched) throw new Error('មិនមានព័ត៌មានទំនិញនេះទេ។');
    fetched.poster = cachedItem?.poster || fetched.poster || null;

    // Resolve the vendor from the fresh product response, not from a possibly stale card.
    const vendorId = fetched.vendor_id || fetched.vendors?.id || null;
    let trust = null;
    if (vendorId) {
      trust = await (earlyRatings && String(vendorId) === guessedVendor ? earlyRatings : ratingsFor(vendorId));
      if (!isCurrent()) return false;
    }

    const merged = { ...(cachedItem || {}), ...fetched, listing_type: 'product' };
    state.currentProduct = merged;
    recordRecentlyViewed('product', merged.id);
    state.currentVendor = {
      ...(cachedItem?.vendors || {}),
      ...(fetched.vendors || {}),
      ...(trust?.data || {}),
      id: vendorId || fetched.vendors?.id || cachedItem?.vendor_id || null,
      reviews: trust?.data?.reviews || fetched.vendors?.reviews || []
    };
    state.currentVariantId = fetched.variants?.[0]?.id || null;
    state.detailHydratedKey = detailKey;

    if (!isCurrent()) return false;
    // Only the view counter changes on every visit: that alone doesn't re-draw the page (which made it blink).
    const stable = row => JSON.stringify({ ...row, view_count: 0, views: 0, updated_at: '' });
    const unchanged = remembered && stable(remembered.product) === stable(merged) && JSON.stringify(remembered.vendor) === JSON.stringify(state.currentVendor);
    productDetailMemory.set(productId, { product: merged, vendor: state.currentVendor });
    while (productDetailMemory.size > 40) productDetailMemory.delete(productDetailMemory.keys().next().value);
    if (!unchanged) renderProductDetail();
    // When the order history arrives and makes this buyer able to review the seller, show the form.
    ordersLoad?.then(() => {
      if (!isCurrent() || state.detailHydratedKey !== detailKey) return;
      if (!document.getElementById('productReviewForm') && (state.myOrders || []).some(order => order.status === 'completed' &&
        (order.order_items || []).some(item => String(item.vendor_id) === String(state.currentVendor?.id) && item.fulfillment_status === 'completed'))) renderProductDetail();
    });
    return true;
  } catch (error) {
    if (!isCurrent()) return false;
    console.error('Could not load complete product detail:', error);
    toast(error.message || 'មិនអាចផ្ទុកព័ត៌មានទំនិញបានទេ។', 'error');
    state.detailHydratedKey = null;
    state.currentProduct = null;
    state.currentVendor = null;
    void showView('home');
    return false;
  }
}

function extractGoogleMapEmbedUrl(rawUrl, fallbackLocation = '') {
  const raw = String(rawUrl || '').trim();
  const fallback = String(fallbackLocation || '').trim();
  let query = fallback;
  if (raw) {
    try {
      const url = new URL(raw);
      const host = url.hostname.toLowerCase();
      if (!['google.com','www.google.com','maps.google.com','maps.app.goo.gl','goo.gl'].includes(host) &&
          !host.endsWith('.google.com')) return '';
      const coordinateMatch = url.href.match(/@(-?\d+(?:\.\d+)?),\s*(-?\d+(?:\.\d+)?)/);
      if (coordinateMatch) query = coordinateMatch[1] + ',' + coordinateMatch[2];
      else {
        const placeMatch = url.pathname.match(/\/place\/([^/]+)/i);
        const q = url.searchParams.get('q') || url.searchParams.get('query');
        if (q) query = q;
        else if (placeMatch) query = decodeURIComponent(placeMatch[1].replace(/\+/g, ' '));
        else if (!/maps\.app\.goo\.gl|goo\.gl/.test(host)) query = url.pathname.replace(/^\/(maps\/)?/,'').replace(/\//g,' ').trim() || fallback;
      }
    } catch { return ''; }
  }
  if (!query) return '';
  return 'https://maps.google.com/maps?q=' + encodeURIComponent(query) + '&z=16&output=embed';
}
// Locations are saved as "province · district · commune · village" (sometimes with an address first).
// Show each level with its name; Phnom Penh levels are known (ខណ្ឌ / សង្កាត់), elsewhere use combined labels.
// We only work inside Cambodia, so "Cambodia" / "កម្ពុជា" alone is not a location: show the
// capital instead (and drop the country word when it is part of a longer address).
const COUNTRY_ONLY_RE = /^(?:cambodia|kingdom of cambodia|ប្រទេសកម្ពុជា|កម្ពុជា|ព្រះរាជាណាចក្រកម្ពុជា)$/i;
function normalizeKhLocation(location, fallback = 'ភ្នំពេញ') {
  const parts = String(location || '').split(/\s*·\s*/).map(part => part.trim()).filter(part => part && !COUNTRY_ONLY_RE.test(part));
  return parts.length ? parts.join(' · ') : fallback;
}
function parseCambodiaLocation(location) {
  location = normalizeKhLocation(location, '');
  const parts = String(location || '').split(/\s*·\s*/).map(p => p.trim()).filter(Boolean);
  if (parts.length < 2) return { address: '', province: parts[0] || '', district: '', commune: '', village: '', levels: 0 };
  const tail = parts.slice(-4);
  const head = parts.slice(0, Math.max(0, parts.length - 4));
  const [province = '', district = '', commune = '', village = ''] = tail.length === 4 ? tail : [...tail, '', '', ''].slice(0, 4);
  return { address: head.join(', '), province, district, commune, village, levels: tail.length };
}
function provinceLabel(name) {
  if (!name) return '';
  if (/^(រាជធានី|ខេត្ត)/.test(name)) return name;
  return isPhnomPenh(name) ? 'រាជធានី' + name : 'ខេត្ត' + name;
}
// Full Khmer address with level words, e.g. "រាជធានីភ្នំពេញ ខណ្ឌកំបូល សង្កាត់កំបូល ភូមិផ្សារកំបូល"
// (provinces: ស្រុក / ឃុំ). Names that already start with a level word are kept as they are.
function fullLocationText(location) {
  const loc = parseCambodiaLocation(location);
  if (!loc.province) return String(location || '');
  const pp = isPhnomPenh(loc.province);
  const withPrefix = (name, prefix) => !name ? '' : /^(ខណ្ឌ|ស្រុក|ក្រុង|សង្កាត់|ឃុំ|ភូមិ)/.test(name) ? name : prefix + name;
  return [provinceLabel(loc.province), withPrefix(loc.district, pp ? 'ខណ្ឌ' : 'ស្រុក'), withPrefix(loc.commune, pp ? 'សង្កាត់' : 'ឃុំ'), withPrefix(loc.village, 'ភូមិ'), loc.address].filter(Boolean).join(' ');
}
function isPhnomPenh(name) { return /ភ្នំពេញ|phnom\s*penh/i.test(String(name || '')); }
// Short one-line form, e.g. "ខ្សាច់កណ្ដាល, ខេត្តកណ្ដាល" or "ខណ្ឌដូនពេញ, រាជធានីភ្នំពេញ".
function shortLocation(location) {
  const loc = parseCambodiaLocation(location);
  if (!loc.district) return loc.province ? provinceLabel(loc.province) : String(location || '');
  const district = isPhnomPenh(loc.province) && !/^ខណ្ឌ/.test(loc.district) ? 'ខណ្ឌ' + loc.district : loc.district;
  return district + ', ' + provinceLabel(loc.province);
}
// Cards: province only ("រាជធានីភ្នំពេញ", "ខេត្តកណ្ដាល"); full location stays on the detail page.
function cardLocation(location) {
  const loc = parseCambodiaLocation(normalizeKhLocation(location));
  return loc.province ? provinceLabel(loc.province) : normalizeKhLocation(location);
}
// Labelled rows for detail pages.
function locationLinesHtml(location, address = '') {
  const loc = parseCambodiaLocation(location);
  const pp = isPhnomPenh(loc.province);
  const rows = [
    ['រាជធានី/ខេត្ត', loc.province],
    [pp ? 'ខណ្ឌ' : 'ស្រុក/ក្រុង/ខណ្ឌ', loc.district],
    [pp ? 'សង្កាត់' : 'ឃុំ/សង្កាត់', loc.commune],
    ['ភូមិ', loc.village],
    ['អាសយដ្ឋាន', [loc.address, address].filter(Boolean).join(', ')]
  ].filter(([, value]) => value);
  if (!rows.length) return '<p>' + esc(normalizeKhLocation(location)) + '</p>';
  return '<dl class="location-lines">' + rows.map(([label, value]) => '<div><dt>' + esc(label) + '</dt><dd>' + esc(value) + '</dd></div>').join('') + '</dl>';
}

function renderDetailMapSection(item) {
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const rawUrl = specs.google_map_url || item.google_map_url || '';
  const location = [item.location, item.address].filter(Boolean).join(' · ');
  if (!rawUrl) return location ? `<div class="detail-location"><div class="detail-location-heading">${ic('pin',17)} <b>ទីតាំង</b></div>${locationLinesHtml(normalizeKhLocation(item.location), item.address)}</div>` : '';
  const embedUrl = extractGoogleMapEmbedUrl(rawUrl, location || 'Cambodia');
  return `<section class="detail-map-section"><div class="detail-location-heading">${ic('pin',17)} <b>ទីតាំង</b></div>${locationLinesHtml(normalizeKhLocation(item.location), item.address)}<div class="detail-map-frame">${embedUrl ? `<iframe src="${esc(embedUrl)}" title="Google Maps location" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen style="background:#16202D"></iframe>` : ''}<button type="button" class="detail-map-open" data-detail-action="map" data-map-url="${esc(rawUrl)}">បង្ហាញទីតាំងនៅលើផែនទី</button></div></section>`;
}
// Product-page safety tips: Admin can change them (Admin › ការណែនាំសុវត្ថិភាពអ្នកទិញ); these are the defaults.
const DEFAULT_BUYER_SAFETY_TIPS = [
  'ហាងបានផ្ទៀងផ្ទាត់ មានសុវត្ថិភាពនិងធានាត្រឹមត្រូវ',
  'ស្នើសុំរូបភាព ឬព័ត៌មានបន្ថែម ប្រសិនបើមិនច្បាស់',
  'មិនទទួលខុសត្រូវទៅលើគណនីដែលមិនមានផ្ទៀងផ្ទាត់',
  'បើហាងបានផ្ទៀងផ្ទាត់មិនផ្ញើផលិតផលឱ្យ អាចរាយការណ៍មក Admin ដើម្បីធ្វើការលើករណីនេះ'
];
function buyerSafetyTips() {
  const tips = (state.siteBranding?.buyerSafetyTips || []).map(tip => String(tip || '').trim()).filter(Boolean);
  return tips.length ? tips : DEFAULT_BUYER_SAFETY_TIPS;
}
function renderProductDetailLocation(item, { productSafety = false } = {}) {
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const rawUrl = specs.google_map_url || item.google_map_url || '';
  const location = [item.location, item.address].filter(Boolean).join(' · ');
  if (!location && !rawUrl) return '';
  const embedUrl = extractGoogleMapEmbedUrl(rawUrl, location || 'Cambodia');
  return `<section class="detail-location-layout">
    <div class="detail-location-main">
      <div class="detail-location-copy">
        <div class="detail-location-heading">${ic('pin',17)} <b>ទីតាំង</b></div>
        ${locationLinesHtml(normalizeKhLocation(item.location), item.address)}
      </div>
      <div class="detail-map-frame">
        ${embedUrl ? `<iframe src="${esc(embedUrl)}" title="ផែនទីទីតាំងផលិតផល" loading="lazy" referrerpolicy="no-referrer-when-downgrade" allowfullscreen style="background:#16202D"></iframe>` : ''}
      </div>
    </div>
    <aside class="buyer-safety-card" aria-label="ការណែនាំសុវត្ថិភាពអ្នកទិញ">
      <h3>${ic('shield',17)} ការណែនាំសុវត្ថិភាពអ្នកទិញ</h3>
      <ul>
        ${productSafety ? buyerSafetyTips().map(tip => `
          <li><span class="buyer-safety-icon">${ic('checkcircle',17)}</span><span>${esc(tip)}</span></li>`).join('') + `
        ` : `
          <li>${ic('checkcircle',14)} <span>ពិនិត្យទំនិញដោយផ្ទាល់ មុនពេលទូទាត់ប្រាក់</span></li>
          <li>${ic('checkcircle',14)} <span>ស្នើសុំរូបភាព ឬព័ត៌មានបន្ថែម ប្រសិនបើមិនច្បាស់</span></li>
          <li>${ic('alert',14)} <span>កុំផ្ញើប្រាក់ជាមុន ទៅគណនីដែលមិនអាចផ្ទៀងផ្ទាត់បាន</span></li>
        `}
      </ul>
    </aside>
  </section>`;
}
function setImageGalleryBlur(target, url) {
  if (!target || !url) return;
  target.style.setProperty('--gallery-bg', 'url("' + String(url).replace(/["\\]/g, '\\$&') + '")');
}

// Share sheet: Facebook, Telegram, WhatsApp, WeChat, Messenger-free "more" (phone share) and copy link.
const SHARE_GLYPHS = {
  facebook: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M13.5 21v-7.5h2.6l.4-3h-3V8.6c0-.9.3-1.5 1.5-1.5h1.6V4.4c-.3 0-1.2-.1-2.3-.1-2.3 0-3.9 1.4-3.9 4v2.2H7.8v3h2.6V21h3.1Z"/></svg>',
  telegram: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M20.7 4.3 3.4 11c-1.2.5-1.2 1.2-.2 1.5l4.4 1.4 1.7 5.2c.2.6.1.8.7.8.5 0 .7-.2 1-.5l2.1-2.1 4.5 3.3c.8.5 1.4.2 1.6-.8l2.9-13.6c.3-1.2-.4-1.7-1.4-1.3ZM8.6 13.6l9.5-6c.5-.3.9-.1.5.2l-8.1 7.3-.3 3.4-1.6-4.9Z"/></svg>',
  whatsapp: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M12 2.5a9.4 9.4 0 0 0-8.1 14.2L2.5 21.5l4.9-1.3A9.4 9.4 0 1 0 12 2.5Zm0 17.1c-1.4 0-2.8-.4-4-1.1l-.3-.2-2.9.8.8-2.8-.2-.3A7.7 7.7 0 1 1 12 19.6Zm4.3-5.8c-.2-.1-1.4-.7-1.6-.8-.2-.1-.4-.1-.5.1l-.7.9c-.1.2-.3.2-.5.1a6.3 6.3 0 0 1-3.1-2.7c-.2-.4.2-.4.7-1.3.1-.2 0-.3 0-.4l-.7-1.7c-.2-.5-.4-.4-.5-.4h-.5c-.2 0-.4.1-.6.3-.2.2-.8.8-.8 2s.8 2.3 1 2.5c.1.2 1.6 2.5 4 3.5 1.5.6 2 .7 2.8.6.4-.1 1.4-.6 1.6-1.1.2-.6.2-1 .1-1.1l-.6-.4Z"/></svg>',
  wechat: '<svg viewBox="0 0 24 24" width="24" height="24" aria-hidden="true"><path fill="currentColor" d="M9 4C5.1 4 2 6.6 2 9.8c0 1.8 1 3.4 2.6 4.5l-.6 2 2.3-1.2c.8.2 1.7.4 2.7.4h.4a5.6 5.6 0 0 1-.2-1.5c0-3.2 3-5.7 6.7-5.7h.4C15.7 5.7 12.6 4 9 4Zm-2.4 4.4a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8Zm4.8 0a.9.9 0 1 1 0-1.8.9.9 0 0 1 0 1.8ZM22 14c0-2.7-2.6-4.8-5.9-4.8s-5.9 2.1-5.9 4.8 2.6 4.8 5.9 4.8c.7 0 1.4-.1 2-.3l1.9 1-.5-1.7c1.5-.9 2.5-2.3 2.5-3.8Zm-7.8-.8a.7.7 0 1 1 0-1.5.7.7 0 0 1 0 1.5Zm3.8 0a.7.7 0 1 1 0-1.5.7.7 0 0 1 0 1.5Z"/></svg>'
};
function openShareSheet({ url, title }) {
  document.getElementById('shareSheet')?.remove();
  const text = String(title || '');
  const enc = encodeURIComponent;
  const targets = [
    ['facebook', 'Facebook', '#1877F2', 'https://www.facebook.com/sharer/sharer.php?u=' + enc(url)],
    ['telegram', 'Telegram', '#229ED9', 'https://t.me/share/url?url=' + enc(url) + '&text=' + enc(text)],
    ['whatsapp', 'WhatsApp', '#25D366', 'https://wa.me/?text=' + enc(text ? text + ' ' + url : url)],
    ['wechat', 'WeChat', '#07C160', '']
  ];
  const sheet = document.createElement('div');
  sheet.id = 'shareSheet';
  sheet.className = 'share-sheet';
  sheet.innerHTML = `<div class="share-sheet-backdrop" data-share-close></div>
    <div class="share-sheet-panel" role="dialog" aria-modal="true" aria-label="ចែករំលែក">
      <div class="share-sheet-head"><b>ចែករំលែក</b><button type="button" class="share-sheet-x" data-share-close aria-label="បិទ">${ic('x', 18)}</button></div>
      <div class="share-sheet-grid">
        ${targets.map(([key, label, color, href]) => `<button type="button" class="share-sheet-item" data-share-to="${key}" data-href="${esc(href)}"><span class="share-sheet-icon" style="background:${color}">${SHARE_GLYPHS[key]}</span><span>${label}</span></button>`).join('')}
        ${navigator.share ? `<button type="button" class="share-sheet-item" data-share-to="more"><span class="share-sheet-icon is-plain">${ic('share', 22)}</span><span>ផ្សេងទៀត</span></button>` : ''}
      </div>
      <div class="share-sheet-link"><input type="text" readonly value="${esc(url)}" aria-label="តំណ"><button type="button" data-share-to="copy">${ic('clipboard', 16)} ចម្លងតំណ</button></div>
    </div>`;
  const close = () => { sheet.classList.remove('open'); setTimeout(() => sheet.remove(), 200); document.removeEventListener('keydown', onKey); };
  const onKey = event => { if (event.key === 'Escape') close(); };
  const copy = async message => {
    try { await navigator.clipboard.writeText(url); toast(message || 'បានចម្លង តំណ រួចរាល់!'); }
    catch { const input = sheet.querySelector('.share-sheet-link input'); input.select(); document.execCommand?.('copy'); toast(message || 'បានចម្លង តំណ រួចរាល់!'); }
  };
  sheet.addEventListener('click', async event => {
    if (event.target.closest('[data-share-close]')) { close(); return; }
    const button = event.target.closest('[data-share-to]');
    if (!button) return;
    const to = button.dataset.shareTo;
    if (to === 'copy') { await copy(); return; }
    if (to === 'more') { try { await navigator.share({ title: text, url }); close(); } catch {} return; }
    // WeChat has no web share link: copy the link (or use the phone's share menu) and open WeChat.
    if (to === 'wechat') {
      if (navigator.share && window.matchMedia('(max-width: 860px)').matches) { try { await navigator.share({ title: text, url }); close(); return; } catch {} }
      await copy('បានចម្លងតំណ · បិទភ្ជាប់ក្នុង WeChat');
      return;
    }
    window.open(button.dataset.href, '_blank', 'noopener,noreferrer');
    close();
  });
  document.addEventListener('keydown', onKey);
  document.body.appendChild(sheet);
  requestAnimationFrame(() => sheet.classList.add('open'));
}
function bindListingDetailActions(root, item) {
  // Shared job and real-estate galleries should open the same full-screen photo viewer as job albums.
  const listingMainImage = item.listing_type !== 'product'
    ? root.querySelector('.product-listing-main-image')
    : null;
  const listingGalleryStage = listingMainImage?.closest('.product-gallery-stage');
  if (listingMainImage) setImageGalleryBlur(listingGalleryStage, listingMainImage.currentSrc || listingMainImage.src);
  const jobAlbumMain = root.querySelector('.job-album-main');
  if (jobAlbumMain) setImageGalleryBlur(jobAlbumMain, jobAlbumMain.querySelector('img')?.currentSrc || jobAlbumMain.querySelector('img')?.src);
  listingMainImage?.addEventListener('click', () => {
    const imageUrls = [
      listingMainImage.currentSrc || listingMainImage.src,
      ...Array.from(root.querySelectorAll('[data-shared-listing-image] img'), image => image.currentSrc || image.src)
    ].filter(Boolean);
    const currentUrl = listingMainImage.currentSrc || listingMainImage.src;
    const uniqueUrls = [...new Set(imageUrls)];
    openReviewPhotoViewer(uniqueUrls, Math.max(0, uniqueUrls.indexOf(currentUrl)));
  });
  root.querySelectorAll('[data-detail-action]').forEach(button => button.addEventListener('click', async () => {
    const action = button.dataset.detailAction;
    if (action === 'map') {
      const url = button.dataset.mapUrl || '';
      try { const parsed = new URL(url); if (parsed.protocol === 'https:' && (parsed.hostname.endsWith('google.com') || parsed.hostname.endsWith('goo.gl'))) window.open(url, '_blank', 'noopener,noreferrer'); else toast('Google Maps តំណ មិនត្រឹមត្រូវ។','warning'); } catch { toast('Google Maps តំណ មិនត្រឹមត្រូវ។','warning'); }
      return;
    }
    if (action === 'share') {
      const route = item.listing_type === 'product' ? '#product/' + encodeURIComponent(item.id) : '#product/' + encodeURIComponent(item.listing_type) + '/' + encodeURIComponent(item.id);
      openShareSheet({ url: location.origin + location.pathname + route, title: item.title || '7inOne' });
      return;
    }
    if (!requireLogin()) return;
    if (action === 'save') {
      void toggleSave(item.listing_type, item.id, button).catch(() => {});
      return;
    }
    if (action === 'report') {
      const reason = await appDialog({ mode:'prompt', title:'រាយការណ៍ប្រកាស', message:'សូមបញ្ជាក់មូលហេតុដែលអ្នកចង់រាយការណ៍ ដើម្បីឱ្យអ្នកគ្រប់គ្រងអាចពិនិត្យបានត្រឹមត្រូវ។', placeholder:'ឧ. ព័ត៌មានមិនត្រឹមត្រូវ ឬសង្ស័យថាបោកប្រាស់...' });
      if (!reason || !reason.trim()) return;
      button.disabled = true;
      try { await api('/api/listing-reports',{method:'POST',body:JSON.stringify({listing_type:item.listing_type,id:item.id,reason:reason.trim()})}); toast('បានផ្ញើរបាយការណ៍ទៅអ្នកគ្រប់គ្រងរួចរាល់។'); }
      catch(error){ toast(error.message || 'មិនអាចរាយការណ៍បានទេ។','error'); }
      finally { button.disabled = false; }
    }
  }));
}
function listingSaveButtonAttrs(item) {
  const saved = isItemSaved(item.listing_type, item.id);
  return `data-detail-action="save" data-save-type="${esc(item.listing_type)}" data-save-id="${esc(item.id)}" aria-pressed="${saved}" class="${saved ? 'is-saved saved' : ''}"`;
}
// Every post has a short code (first 8 characters of its id) so people can report it and admin can find it.
const postCodeOf = id => 'P-' + String(id || '').replace(/-/g, '').slice(0, 8).toUpperCase();
function postCodeChip(id) {
  if (!id) return '';
  const code = postCodeOf(id);
  return `<button type="button" class="post-code-chip" data-copy-post-code="${esc(code)}" title="ចម្លងកូដផុស" aria-label="ចម្លងកូដផុស ${esc(code)}"><span>កូដ</span><b>${esc(code)}</b>${ic('copy', 13)}</button>`;
}
document.addEventListener('click', async event => {
  const chip = event.target.closest?.('[data-copy-post-code]'); if (!chip) return;
  try { await navigator.clipboard.writeText(chip.dataset.copyPostCode); } catch {}
  chip.classList.add('is-copied'); uxDone(chip, true); setTimeout(() => chip.classList.remove('is-copied'), 1400);
  toast('បានចម្លងកូដ ' + chip.dataset.copyPostCode);
});
function detailBottomActions(item, { save = true } = {}) {
  const saved = isItemSaved(item.listing_type, item.id);
  return `<div class="detail-bottom-actions${save ? '' : ' no-save'}">${save ? `<button type="button" ${listingSaveButtonAttrs(item)}>${ic('heart',16)} <span>${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}</span></button>` : ''}<button type="button" data-detail-action="report">${ic('flag',16)} <span>រាយការណ៍</span></button><button type="button" data-detail-action="share">${ic('share',16)} <span>ចែករំលែក</span></button>${postCodeChip(item.id)}</div>`;
}

// Modern job detail: header card (logo, title, company, salary, location, actions),
// description on the left, summary / location / poster on the right.
const LISTING_HIDDEN_SPECS = ['google_map_url', 'contact_phone', 'contact_telegram'];
// One plain list (no dividers): phone, Telegram and the full location, one icon per row.
function jobContactListHtml(item, mapUrl = '') {
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const phone = String(specs.contact_phone || item.contact_phone || '').trim();
  const telegram = String(specs.contact_telegram || '').trim().replace(/^@/, '');
  const loc = parseCambodiaLocation(item.location);
  const place = [fullLocationText(item.location), item.address].filter(Boolean).join(', ') || 'កម្ពុជា';
  const rows = [];
  if (phone) rows.push('<li>' + ic('phone', 15) + '<a href="tel:' + esc(phone.replace(/[^\d+]/g, '')) + '" data-user-content>' + esc(phone) + '</a></li>');
  if (/^[A-Za-z0-9_]{5,32}$/.test(telegram)) rows.push('<li>' + ic('send', 15) + '<a href="https://t.me/' + esc(telegram) + '" target="_blank" rel="noopener" data-user-content>@' + esc(telegram) + '</a></li>');
  rows.push('<li>' + ic('pin', 15) + '<span data-user-content>' + esc(place) + '</span></li>');
  // Small map: the poster's Google Maps link if given, otherwise the written location.
  const rawMap = specs.google_map_url || item.google_map_url || '';
  const loc2 = parseCambodiaLocation(item.location);
  const query = [loc2.village, loc2.commune, loc2.district, loc2.province, 'Cambodia'].filter(Boolean).join(', ');
  const embed = extractGoogleMapEmbedUrl(rawMap, query);
  const openUrl = rawMap || 'https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent(query);
  const mapHtml = embed ? '<div class="job-map-mini"><iframe src="' + esc(embed) + '" title="ផែនទីទីតាំង" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe><a class="job-map-mini-open" href="' + esc(openUrl) + '" target="_blank" rel="noopener">' + ic('external-link', 13) + ' មើលផែនទី</a></div>' : '';
  return '<h3 class="job-contact-title">ទំនាក់ទំនង</h3><ul class="job-contact-list">' + rows.join('') + '</ul>' + mapHtml;
}
// Phone (tap to call) and Telegram (opens t.me) for job / property posts.
function listingContactHtml(item) {
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const phone = String(specs.contact_phone || item.contact_phone || '').trim();
  const telegram = String(specs.contact_telegram || '').trim().replace(/^@/, '');
  if (!phone && !/^[A-Za-z0-9_]{5,32}$/.test(telegram)) return '';
  return '<h3 class="listing-contact-title">' + ic('phone', 15) + ' ទំនាក់ទំនង</h3><div class="listing-contact-links">' +
    (phone ? '<a href="tel:' + esc(phone.replace(/[^\d+]/g, '')) + '" aria-label="ហៅទូរស័ព្ទ">' + ic('phone', 15) + '<span data-user-content>' + esc(phone) + '</span></a>' : '') +
    (/^[A-Za-z0-9_]{5,32}$/.test(telegram) ? '<a href="https://t.me/' + esc(telegram) + '" target="_blank" rel="noopener" aria-label="Telegram">' + ic('send', 15) + '<span data-user-content>@' + esc(telegram) + '</span></a>' : '') +
    '</div>';
}
// Real estate detail: same layout as the product detail page (gallery left; title, price,
// actions, poster, facts, description and location right; similar listings below).
function propertyGallery(item) {
  return (Array.isArray(item.image_urls) && item.image_urls.length ? item.image_urls : (item.image_url ? [item.image_url] : [])).filter(Boolean);
}
// Bottom bar for listings: call (when there is a phone) + chat, or a main button.
function k24ContactBar(item, mainLabel, mainAttrs = 'data-listing-chat') {
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const phone = String(specs.contact_phone || item.contact_phone || '').trim();
  return (phone ? `<a class="k24-bar-call" href="tel:${esc(phone.replace(/[^\d+]/g, ''))}">${ic('phone', 18)} ហៅ</a>` : '') + `<button type="button" class="k24-bar-chat" ${mainAttrs}>${mainLabel === 'ឆាត' ? ic('chat', 18) + ' ' : ''}${esc(mainLabel)}</button>`;
}
function renderPropertyDetailMarkup(item, { price, facts, imageHtml }) {
  const typeKey = item.real_estate_type || item.property_type || item.category || '';
  const typeLabel = MARKETPLACE_TAXONOMY.property?.types?.[typeKey] || 'អចលនទ្រព្យ';
  const saved = isItemSaved(item.listing_type, item.id);
  const rows = facts.map(([key, value]) => [key === 'ប្រភេទអចលនទ្រព្យ' ? key : key, key === 'ប្រភេទអចលនទ្រព្យ' ? (MARKETPLACE_TAXONOMY.property?.types?.[value] || value) : value])
    .filter(([key, value]) => key !== 'អាសយដ្ឋាន' && value !== null && value !== undefined && String(value).trim() !== '');
  const pool = (state.recentProperties || []).filter(row => row.listing_type === 'real_estate' && String(row.id) !== String(item.id));
  const similar = [...pool.filter(row => (row.real_estate_type || row.category) === typeKey), ...pool.filter(row => (row.real_estate_type || row.category) !== typeKey)].slice(0, 6);
  return `
    <div class="product-detail-page property-detail-page">
      ${k24DetailHtml({
        saveItem: item,
        images: propertyGallery(item),
        placeholderIcon: 'home',
        title: item.title || typeLabel,
        meta: [cardLocation(item.location), item.created_at ? timeAgoKm(item.created_at) : ''].filter(Boolean).join(' · '),
        subMeta: typeLabel,
        priceHtml: `<b>${esc(price)}</b>`,
        stickyPrice: price,
        lines: [['ID', esc(String(item.id || '').slice(0, 8).toUpperCase())], ['ប្រភេទ', `<span class="k24-link">${esc(typeLabel)}</span>`], ...rows.map(([key, value]) => [esc(key), esc(value)])],
        descHtml: jobDescriptionHtml(item.description || item.short_description),
        locationHtml: renderProductDetailLocation(item),
        sellerHtml: k24PosterHtml(item),
        barHtml: k24ContactBar(item, 'ឆាត')
      })}
      <section class="product-hero-grid">
        <div class="product-detail-gallery marketplace-listing-detail-media">${imageHtml}${listingVideoButton(item)}</div>
        <div class="product-detail-info">
          <div class="product-heading-block">
            <h1 class="product-detail-title">${esc(item.title || typeLabel)}</h1>
            <div class="product-id-meta-row">
              <div class="product-top-meta">
                <span class="product-category-badge">${esc(typeLabel)}</span>
                ${item.created_at ? `<span class="product-meta-item">${ic('clock', 14)} ${timeAgoKm(item.created_at)}</span>` : ''}
                <span class="product-meta-item">${ic('pin', 14)} ${esc(cardLocation(item.location) || 'ភ្នំពេញ')}</span>
              </div>
            </div>
            <div class="product-price-stock-row"><strong class="product-facts-price">${esc(price)}</strong></div>
            <div class="product-primary-actions property-primary-actions">
              <button type="button" class="product-chat-primary" data-listing-chat>${ic('chat', 18)} ឆាត</button>
              <button type="button" ${listingSaveButtonAttrs(item).replace('class="', 'class="product-chat-primary ')}>${ic('heart', 18)} ${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}</button>
            </div>
            <div class="property-contact">${listingContactHtml(item)}</div>
          </div>
          <section class="product-seller-card">
            <div class="product-seller-heading">
              <div class="product-seller-logo">${item.poster?.avatar_url ? `<img src="${esc(item.poster.avatar_url)}" alt="">` : `<span class="product-seller-logo-fallback">${esc(Array.from(item.poster?.display_name || '7')[0])}</span>`}</div>
              <div class="product-seller-identity"><small>អ្នកផុសប្រកាសនេះ</small><b>${esc(item.poster?.display_name || 'អ្នកប្រើប្រាស់')}</b></div>
            </div>
          </section>
          <article class="product-detail-description">
            ${rows.length ? `<section class="product-spec-section"><h2>${ic('sliders', 18)} ព័ត៌មានអចលនទ្រព្យ</h2><div class="product-spec-list">${rows.map(([key, value]) => `<p><strong>${esc(key)} :</strong> ${esc(value)}</p>`).join('')}</div></section>` : ''}
            <section class="product-description-copy">
              <h2>${ic('file', 18)} ការពិពណ៌នា</h2>
              <div class="product-full-description product-narrative-description">${jobDescriptionHtml(item.description || item.short_description)}</div>
            </section>
            ${renderProductDetailLocation(item)}
          <div class="detail-bottom-actions job-bottom-actions"><button type="button" data-detail-action="report">${ic('flag',16)} <span>រាយការណ៍</span></button><button type="button" data-detail-action="share">${ic('share',16)} <span>ចែករំលែក</span></button>${postCodeChip(item.id)}</div>
          </article>
        </div>
      </section>
      ${!similar.length && state.similarLoadingType === 'real_estate' ? similarSkeletonHtml('real_estate') : similar.length ? `<section class="product-related-section"><h2>អចលនទ្រព្យស្រដៀងគ្នា</h2><div class="product-related-grid">${similar.map(marketplaceCard).join('')}</div></section>` : ''}
      <div class="product-mobile-actions listing-mobile-actions" aria-label="សកម្មភាពប្រកាស">
        <button type="button" class="listing-mobile-chat" data-listing-chat>${ic('chat',16)}<span>ឆាត</span></button>
        <button type="button" ${listingSaveButtonAttrs(item).replace('class="', 'class="listing-mobile-save ')}>${ic('heart',16)}<span>${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}</span></button>
      </div>
    </div>`;
}

// Job description: "- item" lines become a list, short lines ending with ":" become small headings.
function jobDescriptionHtml(text) {
  const lines = String(text || '').split(/\r?\n/);
  let html = '', list = [], para = [];
  const flushList = () => { if (list.length) html += '<ul>' + list.map(li => '<li>' + esc(li) + '</li>').join('') + '</ul>'; list = []; };
  const flushPara = () => { if (para.length) html += '<p>' + para.map(esc).join('<br>') + '</p>'; para = []; };
  for (const raw of lines) {
    const line = raw.trim();
    const bullet = line.match(/^(?:[-•*·✓✔]|\d+[.)])\s*(.+)$/);
    if (!line) { flushList(); flushPara(); }
    else if (bullet) { flushPara(); list.push(bullet[1]); }
    else if (/[:៖]$/.test(line) && line.length <= 60) { flushList(); flushPara(); html += '<h3>' + esc(line.replace(/[:៖]$/, '')) + '</h3>'; }
    else { flushList(); para.push(line); }
  }
  flushList(); flushPara();
  return html || '<p>មិនទាន់មានការពិពណ៌នាលម្អិតទេ។</p>';
}
// Splits the description into the intro text and the headed parts (lists such as requirements / benefits).
function jobDescriptionParts(text) {
  const html = jobDescriptionHtml(text);
  const at = html.indexOf('<h3>');
  return at <= 0 ? { intro: at === 0 ? '' : html, sections: at === 0 ? html : '' } : { intro: html.slice(0, at), sections: html.slice(at) };
}
const JOB_FACT_ICONS = { 'ប្រភេទការងារ': 'briefcase', 'ប្រភេទរង': 'layers', 'ចំនួនបុគ្គលិក': 'users', 'បទពិសោធន៍': 'star', 'ការអប់រំ': 'file', 'ម៉ោងធ្វើការ': 'clock', 'ប្រភេទប្រាក់ខែ': 'wallet' };
// One chat button and one save button (in the header card); the poster card and bottom row do not repeat them.
// Placeholder for a «similar» section while its list is still loading.
function similarSkeletonHtml(kind) {
  const bar = cls => `<div class="skeleton ${cls}"></div>`;
  if (kind === 'job') return `<section class="job-card job-similar is-loading" aria-busy="true"><h2>${ic('briefcase', 17)} ការងារផ្សេងទៀត</h2><div class="job-similar-list job-cards">${Array.from({ length: 3 }, () => `<div class="job-card-b has-thumb sk-job-row">${bar('sk-job-thumb')}<span class="jcb-body">${bar('sk-line')}${bar('sk-line short')}${bar('sk-line shorter')}</span></div>`).join('')}</div></section>`;
  return `<section class="product-related-section is-loading" aria-busy="true"><h2>អចលនទ្រព្យស្រដៀងគ្នា</h2><div class="product-related-grid">${Array.from({ length: 5 }, () => `<div class="sk-related-card">${bar('sk-related-image')}${bar('sk-line')}${bar('sk-line short')}</div>`).join('')}</div></section>`;
}
// Readable label for a saved detail field: "spec_2" → the category's field name, known keys in Khmer.
const LISTING_SPEC_KEY_LABELS = { skills: 'ជំនាញ', benefits: 'អត្ថប្រយោជន៍', deadline: 'ថ្ងៃផុតកំណត់', gender: 'ភេទ', age_range: 'អាយុ', language: 'ភាសា', languages: 'ភាសា' };
const JOB_SAFETY_TIPS = [
  'កុំបង់ប្រាក់ណាមួយ ដើម្បីបានការងារ ឬបណ្តុះបណ្តាល។',
  'ពិនិត្យឈ្មោះ និងទីតាំងក្រុមហ៊ុន មុនផ្ញើឯកសារ។',
  'ទៅសម្ភាសន៍នៅការិយាល័យពិត ឬកន្លែងសាធារណៈ ហើយប្រាប់គ្រួសារ។',
  'កុំផ្ញើអត្តសញ្ញាណប័ណ្ណ ឬលេខគណនីធនាគារ មុនពេលទទួលការងារជាផ្លូវការ។'
];
function listingSpecLabel(group, category, key) {
  const match = /^spec_(\d+)$/.exec(String(key));
  if (match) return (LISTING_SPEC_FIELDS[group]?.[category] || [])[Number(match[1])] || 'ព័ត៌មានបន្ថែម';
  return LISTING_SPEC_KEY_LABELS[key] || String(key).replace(/_/g, ' ');
}
function renderJobDetailMarkup(item, { price, facts, gallery, displayJobValue }) {
  const company = item.company_name || item.poster?.display_name || 'អ្នកប្រើប្រាស់';
  const logo = item.company_logo_url || item.poster?.avatar_url || '';
  const categoryLabel = item.category ? jobCategoryLabel(item.category) : '';
  const tags = [categoryLabel].filter(Boolean);
  const vacancies = displayJobValue('vacancies', item.vacancies);
  const saved = isItemSaved(item.listing_type, item.id);
  const descParts = jobDescriptionParts(item.description || item.short_description);
  const skillsHtml = () => (skills.length ? '<h3>ជំនាញដែលត្រូវការ</h3><ul>' + skills.map(v => '<li>' + esc(v) + '</li>').join('') + '</ul>' : '') + (benefits.length ? '<h3>អត្ថប្រយោជន៍</h3><ul>' + benefits.map(v => '<li>' + esc(v) + '</li>').join('') + '</ul>' : '');
  const overview = facts.filter(([key, value]) => value !== null && value !== undefined && String(value).trim() !== '' && key !== 'ក្រុមហ៊ុន');
  // Don't repeat a fact that the poster already wrote in the description.
  const descLines = String(item.description || item.short_description || '').split(/\n/);
  const inDescription = (key, value) => descLines.some(line => line.includes(key) && line.includes(String(value)));
  // Salary period is already in the salary («/ ខែ»), so drop that row too.
  for (let k = overview.length - 1; k >= 0; k--) if (inDescription(overview[k][0], overview[k][1]) || (overview[k][0] === 'ប្រភេទប្រាក់ខែ' && / \/ /.test(price))) overview.splice(k, 1);
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const mapUrl = specs.google_map_url || item.google_map_url || '';
  const embedUrl = mapUrl ? extractGoogleMapEmbedUrl(mapUrl, [item.location, item.address].filter(Boolean).join(' · ') || 'Cambodia') : '';
  const listOf = value => (Array.isArray(value) ? value : String(value || '').split(',')).map(v => String(v).trim()).filter(Boolean);
  const skills = listOf(item.skills || specs.skills), benefits = listOf(item.benefits || specs.benefits);
  const headPhoto = gallery[0] || logo;
  // The chips under the title already say the job type and how many people; don't repeat them below.
  const pcFacts = overview.filter(([key]) => !['ប្រភេទការងារ', 'ចំនួនបុគ្គលិក'].includes(key));
  const headChips = [['briefcase', JOB_EMPLOYMENT_LABELS[item.employment_type] || ''], ['pin', cardLocation(item.location)], ['users', vacancies ? vacancies + (/នាក់/.test(String(vacancies)) ? '' : ' នាក់') : '']].filter(([, text]) => text);
  const pool = (state.recentJobs && state.recentJobs.length ? state.recentJobs : state.products).filter(job => job.listing_type === 'job' && String(job.id) !== String(item.id));
  const similar = [...pool.filter(job => job.category && job.category === item.category), ...pool.filter(job => !job.category || job.category !== item.category)].slice(0, 12);
  const similarHtml = !similar.length && state.similarLoadingType === 'job' ? similarSkeletonHtml('job') : similar.length ? `<section class="job-card job-similar"><h2>${ic('briefcase', 17)} ការងារផ្សេងទៀត</h2><div class="job-similar-list job-cards">${similar.map(job => jobStdRowHtml(job)).join('')}</div></section>` : '';
  return `
    <div class="product-detail-page job-detail-page">
      <nav class="job-crumbs" aria-label="ទីតាំងទំព័រ"><button type="button" data-job-home>ទំព័រដើម</button><span>›</span><button type="button" data-jobs-crumb>ការងារ</button>${categoryLabel ? `<span>›</span><button type="button" data-jobs-category="${esc(item.category)}">${esc(categoryLabel)}</button>` : ''}</nav>
      ${k24DetailHtml({
        saveItem: item,
        images: gallery,
        placeholderIcon: 'briefcase',
        safetyTitle: 'ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកដាក់ពាក្យ',
        safetyHint: 'ចុចអានមុនដាក់ពាក្យ',
        safetyTips: JOB_SAFETY_TIPS,
        title: item.title || 'ការងារ',
        meta: [cardLocation(item.location), item.created_at ? timeAgoKm(item.created_at) : ''].filter(Boolean).join(' · '),
        subMeta: [JOB_EMPLOYMENT_LABELS[item.employment_type] || '', jobExperienceLabel(item)].filter(Boolean).join(' · '),
        priceHtml: `<b>${esc(price)}</b>`,
        stickyPrice: price,
        descTitle: 'ការពិពណ៌នាការងារ',
        lines: overview.map(([key, value]) => [esc(key), `<b>${esc(value)}</b>`]),
        descHtml: `${descParts.intro}${descParts.sections}${skills.length ? `<h3>ជំនាញដែលត្រូវការ</h3><div class="job-skill-chips">${skills.map(v => `<span>${esc(v)}</span>`).join('')}</div>` : ''}${benefits.length ? `<h3>អត្ថប្រយោជន៍</h3><ul class="job-benefit-list">${benefits.map(v => `<li>${ic('checkcircle', 16)}<span>${esc(v)}</span></li>`).join('')}</ul>` : ''}`,
        locationHtml: `<section class="k24-job-contact">${jobContactListHtml(item, embedUrl ? mapUrl : '')}</section>`,
        sellerHtml: k24PosterHtml(item),
        extraHtml: similarHtml ? `<div class="k24-extra">${similarHtml}</div>` : '',
        barHtml: `<button type="button" class="k24-bar-call" data-listing-chat>${ic('chat', 18)} ឆាត</button><button type="button" class="k24-bar-chat" data-listing-chat>ដាក់ពាក្យឥឡូវនេះ</button>`
      })}
      <div class="job-body job-layout-a">
        <div class="job-main">
          <section class="job-card job-main-card">
            <div class="job-head-mini">
              <button type="button" class="job-hero-logo${headPhoto ? ' has-photo' : ''}" ${gallery.length ? 'data-job-photo="0"' : 'tabindex="-1"'} aria-label="រូបភាព">${headPhoto ? `<img src="${esc(headPhoto)}" alt="">` : ic('briefcase', 30)}</button>
              <div class="job-head-copy">
                <h1 class="job-hero-title">${esc(item.title || 'ការងារ')}</h1>
                <p class="job-hero-company"><span>${esc(company)}</span>${item.created_at ? `<span>· ${timeAgoKm(item.created_at)}</span>` : ''}</p>
                <div class="job-head-chips">${headChips.map(([icon, text]) => `<span class="job-chip">${ic(icon, 14)} ${esc(text)}</span>`).join('')}</div>
              </div>
            </div>
            ${pcFacts.length ? `<div class="job-facts-grid">${pcFacts.map(([key, value]) => `<div><small>${esc(key)}</small><b>${esc(value)}</b></div>`).join('')}</div>` : ''}
          </section>
          <section class="job-card job-text-card">
            <h2>${ic('file', 17)} ការពិពណ៌នាការងារ</h2>
            <div class="job-desc-rich">${descParts.intro}${descParts.sections}${descParts.intro || descParts.sections ? '' : '<p>មិនទាន់មានការពិពណ៌នាលម្អិតទេ។</p>'}</div>
          </section>
          ${skills.length ? `<section class="job-card job-text-card"><h2>${ic('spark', 17)} ជំនាញដែលត្រូវការ</h2><div class="job-skill-chips">${skills.map(v => `<span>${esc(v)}</span>`).join('')}</div></section>` : ''}
          ${benefits.length ? `<section class="job-card job-text-card"><h2>${ic('giftbag', 17)} អត្ថប្រយោជន៍</h2><ul class="job-benefit-list">${benefits.map(v => `<li>${ic('checkcircle', 16)}<span>${esc(v)}</span></li>`).join('')}</ul></section>` : ''}
          ${similarHtml}
          ${listingVideoButton(item)}
        </div>
        <aside class="job-side"><div class="job-side-sticky">
          <section class="job-card job-summary-card">
            <small class="job-summary-label">ប្រាក់ខែ</small>
            <span class="job-salary">${esc(price)}</span>
            <div class="job-hero-actions">
              <button type="button" class="job-btn-primary" data-listing-chat>${ic('send', 16)} ដាក់ពាក្យឥឡូវនេះ</button>
              <button type="button" ${listingSaveButtonAttrs(item).replace('class="', 'class="job-btn-icon ')} aria-label="${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}" title="${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}">${ic('heart', 18)}</button>
            </div>
            <button type="button" class="job-btn-secondary" data-listing-chat>${ic('chat', 16)} ឆាតសួរព័ត៌មាន</button>
          </section>
          <section class="job-card job-contact-card">${jobContactListHtml(item, embedUrl ? mapUrl : '')}</section>
          <div class="detail-bottom-actions job-bottom-actions"><button type="button" data-detail-action="report">${ic('flag',16)} <span>រាយការណ៍</span></button><button type="button" data-detail-action="share">${ic('share',16)} <span>ចែករំលែក</span></button>${postCodeChip(item.id)}</div>
        </div></aside>
      </div>
    </div>`;
}

function renderMarketplaceListingInProductDetail(item, options = {}) {
  const root = $('productDetail');
  if (!root) return;
  const type = item.listing_type;
  const isJob = type === 'job';
  const label = isJob ? 'ការងារ' : 'អចលនទ្រព្យ';
  const gallery = Array.isArray(item.image_urls) && item.image_urls.length
    ? item.image_urls.filter(Boolean)
    : (item.image_url ? [item.image_url] : []);
  const price = isJob
    ? (item.price_label === 'ចរចា' ? 'ចរចាប្រាក់ខែ' : (item.price_label ? '$' + String(item.price_label).replace(' - ', ' - $') : 'ទាក់ទងសួរប្រាក់ខែ') + ({hourly:' / ម៉ោង',daily:' / ថ្ងៃ',monthly:' / ខែ',negotiable:''}[item.salary_period] || ''))
    : (item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + (({daily:' / ថ្ងៃ',monthly:' / ខែ',yearly:' / ឆ្នាំ'})[item.rent_period || item.price_period] || ''));
  const displayJobValue = (key, value) => {
    if (value === null || value === undefined || String(value).trim() === '') return '';
    const raw = String(value).trim();
    const maps = {
      employment_type: { full_time: 'ពេញម៉ោង', part_time: 'ក្រៅម៉ោង', contract: 'តាមកិច្ចសន្យា', internship: 'កម្មសិក្សា', temporary: 'បណ្តោះអាសន្ន', freelance: 'ឯករាជ្យ' },
      salary_period: { hourly: 'តាមម៉ោង', daily: 'តាមថ្ងៃ', monthly: 'ប្រចាំខែ', yearly: 'ប្រចាំឆ្នាំ', negotiable: 'ចរចា' },
      work_schedule: { day: 'វេនថ្ងៃ', night: 'វេនយប់', rotating: 'ប្តូរវេន', flexible: 'បត់បែន' },
      education: { none: 'មិនទាមទារ', primary: 'បឋមសិក្សា', secondary: 'មធ្យមសិក្សា', high_school: 'វិទ្យាល័យ', bachelor: 'បរិញ្ញាបត្រ', master: 'អនុបណ្ឌិត', phd: 'បណ្ឌិត' },
      experience: { none: 'មិនទាមទារ', entry: 'មិនទាមទារបទពិសោធន៍', junior: 'កម្រិតដំបូង', mid: 'មធ្យម', senior: 'ជាន់ខ្ពស់' }
    };
    if (maps[key]?.[raw]) return maps[key][raw];
    if (key === 'experience' && /^\d+$/.test(raw)) return Number(raw) === 0 ? 'មិនទាមទារបទពិសោធន៍' : raw + ' ឆ្នាំ';
    if (key === 'education' && /^\d+$/.test(raw)) return 'ថ្នាក់ទី' + raw;
    if (key === 'vacancies' && /^\d+$/.test(raw)) return raw + ' នាក់';
    return raw.replace(/_/g, ' ');
  };
  const specs = item.specifications && typeof item.specifications === 'object' ? item.specifications : {};
  const facts = isJob
    ? [['ក្រុមហ៊ុន',item.company_name],['ប្រភេទការងារ',displayJobValue('employment_type',item.employment_type)],['ប្រភេទរង',item.subcategory],['ចំនួនបុគ្គលិក',displayJobValue('vacancies',item.vacancies)],['បទពិសោធន៍',displayJobValue('experience',item.experience)],['ការអប់រំ',displayJobValue('education',item.education)],['ម៉ោងធ្វើការ',displayJobValue('work_schedule',item.work_schedule)],['ប្រភេទប្រាក់ខែ',displayJobValue('salary_period',item.salary_period)],...Object.entries(specs).filter(([key,value])=>!LISTING_HIDDEN_SPECS.includes(key)&&!['skills','benefits'].includes(key)&&value!=null&&String(value).trim()!=='').map(([key,value])=>[listingSpecLabel('jobs',item.category,key),value])]
    : [['ប្រភេទអចលនទ្រព្យ',item.property_type || item.real_estate_type],['ប្រភេទរង',item.subcategory],['បន្ទប់គេង',item.bedrooms],['បន្ទប់ទឹក',item.bathrooms],['ទំហំ',item.area_sqm ? item.area_sqm + ' m²' : ''],['ប្រភេទដី',item.land_type],['ប្លង់',item.title_deed],['ផ្លូវចូល',item.road_access],['អាសយដ្ឋាន',item.address],...Object.entries(specs).filter(([key,value])=>!LISTING_HIDDEN_SPECS.includes(key)&&value!=null&&String(value).trim()!=='').map(([key,value])=>[listingSpecLabel('properties',item.category,key),value])];
  const imageHtml = gallery.length
    ? `<div class="product-gallery-stage"><img class="product-listing-main-image" src="${esc(gallery[0])}" alt="${esc(item.title)}"></div>${gallery.length > 1 ? `<div class="product-gallery-thumbs">${gallery.map((url,index)=>`<button type="button" class="product-gallery-thumb ${index===0?'active':''}" data-shared-listing-image="${index}"><img src="${esc(url)}" alt="រូបភាព ${index+1}" loading="lazy"></button>`).join('')}</div>` : ''}`
    : `<div class="product-gallery-stage">${ic('image',48)}</div>`;
  renderProductDetailMarkup(root, isJob ? renderJobDetailMarkup(item, { price, facts, gallery, displayJobValue }) : type === 'real_estate' ? renderPropertyDetailMarkup(item, { price, facts, imageHtml }) : `
    <div class="product-detail-page marketplace-listing-detail-page">
      <section class="product-hero-grid marketplace-listing-detail-layout">
        <div class="product-detail-gallery marketplace-listing-detail-media">${imageHtml}${listingVideoButton(item)}</div>
        <div class="product-detail-info marketplace-listing-detail-info">
          <div class="product-top-meta">
            <span class="product-category-badge">${label}</span>
            <span class="product-meta-item">${ic('clock',14)} ${item.created_at ? timeAgoKm(item.created_at) : ''}</span>
          </div>
          <ul class="product-facts-list">
            <li><span>ចំណងជើង</span><h1 class="product-detail-title">${esc(item.title || label)}</h1></li>
            <li><span>${isJob ? 'ប្រាក់ខែ' : 'តម្លៃ'}</span><strong class="product-facts-price">${esc(price)}</strong></li>
            <li><span>ទីតាំង</span><strong>${ic('pin',14)} ${esc(normalizeKhLocation(item.location))}</strong></li>
          </ul>
          <section class="listing-poster-detail">
            <div class="listing-poster-detail-avatar">${item.poster?.avatar_url ? `<img src="${esc(item.poster.avatar_url)}" alt="">` : esc(Array.from(item.poster?.display_name || '7')[0])}</div>
            <div class="listing-poster-detail-copy"><small>អ្នកផុសប្រកាសនេះ</small><b>${esc(item.poster?.display_name || 'អ្នកប្រើប្រាស់')}</b><time>${item.created_at ? timeAgoKm(item.created_at) : ''}</time></div>
            <button type="button" class="listing-poster-chat" data-listing-chat>${ic('chat',16)} ឆាតជាមួយអ្នកផុស</button>
          </section>
          <section class="product-detail-description">
            <h2>${ic('file',18)} ការពិពណ៌នា</h2>
            <div class="product-spec-grid detail-spec-grid">${facts.filter(([,value])=>value!==null&&value!==undefined&&String(value).trim()!=='').map(([key,value])=>`<div><small>${esc(key)}</small><b>${esc(value)}</b></div>`).join('')}</div>
            <p class="product-full-description">${esc(item.description || item.short_description || 'មិនទាន់មានការពិពណ៌នាលម្អិតទេ។')}</p>
            ${renderDetailMapSection(item)}
          </section>
          ${detailBottomActions(item)}
          <p class="product-meta-item">${esc(item.contact_phone || item.phone || '')}</p>
        </div>
      </section>
      <div class="product-mobile-actions listing-mobile-actions" aria-label="សកម្មភាពប្រកាស">
        <button type="button" class="listing-mobile-chat" data-listing-chat>${ic('chat',16)}<span>ឆាត</span></button>
        <button type="button" ${listingSaveButtonAttrs(item).replace('class="', 'class="listing-mobile-save ')}>${ic('heart',16)}<span>${isItemSaved(item.listing_type, item.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}</span></button>
      </div>
    </div>`, options);
  bindListingDetailActions(root, item);
  bindK24Detail(root, gallery);
  // Similar job/property cards live inside #productDetail, outside #productGrid.
  // Keep one delegated handler here so both listing types can open their detail page.
  if (root.dataset.similarListingClickReady !== 'true') {
    root.dataset.similarListingClickReady = 'true';
    root.addEventListener('click', event => {
      if (event.target.closest('[data-save-listing],[data-action="save"],.save-btn')) return;
      const listing = event.target.closest('[data-action="view-listing"]');
      if (!listing || !root.contains(listing)) return;
      event.preventDefault();
      void openMarketplaceListing(listing.dataset.type, listing.dataset.id);
    });
  }
  root.querySelectorAll('[data-listing-chat]').forEach(button => button.addEventListener('click', () => { void startListingPosterChat(item); }));
  root.querySelectorAll('[data-job-photo]').forEach(button => button.addEventListener('click', () => openReviewPhotoViewer(gallery, Number(button.dataset.jobPhoto) || 0)));
  root.querySelectorAll('[data-shared-listing-image]').forEach(button => button.addEventListener('click', () => {
    const index = Number(button.dataset.sharedListingImage);
    if (!gallery[index]) return;
    const main = root.querySelector('.product-listing-main-image');
    if (main) {
      main.src = gallery[index];
      setImageGalleryBlur(main.closest('.product-gallery-stage'), gallery[index]);
    }
    root.querySelectorAll('[data-shared-listing-image]').forEach(node => node.classList.toggle('active', node === button));
  }));
}

const storefrontProductCountCache = new Map();

async function refreshProductStoreCount(vendorId) {
  const id = String(vendorId || '');
  if (!id) return;
  const target = $('productDetail')?.querySelector('[data-store-product-count]');
  if (!target) return;
  const cached = storefrontProductCountCache.get(id);
  if (cached && Date.now() - cached.at < 30000) {
    target.textContent = Number(cached.count).toLocaleString('km-KH');
    return;
  }
  try {
    const result = await api('/api/products?page=1&limit=1&vendor_id=' + encodeURIComponent(id) + '&include_out_of_stock=true');
    const count = Number(result.total);
    if (!Number.isFinite(count) || count < 0) return;
    storefrontProductCountCache.set(id, { count, at: Date.now() });
    const currentTarget = $('productDetail')?.querySelector('[data-store-product-count]');
    if (currentTarget && currentTarget.dataset.storeProductCount === id) {
      currentTarget.textContent = count.toLocaleString('km-KH');
    }
  } catch (error) {
    console.warn('Could not refresh storefront product count:', error.message);
  }
}
// Phone product page: a section opens in a side panel (same look as the cart) instead of
// stretching the page. The section node is moved in and moved back, so its listeners stay.
const PRODUCT_SHEET_SECTIONS = {
  spec: '.product-spec-section',
  desc: '.product-description-copy',
  warranty: '.product-warranty-section',
  location: '.detail-location-layout',
  reviews: '.product-trust-reviews-grid'
};
let productSheetPlaceholder = null;
let productSheetHistory = false;
let productSheetGlobalsBound = false;
function ensureProductSheet() {
  let sheet = $('productSheet');
  if (sheet) return sheet;
  sheet = document.createElement('div');
  sheet.className = 'modal cart-drawer product-sheet';
  sheet.id = 'productSheet';
  sheet.setAttribute('aria-hidden', 'true');
  sheet.innerHTML = `<section class="cart-panel product-sheet-panel" role="dialog" aria-modal="true" aria-labelledby="productSheetTitle"><header class="cart-head product-sheet-head"><button type="button" class="product-sheet-back" data-close-product-sheet aria-label="ត្រឡប់ក្រោយ" title="ត្រឡប់ក្រោយ">${ic('chevronLeft', 20)}</button><h2 id="productSheetTitle"></h2><button type="button" class="cart-close" data-close-product-sheet aria-label="បិទ">${ic('x', 18)}</button></header><div class="product-sheet-body" id="productSheetBody"></div></section>`;
  // Lives inside the product page so the sections keep their product-page styles.
  const host = $('productDetail')?.querySelector('.product-detail-page') || $('productDetail') || document.body;
  host.appendChild(sheet);
  sheet.addEventListener('click', event => {
    if (event.target === sheet || event.target.closest('[data-close-product-sheet]')) dismissProductSheet();
  });
  if (!productSheetGlobalsBound) {
    productSheetGlobalsBound = true;
    document.addEventListener('keydown', event => { if (event.key === 'Escape' && $('productSheet')?.classList.contains('open')) dismissProductSheet(); });
    // Phone Back button closes the panel first, like an app.
    window.addEventListener('popstate', () => { productSheetHistory = false; if ($('productSheet')?.classList.contains('open')) closeProductSheet(); });
  }
  return sheet;
}
function openProductSheet(key, title) {
  const root = $('productDetail');
  const section = root?.querySelector(PRODUCT_SHEET_SECTIONS[key] || '');
  if (!section) return;
  closeProductSheet();
  const sheet = ensureProductSheet();
  productSheetPlaceholder = document.createComment('product-sheet');
  section.before(productSheetPlaceholder);
  $('productSheetTitle').textContent = title;
  const body = $('productSheetBody');
  body.replaceChildren(section);
  body.scrollTop = 0;
  sheet.dataset.section = key;
  openModal('productSheet');
  try { history.pushState({ productSheet: key }, '', window.location.href); productSheetHistory = true; } catch {}
}
function dismissProductSheet() {
  if (productSheetHistory && history.state?.productSheet) { history.back(); return; }
  closeProductSheet();
}
function closeProductSheet() {
  const sheet = $('productSheet');
  if (!sheet) return;
  const section = $('productSheetBody')?.firstElementChild;
  if (section && productSheetPlaceholder?.isConnected) productSheetPlaceholder.replaceWith(section);
  else productSheetPlaceholder?.remove();
  $('productSheetBody')?.replaceChildren();
  productSheetPlaceholder = null;
  if (sheet.classList.contains('open')) closeModal('productSheet');
}

function productImageDownloadUrl(imageUrl) {
  const marker = '/api/media/image/';
  const source = String(imageUrl || '');
  const markerIndex = source.indexOf(marker);
  if (markerIndex < 0) return '';
  const token = source.slice(markerIndex + marker.length).split(/[/?#]/, 1)[0];
  return token ? '/api/media/download/' + token : '';
}

function initProductImageSaveContextMenu() {
  if (document.documentElement.dataset.productImageSaveMenuReady === 'true') return;
  document.documentElement.dataset.productImageSaveMenuReady = 'true';

  const menu = document.createElement('div');
  menu.id = 'productImageSaveMenu';
  menu.className = 'product-image-save-menu';
  menu.hidden = true;
  menu.innerHTML = `<button type="button" data-save-image-context><span class="product-image-save-menu-icon">${ic('download', 16)}</span><span>រក្សាទុករូបភាពជា…</span></button>`;
  document.body.append(menu);

  let pendingUrl = '';
  const closeMenu = () => {
    menu.hidden = true;
    pendingUrl = '';
  };

  document.addEventListener('contextmenu', event => {
    const image = event.target.closest?.('#productMainImage, .product-gallery-thumb img, .product-lightbox img');
    if (!image) return;
    const downloadUrl = productImageDownloadUrl(image.currentSrc || image.src);
    if (!downloadUrl) return;

    event.preventDefault();
    pendingUrl = downloadUrl;
    menu.hidden = false;
    const left = Math.max(8, Math.min(event.clientX, window.innerWidth - menu.offsetWidth - 8));
    const top = Math.max(8, Math.min(event.clientY, window.innerHeight - menu.offsetHeight - 8));
    menu.style.left = left + 'px';
    menu.style.top = top + 'px';
  });

  document.addEventListener('click', event => {
    if (event.target.closest?.('[data-save-image-context]')) {
      event.preventDefault();
      if (pendingUrl) {
        const link = document.createElement('a');
        link.href = pendingUrl;
        link.download = 'phsar-image.webp';
        link.hidden = true;
        document.body.append(link);
        link.click();
        link.remove();
      }
      closeMenu();
      return;
    }
    if (!event.target.closest?.('#productImageSaveMenu')) closeMenu();
  });

  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') closeMenu();
  });
  window.addEventListener('scroll', closeMenu, true);
  window.addEventListener('resize', closeMenu);
}

// ===== Phone detail page (Khmer24-style), shared by products, property and jobs =====
// Photo edge to edge with back / report / save / home / share on it, 3 small photos (+N),
// title · place/time · price, buyer tips, one description list, location, poster, extra
// content (e.g. similar jobs) and a bottom bar. Shown only ≤640px.
function k24DetailHtml(o) {
  const images = (o.images || []).filter(Boolean);
  const thumbs = images;
  // Top: ⚑ ♡ share. Bottom bar starts with ⌂ (back to home), since phones have no top header.
  const icons = `<button type="button" data-detail-action="report" aria-label="រាយការណ៍">${ic('flag', 20)}</button><button type="button" ${listingSaveButtonAttrs(o.saveItem)} aria-label="រក្សាទុក">${ic('heart', 20)}</button><button type="button" data-detail-action="share" aria-label="ចែករំលែក">${ic('share', 20)}</button>`;
  const saved = isItemSaved(o.saveItem.listing_type, o.saveItem.id);
  const safetyTips = o.safetyTips || buyerSafetyTips();
  return `<div class="k24-detail${images.length ? '' : ' no-photo'}${o.photoFit === 'contain' ? ' is-photo-contain' : ''}">
      <div class="k24-sticky" aria-hidden="true">
        <button type="button" class="k24-back" data-k24-back aria-label="ត្រឡប់ក្រោយ">${ic('chevronLeft', 22)}</button>
        ${images[0] ? `<img src="${esc(images[0])}" alt="">` : ''}
        <div class="k24-sticky-copy"><b>${esc(o.title)}</b><span>${esc(o.stickyPrice || '')}</span></div>
        <div class="k24-icons">${icons}</div>
      </div>
      <div class="k24-gallery">
        <div class="k24-overlay"><button type="button" class="k24-back" data-k24-back aria-label="ត្រឡប់ក្រោយ">${ic('chevronLeft', 22)}</button><div class="k24-icons">${icons}</div></div>
        <button type="button" class="k24-main" data-k24-photo="0" aria-label="ពង្រីករូបភាព">${images[0] ? `<img src="${esc(images[0])}" alt="${esc(o.title)}">` : ic(o.placeholderIcon || 'image', 48)}</button>
        ${thumbs.length > 1 ? `<div class="k24-thumbs">${thumbs.map((url, k) => `<button type="button" class="${k === 0 ? 'is-active' : ''}" data-k24-thumb="${k}" aria-label="រូបភាព ${k + 1}"><img src="${esc(url)}" alt="" loading="lazy"></button>`).join('')}</div>` : ''}
      </div>
      <section class="k24-head">
        <h1>${esc(o.title)}</h1>
        ${o.meta ? `<p class="k24-meta">${esc(o.meta)}</p>` : ''}
        ${o.subMeta ? `<p class="k24-meta">${esc(o.subMeta)}</p>` : ''}
        ${o.saveItem?.id ? `<p class="k24-code">${postCodeChip(o.saveItem.id)}</p>` : ''}
        <p class="k24-price">${o.priceHtml || ''}</p>
      </section>
      <details class="k24-safety">
        <summary><span class="k24-safety-icon"><svg viewBox="0 0 24 24" width="26" height="26" aria-hidden="true"><path fill="currentColor" d="M10.3 3.9 1.8 18.4A2 2 0 0 0 3.5 21.4h17a2 2 0 0 0 1.7-3L13.7 3.9a2 2 0 0 0-3.4 0Z"/><path stroke="#fff" stroke-width="2.2" stroke-linecap="round" d="M12 9v5M12 17.4v.1"/></svg></span><span class="k24-safety-text"><b>${esc(o.safetyTitle || 'ព័ត៌មានសុវត្ថិភាពសម្រាប់អ្នកទិញ')}</b><small>${safetyTips.length} ការណែនាំ · ${esc(o.safetyHint || 'ចុចអានមុនទិញ')}</small></span>${ic('chevronDown', 18)}</summary>
        <ul>${safetyTips.map(tip => `<li>${ic('checkcircle', 15)}<span>${esc(tip)}</span></li>`).join('')}</ul>
      </details>
      <section class="k24-desc">
        <h2>${esc(o.descTitle || 'ការពិពណ៌នា')}</h2>
        ${(o.lines || []).length ? `<dl>${o.lines.map(([key, value]) => `<div><dt>${key}៖</dt><dd>${value}</dd></div>`).join('')}</dl>` : ''}
        <div class="k24-desc-text">${o.descHtml || ''}</div>
      </section>
      ${o.locationHtml ? `<div class="k24-map">${o.locationHtml}</div>` : ''}
      ${o.sellerHtml || ''}
      ${o.extraHtml || ''}
      <div class="k24-bar">
        <button type="button" class="k24-bar-save k24-bar-home" data-k24-home aria-label="ទំព័រដើម">${ic('store', 22)}</button>
        ${o.barHtml || ''}
      </div>
    </div>`;
}
function k24PosterHtml(item) {
  const name = item.poster?.display_name || item.company_name || 'អ្នកប្រើប្រាស់';
  return `<section class="k24-seller">
      <div class="k24-seller-row">
        <span class="k24-seller-logo">${item.poster?.avatar_url ? `<img src="${esc(item.poster.avatar_url)}" alt="">` : esc(Array.from(name)[0] || '7')}</span>
        <div class="k24-seller-copy"><small>អ្នកផុសប្រកាសនេះ</small><b>${esc(name)}</b></div>
      </div>
    </section>`;
}
function bindK24Detail(root, urls) {
  const main = root.querySelector('.k24-main');
  // Small photos (fixed order): show that photo big, highlight it. Only the big photo opens full screen.
  root.querySelectorAll('.k24-thumbs [data-k24-thumb]').forEach(btn => btn.addEventListener('click', () => {
    const i = Number(btn.dataset.k24Thumb) || 0;
    const mainImg = main?.querySelector('img');
    if (!mainImg || !urls[i]) return;
    mainImg.src = urls[i];
    main.dataset.k24Photo = String(i);
    root.querySelectorAll('.k24-thumbs [data-k24-thumb]').forEach(b => b.classList.toggle('is-active', b === btn));
    btn.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'center' });
  }));
  // Grey shimmer (skeleton) behind each photo until it has loaded, instead of a black box.
  root.querySelectorAll('.k24-main img, .k24-thumbs img').forEach(img => {
    const box = img.parentElement;
    const done = () => box.classList.add('is-loaded');
    if (img.complete && img.naturalWidth) done(); else { box.classList.remove('is-loaded'); img.addEventListener('load', done, { once: true }); }
  });
  main?.querySelector('img')?.addEventListener('load', () => main.classList.add('is-loaded'));
  main?.addEventListener('click', () => { if (urls.length) openReviewPhotoViewer(urls, Number(main.dataset.k24Photo) || 0); });
  root.querySelectorAll('[data-k24-back]').forEach(btn => btn.addEventListener('click', () => { if (history.length > 1) history.back(); else void showView('home'); }));
  root.querySelectorAll('[data-k24-home]').forEach(btn => btn.addEventListener('click', () => { closeProductSheet?.(); void showView('home'); window.scrollTo({ top: 0, behavior: 'instant' }); }));
  bindK24StickyHeader();
}
// Phone product page: the compact header (back · photo · title · price) appears once the big photo scrolls away.
let k24StickyBound = false;
function bindK24StickyHeader() {
  const update = () => {
    const view = $('view-product');
    const gallery = view?.classList.contains('active') ? view.querySelector('.k24-gallery') : null;
    const show = Boolean(gallery && gallery.offsetParent !== null && gallery.getBoundingClientRect().bottom < 60);
    document.body.classList.toggle('k24-sticky-on', show);
  };
  if (!k24StickyBound) { k24StickyBound = true; window.addEventListener('scroll', update, { passive: true }); }
  update();
}
function renderProductDetail(options = {}) {
  const root = $('productDetail');
  const p = state.currentProduct;
  const vendorRecord = state.currentVendor || p?.vendors || p?.vendor || {};
  if (!p) return;
  if (p.listing_type === 'job' || p.listing_type === 'real_estate') {
    renderMarketplaceListingInProductDetail(p, options);
    return;
  }
  const v = {
    id: vendorRecord.id || p.vendor_id || null,
    store_name: vendorRecord.store_name || p.store_name || 'ហាងអ្នកលក់',
    store_logo_url: vendorRecord.store_logo_url || vendorRecord.logo_url || p.store_logo_url || null,
    status: vendorRecord.status || p.vendor_status || 'pending',
    active_listings: Number(vendorRecord.active_listings || 0),
    total_views: Number(vendorRecord.total_views || 0),
    review_count: Number(vendorRecord.review_count || 0),
    rating: Number(vendorRecord.rating || 0),
    reviews: Array.isArray(vendorRecord.reviews) ? vendorRecord.reviews : []
  };

  const descriptions = productDescriptionParts(p);
  const shortCaptionContent = productDetailContentParts(descriptions.short);
  const detailContent = productDetailContentParts(descriptions.full || descriptions.short);
  detailContent.promotions = [...new Set([...shortCaptionContent.promotions, ...detailContent.promotions])];
  detailContent.freeGifts = [...new Set([...shortCaptionContent.freeGifts, ...detailContent.freeGifts])];
  const images = (p.product_images || []).filter((i) => i.image_url);
  const videoId = youtubeVideoId(p.youtube_video_url);
  const hasVideo = Boolean(videoId);
  const galleryCount = images.length + (hasVideo ? 1 : 0);
  if (!images.length && hasVideo) state.productGalleryVideoActive = true;
  const activeImage = images[state.productGalleryIndex] || images[0];
  const selectedVariant = (p.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || (p.variants || [])[0] || null;
  if (selectedVariant && !state.currentVariantId) state.currentVariantId = selectedVariant.id;
  const effectivePrice = selectedVariant ? Number(selectedVariant.price) : Number(p.price);
  // In stock unless the seller marked it out of stock.
  const stockItem = selectedVariant || p;
  const stockLeft = stockQuantityOf(stockItem);
  const inStock = isInStock(stockItem.stock, stockLeft);
  const stockLabel = !inStock ? 'អស់ស្តុក' : stockLeft !== null ? 'នៅសល់ ' + stockLeft : 'មានស្តុក';
  const related = state.products.filter((item) => String(item.id) !== String(p.id) && (item.category === p.category || String(item.vendor_id) === String(p.vendor_id))).slice(0, 6);

  const galleryHtml = galleryCount
    ? `<div class="product-gallery-stage ${state.productGalleryVideoActive && hasVideo ? 'is-video' : ''}">${activeImage ? `<img id="productMainImage" src="${esc(activeImage.image_url)}" alt="${esc(p.title)}" data-gallery-zoom>` : ic('image', 48)}<span class="product-gallery-views" title="អ្នកចូលមើល" aria-label="អ្នកចូលមើល">${ic('eye', 14)} <b>${Number(p.view_count || 0).toLocaleString()}</b></span><button type="button" class="product-gallery-zoom" data-gallery-zoom-button aria-label="ពង្រីករូបភាព" title="ពង្រីករូបភាព">${ic('maximize', 17)}</button>${galleryCount > 1 ? `<button type="button" class="product-gallery-arrow prev" data-gallery-step="-1" aria-label="រូបភាពមុន">${ic('chevronLeft', 18)}</button><button type="button" class="product-gallery-arrow next" data-gallery-step="1" aria-label="រូបភាពបន្ទាប់">${ic('chevronRight', 18)}</button>` : ''}<span class="product-gallery-counter">${state.productGalleryVideoActive && hasVideo ? galleryCount : state.productGalleryIndex + 1} / ${galleryCount}</span></div><div class="product-gallery-thumbs" id="productGalleryThumbs">${images.map((im, i) => `<button type="button" class="product-gallery-thumb ${!state.productGalleryVideoActive && i === state.productGalleryIndex ? 'active' : ''}" data-image="${i}"><img src="${esc(im.image_url)}" alt=""></button>`).join('')}${hasVideo ? `<button type="button" class="product-gallery-thumb product-gallery-video-thumb ${state.productGalleryVideoActive ? 'active' : ''}" data-gallery-video aria-label="មើលវីដេអូ YouTube"><img src="https://img.youtube.com/vi/${videoId}/hqdefault.jpg" alt="YouTube video"><span>${ic('play',18)}</span></button>` : ''}</div>`
    : `<div class="product-gallery-stage">${ic('image', 48)}</div>`;

  const reviewItems = (v.reviews || []).slice(0, 5);
  const reviewTotal = Number(v.review_count || reviewItems.length || 0);
  const average = Number(v.rating || 0);
  const reviewedOrderIds = new Set((v.reviews || []).map(review => String(review.order_id || '')));
  const eligibleReviewOrders = state.session
    ? (state.myOrders || []).filter(order =>
        order.status === 'completed' &&
        !reviewedOrderIds.has(String(order.id)) &&
        (order.order_items || []).some(item => String(item.vendor_id) === String(v.id) && item.fulfillment_status === 'completed')
      )
    : [];
  const reviewFormHtml = !state.session
    ? `<div class="product-review-gate"><p>ចូលគណនី និងទិញទំនិញពីហាងនេះ ដើម្បីអាចវាយតម្លៃអ្នកលក់បាន។</p><button type="button" data-review-login>ចូលគណនី</button></div>`
    : eligibleReviewOrders.length
      ? `<form id="productReviewForm" class="product-review-form" data-rating="5">
          <h3>ចែករំលែកបទពិសោធន៍ទិញទំនិញ</h3>
          <p>ជ្រើសរើសផ្កាយ ១ ដល់ ៥ និងសរសេរមតិយោបល់របស់អ្នក។</p>
          <div class="product-review-star-picker" role="group" aria-label="ការវាយតម្លៃផ្កាយ">
            ${[1,2,3,4,5].map(value => `<button type="button" class="${value <= 5 ? 'active' : ''}" data-review-rating="${value}" aria-label="${value} ផ្កាយ" aria-pressed="${value === 5}">★</button>`).join('')}
          </div>
          <label><span>ការបញ្ជាទិញដែលបានបញ្ចប់</span><select name="order_id" class="field" required>${eligibleReviewOrders.map(order => `<option value="${esc(order.id)}">#${esc(String(order.id).slice(0,8))} · ${fmtDate(order.created_at)}</option>`).join('')}</select></label>
          <label><span>មតិយោបល់ (មិនចាំបាច់)</span><textarea name="comment" class="field" rows="3" maxlength="1200" placeholder="សរសេរអំពីគុណភាពទំនិញ និងសេវាកម្មរបស់ហាង..."></textarea></label>
          <div class="review-photo-picker"><span>រូបភាព (មិនចាំបាច់ · អតិបរមា ៥)</span><div class="review-photo-list" id="reviewPhotoList"><label class="review-photo-add" aria-label="បន្ថែមរូបភាព">${ic('camera', 20)}<small>បន្ថែមរូប</small><input type="file" id="reviewPhotoInput" accept="image/jpeg,image/png,image/webp" multiple hidden></label></div></div>
          <button type="submit" class="product-review-submit">ផ្ញើការវាយតម្លៃ</button>
        </form>`
      : `<div class="product-review-gate"><p>${reviewedOrderIds.size ? 'អ្នកបានវាយតម្លៃការបញ្ជាទិញដែលមានរួចហើយ។' : 'អាចវាយតម្លៃបានក្រោយពេលការបញ្ជាទិញពីហាងនេះត្រូវបានបញ្ចប់។'}</p></div>`;

  // Vehicles (cars, motorbikes, bikes…) are arranged by chat, not bought by cart.
  const contactOnly = p.category === 'vehicles';
  // Phones: long sections open in a side panel (like the cart) from these rows.
  const specEntries = productDetailSpecEntries(p);
  const narrativeLine = String(detailContent.narrative || '').split(/\n/).map(line => line.trim()).find(Boolean) || '';
  const locationLine = [p.location, p.address].filter(Boolean).join(' · ');
  const sheetRows = [
    ['spec', 'sliders', 'លក្ខណៈបច្ចេកទេស', specEntries.slice(0, 3).map(([, value]) => value).join(' · ') || (detailContent.freeGifts.length ? detailContent.freeGifts.slice(0, 2).join(' · ') : '')],
    ['desc', 'file', 'ការពិពណ៌នា', narrativeLine],
    detailContent.warranty.length ? ['warranty', 'shield-check', 'ការធានា', detailContent.warranty.join(' · ')] : null,
    (locationLine || (p.specifications && p.specifications.google_map_url) || p.google_map_url) ? ['location', 'pin', 'ទីតាំង', locationLine] : null,
    ['reviews', 'star', 'ការវាយតម្លៃពីអ្នកទិញ', reviewTotal ? '★ ' + average.toFixed(1) + ' · ' + reviewTotal + ' ការវាយតម្លៃ' : '']
  ].filter(Boolean);
  const sheetMenuHtml = `<nav class="product-sheet-menu" aria-label="ព័ត៌មានលម្អិត">${sheetRows.map(([key, icon, label, hint]) => `<button type="button" class="product-sheet-row" data-product-sheet="${key}"><span class="product-sheet-row-icon" aria-hidden="true">${ic(icon, 17)}</span><span class="product-sheet-row-text"><b>${label}</b>${hint ? `<small data-user-content>${esc(hint)}</small>` : ''}</span><span class="product-sheet-row-arrow" aria-hidden="true">${ic('chevronRight', 16)}</span></button>`).join('')}</nav>`;
  // Phone layout (Khmer24-style): photo edge to edge, title / place · time / price, buyer tips,
  // one description list, map, seller, similar items, and a bottom bar. Shown only ≤640px.
  const k24Saved = isItemSaved('product', p.id);
  const k24Phone = String(vendorRecord.contact_phone || p.specifications?.contact_phone || '').trim();
  const k24Place = cardLocation(p.location) || p.location || '';
  const k24Old = !selectedVariant && discountPercent(p.original_price, effectivePrice) ? money(p.original_price) : '';
  const k24Lines = [
    ['ID', esc(selectedVariant?.sku || displayProductCode(p))],
    ['អ្នកមើល', Number(p.view_count || 0).toLocaleString('en-US')],
    ['ប្រភេទ', `<span class="k24-link">${esc(CATEGORIES[p.category] || p.category || 'ទំនិញ')}</span>`],
    ...specEntries.map(([key, value]) => [esc(key), esc(value)]),
    !contactOnly ? ['ស្តុក', esc(stockLabel)] : null
  ].filter(Boolean);
  const k24Html = k24DetailHtml({
    saveItem: { ...p, listing_type: 'product' },
    images: images.map(im => im.image_url),
    title: p.title,
    meta: [k24Place, timeAgoKm(p.created_at)].filter(Boolean).join(' · '),
    priceHtml: `<b>${money(effectivePrice)}</b>${k24Old ? `<s>${k24Old}</s>` : ''}`,
    stickyPrice: money(effectivePrice),
    lines: k24Lines,
    descHtml: renderProductDescriptionHtml(detailContent.narrative || ''),
    locationHtml: renderProductDetailLocation(p),
    sellerHtml: `<section class="k24-seller">
        <div class="k24-seller-row">
          <span class="k24-seller-logo">${v.store_logo_url ? `<img src="${esc(v.store_logo_url)}" alt="">` : esc(Array.from(v.store_name || '7')[0])}</span>
          <div class="k24-seller-copy"><b>${esc(v.store_name)}${v.status === 'approved' ? verifiedStoreBadge('') : ''}</b>${vendorRecord.public_shop_id ? `<small>@${esc(vendorRecord.public_shop_id)}</small>` : ''}<small>${ic('package', 13)} <span data-store-product-count="${esc(v.id || '')}">${Number(v.active_listings || 0).toLocaleString('en-US')}</span> ទំនិញ${reviewTotal ? ` · ★ ${average.toFixed(1)}` : ''}</small></div>
        </div>
        <div class="k24-seller-actions"><button type="button" class="k24-soft k24-wide" data-product-action="store">មើលហាង</button></div>
      </section>`,
    barHtml: contactOnly
      ? `${k24Phone ? `<a class="k24-bar-call" href="tel:${esc(k24Phone.replace(/[^\d+]/g, ''))}">${ic('phone', 18)} ហៅ</a>` : ''}<button type="button" class="k24-bar-chat" data-product-action="chat">${ic('chat', 18)} ឆាត</button>`
      : `<button type="button" class="k24-bar-cart" data-product-action="cart" aria-label="បញ្ចូលកន្ត្រក">${ic('cart', 20)}</button><button type="button" class="k24-bar-call" data-product-action="chat">${ic('chat', 18)} ឆាត</button><button type="button" class="k24-bar-chat" data-product-action="buy">ទិញឥឡូវនេះ</button>`
  });
  renderProductDetailMarkup($('productDetail'), `
  <div class="product-detail-page${contactOnly ? ' is-contact-only' : ''}">
    ${k24Html}
    <section class="product-hero-grid">
      <div class="product-detail-gallery">${galleryHtml}</div>
      <div class="product-detail-info">

        <div class="product-heading-block">
          <nav class="product-crumbs" aria-label="ទីតាំងទំព័រ"><button type="button" data-product-crumb="home">ទំព័រដើម</button><span aria-hidden="true">›</span>${p.category ? `<button type="button" data-product-crumb="category">${esc(CATEGORIES[p.category] || p.category)}</button>` : ''}</nav>
          <h1 class="product-detail-title">${esc(p.title)}</h1>
          <div class="product-posted-date">
            <time datetime="${esc(p.created_at || '')}">${fmtDate(p.created_at)}</time>
            <span class="product-meta-separator" aria-hidden="true">·</span>
            <span class="product-category-badge">${esc(CATEGORIES[p.category] || p.category || 'ទំនិញ')}</span>
            <span class="product-meta-separator" aria-hidden="true">·</span>
            <span class="product-detail-id" aria-label="លេខសម្គាល់ទំនិញ">
              <code>${esc(selectedVariant?.sku || displayProductCode(p))}</code>
              <button type="button" data-copy-product-code="${esc(selectedVariant?.sku || displayProductCode(p))}" aria-label="ចម្លងលេខសម្គាល់ទំនិញ" title="ចម្លងលេខសម្គាល់ទំនិញ">${ic('clipboard',13)}</button>
            </span>
          </div>
          <div class="product-price-stock-row">
            <strong class="product-facts-price">${money(effectivePrice)}</strong>${!selectedVariant && discountPercent(p.original_price, effectivePrice) ? `<s class="product-facts-old">${money(p.original_price)}</s><em class="pr-off">-${discountPercent(p.original_price, effectivePrice)}%</em>` : ''}
            <span class="product-stock-badge ${inStock ? '' : 'is-out'}">${ic(inStock ? 'checkcircle' : 'xcircle', 14)} ${stockLabel}</span>
          </div>
          ${p.variants?.length ? `<section class="product-variant-picker"><b>ជ្រើសរើសជម្រើស</b><div class="product-variant-options">${p.variants.map(variant => `<button type="button" data-product-variant="${esc(variant.id)}" class="${String(selectedVariant?.id) === String(variant.id) ? 'is-selected' : ''}" aria-pressed="${String(selectedVariant?.id) === String(variant.id)}" ${Number(variant.stock) <= 0 ? 'disabled' : ''}><span>${esc(variant.option_value)}</span>${Number(variant.stock) <= 0 ? '<small class="product-variant-stock">អស់ស្តុក</small>' : ''}</button>`).join('')}</div></section>` : ''}
          <div class="product-primary-actions">
            ${contactOnly ? `
            <button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="product-chat-primary ')}>${ic('heart', 18)} ${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}</button>` : `<button type="button" class="product-buy-primary" data-product-action="buy">${ic('bag', 18)} ទិញឥឡូវនេះ</button>
            <button type="button" class="product-chat-primary product-cart-primary" data-product-action="cart">${ic('cart', 18)} បញ្ចូលកន្ត្រក</button>
            <button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="product-save-icon ')} aria-label="${isItemSaved('product', p.id) ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}">${ic('heart', 20)}</button>
            `}
          </div>
          ${detailContent.promotions.length ? `<div class="product-short-caption-offers" aria-label="ប្រូម៉ូសិន">
            ${detailContent.promotions.map(offer => `<div class="product-short-offer"><span class="product-short-offer-label">${ic('tag', 13)} ប្រូម៉ូសិន</span><span>${esc(offer)}</span></div>`).join('')}
          </div>` : ''}
        </div>


        <section class="product-seller-card">
          <div class="product-seller-heading">
            <div class="product-seller-logo">${v.store_logo_url ? `<img src="${esc(v.store_logo_url)}" alt="${esc(v.store_name)}" loading="lazy" decoding="async">` : `<span class="product-seller-logo-fallback">${ic('store', 22)}</span>`}</div>
            <div class="product-seller-identity">
              <b>${esc(v.store_name || 'ហាងអ្នកលក់')}${v.status === 'approved' ? verifiedStoreBadge('') : ''}</b>
              <div class="product-seller-actions"><button type="button" class="product-chat-primary product-seller-chat" data-product-action="chat" aria-label="ឆាតជាមួយអ្នកលក់">${ic('chat', 18)} ឆាត</button><button type="button" class="product-store-button" data-product-action="store">${ic('store', 15)} មើលហាង</button></div>
            </div>
          </div>
          <div class="product-seller-metrics" aria-label="ស្ថិតិហាង">
            <div class="product-seller-metric"><span class="product-seller-metric-icon" aria-hidden="true">${ic('package', 12)}</span><b data-store-product-count="${esc(v.id || '')}">${Number(v.active_listings || 0).toLocaleString('km-KH')}</b><small>ទំនិញ</small></div>
            <div class="product-seller-metric"><span class="product-seller-metric-icon" aria-hidden="true">${ic('eye', 12)}</span><b>${Number(v.total_views || 0).toLocaleString()}</b><small>អ្នកមើល</small></div>
            <div class="product-seller-metric"><span class="product-seller-metric-icon" aria-hidden="true">${ic('star', 12)}</span><b>${reviewTotal}</b><small>វាយតម្លៃ</small></div>
          </div>
        </section>

        ${sheetMenuHtml}

        <article class="product-detail-description">
          <section class="product-spec-section">
            <h2>${ic('sliders', 18)} លក្ខណៈបច្ចេកទេស</h2>
            <div class="product-spec-layout">
              <div class="product-spec-primary">
                <h3>ព័ត៌មានបច្ចេកទេសសំខាន់ៗ</h3>
                <div class="product-spec-list is-two-col">
                  ${productDetailSpecEntries(p).map(([key,value])=>`<p class="product-spec-item"><strong>${esc(key)}</strong><span>${esc(value)}</span></p>`).join('') || '<p class="product-spec-empty">មិនទាន់មានទិន្នន័យបច្ចេកទេសដែលបានបញ្ជាក់ទេ។</p>'}
                </div>
              </div>
              ${renderProductSpecSidePanel(p, detailContent.freeGifts)}
            </div>
          </section>
          <section class="product-description-copy">
            <h2>${ic('file', 18)} ការពិពណ៌នា</h2>
            <div class="product-full-description product-narrative-description">${renderProductDescriptionHtml(detailContent.narrative || 'មិនទាន់មានការពិពណ៌នាលម្អិតទេ។')}</div>
          </section>

          ${detailContent.warranty.length ? `<section class="product-warranty-section">
            <h2>${ic('shield-check', 18)} ការធានា</h2>
            <p>${detailContent.warranty.map(esc).join(' · ')}</p>
          </section>` : ''}
          ${renderProductDetailLocation(p, { productSafety: true })}
          ${contactOnly ? `<div class="detail-bottom-actions job-bottom-actions"><button type="button" data-detail-action="report">${ic('flag',16)} <span>រាយការណ៍</span></button><button type="button" data-detail-action="share">${ic('share',16)} <span>ចែករំលែក</span></button>${postCodeChip(p.id)}</div>` : detailBottomActions({...p,listing_type:'product'}, { save: false })}
        </article>
      </div>
    </section>

    <div class="product-trust-reviews-grid">
      ${renderProductReviewsSection(v, reviewFormHtml)}

    </div>

    ${related.length ? `<section class="product-related-section"><h2>ទំនិញស្រដៀងគ្នា</h2><div class="product-related-grid">${related.map(productCard).join('')}</div></section>` : ''}

    <div class="product-mobile-actions">
      <button type="button" data-product-action="chat">${ic('chat', 16)}<span>ឆាត</span></button>
      ${contactOnly ? `<button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="listing-mobile-save ')}>${ic('heart', 16)}<span>${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}</span></button>` : `<button type="button" class="product-mobile-cart" data-product-action="cart">${ic('cart', 16)}<span>បញ្ចូលកន្ត្រក</span></button><button type="button" ${listingSaveButtonAttrs({...p,listing_type:'product'}).replace('class="', 'class="product-mobile-save ')} aria-label="${isItemSaved('product', p.id) ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${isItemSaved('product', p.id) ? 'បានរក្សាទុក' : 'រក្សាទុក'}">${ic('heart', 18)}</button><button type="button" class="brand-gradient product-mobile-buy" data-product-action="buy">${ic('bag', 16)}<span>ទិញឥឡូវនេះ</span></button>`}
    </div>
  </div>`, options);

  // Populate the adjacent details popup for product listings as well as jobs/properties.
  closeProductSheet();
  $('productDetail').querySelectorAll('[data-product-sheet]').forEach(row => row.addEventListener('click', () => openProductSheet(row.dataset.productSheet, row.querySelector('b')?.textContent || '')));

  const copyProductIdButton = $('productDetail').querySelector('[data-copy-product-code]');
  copyProductIdButton?.addEventListener('click', event => {
    event.preventDefault();
    event.stopPropagation();
    void copyProductCode(copyProductIdButton);
  });

  $('productDetail').querySelectorAll('[data-product-variant]').forEach(button => button.addEventListener('click', () => {
    const variant = (p.variants || []).find(item => String(item.id) === String(button.dataset.productVariant));
    if (!variant) return;
    state.currentVariantId = variant.id;
    renderProductDetail();
  }));
  bindListingDetailActions($('productDetail'), {...p,listing_type:'product'});
  $('productDetail').querySelector('[data-product-crumb="home"]')?.addEventListener('click', () => void showView('home'));
  $('productDetail').querySelector('[data-product-crumb="category"]')?.addEventListener('click', () => openCategoryPage(p.category, 'all'));
  bindK24Detail($('productDetail'), images.map(im => im.image_url));
  $('productDetail').querySelector('[data-review-login]')?.addEventListener('click', () => openAuth('login'));
  $('productReviews')?.addEventListener('click', event => {
    const filterButton = event.target.closest('[data-review-filter]');
    if (filterButton) {
      state.reviewFilter = state.reviewFilter === filterButton.dataset.reviewFilter ? 'all' : filterButton.dataset.reviewFilter;
      const y = window.scrollY; renderProductDetail(); window.scrollTo(0, y);
      return;
    }
    const photo = event.target.closest('[data-review-photo]');
    if (photo) {
      const review = (v.reviews || []).find(r => String(r.id || '') === photo.dataset.reviewId);
      const urls = review?.images?.length ? review.images : [photo.dataset.reviewPhoto];
      openReviewPhotoViewer(urls, Math.max(0, Number(photo.dataset.photoIndex) || 0));
    }
  });
  const reviewForm = $('productReviewForm');
  const reviewPhotos = [];
  const drawReviewPhotos = () => {
    const listEl = $('reviewPhotoList');
    if (!listEl) return;
    listEl.querySelectorAll('.review-photo-item').forEach(el => { URL.revokeObjectURL(el.dataset.url); el.remove(); });
    const add = listEl.querySelector('.review-photo-add');
    reviewPhotos.forEach((file, index) => {
      const url = URL.createObjectURL(file);
      const item = document.createElement('span');
      item.className = 'review-photo-item';
      item.dataset.url = url;
      item.innerHTML = '<img src="' + url + '" alt=""><button type="button" data-review-photo-remove="' + index + '" aria-label="ដករូបនេះចេញ">' + ic('x', 12) + '</button>';
      listEl.insertBefore(item, add);
    });
    if (add) add.hidden = reviewPhotos.length >= 5;
  };
  $('reviewPhotoInput')?.addEventListener('change', event => {
    const allowed = ['image/jpeg', 'image/png', 'image/webp'];
    for (const file of Array.from(event.target.files || [])) {
      if (reviewPhotos.length >= 5) { toast('អាចដាក់រូបបានអតិបរមា ៥ រូប។', 'warning'); break; }
      if (!allowed.includes(file.type) || file.size > 20 * 1024 * 1024) { toast('សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។', 'warning'); continue; }
      reviewPhotos.push(file);
    }
    event.target.value = '';
    drawReviewPhotos();
  });
  $('reviewPhotoList')?.addEventListener('click', event => {
    const remove = event.target.closest('[data-review-photo-remove]');
    if (remove) { reviewPhotos.splice(Number(remove.dataset.reviewPhotoRemove), 1); drawReviewPhotos(); }
  });
  if (reviewForm) {
    reviewForm.querySelectorAll('[data-review-rating]').forEach(star => star.addEventListener('click', () => {
      const rating = Number(star.dataset.reviewRating);
      reviewForm.dataset.rating = String(rating);
      reviewForm.querySelectorAll('[data-review-rating]').forEach(option => {
        const active = Number(option.dataset.reviewRating) <= rating;
        option.classList.toggle('active', active);
        option.setAttribute('aria-pressed', String(Number(option.dataset.reviewRating) === rating));
      });
    }));
    reviewForm.addEventListener('submit', async event => {
      event.preventDefault();
      if (!requireLogin()) return;
      const submit = reviewForm.querySelector('[type="submit"]');
      submit.disabled = true;
      try {
        const body = new FormData();
        body.append('order_id', new FormData(reviewForm).get('order_id') || '');
        body.append('rating', String(Number(reviewForm.dataset.rating || 5)));
        body.append('comment', new FormData(reviewForm).get('comment') || '');
        reviewPhotos.forEach(file => body.append('images', file));
        const result = await apiUploadWithProgress('/api/vendors/' + encodeURIComponent(v.id) + '/reviews', body, progress => {
          if (reviewPhotos.length) submit.textContent = 'កំពុងផ្ញើ ' + progress + '%';
        });
        if (result?.error) throw new Error(result.error);
        const refreshed = await api('/api/vendors/' + encodeURIComponent(v.id) + '/ratings');
        state.currentVendor = refreshed.data;
        renderProductDetail();
        toast('បានផ្ញើការវាយតម្លៃរួចរាល់។');
      } catch (error) {
        toast(error.message || 'មិនអាចផ្ញើការវាយតម្លៃបានទេ។','error');
        submit.disabled = false;
      }
    });
  }
  // A blurred copy of the current photo fills the empty bands around it (see .product-gallery-stage::before).
  const setGalleryBlur = (stage, url) => {
    if (!stage || !url) return;
    stage.style.setProperty('--gallery-bg', 'url("' + String(url).replace(/["\\]/g, '\\$&') + '")');
  };

  const updateGallery = (idx) => {
    if (!galleryCount) return;
    const nextIndex = (idx + galleryCount) % galleryCount;
    state.productGalleryVideoActive = Boolean(hasVideo && nextIndex === images.length);
    if (!state.productGalleryVideoActive) state.productGalleryIndex = nextIndex;
    const stage = $('productDetail').querySelector('.product-gallery-stage');
    stage?.classList.toggle('is-video', state.productGalleryVideoActive);
    const currentFrame = stage?.querySelector('[data-product-gallery-video]');
    const currentImage = stage?.querySelector('#productMainImage');
    if (currentFrame) {
      if (images[state.productGalleryIndex]) {
        const image = document.createElement('img');
        image.id = 'productMainImage';
        image.src = images[state.productGalleryIndex].image_url;
        image.alt = p.title || 'រូបភាពផលិតផល';
        image.dataset.galleryZoom = '';
        currentFrame.replaceWith(image);
      } else {
        currentFrame.remove();
      }
    } else if (!state.productGalleryVideoActive && currentImage) {
      currentImage.src = images[state.productGalleryIndex].image_url;
    }
    if (!state.productGalleryVideoActive && images[state.productGalleryIndex]) setGalleryBlur(stage, images[state.productGalleryIndex].image_url);
    if (state.productGalleryVideoActive) {
      const popupVendor = p.vendors || p.vendor || {};
      openListingVideoPopup(p.youtube_video_url, p.title, {
        storeName: popupVendor.store_name || p.store_name || 'ហាងអ្នកលក់',
        storeAvatar: popupVendor.store_logo_url || popupVendor.logo_url || p.store_logo_url || '',
        listingId: p.id || '',
        vendorId: p.vendor_id || popupVendor.id || '',
        category: p.category || '',
        source: 'product-gallery',
        storeVerified: popupVendor.status === 'approved',
        productTitle: p.title || '',
        productPrice: p.price_label != null ? p.price_label : p.price,
        productImage: productImage(p) || (Array.isArray(p.image_urls) ? p.image_urls[0] : '') || p.image_url || p.cover_url || ''
      });
    }
    else closeListingVideoPopup();
    $('productGalleryThumbs')?.querySelectorAll('[data-image]').forEach((b) => b.classList.toggle('active', !state.productGalleryVideoActive && Number(b.dataset.image) === state.productGalleryIndex));
    $('productGalleryThumbs')?.querySelector('[data-gallery-video]')?.classList.toggle('active', state.productGalleryVideoActive);
    $('productGalleryThumbs')?.querySelector('.product-gallery-thumb.active')?.scrollIntoView({ block: 'nearest', inline: 'nearest', behavior: 'smooth' });
    const counter = $('productDetail').querySelector('.product-gallery-counter');
    if (counter) counter.textContent = `${state.productGalleryVideoActive ? galleryCount : state.productGalleryIndex + 1} / ${galleryCount}`;
    const zoomImage = $('productDetail').querySelector('[data-gallery-zoom]');
    if (zoomImage) zoomImage.onclick = openProductLightbox;
    if (state.productLightboxOpen && !state.productGalleryVideoActive) updateProductLightbox();
    if (state.productGalleryVideoActive && state.productLightboxOpen) closeProductLightbox();
  };

  $('productDetail').querySelectorAll('[data-image]').forEach((b) => b.addEventListener('click', () => updateGallery(Number(b.dataset.image))));
  $('productDetail').querySelector('[data-gallery-video]')?.addEventListener('click', () => updateGallery(images.length));
  $('productDetail').querySelectorAll('[data-gallery-step]').forEach((b) => b.addEventListener('click', () => {
    const current = state.productGalleryVideoActive ? images.length : state.productGalleryIndex;
    updateGallery(current + Number(b.dataset.galleryStep));
  }));
  // Swipe left/right on the main image (phones and tablets) moves through the album.
  const galleryStage = $('productDetail').querySelector('.product-gallery-stage');
  if (galleryStage && !state.productGalleryVideoActive) setGalleryBlur(galleryStage, images[state.productGalleryIndex]?.image_url);
  // Size the photo frame to the album's first photo (between portrait 4:5 and wide 16:10),
  // so photos fill the frame instead of floating in empty bands. Stays fixed while browsing.
  if (galleryStage && images[0]?.image_url) {
    const probe = new Image();
    probe.onload = () => {
      if (!probe.naturalWidth || !probe.naturalHeight || !galleryStage.isConnected) return;
      const ratio = Math.min(1.6, Math.max(0.8, probe.naturalWidth / probe.naturalHeight));
      galleryStage.style.setProperty('--gallery-ratio', ratio.toFixed(3));
    };
    probe.src = images[0].image_url;
  }
  if (galleryStage && galleryCount > 1) {
    let touchStartX = null, touchStartY = null;
    galleryStage.addEventListener('touchstart', (event) => { const t = event.touches[0]; touchStartX = t.clientX; touchStartY = t.clientY; }, { passive: true });
    galleryStage.addEventListener('touchend', (event) => {
      if (touchStartX == null) return;
      const t = event.changedTouches[0];
      const dx = t.clientX - touchStartX, dy = t.clientY - touchStartY;
      touchStartX = touchStartY = null;
      if (Math.abs(dx) < 40 || Math.abs(dx) < Math.abs(dy) * 1.3) return;
      const current = state.productGalleryVideoActive ? images.length : state.productGalleryIndex;
      const next = current + (dx < 0 ? 1 : -1);
      if (next >= 0 && next < images.length) updateGallery(next);
    }, { passive: true });
  }
  const initialZoomImage = $('productDetail').querySelector('[data-gallery-zoom]');
  if (initialZoomImage) initialZoomImage.onclick = openProductLightbox;
  $('productDetail').querySelector('[data-gallery-zoom-button]')?.addEventListener('click', openProductLightbox);

  $('productDetail').querySelectorAll('[data-product-action]').forEach((btn) => {
    btn.addEventListener('click', () => {
      const kind = btn.dataset.productAction;
      if (kind === 'store' && v.id) void openStorefront(v.id);
      if (kind === 'buy') openCheckout(p);
      if (kind === 'cart') addToCart(p, { variant: selectedVariant, price: effectivePrice });
      if (kind === 'save') Promise.resolve(saveAction(p.id, btn));
      if (kind === 'offer') {
        if (!requireLogin()) return;
        state.currentOfferProduct = {...p, price: effectivePrice, variant_id: selectedVariant?.id || null};
        $('offerProductName').textContent = `${p.title} · ${money(effectivePrice)}`;
        $('offerAmount').value = effectivePrice;
        openModal('offerModal');
      }
      if (kind === 'chat') void startBuyerSellerChat(p.id);
    });
  });

  $('productDetail').querySelector('.product-related-grid')?.addEventListener('click', (e) => {
    const save = e.target.closest('[data-action="save"]');
    if (save) { e.preventDefault(); e.stopPropagation(); Promise.resolve(saveAction(save.dataset.id, save)); return; }
    const view = e.target.closest('[data-action="view"]');
    if (view) { void openProduct(view.dataset.id, { sourceElement: view }); return; }
    const store = e.target.closest('[data-action="store"]');
    if (store) void openStorefront(store.dataset.vendorId);
  });
  void refreshProductStoreCount(v.id);
}

let productDetailZoomController = null;
function applyProductLightboxTransform() {
  if (productDetailZoomController) {
    productDetailZoomController.setZoom(state.productLightboxZoom || 1);
    return;
  }
  const image = $('productLightboxImage');
  if (!image) return;
  image.style.transform = `translate3d(${state.productLightboxPanX || 0}px, ${state.productLightboxPanY || 0}px, 0) scale(${state.productLightboxZoom || 1})`;
}
function setProductLightboxZoom(nextZoom, resetPan = false) {
  const zoom = Math.min(5, Math.max(1, Number(nextZoom) || 1));
  state.productLightboxZoom = zoom;
  if (resetPan || zoom === 1) { state.productLightboxPanX = 0; state.productLightboxPanY = 0; }
  if (productDetailZoomController) productDetailZoomController.setZoom(zoom, resetPan);
  else applyProductLightboxTransform();
}

function updateProductLightbox() {
  const images = (state.currentProduct?.product_images || []).filter((item) => item.image_url);
  const image = images[state.productGalleryIndex];
  if (!image) return;
  $('productLightboxImage').src = image.image_url;
  $('productLightboxCount').textContent = `${state.productGalleryIndex + 1} / ${images.length}`;
  state.productLightboxZoom = 1;
  state.productLightboxPanX = 0;
  state.productLightboxPanY = 0;
  applyProductLightboxTransform();
}

function openProductLightbox() {
  if (!(state.currentProduct?.product_images || []).some((item) => item.image_url)) return;
  state.productLightboxOpen = true;
  updateProductLightbox();
  $('productLightbox').classList.add('open');
  $('productLightbox').setAttribute('aria-hidden', 'false');
  syncBodyScrollLock();
}

function closeProductLightbox() {
  state.productLightboxOpen = false;
  $('productLightbox').classList.remove('open');
  $('productLightbox').setAttribute('aria-hidden', 'true');
  syncBodyScrollLock();
}

/* --------------------------------------------------------------------------
   9. Storefront View
   -------------------------------------------------------------------------- */
async function openStorefront(vendorId, options = {}) {
  if (!vendorId) { toast('មិនមានព័ត៌មានហាងនេះទេ។', 'warning'); return false; }
  const storeId = String(vendorId);
  const isCurrent = () => options.routeSyncNavigationId == null || options.routeSyncNavigationId === state.routeSyncNavigationId;
  Object.assign(state, {
    currentStoreId: storeId, currentStoreCategory: 'all', currentStoreSubcategory: 'all', currentStoreSearch: '',
    currentStoreProducts: [], currentStoreCategoryData: [], currentStorePage: 1, currentStoreLimit: 50,
    currentStoreTotal: 0, currentStoreLoading: true, currentStoreSkeletonVisible: true, currentStoreLoadError: false,
    currentStoreMoreLoading: false, currentStoreMoreError: false,
    currentStoreCondition: 'all', currentStorePriceMin: '', currentStorePriceMax: '', currentStoreSort: state.currentStoreSort || 'newest',
    currentStoreBrand: 'all', currentStoreKind: 'product', currentStoreListings: [], currentStoreListingCat: 'all', currentStoreMoreOpen: false
  });
  try {
    sessionStorage.setItem('ecomstore.currentStoreId', storeId);
    sessionStorage.setItem('ecomstore.activeView', 'store');
    await showView('store', { preserveScroll: Boolean(options.preserveScroll) });
    if (!isCurrent()) return false;
    void loadStoreFollow(storeId);
    const [result, catalogue, taxonomy] = await Promise.all([
      api('/api/vendors/' + encodeURIComponent(storeId) + '/ratings').catch(error => {
        console.warn('Could not load storefront ratings:', error.message);
        return { data: null };
      }),
      api('/api/products?page=1&limit=' + state.currentStoreLimit + '&vendor_id=' + encodeURIComponent(storeId) + '&include_out_of_stock=true'),
      api('/api/vendors/' + encodeURIComponent(storeId) + '/categories').catch(() => ({ data: [] }))
    ]);
    if (!isCurrent()) return false;
    state.currentStoreSkeletonVisible = false;
    state.currentStoreData = result.data || null;
    state.currentStoreProducts = catalogue.data || [];
    state.currentStoreCategoryData = taxonomy.data || [];
    state.currentStorePage = Number(catalogue.page || 1);
    state.currentStoreTotal = Number(catalogue.total || 0);
    state.currentStoreLoading = false;
    state.currentStoreLoadError = false;
    renderStorefront();
    // The shop's own jobs and real-estate posts (tabs appear only when there are some).
    Promise.all(['job', 'real_estate'].map(type => api('/api/marketplace/listings?limit=50&type=' + type + '&vendor_id=' + encodeURIComponent(storeId)).then(r => r.data || []).catch(() => [])))
      .then(([jobs, homes]) => { if (!isCurrent() || String(state.currentStoreId) !== storeId) return; state.currentStoreListings = [...jobs, ...homes]; if (state.currentStoreListings.length) renderStorefront(); });
    return true;
  } catch (error) {
    if (!isCurrent()) return false;
    state.currentStoreSkeletonVisible = false;
    state.currentStoreLoading = false;
    state.currentStoreLoadError = true;
    renderStorefront();
    console.warn('Could not load storefront:', error.message);
    return false;
  }
}

async function loadMoreStoreProducts() {
  if (!state.currentStoreId || state.currentStoreMoreLoading ||
      state.currentStorePage * state.currentStoreLimit >= state.currentStoreTotal) return;
  state.currentStoreMoreLoading = true;
  state.currentStoreMoreError = false;
  renderStorefront();
  const nextPage = state.currentStorePage + 1;
  try {
    const result = await api('/api/products?page=' + nextPage + '&limit=' +
      state.currentStoreLimit + '&vendor_id=' + encodeURIComponent(state.currentStoreId) + '&include_out_of_stock=true');
    const existing = new Set(state.currentStoreProducts.map(product => String(product.id)));
    state.currentStoreProducts = state.currentStoreProducts.concat(
      (result.data || []).filter(product => !existing.has(String(product.id)))
    );
    state.currentStorePage = Number(result.page || nextPage);
    state.currentStoreTotal = Number(result.total ?? state.currentStoreTotal);
  } catch (error) {
    state.currentStoreMoreError = true;
    console.warn('Could not load more store products:', error.message);
  } finally {
    state.currentStoreMoreLoading = false;
    renderStorefront();
  }
}


function isAuroraStorefront(data = state.currentStoreData) {
  return Boolean(data && (String(data.public_shop_id || '').toUpperCase() === 'A001' || String(data.shop_code || '').toUpperCase() === 'A001' || String(data.store_name || '').trim().toLowerCase() === 'aurora computer'));
}
function auroraProductGroup(product = {}) {
  const title=String(product.title||'').toLowerCase();
  if(title.includes('expertbook')) return 'ASUS ExpertBook';
  if(title.includes('vivobook')) return 'ASUS Vivobook';
  const type=String(product.detail_type||product.listing_details?.detail_type||'').trim();
  if(type==='Desktop PC') return 'Desktop PC';
  if(/accessor/i.test(type)) return 'Accessories';
  return type||'ផលិតផលផ្សេងៗ';
}
function auroraProductMatchesCategory(product,category) {
  const group=auroraProductGroup(product).toLowerCase();
  if(!category||category==='all') return true;
  if(category==='laptop') return group.includes('asus')||group==='laptop';
  if(category==='expertbook') return group.includes('expertbook');
  if(category==='vivobook') return group.includes('vivobook');
  if(category==='desktop') return group.includes('desktop');
  if(category==='accessories') return group.includes('accessor');
  return true;
}
const STORE_CATEGORY_LABELS = {
  computers: 'កុំព្យូទ័រ (Computers)',
  computer_accessories: 'គ្រឿងបន្លាស់កុំព្យូទ័រ (Accessories)',
  phones: 'ទូរស័ព្ទ & អេឡិចត្រូនិក',
  vehicles: 'រថយន្ត & ម៉ូតូ',
  property: 'អចលនទ្រព្យ',
  fashion: 'សម្លៀកបំពាក់',
  furniture: 'គ្រឿងសង្ហារិម'
};
function storeCategoryLabel(category) {
  const key = String(category || '').trim();
  if (!key || /^others?$/i.test(key)) return 'ផ្សេងៗ';
  return STORE_CATEGORY_LABELS[key] || key;
}
// One answer per product, used for the list, the counts and the filter so the numbers always add up.
const STORE_OTHER_SUB = '__other';
function storeCategoryOf(product) {
  const key = String(product?.category || '').trim();
  return key || 'other';
}
function storeSubcategoryOf(product) {
  const inferred = inferMarketplaceSubcategory(product);
  if (inferred) return inferred;
  const raw = String(product?.subcategory || '').trim();
  if (!raw || /^others?$/i.test(raw)) return STORE_OTHER_SUB;
  // Saved short keys such as "laptop" map to the matching sub-category name.
  const key = raw.toLowerCase().replace(/[^a-z0-9]+/g, '');
  const match = key.length > 2 && getMarketplaceSubcategories(storeCategoryOf(product)).find(option =>
    [option.slug, option.label_en, option.value].some(text => String(text || '').toLowerCase().replace(/[^a-z0-9]+/g, '').startsWith(key)));
  return match ? match.value : raw;
}
function storeSubcategoryLabel(value) {
  return value === STORE_OTHER_SUB ? 'ផ្សេងៗ' : value;
}
function storePublicProducts(products = state.currentStoreProducts) {
  return (products || []).filter(product => product && Number(product.stock) > 0);
}
function storeCategoryOptions(products = state.currentStoreProducts) {
  const taxonomy = Array.isArray(state.currentStoreCategoryData) ? state.currentStoreCategoryData : [];
  const keys = new Set(taxonomy.map(item => String(item.category || '').trim()).filter(Boolean));
  storePublicProducts(products).forEach(product => keys.add(storeCategoryOf(product)));
  return [...keys].map(key => [key, storeCategoryLabel(key)]);
}
function storeSubcategoryOptions(category = state.currentStoreCategory, products = state.currentStoreProducts) {
  if (category === 'all') return [];
  const order = getMarketplaceSubcategories(category).map(item => item.value);
  const rank = value => value === STORE_OTHER_SUB ? 999 : (order.indexOf(value) < 0 ? 500 : order.indexOf(value));
  const values = [...new Set(storePublicProducts(products).filter(p => storeCategoryOf(p) === category).map(storeSubcategoryOf))];
  return values.sort((a, b) => rank(a) - rank(b) || a.localeCompare(b)).map(value => [value, storeSubcategoryLabel(value)]);
}
function storeProductMatchesFilters(product) {
  if (Number(product.stock) <= 0) return false;
  if (state.currentStoreCategory !== 'all' && storeCategoryOf(product) !== state.currentStoreCategory) return false;
  if (state.currentStoreSubcategory !== 'all' && storeSubcategoryOf(product) !== state.currentStoreSubcategory) return false;
  if (state.currentStoreCondition && state.currentStoreCondition !== 'all') {
    const condition = String(product.condition || '').toLowerCase();
    const isNew = condition.includes('new') || condition.includes('ថ្មី');
    if (state.currentStoreCondition === 'new' ? !isNew : isNew) return false;
  }
  const price = Number(product.display_price ?? product.price);
  if (state.currentStorePriceMin !== '' && state.currentStorePriceMin != null && price < Number(state.currentStorePriceMin)) return false;
  if (state.currentStorePriceMax !== '' && state.currentStorePriceMax != null && price > Number(state.currentStorePriceMax)) return false;
  if (state.currentStoreBrand && state.currentStoreBrand !== 'all' && productBrandOf(product) !== state.currentStoreBrand) return false;
  const query = state.currentStoreSearch.trim().toLowerCase();
  return !query || (String(product.title || '') + ' ' + String(product.description || '')).toLowerCase().includes(query);
}
function storeVisibleProducts() {
  const list = state.currentStoreProducts.filter(storeProductMatchesFilters);
  const priceOf = item => Number(item.display_price ?? item.price) || 0;
  if (state.currentStoreSort === 'low') list.sort((a, b) => priceOf(a) - priceOf(b));
  else if (state.currentStoreSort === 'high') list.sort((a, b) => priceOf(b) - priceOf(a));
  else list.sort((a, b) => new Date(b.created_at || 0) - new Date(a.created_at || 0));
  return list;
}
function storeProductCount(category, subcategory = 'all') {
  return storePublicProducts().filter(p => (category === 'all' || storeCategoryOf(p) === category) && (subcategory === 'all' || storeSubcategoryOf(p) === subcategory)).length;
}
// Store catalogue laid out like a category page: main categories on top, sub-categories and filters on the left.
function storeKindCounts() {
  const other = state.currentStoreListings || [];
  return { product: storePublicProducts().length, job: other.filter(x => x.listing_type === 'job').length, real_estate: other.filter(x => x.listing_type === 'real_estate').length };
}
// Shop page: «ផលិតផល · ការងារ · អចលនទ្រព្យ» tabs, shown only when the shop really posted more than products.
function renderStoreCatalogTop() {
  const counts = storeKindCounts();
  const kinds = [['product', 'ផលិតផល'], ['job', 'ការងារ'], ['real_estate', 'អចលនទ្រព្យ']].filter(([k]) => counts[k]);
  if (kinds.length < 2) return '';
  const on = counts[state.currentStoreKind] ? state.currentStoreKind : kinds[0][0];
  return '<div class="store-kinds" role="tablist" aria-label="ប្រភេទការផុស">' + kinds.map(([k, l]) => `<button type="button" role="tab" class="${k === on ? 'is-active' : ''}" aria-selected="${k === on}" data-store-kind="${k}"><span>${esc(l)}</span><small>${counts[k]}</small></button>`).join('') + '</div>';
}
// Jobs / real-estate tab of a shop: same cards as their category pages.
function storeListingsMainHtml() {
  const kind = storeActiveKind();
  const q = String(state.currentStoreSearch || '').trim().toLowerCase();
  const cat = state.currentStoreListingCat || 'all';
  const rows = (state.currentStoreListings || []).filter(x => x.listing_type === kind && (cat === 'all' || x.category === cat) && (!q || String(x.title || '').toLowerCase().includes(q)));
  const unit = kind === 'job' ? 'ការងារ' : 'ការផុស';
  return `<div class="store-listings"><div class="store-cat-toolbar"><span class="store-cat-count">${rows.length} ${unit}</span></div>
    ${rows.length ? (kind === 'job' ? `<div class="job-cards store-job-grid">${rows.map(job => jobCardHtml(job)).join('')}</div>` : `<div class="store-home-grid">${rows.map((x, i) => marketplaceCard(x, i)).join('')}</div>`)
      : `<div class="storefront-empty"><span>${ic(kind === 'job' ? 'briefcase' : 'home', 30)}</span><strong>មិនមានការផុសដែលត្រូវនឹងការស្វែងរកទេ</strong></div>`}</div>`;
}
function storeActiveKind() {
  const counts = storeKindCounts();
  if (counts[state.currentStoreKind]) return state.currentStoreKind;
  return counts.product ? 'product' : counts.job ? 'job' : counts.real_estate ? 'real_estate' : 'product';
}

function renderStoreCatalogSidebar() {
  const kind = storeActiveKind();
  const search = '<section class="store-cat-group"><input id="storeSearchInput" type="search" placeholder="ស្វែងរកក្នុងហាងនេះ..." value="' + esc(state.currentStoreSearch) + '" class="field" aria-label="ស្វែងរកក្នុងហាងនេះ"></section>';
  if (kind !== 'product') {
    const rows = (state.currentStoreListings || []).filter(x => x.listing_type === kind);
    const cats = [...new Set(rows.map(x => x.category).filter(Boolean))];
    const label = c => kind === 'job' ? jobCategoryLabel(c) : (LISTING_TAXONOMY.real_estate?.[c]?.label_km || c);
    const cat = state.currentStoreListingCat || 'all';
    return '<aside class="store-cat-sidebar" aria-label="តម្រង">' + search + (cats.length > 1 ? '<section class="store-cat-group"><h3>ប្រភេទ</h3>' + [['all', 'ទាំងអស់', rows.length], ...cats.map(c => [c, label(c), rows.filter(x => x.category === c).length])].map(([k, l, n]) => `<button type="button" data-store-listing-cat="${esc(k)}" class="store-cat-link${k === cat ? ' active' : ''}"><span>${esc(l)}</span><small>${n}</small></button>`).join('') + '</section>' : '') + '</aside>';
  }
  const order = Object.keys(MARKETPLACE_TAXONOMY);
  const rank = key => { const i = order.indexOf(key); return i < 0 ? 99 : i; };
  const categories = storeCategoryOptions().slice().sort((x, y) => rank(x[0]) - rank(y[0]));
  const catName = (key, label) => key === 'all' ? 'ទាំងអស់' : (MARKETPLACE_TAXONOMY[key]?.label_km || label);
  const catSelect = categories.length > 1 ? '<section class="store-cat-group"><h3>ប្រភេទ</h3><label class="store-cat-select"><select id="storeCategorySelect" aria-label="ប្រភេទ">' +
    [['all', 'ទាំងអស់'], ...categories].map(([key, label]) => `<option value="${esc(key)}" ${state.currentStoreCategory === key ? 'selected' : ''}>${esc(catName(key, label))} (${storeProductCount(key).toLocaleString('en-US')})</option>`).join('') + '</select></label></section>' : '';
  const subs = storeSubcategoryOptions();
  const subMarkup = subs.length ? '<section class="store-cat-group"><h3>ប្រភេទរង</h3><div id="storeSubcategoryFilters">' + [['all','ទាំងអស់'], ...subs].map(([key,label]) => {
    const on = state.currentStoreSubcategory === key;
    const count = storeProductCount(state.currentStoreCategory, key);
    return '<button type="button" data-store-subcategory="' + esc(key) + '" class="store-cat-link' + (on ? ' active' : '') + (count ? '' : ' is-empty') + '" aria-pressed="' + on + '"><span>' + esc(label) + '</span><small>' + count.toLocaleString('en-US') + '</small></button>';
  }).join('') + '</div></section>' : '';
  const inCat = storePublicProducts().filter(p => state.currentStoreCategory === 'all' || storeCategoryOf(p) === state.currentStoreCategory);
  const brands = new Map(); inCat.forEach(p => { const b = productBrandOf(p); if (b) brands.set(b, (brands.get(b) || 0) + 1); });
  const brandList = [...brands].sort((a, b) => b[1] - a[1]);
  const brand = state.currentStoreBrand || 'all';
  const brandMarkup = brandList.length > 1 ? '<section class="store-cat-group"><h3>ម៉ាក</h3><div class="store-brands">' + [['all', inCat.length], ...brandList].map(([b, n]) => `<button type="button" data-store-brand="${esc(b)}" class="store-brand${b === brand ? ' active' : ''}" aria-pressed="${b === brand}"><i></i><span>${esc(b === 'all' ? 'ទាំងអស់' : b)}</span><small>${n}</small></button>`).join('') + '</div></section>' : '';
  const prices = storePublicProducts().map(p => Number(p.display_price ?? p.price)).filter(v => Number.isFinite(v) && v > 0);
  const floor = prices.length ? Math.floor(Math.min(...prices)) : 0, ceil = prices.length ? Math.ceil(Math.max(...prices)) : 0;
  const cond = state.currentStoreCondition || 'all';
  const more = '<section class="store-cat-group"><h3>ស្ថានភាព</h3><div class="store-cat-segment">' + [['all','ទាំងអស់'],['new','ថ្មី'],['used','ប្រើរួច']].map(([k,l]) => '<button type="button" data-store-condition="' + k + '" class="' + (cond === k ? 'active' : '') + '" aria-pressed="' + (cond === k) + '">' + l + '</button>').join('') + '</div></section>' +
    brandMarkup +
    (prices.length ? '<section class="store-cat-group"><h3>តម្លៃ ($)</h3><div class="store-cat-price"><input type="number" min="0" step="1" data-store-price="min" placeholder="' + floor + '" value="' + esc(state.currentStorePriceMin || '') + '" aria-label="តម្លៃទាបបំផុត"><span>–</span><input type="number" min="0" step="1" data-store-price="max" placeholder="' + ceil + '" value="' + esc(state.currentStorePriceMax || '') + '" aria-label="តម្លៃខ្ពស់បំផុត"></div></section>' : '');
  // Phone: search and category stay visible; the rest folds under «តម្រង».
  return '<aside class="store-cat-sidebar" aria-label="តម្រងទំនិញក្នុងហាង">' + search + catSelect + subMarkup +
    `<details class="store-more" ${state.currentStoreMoreOpen ? 'open' : ''}><summary>${ic('sliders', 15)}<span>តម្រង</span>${ic('chevronDown', 15)}</summary>${more}</details><div class="store-more-pc">${more}</div></aside>`;
}

function storeProductsMarkup(visible) {
  const aurora = isAuroraStorefront();
  if (!visible.length) return '<div class="storefront-empty"><span>' + ic('package', 30) + '</span><strong>មិនមានទំនិញដែលត្រូវនឹងការស្វែងរកទេ</strong><p>សូមសាកល្បងពាក្យស្វែងរក ឬតម្រងផ្សេង។</p></div>';
  return '<div id="storeProductGrid">' + visible.map(productCard).join('') + '</div>';
}
function renderStoreCategoryFilters() {
  const categories = storeCategoryOptions();
  const subcategories = storeSubcategoryOptions();
  const categoryMarkup = [['all','ទាំងអស់'], ...categories].map(([key,label]) =>
    '<button type="button" data-store-category="' + esc(key) + '" class="store-filter ' + (state.currentStoreCategory === key ? 'active' : '') + '">' + esc(label) + '</button>'
  ).join('');
  const subcategoryMarkup = subcategories.length ? '<div class="storefront-toolbar-chips storefront-subcategory-chips" id="storeSubcategoryFilters">' +
    [['all','គ្រប់ផ្នែករង'], ...subcategories].map(([key,label]) =>
      '<button type="button" data-store-subcategory="' + esc(key) + '" class="store-filter ' + (state.currentStoreSubcategory === key ? 'active' : '') + '">' + esc(label) + '</button>'
    ).join('') + '</div>' : '';
  return '<div class="storefront-toolbar-chips" id="storeCategoryFilters">' + categoryMarkup + '</div>' + subcategoryMarkup;
}
function renderAuroraProductList(products) {
  if (!products.length) return '<div class="storefront-empty"><span>'+ic('package',30)+'</span><strong>មិនមានផលិតផលដែលត្រូវនឹងការស្វែងរកទេ</strong></div>';
  return '<div id="storeProductGrid">' + products.map((p, index) => {
    const stock = isInStock(p.stock);
    const stockMarkup = '<p class="aurora-product-stock ' + (stock ? 'is-in-stock' : 'is-out-stock') + '">' +
      (stock ? 'មានស្តុក' : 'អស់ស្តុក') + '</p>';
    const editMarkup = isAdmin()
      ? '<button type="button" class="aurora-edit-button" data-aurora-edit="' + esc(p.id) + '">' + ic('pencil',12) + ' កែប្រែ</button>'
      : '';
    return productCard(p, index).replace(
      '      <div class="sh">',
      '      ' + stockMarkup + editMarkup + '\n      <div class="sh">'
    );
  }).join('') + '</div>';
}
function closeAuroraProductEditor(){const modal=$('auroraProductEditModal');if(modal)modal.remove();syncBodyScrollLock();}
function openAuroraProductEditor(productId){
  if(!isAdmin())return;
  const p=state.currentStoreProducts.find(x=>String(x.id)===String(productId));
  if(!p){toast('រកមិនឃើញផលិតផលនេះទេ។','error');return;}
  closeAuroraProductEditor();
  const specs=normalizedProductSpecs(p),desc=productDescriptionParts(p);
  const imgs=(p.product_images||[]).filter(x=>x.image_url);
  const modal=document.createElement('div');modal.id='auroraProductEditModal';modal.className='aurora-edit-overlay';modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
  modal.innerHTML='<div class="aurora-edit-panel"><header><div><small>AURORA COMPUTER · PRODUCT MANAGER</small><h2>កែប្រែផលិតផល</h2></div><button type="button" data-aurora-close aria-label="បិទ">×</button></header><form id="auroraProductEditForm" data-product-id="'+esc(p.id)+'">'+
  '<label>ឈ្មោះផលិតផល<input class="field" name="title" required value="'+esc(p.title||'')+'"></label>'+
  '<div class="aurora-edit-grid"><label>តម្លៃលក់ ($)<input class="field" name="price" type="number" min="0" step="0.01" required value="'+esc(p.display_price??p.price??0)+'"></label><label>តម្លៃដើម មុនបញ្ចុះ ($)<input class="field" name="original_price" type="number" min="0" step="0.01" placeholder="មិនចាំបាច់" value="'+esc(p.original_price??'')+'"></label><label>ស្តុក'+stockSelectMarkup('class="field" name="stock"',p.stock)+'</label><label>ចំនួនស្តុក'+stockQuantityInputMarkup('class="field" name="stock_quantity"',p.stock_quantity)+'</label></div>'+
  '<label>ប្រភេទ<input class="field" name="category" value="'+esc(p.category||'computers')+'"></label>'+
  '<label>ការពិពណ៌នា<textarea class="field" name="description" rows="3">'+esc(desc.full)+'</textarea></label>'+
  '<div class="aurora-edit-section"><strong>លក្ខណៈបច្ចេកទេស</strong><div class="aurora-edit-grid">'+
  '<label>CPU<input class="field" name="cpu_model" value="'+esc(specs.cpu_model||specs.processor||'')+'"></label><label>RAM<input class="field" name="ram_type_capacity" value="'+esc(specs.ram_type_capacity||specs.ram||'')+'"></label>'+
  '<label>Storage<input class="field" name="storage_type_capacity" value="'+esc(specs.storage_type_capacity||specs.storage||specs.ssd||'')+'"></label><label>Display<input class="field" name="screen_size" value="'+esc(specs.screen_size||specs.display||'')+'"></label><label>GPU<input class="field" name="gpu_model_vram" value="'+esc(specs.gpu_model_vram||specs.gpu||'')+'"></label></div></div>'+
  '<div class="aurora-edit-section"><strong>រូបភាពផលិតផល</strong><div class="aurora-edit-images">'+imgs.map(x=>'<img src="'+esc(x.image_url)+'" alt="">').join('')+'</div><input class="field" type="file" name="images" accept="image/jpeg,image/png,image/webp" multiple><small>រូបថ្មីបង្ហោះតាម Telegram ដើម។ រូបចាស់មិនត្រូវបានលុបដោយស្វ័យប្រវត្តិទេ។</small></div>'+
  '<label class="aurora-edit-status"><input type="checkbox" name="active" '+(p.status==='active'?'checked':'')+'> បង្ហាញផលិតផលនៅលើហាង</label><footer><button type="button" data-aurora-close>បោះបង់</button><button type="submit" class="aurora-edit-save">រក្សាទុក</button></footer></form></div>';
  modal.addEventListener('click',e=>{if(e.target===modal||e.target.closest('[data-aurora-close]'))closeAuroraProductEditor();});
  modal.addEventListener('submit',async e=>{
    if(e.target.id!=='auroraProductEditForm')return;e.preventDefault();
    const form=e.target,data=new FormData(form),btn=form.querySelector('[type=submit]'),files=Array.from(form.elements.images.files||[]);
    if(imgs.length+files.length>10){toast('រូបភាពសរុបមិនអាចលើស ១០ រូបទេ។','error');return;}
    if(files.some(f=>!['image/jpeg','image/png','image/webp'].includes(f.type)||f.size>20*1024*1024)){toast('សូមប្រើ JPG / PNG / WEBP មិនលើស ២០MB ក្នុងមួយរូប។','error');return;}
    btn.disabled=true;btn.textContent='កំពុងរក្សាទុក...';
    try{
      const opRaw=String(data.get('original_price')||'').trim();
      if(opRaw&&Number(opRaw)>0&&!(Number(opRaw)>Number(data.get('price')))){toast('តម្លៃដើម មុនបញ្ចុះ ត្រូវតែធំជាងតម្លៃលក់។','error');btn.disabled=false;btn.textContent='រក្សាទុក';return;}
      const payload={original_price:opRaw===''?null:Number(opRaw),title:String(data.get('title')||'').trim(),price:Number(data.get('price')),stock:Number(data.get('stock')),stock_quantity:stockQuantityPayload(data.get('stock_quantity')),category:String(data.get('category')||'').trim(),description:composeProductDescription(desc.short,data.get('description')),location:p.location||'កម្ពុជា',condition:p.condition||'ថ្មី'};
      await api('/api/products/'+encodeURIComponent(p.id),{method:'PATCH',body:JSON.stringify(payload)});
      const next={...specs};['cpu_model','ram_type_capacity','storage_type_capacity','screen_size','gpu_model_vram'].forEach(k=>{const v=String(data.get(k)||'').trim();if(v)next[k]=v;else delete next[k];});
      await api('/api/products/'+encodeURIComponent(p.id)+'/listing-details',{method:'PUT',body:JSON.stringify({category:payload.category,subcategory:p.subcategory||p.listing_details?.subcategory||'',detail_type:p.detail_type||p.listing_details?.detail_type||'Laptop',specifications:next})});
      if(files.length){const fd=new FormData();files.forEach(f=>fd.append('images',f));await apiUploadWithProgress('/api/products/'+encodeURIComponent(p.id)+'/images',fd,n=>{btn.textContent=n>=100?'កំពុងរក្សាទុក...':'កំពុងបង្ហោះរូបភាព '+n+'%';});}
      if(Boolean(data.get('active'))!==(p.status==='active'))await api('/api/admin/products/'+encodeURIComponent(p.id),{method:'PATCH',body:JSON.stringify({status:data.get('active')?'active':'archived'})});
      toast('បានរក្សាទុកការកែប្រែផលិតផល។');closeAuroraProductEditor();await openStorefront(state.currentStoreId,{preserveScroll:true});
    }catch(err){toast(err.message||'មិនអាចរក្សាទុកផលិតផលបានទេ។','error');btn.disabled=false;btn.textContent='រក្សាទុក';}
  });
  document.body.appendChild(modal);syncBodyScrollLock();
}

function renderStorefront() {
  const root = $('storefrontContent');
  if (!root) return;
  root.onclick = handleStorefrontAction;
  if (state.currentStoreLoading && !state.currentStoreSkeletonVisible) return;
  if (state.currentStoreLoading) {
    const bar = (width, height, extra = '') => `<span class="skeleton store-sk-bar ${extra}" style="width:${width};height:${height}px" aria-hidden="true"></span>`;
    root.innerHTML = `<div class="storefront-skeleton" role="status" aria-label="កំពុងផ្ទុកព័ត៌មានហាង">
      <section class="storefront-public store-sk-shell">
        <div class="skeleton store-sk-cover"></div>
        <div class="store-sk-profile"><span class="skeleton store-sk-avatar"></span><div class="store-sk-identity">
          ${bar('42%',18)}${bar('64%',8)}${bar('82%',8)}
        </div></div>
        <div class="store-sk-stats">${Array.from({length:4},()=>`<div>${bar('48%',15)}${bar('72%',7)}</div>`).join('')}</div>
      </section>
      <div class="store-sk-toolbar">${bar('32%',34)}${bar('44%',30)}${bar('14%',10)}</div>
      <section class="storefront-products-section"><div class="storefront-section-heading"><h2>ទំនិញក្នុងហាង</h2></div>
        <div class="storefront-skeleton-grid">${Array.from({length:8},()=>`<div class="storefront-skeleton-card"><span class="skeleton"></span>${bar('82%',10)}${bar('48%',9)}${bar('36%',8)}</div>`).join('')}</div>
      </section>
      <section class="storefront-reviews"><div class="storefront-section-heading"><h2>មតិយោបល់ពីអ្នកទិញ</h2></div>
        <div class="store-sk-review-list">${Array.from({length:2},()=>`<div>${bar('26%',9)}${bar('18%',8)}${bar('84%',8)}${bar('62%',8)}</div>`).join('')}</div>
      </section>
    </div>`;
    return;
  }
  if (state.currentStoreLoadError || !state.currentStoreData) {
    root.innerHTML = `<div class="storefront-error"><span>${ic('alert', 28)}</span>
      <h2>មិនអាចផ្ទុកព័ត៌មានហាងបានទេ</h2>
      <p>សូមពិនិត្យការតភ្ជាប់អ៊ីនធឺណិត ហើយព្យាយាមម្តងទៀត។</p>
      <button type="button" class="storefront-retry" data-store-retry>ព្យាយាមម្តងទៀត</button>
    </div>`;
    return;
  }

  const data = state.currentStoreData;
  const query = state.currentStoreSearch.trim().toLowerCase();
  const aurora = isAuroraStorefront(data);
  const visible = storeVisibleProducts();
  const rating = Number(data.rating || 0);
  const ratingLabel = rating ? rating.toFixed(1) : '—';
  const reviewCount = Number(data.review_count || 0);
  const memberSince = data.created_at
    ? new Date(data.created_at).toLocaleDateString('km-KH', { year: 'numeric', month: 'short' }) : '—';
  const hasMore = state.currentStorePage * state.currentStoreLimit < state.currentStoreTotal;
  const reviews = Array.isArray(data.reviews) ? data.reviews : [];

  root.innerHTML = `
    <section class="storefront-public">
      <div class="storefront-cover">${data.store_cover_url ? `<img src="${esc(data.store_cover_url)}" alt="" onerror="this.remove()">` : ''}</div>
      <div class="storefront-profile">
        <div class="storefront-avatar"><div class="storefront-avatar-ring">
          ${data.store_logo_url
            ? `<img src="${esc(data.store_logo_url)}" alt="${esc(data.store_name || 'ហាងអ្នកលក់')}" loading="lazy" onerror="this.remove()">`
            : avatarFallbackMarkup(data.store_name || 'ហាងអ្នកលក់')}
        </div></div>
        <div class="storefront-identity">
          <div class="storefront-title-line"><h1>${esc(data.store_name || 'ហាងអ្នកលក់')}</h1>${data.verified ? verifiedStoreBadge(data.id, true) : ''}<span class="storefront-title-actions">${storeFollowButtonHtml(data)}<button type="button" class="storefront-chat-button" data-store-chat aria-label="ឆាតជាមួយហាង" title="ឆាតជាមួយហាង">${ic('chat', 18)}<span class="sr-only">ឆាត</span></button></span></div>
          <p class="storefront-meta"><span>${esc(normalizeKhLocation(data.store_location))}</span>
            <span>${Number(state.currentStoreTotal || 0).toLocaleString('km-KH')} មុខទំនិញ</span>
            ${rating ? `<span>★ ${esc(ratingLabel)} (${reviewCount} ពិនិត្យ)</span>` : ''}
            <span>${ic('users', 13)} <b data-store-followers>${storeFollowerCount(data).toLocaleString('en-US')}</b> អ្នកតាមដាន</span>
            ${data.public_shop_id ? `<span>ID ${esc(data.public_shop_id)}</span>` : ''}
          </p>
          ${data.description ? `<p class="storefront-description">${esc(data.description)}</p>` : ''}
        </div>
      </div>
    </section>
    <section class="store-catalog storefront-products-section" aria-label="ទំនិញក្នុងហាង">
      ${renderStoreCatalogTop()}
      <div class="store-cat-body">
        ${renderStoreCatalogSidebar()}
        <div class="store-cat-main${storeActiveKind() !== 'product' ? ' is-listings' : ''}">${storeActiveKind() !== 'product' ? storeListingsMainHtml() : ''}
          <div class="store-cat-toolbar">
            <span class="store-cat-count" id="storeResultCount">${visible.length.toLocaleString('km-KH')} ផលិតផល</span>
            <div class="store-cat-controls">
              <label class="category-sort"><span class="sr-only">តម្រៀប</span><select id="storeSortSelect" aria-label="តម្រៀប"><option value="newest" ${state.currentStoreSort==='newest'?'selected':''}>ថ្មីបំផុត</option><option value="low" ${state.currentStoreSort==='low'?'selected':''}>តម្លៃទាបទៅខ្ពស់</option><option value="high" ${state.currentStoreSort==='high'?'selected':''}>តម្លៃខ្ពស់ទៅទាប</option></select></label>
              <span class="category-view-toggle" role="group" aria-label="របៀបបង្ហាញ"><button type="button" class="${state.currentStoreGridMode==='list'?'':'is-active'}" data-store-grid-mode="grid" aria-pressed="${state.currentStoreGridMode!=='list'}" aria-label="បង្ហាញជាក្រឡា">${ic('grid',16)}</button><button type="button" class="${state.currentStoreGridMode==='list'?'is-active':''}" data-store-grid-mode="list" aria-pressed="${state.currentStoreGridMode==='list'}" aria-label="បង្ហាញជាបញ្ជី">${ic('file',16)}</button></span>
            </div>
          </div>
          <div class="store-cat-results${state.currentStoreGridMode==='list'?' is-list':''}">${storeProductsMarkup(visible)}</div>
      ${state.currentStoreMoreError ? '<div class="storefront-more-error">មិនអាចផ្ទុកទំនិញបន្ថែមបានទេ។ សូមព្យាយាមម្តងទៀត។</div>' : ''}
          ${hasMore ? `<div class="storefront-load-more-wrap"><button type="button" class="storefront-load-more" data-store-load-more ${state.currentStoreMoreLoading ? 'disabled' : ''}>${state.currentStoreMoreLoading ? '<span class="loader" aria-hidden="true"></span>' : 'បង្ហាញបន្ថែម'}</button></div>` : ''}
        </div>
      </div>
    </section>
    ${reviews.length ? `
      <section class="storefront-reviews">
        <div class="storefront-section-heading"><h2>មតិយោបល់ពីអ្នកទិញ</h2><span>${reviewCount} ការពិនិត្យ</span></div>
        <div class="storefront-review-list">
          ${reviews.map(review => {
            const stars = Math.max(0, Math.min(5, Number(review.rating) || 0));
            const reviewDate = review.created_at ? new Date(review.created_at).toLocaleDateString('km-KH', { year: 'numeric', month: 'short', day: 'numeric' }) : '';
            return `<article class="storefront-review">
              <div class="storefront-review-top"><strong>${esc(review.buyer_name || 'អ្នកទិញ')}</strong><time>${esc(reviewDate)}</time></div>
              <div class="storefront-review-stars" aria-label="${stars} ក្នុង 5 ផ្កាយ">${'★'.repeat(stars)}<span>${'★'.repeat(5-stars)}</span></div>
              ${review.comment ? `<p>${esc(review.comment)}</p>` : ''}
            </article>`;
          }).join('')}
        </div>
      </section>` : ''}
  `;

  $('storeSearchInput')?.addEventListener('input', event => {
    state.currentStoreSearch = event.target.value;
    if (storeActiveKind() !== 'product') { const box = document.querySelector('#view-store .store-listings'); if (box) box.outerHTML = storeListingsMainHtml(); return; }
    updateStorefrontProductResults();
  });
  root.querySelectorAll('[data-store-price]').forEach(input => input.addEventListener('input', () => {
    const value = input.value.trim();
    if (input.dataset.storePrice === 'min') state.currentStorePriceMin = value; else state.currentStorePriceMax = value;
    updateStorefrontProductResults();
  }));
  $('storeSortSelect')?.addEventListener('change', event => { state.currentStoreSort = event.target.value; updateStorefrontProductResults(); });
  $('storeCategorySelect')?.addEventListener('change', event => { state.currentStoreCategory = event.target.value; state.currentStoreSubcategory = 'all'; state.currentStoreBrand = 'all'; renderStorefront(); uxIn(document.querySelector('#view-store .store-cat-results')); });
  root.querySelector('.store-more')?.addEventListener('toggle', event => { state.currentStoreMoreOpen = event.currentTarget.open; });
  root.querySelector('.store-catalog')?.addEventListener('click', event => {
    const kindBtn = event.target.closest('[data-store-kind]');
    if (kindBtn) { state.currentStoreKind = kindBtn.dataset.storeKind; state.currentStoreListingCat = 'all'; renderStorefront(); uxIn(document.querySelector('#view-store .store-cat-body')); return; }
    const listingCat = event.target.closest('[data-store-listing-cat]');
    if (listingCat) { state.currentStoreListingCat = listingCat.dataset.storeListingCat; renderStorefront(); return; }
    const viewListing = event.target.closest('.store-listings [data-action="view-listing"]');
    if (viewListing) { void openMarketplaceListing(viewListing.dataset.type === 'job' ? 'job' : 'real_estate', viewListing.dataset.id, { sourceElement: viewListing }); return; }
    const brandBtn = event.target.closest('[data-store-brand]');
    if (brandBtn) { state.currentStoreBrand = brandBtn.dataset.storeBrand; state.currentStoreMoreOpen = Boolean(brandBtn.closest('details[open]')); renderStorefront(); return; }
    const category = event.target.closest('[data-store-category]');
    if (category) { state.currentStoreCategory = category.dataset.storeCategory; state.currentStoreSubcategory = 'all'; renderStorefront(); return; }
    const sub = event.target.closest('[data-store-subcategory]');
    if (sub) { state.currentStoreSubcategory = sub.dataset.storeSubcategory; renderStorefront(); return; }
    const condition = event.target.closest('[data-store-condition]');
    if (condition) { state.currentStoreCondition = condition.dataset.storeCondition; state.currentStoreMoreOpen = Boolean(condition.closest('details[open]')); renderStorefront(); return; }
    const mode = event.target.closest('[data-store-grid-mode]');
    if (mode) { state.currentStoreGridMode = mode.dataset.storeGridMode; renderStorefront(); }
  });
}

function updateStorefrontProductResults() {
  const results = $('storefrontContent')?.querySelector('.store-cat-results');
  if (!results) return;
  const visible = storeVisibleProducts();
  const markup = storeProductsMarkup(visible);
  if (markup !== results.innerHTML) results.innerHTML = markup;
  const resultCount = $('storeResultCount');
  if (resultCount) resultCount.textContent = visible.length.toLocaleString('km-KH') + ' ផលិតផល';
}

// ---- Follow a shop («តាមដាន») ----
// state.storeFollow[vendorId] = { following, followers } once known for the signed-in user.
function storeFollowerCount(data) {
  const known = state.storeFollow?.[data?.id];
  return Number(known ? known.followers : data?.follower_count || 0);
}
function storeFollowButtonHtml(data) {
  if (!data?.id || String(state.me?.vendor?.id || '') === String(data.id)) return '';
  const following = !!state.storeFollow?.[data.id]?.following;
  return `<button type="button" class="storefront-follow-button${following ? ' is-following' : ''}" data-store-follow aria-pressed="${following}" aria-label="${following ? 'កំពុងតាមដាន' : 'តាមដាន'}" title="${following ? 'កំពុងតាមដាន' : 'តាមដាន'}">${ic(following ? 'usercheck' : 'userplus', 18)}<span class="sr-only">${following ? 'កំពុងតាមដាន' : 'តាមដាន'}</span></button>`;
}
function paintStoreFollow(vendorId) {
  const info = state.storeFollow?.[vendorId];
  if (!info || String(state.currentStoreId) !== String(vendorId)) return;
  document.querySelectorAll('#view-store [data-store-follow]').forEach(btn => {
    btn.classList.toggle('is-following', info.following);
    btn.setAttribute('aria-pressed', String(info.following));
    const label = info.following ? 'កំពុងតាមដាន' : 'តាមដាន';
    btn.setAttribute('aria-label', label); btn.title = label;
    btn.innerHTML = `${ic(info.following ? 'usercheck' : 'userplus', 18)}<span class="sr-only">${label}</span>`;
  });
  document.querySelectorAll('#view-store [data-store-followers]').forEach(node => { node.textContent = Number(info.followers || 0).toLocaleString('en-US'); });
}
async function loadStoreFollow(vendorId) {
  if (!vendorId || !state.session) return;
  try {
    const r = await api('/api/vendors/' + encodeURIComponent(vendorId) + '/follow');
    state.storeFollow = { ...(state.storeFollow || {}), [vendorId]: r.data || { following: false, followers: 0 } };
    paintStoreFollow(vendorId);
  } catch { /* table not created yet or offline: keep the public count */ }
}
async function toggleStoreFollow(vendorId) {
  if (!vendorId || !requireLogin()) return;
  const before = state.storeFollow?.[vendorId] || { following: false, followers: storeFollowerCount(state.currentStoreData) };
  const next = { following: !before.following, followers: Math.max(0, before.followers + (before.following ? -1 : 1)) };
  state.storeFollow = { ...(state.storeFollow || {}), [vendorId]: next };
  paintStoreFollow(vendorId);
  try {
    const r = await api('/api/vendors/' + encodeURIComponent(vendorId) + '/follow', { method: 'PUT', body: JSON.stringify({ follow: next.following }) });
    state.storeFollow[vendorId] = r.data || next;
    paintStoreFollow(vendorId);
    toast(next.following ? 'បានតាមដានហាង' : 'បានឈប់តាមដានហាង');
  } catch (error) {
    state.storeFollow[vendorId] = before;
    paintStoreFollow(vendorId);
    toast(error.message || 'មិនអាចតាមដានហាងបានទេ សូមព្យាយាមម្តងទៀត។', 'error');
    if (/ផុតកំណត់/.test(error.message || '')) openAuth?.();
  }
}
function handleStorefrontAction(event) {
  if (event.target.closest('[data-store-retry]')) {
    void openStorefront(state.currentStoreId, { preserveScroll: true });
    return;
  }
  if (event.target.closest('[data-store-load-more]')) { void loadMoreStoreProducts(); return; }
  if (event.target.closest('[data-store-chat]')) { void startStoreChat(state.currentStoreId); return; }
  if (event.target.closest('[data-store-follow]')) { void toggleStoreFollow(state.currentStoreId); return; }
  const auroraEdit=event.target.closest('[data-aurora-edit]');
  if(auroraEdit){event.preventDefault();event.stopPropagation();openAuroraProductEditor(auroraEdit.dataset.auroraEdit);return;}
  const heart = event.target.closest('[data-action="save"]');
  if (heart) { event.preventDefault(); event.stopPropagation(); Promise.resolve(saveAction(heart.dataset.id, heart)); return; }
  const view = event.target.closest('[data-action="view"]');
  if (view) void openProduct(view.dataset.id, { sourceElement: view });
}

/* --------------------------------------------------------------------------
   10. Profile, Orders & Saved Items
   -------------------------------------------------------------------------- */

/* Real number of saved items (products + posts) on the header and mobile-nav hearts. */
function updateSavedCount() {
  const count = state.session ? state.savedIds.size + (state.savedListingKeys?.size || 0) : 0;
  document.querySelectorAll('[data-saved-count]').forEach((badge) => {
    badge.hidden = count < 1;
    badge.textContent = count > 99 ? '99+' : String(count);
  });
  document.querySelectorAll('[data-home-side="saved"], #mobileMarketNav [data-action="saved"]').forEach((button) => {
    const label = marketplaceUiText('ទំនិញដែលបានរក្សាទុក');
    button.setAttribute('aria-label', count ? label + ' (' + count + ')' : label);
  });
}

function syncProductSaveButtons(productId, isSaved) {
  queueMicrotask(updateSavedCount);
  const id = String(productId || '');
  const currentDetailId = String(state.currentProduct?.id || '');
  // Product-page hearts use data-save-type="product" / data-save-id, so include them too.
  document.querySelectorAll('[data-action="save"][data-id], [data-product-action="save"], [data-save-type="product"][data-save-id]').forEach(node => {
    const nodeId = String(node.dataset.id || node.dataset.saveId || (node.hasAttribute('data-product-action') ? currentDetailId : ''));
    if (nodeId !== id) return;
    node.classList.toggle('is-saved', Boolean(isSaved));
    node.classList.toggle('saved', Boolean(isSaved));
    node.setAttribute('aria-pressed', String(Boolean(isSaved)));
    node.setAttribute('aria-label', isSaved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក');
    node.setAttribute('title', isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក');
    const label = node.querySelector('span');
    if (label) label.textContent = isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក';
  });
}

function syncProductDetailSaveButtons(productId, isSaved) {
  syncProductSaveButtons(productId, isSaved);
}

async function saveAction(productId, button) {
  const id = String(productId || '').trim();
  if (!id || !requireLogin()) return false;
  state.savingProductIds ||= new Set();
  if (state.savingProductIds.has(id)) return state.savedIds.has(id);
  const wasSaved = [...state.savedIds].some(value => String(value) === id);
  const isSaved = !wasSaved;
  const matchingButtons = [...document.querySelectorAll('[data-action="save"][data-id], [data-product-action="save"]')]
    .filter(node => String(node.dataset.id || (node.hasAttribute('data-product-action') ? state.currentProduct?.id || '' : '')) === id);
  state.savingProductIds.add(id);

  // Optimistically update every instance of this product so the icon responds immediately.
  if (isSaved) state.savedIds.add(id);
  else state.savedIds = new Set([...state.savedIds].filter(value => String(value) !== id));
  syncProductSaveButtons(id, isSaved);
  matchingButtons.forEach(node => { node.disabled = true; });

  try {
    await api('/api/saved/' + encodeURIComponent(id), { method: isSaved ? 'POST' : 'DELETE' });
    toast(isSaved ? 'បានរក្សាទុក' : 'បានដកចេញពីបញ្ជីរក្សាទុក');
    void refreshSavedSection();
    return isSaved;
  } catch (error) {
    // Roll back the optimistic state if the server rejects the request.
    if (wasSaved) state.savedIds.add(id);
    else state.savedIds = new Set([...state.savedIds].filter(value => String(value) !== id));
    syncProductSaveButtons(id, wasSaved);
    toast(error.message || 'មិនអាចរក្សាទុកបានទេ។ សូមព្យាយាមម្តងទៀត។', 'error');
    throw error;
  } finally {
    state.savingProductIds.delete(id);
    matchingButtons.forEach(node => { node.disabled = false; });
    if (button && !matchingButtons.includes(button)) button.disabled = false;
  }
}
/* One save system for every post type: products use /api/saved, jobs and
   real-estate posts use /api/listing-saves. Every button shows the same heart,
   the same labels and the same toasts, and stays in sync across the page. */
const saveKey = (type, id) => (type || 'product') + ':' + String(id || '');

function isItemSaved(type, id) {
  if (!type || type === 'product') return state.savedIds.has(String(id || ''));
  return state.savedListingKeys.has(saveKey(type, id));
}

function saveHeartButton(type, id) {
  const saved = isItemSaved(type, id);
  const attrs = !type || type === 'product'
    ? `data-action="save" data-id="${esc(id)}"`
    : `data-action="save-listing" data-save-type="${esc(type)}" data-save-id="${esc(id)}"`;
  return `<button class="hv heart ${saved ? 'saved is-saved' : ''}" type="button" ${attrs} aria-label="${saved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក'}" title="${saved ? 'បានរក្សាទុក' : 'រក្សាទុក'}" aria-pressed="${saved ? 'true' : 'false'}">${ic('heart', 18)}</button>`;
}

function syncListingSaveButtons(type, id, isSaved) {
  queueMicrotask(updateSavedCount);
  document.querySelectorAll('[data-save-type][data-save-id]').forEach(node => {
    if (node.dataset.saveType !== type || String(node.dataset.saveId) !== String(id)) return;
    node.classList.toggle('is-saved', Boolean(isSaved));
    node.classList.toggle('saved', Boolean(isSaved));
    node.setAttribute('aria-pressed', String(Boolean(isSaved)));
    node.setAttribute('aria-label', isSaved ? 'ដកចេញពីបញ្ជីរក្សាទុក' : 'រក្សាទុក');
    node.setAttribute('title', isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក');
    const label = node.querySelector('span');
    if (label) label.textContent = isSaved ? 'បានរក្សាទុក' : 'រក្សាទុក';
  });
}

async function toggleSave(type, id, button) {
  if (!type || type === 'product') return saveAction(id, button);
  const key = saveKey(type, id);
  if (!id || !requireLogin()) return false;
  state.savingListingKeys ||= new Set();
  if (state.savingListingKeys.has(key)) return state.savedListingKeys.has(key);
  const wasSaved = state.savedListingKeys.has(key);
  const isSaved = !wasSaved;
  state.savingListingKeys.add(key);
  if (isSaved) state.savedListingKeys.add(key); else state.savedListingKeys.delete(key);
  syncListingSaveButtons(type, id, isSaved);
  try {
    if (isSaved) await api('/api/listing-saves', { method: 'POST', body: JSON.stringify({ listing_type: type, id }) });
    else await api('/api/listing-saves/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method: 'DELETE' });
    toast(isSaved ? 'បានរក្សាទុក' : 'បានដកចេញពីបញ្ជីរក្សាទុក');
    void refreshSavedSection();
    return isSaved;
  } catch (error) {
    if (wasSaved) state.savedListingKeys.add(key); else state.savedListingKeys.delete(key);
    syncListingSaveButtons(type, id, wasSaved);
    toast(error.message || 'មិនអាចរក្សាទុកបានទេ។ សូមព្យាយាមម្តងទៀត។', 'error');
    throw error;
  } finally {
    state.savingListingKeys.delete(key);
  }
}

async function loadSavedListings() {
  const r = await api('/api/listing-saves');
  state.savedListings = r.data || [];
  state.savedListingKeys = new Set(state.savedListings.map(item => saveKey(item.listing_type, item.id)));
  updateSavedCount();
  document.querySelectorAll('[data-save-type][data-save-id]').forEach(node => syncListingSaveButtons(node.dataset.saveType, node.dataset.saveId, state.savedListingKeys.has(saveKey(node.dataset.saveType, node.dataset.saveId))));
  return state.savedListings;
}

/* Saved products and saved posts as one list, newest first. */
async function loadAllSaved() {
  const products = await loadSaved();
  const listings = await (state.savedListingsLoading || loadSavedListings()).catch(() => []);
  const entries = [
    ...products.filter(row => row.products).map(row => ({ type: 'product', id: row.products.id, at: row.created_at, product: row.products })),
    ...listings.map(item => ({ type: item.listing_type, id: item.id, at: item.saved_at, listing: item }))
  ];
  return entries.sort((a, b) => String(b.at || '').localeCompare(String(a.at || '')));
}

function savedEntryCard(entry) {
  if (entry.type === 'product') {
    const p = entry.product;
    return savedItemMarkup({ type: 'product', id: p.id, title: p.title, image: productImage(p), price: money(p.price), subtitle: p.vendors?.store_name || '' });
  }
  const item = entry.listing;
  const period = item.listing_type === 'job' ? ({hourly:' / ម៉ោង',daily:' / ថ្ងៃ',monthly:' / ខែ'}[item.salary_period] || '') : ({daily:' / ថ្ងៃ',monthly:' / ខែ',yearly:' / ឆ្នាំ'}[item.price_period] || '');
  const price = item.listing_type === 'job'
    ? (item.price_label === 'ចរចា' ? 'ចរចាប្រាក់ខែ' : '$' + String(item.price_label).replace(' - ', ' - $') + period)
    : item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + period;
  return savedItemMarkup({ type: item.listing_type, id: item.id, title: item.title, image: item.image_url, price, subtitle: (item.listing_type === 'job' ? 'ការងារ' : 'អចលនទ្រព្យ') + (item.listing_subtitle ? ' · ' + item.listing_subtitle : '') });
}

function savedItemMarkup({ type, id, title, image, price, subtitle }) {
  return `<div class="saved-item" data-saved-card="${esc(type)}:${esc(id)}">
    <button type="button" class="saved-item-thumb" data-open-saved-type="${esc(type)}" data-open-saved-id="${esc(id)}" aria-label="មើល ${esc(title)}">${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : ic('image', 20)}</button>
    <div class="saved-item-body">
      <button type="button" class="saved-item-title" data-open-saved-type="${esc(type)}" data-open-saved-id="${esc(id)}">${esc(title || '')}</button>
      ${subtitle ? `<small>${esc(subtitle)}</small>` : ''}
      <b>${esc(price || '')}</b>
    </div>
    <button type="button" class="saved-item-remove is-saved" data-remove-saved-type="${esc(type)}" data-remove-saved-id="${esc(id)}" aria-label="ដកចេញពីបញ្ជីរក្សាទុក" title="ដកចេញពីបញ្ជីរក្សាទុក" aria-pressed="true">${ic('heart', 17)}</button>
  </div>`;
}

/* Keep the account's Saved section and counters fresh after any save change. */
async function refreshSavedSection() {
  if (!state.session || !$('view-profile')?.classList.contains('active')) return;
  state.accountSnapshot = loadAccountSnapshot();
  void renderAccountStats();
  if (['saved', 'overview'].includes(state.profileTab)) void renderProfileTab();
}

async function loadSaved() {
  const r = await api('/api/saved');
  state.savedIds = new Set((r.data || []).map((x) => String(x.products?.id || '')).filter(Boolean));
  updateSavedCount();

  // Saved data can arrive after the homepage cards have already rendered.
  // Sync every visible save control so the bookmark reflects the server state.
  document.querySelectorAll('[data-action="save"][data-id], [data-product-action="save"]').forEach((node) => {
    const productId = String(node.dataset.id || (node.hasAttribute('data-product-action') ? state.currentProduct?.id || '' : ''));
    if (!productId) return;
    syncProductSaveButtons(productId, state.savedIds.has(productId));
  });
  if (!state.savedListingsLoading) {
    state.savedListingsLoading = loadSavedListings().catch(() => []).finally(() => { state.savedListingsLoading = null; });
  }

  return r.data || [];
}

async function loadOrders() {
  const r = await api('/api/orders');
  state.myOrders = r.data || [];
  return state.myOrders;
}

async function loadOffers() {
  const r = await api('/api/offers');
  return r.data || [];
}

async function renderProfile() {
  if (!requireLogin()) return;
  await refreshSession();
  await renderTelegramSecurity();

  const p = state.me.profile || {};
  $('profileName').value = p.display_name || '';
  $('profilePhone').value = p.phone || state.session.user.phone || '';
  $('profileLocation').value = p.province || 'ភ្នំពេញ';
  $('profileBio').value = p.bio || '';
  const shop = shopAccount();
  const contactLine = state.session.user.phone || (isInternalAuthEmail(state.session.user.email) ? '' : state.session.user.email) || '';
  setAvatar($('profileAvatar'), accountAvatarUrl(), accountDisplayName());
  // A shop without a logo shows its first letter, like everywhere else shops appear.
  if (shop && !shop.store_logo_url) $('profileAvatar').innerHTML = shopLogoMarkup(shop);
  $('profileAvatar').classList.toggle('is-shop-logo', Boolean(shop));
  $('profileHeadingName').textContent = accountDisplayName();
  $('profileHeadingMeta').textContent = shop
    ? [shop.public_shop_id ? 'ID ' + shop.public_shop_id : '', shop.store_location || shop.address || '', contactLine].filter(Boolean).join(' · ')
    : (contactLine || 'សមាជិក 7inOne');
  // Shop accounts edit the shop (name, logo, cover) instead of a personal profile.
  $('view-profile').classList.toggle('is-shop-account', Boolean(shop));
  $('avatarCam')?.classList.toggle('hidden', Boolean(shop));
  const editBtn = $('profileEditBtn');
  if (editBtn) {
    if (shop) { delete editBtn.dataset.openProfileModal; editBtn.dataset.openShopSettings = ''; }
    else { editBtn.dataset.openProfileModal = 'profileInfoModal'; delete editBtn.dataset.openShopSettings; }
  }
  if ($('profileEditLabel')) $('profileEditLabel').textContent = shop ? 'កែព័ត៌មានហាង' : 'កែប្រវត្តិរូប';
  document.querySelectorAll('#profileInfoModal [data-personal-only]').forEach(node => node.classList.toggle('hidden', Boolean(shop)));

  const badges = [];
  if (isAdmin()) badges.push(`<span class="account-role-chip bg-violet-50 text-violet-700">${ic('shield', 12)} អ្នកគ្រប់គ្រង</span>`);
  if (isVerifiedSeller()) badges.push(`<span class="account-role-chip bg-sky-50 text-sky-700">${ic('checkcircle', 12)} អ្នកលក់បានផ្ទៀងផ្ទាត់</span>`);
  else if (isSellerAccount()) badges.push(`<span class="account-role-chip bg-amber-50 text-amber-700">${ic('store', 12)} អ្នកលក់ទូទៅ</span>`);
  $('profileSellerBadge').innerHTML = badges.join('');

  const cover = $('view-profile').querySelector('.cover');
  setProfileCover(cover, shop ? (shop.store_cover_url || '') : (p.cover_url || ''));
  $('profileApplyTop').textContent = isAdmin() ? 'ផ្ទាំងអ្នកគ្រប់គ្រង' : shop ? 'គ្រប់គ្រងហាង' : state.me.vendor ? 'មើលស្ថានភាពហាង' : 'បើកហាងលក់នៅ 7inOne';
  // Posts and the shop live in «ផ្ទាំងគ្រប់គ្រងហាង» for anyone who has a shop.
  document.querySelectorAll('#view-profile [data-no-shop]').forEach(node => { node.hidden = Boolean(state.me.vendor); });
  document.querySelectorAll('#view-profile [data-shop-only]').forEach(node => { node.hidden = !state.me.vendor; });
  state.accountSnapshot = loadAccountSnapshot();
  void renderAccountStats();
  await renderProfileTab();
}

const ACCOUNT_SECTION_TITLES = { reviews: 'ត្រូវវាយតម្លៃ', addresses: 'អាសយដ្ឋានដឹកជញ្ជូន', follows: 'ហាងដែលខ្ញុំតាមដាន', overview: 'ទិដ្ឋភាពទូទៅ', history: 'ការបញ្ជាទិញ និងសំណើតថ្លៃ', saved: 'ទំនិញដែលបានរក្សាទុក', 'my-posts': 'ប្រកាសរបស់ខ្ញុំ', seller: 'ហាងរបស់ខ្ញុំ' };
const ORDER_STATUS_LABELS = { pending: ['រង់ចាំ', 'is-pending'], paid: ['បានបង់ប្រាក់', 'is-active'], processing: ['កំពុងរៀបចំ', 'is-active'], shipped: ['កំពុងដឹក', 'is-active'], completed: ['បានទទួល', 'is-done'], cancelled: ['បានលុបចោល', 'is-cancelled'] };

function orderStatusPill(status) {
  const [label, tone] = ORDER_STATUS_LABELS[status] || [status || '—', 'is-pending'];
  return `<span class="acc-status ${tone}">${esc(label)}</span>`;
}

async function loadAccountSnapshot() {
  const [orders, offers, saved] = await Promise.all([
    loadOrders().catch(() => null),
    loadOffers().catch(() => null),
    loadAllSaved().catch(() => null)
  ]);
  return { orders, offers, saved };
}

async function renderAccountStats() {
  const root = $('accountStats');
  if (!root) return;
  const snapshot = await (state.accountSnapshot || loadAccountSnapshot());
  const list = value => Array.isArray(value) ? value : null;
  const orders = list(snapshot.orders), offers = list(snapshot.offers), saved = list(snapshot.saved);
  const set = (key, value) => { const node = root.querySelector(`[data-account-stat="${key}"]`); if (node) node.textContent = value == null ? '—' : Number(value).toLocaleString('km-KH'); };
  set('active', orders ? orders.filter((o) => ['pending', 'paid', 'processing', 'shipped'].includes(o.status)).length : null);
  set('orders', orders?.length);
  set('saved', saved?.length);
  set('offers', offers?.length);
}

function accountOrderRow(o) {
  const items = o.order_items || [];
  const first = items[0];
  const title = first?.products?.title || `ការបញ្ជាទិញ #${String(o.id || '').slice(0, 8)}`;
  const more = items.length > 1 ? ` និង ${items.length - 1} មុខទៀត` : '';
  const store = first?.vendors?.store_name || '';
  return `<div class="acc-order-row">
    <span class="acc-order-icon">${ic('package', 18)}</span>
    <div class="acc-order-text"><b>${esc(title)}${esc(more)}</b><small>${store ? esc(store) + ' · ' : ''}${money(o.total)} · ${fmtDate(o.created_at)}</small></div>
    ${orderStatusPill(o.status)}
  </div>`;
}

// ===== Account home (buyer): in progress · to review · buy again · new from followed shops =====
const BUYER_STEPS = [['pending', 'ថ្មី'], ['processing', 'រៀបចំ'], ['shipped', 'កំពុងដឹក'], ['completed', 'បានទទួល']];
const buyerStepIndex = status => ({ pending: 0, paid: 0, processing: 1, shipped: 2, completed: 3 })[status] ?? 0;
async function loadAccountHome() {
  try { state.accountHome = (await api('/api/me/account-home')).data || {}; } catch { state.accountHome = state.accountHome || {}; }
  return state.accountHome;
}
// Completed orders × shop that the buyer has not reviewed yet.
function buyerReviewTodo(orders, home) {
  const done = new Set((home?.reviewed || []).map(r => r.vendor_id + ':' + r.order_id));
  const todo = [];
  (orders || []).filter(o => o.status === 'completed').forEach(o => {
    const seen = new Set();
    (o.order_items || []).forEach(item => {
      if (!item.vendor_id || seen.has(item.vendor_id) || done.has(item.vendor_id + ':' + o.id) || item.fulfillment_status === 'cancelled') return;
      seen.add(item.vendor_id);
      todo.push({ order: o, item });
    });
  });
  return todo;
}
function buyerItemThumb(item, size = '') {
  const p = item?.products || {};
  const img = productImage(p);
  return `<span class="acc-thumb${size}">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ic('package', 18)}</span>`;
}
function buyerTrackHtml(o) {
  const items = o.order_items || [];
  const first = items[0] || {};
  const at = buyerStepIndex(o.status);
  const store = first.vendors?.store_name || '';
  const stColor = { 0: 'is-new', 1: 'is-prep', 2: 'is-ship' }[at] || '';
  return `<div class="acc-track" data-acc-order="${esc(o.id)}">
    ${buyerItemThumb(first)}
    <div class="acc-track-main">
      <div class="acc-track-top"><b>${esc(first.products?.title || 'ទំនិញ')}</b><small>${items.length > 1 ? '+' + (items.length - 1) + ' មុខទៀត · ' : ''}${money(o.total)} · #${esc(String(o.id).slice(0, 8).toUpperCase())}</small></div>
      <div class="acc-steps">${BUYER_STEPS.map(([, label], i) => `<span class="acc-step${i < at ? ' is-done' : i === at ? ' is-cur' : ''}"><i>${i < at ? ic('check', 12) : i + 1}</i>${esc(label)}${i === 0 ? `<small>${esc(fmtDate(o.created_at))}</small>` : ''}</span>`).join('')}</div>
    </div>
    <span class="acc-track-side"><b class="${stColor}">${esc(BUYER_STEPS[at][1])}</b>${store ? `<small>${esc(store)}</small>` : ''}</span>
  </div>`;
}
function buyerReviewRowHtml({ order, item }) {
  return `<div class="acc-rv">${buyerItemThumb(item)}<span class="acc-rv-main"><b>${esc(item.products?.title || 'ទំនិញ')}</b><small>ទទួលបាន ${esc(fmtDate(order.updated_at || order.created_at))}${item.vendors?.store_name ? ' · ' + esc(item.vendors.store_name) : ''}</small><span class="acc-rv-stars" aria-hidden="true">${'★'.repeat(5)}</span></span><button type="button" class="acc-btn-line" data-acc-review="${esc(item.product_id || item.products?.id || '')}">វាយតម្លៃ</button></div>`;
}
function buyerAgainRowHtml(o) {
  const items = (o.order_items || []).filter(i => i.fulfillment_status !== 'cancelled');
  const first = items[0] || {};
  return `<div class="acc-again"><span class="acc-again-imgs">${items.slice(0, 2).map(i => buyerItemThumb(i, ' is-sm')).join('')}</span><span class="acc-rv-main"><b>${esc(first.products?.title || 'ទំនិញ')}${items.length > 1 ? ' +' + (items.length - 1) : ''}</b><small>បានបញ្ចប់ ${esc(fmtDate(o.updated_at || o.created_at))} · ${money(o.total)}</small></span><button type="button" class="acc-btn-quiet2" data-acc-again="${esc(o.id)}">${ic('cart', 15)}<span>ទិញម្តងទៀត</span></button></div>`;
}
async function renderAccountOverview() {
  const [{ orders }, home] = await Promise.all([state.accountSnapshot || loadAccountSnapshot(), loadAccountHome()]);
  const list = orders || [];
  const active = list.filter(o => ['pending', 'paid', 'processing', 'shipped'].includes(o.status)).slice(0, 4);
  const todo = buyerReviewTodo(list, home);
  const again = list.filter(o => o.status === 'completed').slice(0, 3);
  const fresh = home?.new_from_follows || [];
  syncReviewBadge(todo.length);
  $('profileActivityCount').textContent = '';
  const section = (title, count, body, link = '') => `<div class="acc-block"><div class="acc-block-head"><h4>${title}${count ? ` <small>${count}</small>` : ''}</h4>${link}</div>${body}</div>`;
  const jump = (tab, label) => `<button type="button" class="acc-link" data-profile-jump="${tab}">${esc(label)} ${ic('arrow', 13)}</button>`;
  $('profileTabContent').innerHTML = `
    <div class="acc-overview acc-home">
      ${active.length ? section('🚚 កំពុងដំណើរការ', active.length, active.map(buyerTrackHtml).join(''), jump('history', 'ការបញ្ជាទិញទាំងអស់')) : ''}
      ${todo.length || again.length ? `<div class="acc-two">
        ${todo.length ? section('⭐ ត្រូវវាយតម្លៃ', todo.length, todo.slice(0, 3).map(buyerReviewRowHtml).join(''), todo.length > 3 ? jump('reviews', 'មើលទាំងអស់') : '') : ''}
        ${again.length ? section('🔁 ទិញម្តងទៀត', '', again.map(buyerAgainRowHtml).join('')) : ''}
      </div>` : ''}
      ${fresh.length ? section('🆕 ថ្មីពីហាងដែលខ្ញុំតាមដាន', '', `<div class="acc-fresh">${fresh.map(p => productCard(p)).join('')}</div>`, jump('follows', 'ហាងទាំងអស់')) : ''}
      ${!active.length && !todo.length && !again.length && !fresh.length ? section('ការបញ្ជាទិញថ្មីៗ', '', list.length ? list.slice(0, 4).map(accountOrderRow).join('') : '<div class="acc-empty"><b>មិនទាន់មានការបញ្ជាទិញទេ</b><p>ទំនិញដែលអ្នកទិញនឹងបង្ហាញនៅទីនេះ។</p><button type="button" class="acc-btn" data-acc-shop>ស្វែងរកទំនិញ</button></div>') : ''}
    </div>`;
}
function syncReviewBadge(n) {
  const badge = $('accReviewBadge'); if (!badge) return;
  badge.textContent = n > 99 ? '99+' : String(n || ''); badge.hidden = !n;
}
async function renderAccountReviewsTab() {
  const [{ orders }, home] = await Promise.all([state.accountSnapshot || loadAccountSnapshot(), loadAccountHome()]);
  const todo = buyerReviewTodo(orders || [], home);
  syncReviewBadge(todo.length);
  $('profileActivityCount').textContent = todo.length ? String(todo.length) : '';
  $('profileTabContent').innerHTML = todo.length ? `<div class="acc-list">${todo.map(buyerReviewRowHtml).join('')}</div>`
    : `<div class="acc-empty"><b>គ្មានអ្វីត្រូវវាយតម្លៃទេ</b><p>ទំនិញដែលបានទទួលរួច នឹងបង្ហាញនៅទីនេះ ដើម្បីវាយតម្លៃហាង។</p></div>`;
}
// ---- «អាសយដ្ឋាន» ----
async function loadAddresses(force = false) {
  if (state.addresses && !force) return state.addresses;
  try { state.addresses = (await api('/api/me/addresses')).data || []; } catch { state.addresses = []; }
  return state.addresses;
}
function addressFormHtml(a = {}) {
  const labels = ['ផ្ទះ', 'កន្លែងធ្វើការ', 'ផ្សេងៗ'];
  return `<form class="acc-addr-form" data-acc-addr-form="${esc(a.id || '')}">
    <div class="acc-seg" role="radiogroup">${labels.map(l => `<label><input type="radio" name="label" value="${esc(l)}" ${(a.label || 'ផ្ទះ') === l ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>
    <div class="acc-addr-grid"><label><span>ឈ្មោះអ្នកទទួល</span><input name="recipient_name" required maxlength="100" value="${esc(a.recipient_name || profileName() || '')}"></label>
    <label><span>លេខទូរស័ព្ទ</span><input name="phone" required maxlength="30" inputmode="tel" value="${esc(a.phone || state.me?.profile?.phone || '')}"></label></div>
    <label><span>អាសយដ្ឋាន</span><textarea name="address" required maxlength="1000" rows="2" placeholder="ផ្ទះលេខ ផ្លូវ សង្កាត់ ខណ្ឌ ខេត្ត">${esc(a.address || '')}</textarea></label>
    <label><span>ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)</span><input name="note" maxlength="300" value="${esc(a.note || '')}" placeholder="ឧ. ទូរស័ព្ទមុនដឹក"></label>
    <div class="acc-addr-actions"><button type="button" class="acc-btn" data-acc-addr-cancel>បោះបង់</button><button type="submit" class="acc-btn-line">រក្សាទុក</button></div>
  </form>`;
}
function addressRowHtml(a) {
  const icon = a.label === 'កន្លែងធ្វើការ' ? 'briefcase' : a.label === 'ផ្ទះ' ? 'home' : 'pin';
  return `<div class="acc-addr" data-acc-addr="${esc(a.id)}"><span class="acc-addr-icon">${ic(icon, 17)}</span><span class="acc-addr-main"><b>${esc(a.label)}${a.is_default ? `<em>${ic('check', 12)} លំនាំដើម</em>` : ''}</b><span>${esc(a.address)}</span><small>${esc(a.recipient_name)} · ${esc(a.phone)}${a.note ? ' · 📝 ' + esc(a.note) : ''}</small></span><span class="acc-addr-acts">${a.is_default ? '' : `<button type="button" data-acc-addr-default="${esc(a.id)}">ដាក់លំនាំដើម</button>`}<button type="button" data-acc-addr-edit="${esc(a.id)}">${ic('edit', 14)} កែ</button><button type="button" class="is-danger" data-acc-addr-delete="${esc(a.id)}" aria-label="លុប" title="លុប">${ic('trash', 15)}</button></span></div>`;
}
async function renderAccountAddressesTab(editing = null) {
  const list = await loadAddresses(true);
  $('profileActivityCount').textContent = list.length + '/3';
  $('profileTabContent').innerHTML = `<div class="acc-list">
    ${list.map(a => editing === a.id ? addressFormHtml(a) : addressRowHtml(a)).join('')}
    ${editing === 'new' ? addressFormHtml() : list.length < 3 ? `<button type="button" class="acc-addr-add" data-acc-addr-new>${ic('plus', 16)} បន្ថែមអាសយដ្ឋាន</button>` : ''}
    ${!list.length && editing !== 'new' ? '<p class="acc-muted">រក្សាទុកអាសយដ្ឋាន ដើម្បីរើសម្តងបាន ពេលបញ្ជាទិញ។</p>' : ''}
  </div>`;
}
// ---- «ហាងដែលខ្ញុំតាមដាន» ----
async function renderAccountFollowsTab() {
  let shops = [];
  try { shops = (await api('/api/me/follows')).data || []; } catch {}
  $('profileActivityCount').textContent = shops.length ? shops.length + ' ហាង' : '';
  $('profileTabContent').innerHTML = shops.length ? `<div class="acc-shops">${shops.map(v => `<div class="acc-shop" data-acc-shop-open="${esc(v.id)}">
      <span class="acc-shop-logo">${v.store_logo_url ? `<img src="${esc(v.store_logo_url)}" alt="" loading="lazy">` : esc(Array.from(v.store_name || '?')[0])}</span>
      <span class="acc-shop-main"><b>${esc(v.store_name || '')}${v.verified ? verifiedStoreBadge('') : ''}</b><small>${Number(v.product_count || 0)} ទំនិញ${v.new_count ? ` · <em>${Number(v.new_count)} ថ្មី</em>` : ''}</small></span>
      <button type="button" class="acc-unfollow" data-acc-unfollow="${esc(v.id)}">${ic('check', 13)} កំពុងតាមដាន</button></div>`).join('')}</div>`
    : '<div class="acc-empty"><b>មិនទាន់តាមដានហាងណាទេ</b><p>ចុច «តាមដាន» នៅទំព័រហាង ដើម្បីឃើញទំនិញថ្មីៗរបស់ហាងនោះនៅទីនេះ។</p></div>';
}
// ---- actions (account page) ----
async function buyAgain(orderId) {
  const order = (state.myOrders || []).find(o => String(o.id) === String(orderId));
  if (!order || !requireLogin()) return;
  const rows = [...(state.cart || loadCart())];
  let added = 0, skipped = 0;
  (order.order_items || []).forEach(item => {
    const p = item.products || {};
    if (item.fulfillment_status === 'cancelled') return;
    if (!p.id || p.status !== 'active' || !isInStock(p.stock, stockQuantityOf(p))) { skipped++; return; }
    const key = cartLineKey(p.id, item.variant_id);
    const existing = rows.find(r => cartLineKey(r.product_id, r.variant_id) === key);
    const qty = Math.max(1, Number(item.quantity || 1));
    if (existing) existing.quantity = Math.min(99, existing.quantity + qty);
    else rows.push({ product_id: p.id, variant_id: item.variant_id || null, quantity: qty, max: 99, title: p.title || '', variant_label: item.variant_label || '', price: Number(item.variant_id ? item.unit_price : (p.price ?? item.unit_price)) || 0, image: productImage(p) || '', store: item.vendors?.store_name || '' });
    added++;
  });
  if (!added) { toast('ទំនិញក្នុងការបញ្ជាទិញនេះលែងមានលក់ ឬអស់ស្តុកហើយ។', 'warning'); return; }
  saveCart(rows);
  toast(skipped ? 'បានដាក់ចូលកន្ត្រក · ' + skipped + ' មុខអស់ស្តុក' : 'បានដាក់ចូលកន្ត្រក');
  openCart();
}
async function openReviewFor(productId) {
  if (!productId) return;
  await openProduct(productId);
  setTimeout(() => {
    const form = $('productReviewForm');
    (form || $('productReviews'))?.scrollIntoView({ block: 'center', behavior: 'smooth' });
    form?.querySelector('textarea')?.focus({ preventScroll: true });
  }, 700);
}
document.addEventListener('click', async event => {
  const t = event.target;
  if (!t.closest?.('#view-profile')) return;
  const again = t.closest('[data-acc-again]'); if (again) { void buyAgain(again.dataset.accAgain); return; }
  const review = t.closest('[data-acc-review]'); if (review) { void openReviewFor(review.dataset.accReview); return; }
  if (t.closest('[data-acc-shop]')) { void showView('home'); return; }
  const shopOpen = t.closest('[data-acc-shop-open]');
  const unfollow = t.closest('[data-acc-unfollow]');
  if (unfollow) {
    try { await api('/api/vendors/' + encodeURIComponent(unfollow.dataset.accUnfollow) + '/follow', { method: 'PUT', body: JSON.stringify({ follow: false }) }); await uxRemove(unfollow.closest('.acc-shop')); toast('បានឈប់តាមដានហាង'); void renderAccountFollowsTab(); }
    catch (error) { toast(error.message || 'មិនអាចធ្វើបានទេ', 'error'); }
    return;
  }
  if (shopOpen) { void openStorefront(shopOpen.dataset.accShopOpen); return; }
  if (t.closest('[data-acc-addr-new]')) { void renderAccountAddressesTab('new'); return; }
  if (t.closest('[data-acc-addr-cancel]')) { void renderAccountAddressesTab(); return; }
  const edit = t.closest('[data-acc-addr-edit]'); if (edit) { void renderAccountAddressesTab(edit.dataset.accAddrEdit); return; }
  const def = t.closest('[data-acc-addr-default]');
  if (def) { try { const id = def.dataset.accAddrDefault; await api('/api/me/addresses/' + id + '/default', { method: 'POST', body: '{}' }); await renderAccountAddressesTab(); uxFlash(`[data-acc-addr="${CSS.escape(id)}"]`); } catch (error) { toast(error.message, 'error'); } return; }
  const del = t.closest('[data-acc-addr-delete]');
  if (del) {
    if (!(await appDialog({ mode: 'confirm', title: 'លុបអាសយដ្ឋាន', message: 'តើអ្នកចង់លុបអាសយដ្ឋាននេះមែនទេ?', confirmLabel: 'លុប' }))) return;
    try { await api('/api/me/addresses/' + del.dataset.accAddrDelete, { method: 'DELETE' }); await uxRemove(del.closest('.acc-addr')); toast('បានលុបអាសយដ្ឋាន'); void renderAccountAddressesTab(); } catch (error) { toast(error.message, 'error'); }
  }
});
document.addEventListener('submit', async event => {
  const form = event.target.closest?.('[data-acc-addr-form]');
  if (!form) return;
  event.preventDefault();
  const body = Object.fromEntries(new FormData(form).entries());
  const id = form.dataset.accAddrForm;
  try {
    const saved = (await api(id ? '/api/me/addresses/' + id : '/api/me/addresses', { method: id ? 'PATCH' : 'POST', body: JSON.stringify(body) }))?.data;
    toast('បានរក្សាទុកអាសយដ្ឋាន');
    await renderAccountAddressesTab();
    uxFlash(`[data-acc-addr="${CSS.escape(String(saved?.id || id || ''))}"]`) ;
  } catch (error) { toast(error.message || 'មិនអាចរក្សាទុកអាសយដ្ឋានបានទេ។', 'error'); }
});
// ---- checkout: choose a saved address ----
async function fillCheckoutAddresses() {
  const box = $('checkoutSavedAddr'); if (!box) return;
  const list = await loadAddresses(true);
  const pick = a => { $('checkoutName').value = a.recipient_name; $('checkoutPhone').value = a.phone; $('checkoutAddress').value = a.address; if ($('checkoutNote')) $('checkoutNote').value = a.note || ''; };
  box.hidden = !list.length;
  if (!list.length) return;
  box.innerHTML = `<p>អាសយដ្ឋានដែលបានរក្សាទុក</p>${list.map((a, i) => `<label class="checkout-addr-opt"><input type="radio" name="saved_addr" value="${esc(a.id)}" ${a.is_default || (!list.some(x => x.is_default) && i === 0) ? 'checked' : ''}><span><b>${esc(a.label)}</b> · ${esc(a.address)}<small>${esc(a.recipient_name)} · ${esc(a.phone)}</small></span></label>`).join('')}`;
  const chosen = list.find(a => a.is_default) || list[0];
  pick(chosen);
  box.querySelectorAll('[name="saved_addr"]').forEach(input => input.addEventListener('change', () => { const a = list.find(x => x.id === input.value); if (a) pick(a); }));
}

// «តាមដានការបញ្ជាទិញតាម Telegram»: the separate Order Bot (not the upload/login bot).
const TG_ICON = '<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="m22 3-20 8 7 2 2 7 4-5 5 4z"/></svg>';
async function renderOrderBotCard() {
  const box = $('accOrderBot');
  if (!box) return;
  let info;
  try { info = (await api('/api/me/order-bot')).data; } catch { box.hidden = true; return; }
  if (!info?.configured) { box.hidden = true; return; }
  state.orderBot = info;
  const link = info.linked;
  const seller = isSellerAccount();
  const toggle = (key, label, hint) => `<label class="acc-tg-row"><span><b>${esc(label)}</b><small>${esc(hint)}</small></span><input type="checkbox" class="acc-switch" data-order-bot-flag="${key}" ${link?.[key] ? 'checked' : ''}></label>`;
  box.innerHTML = link ? `
    <div class="acc-tg-head"><span class="acc-tg-icon">${TG_ICON}</span><span class="acc-tg-copy"><b>Telegram${link.telegram_username ? ' · @' + esc(link.telegram_username) : ''}</b><small class="acc-tg-ok">${ic('check', 12)} បានភ្ជាប់</small></span>
      <a class="acc-tg-btn" href="https://t.me/${esc(info.bot_username)}" target="_blank" rel="noopener">${TG_ICON}<span>បើក Bot</span></a><button type="button" class="acc-tg-more" data-order-bot-more aria-expanded="false" aria-label="ការជូនដំណឹង" title="ការជូនដំណឹង">${ic('chevronDown', 16)}</button></div>
    <div class="acc-tg-set" hidden>
      ${toggle('notify_buyer', 'ការបញ្ជាទិញរបស់ខ្ញុំ', 'បញ្ជាក់ការបញ្ជាទិញ · ទទួលយក · កំពុងដឹក · បានបញ្ចប់')}
      ${seller ? toggle('notify_seller', 'ការបញ្ជាទិញថ្មីក្នុងហាងខ្ញុំ', 'មានប៊ូតុង «ទទួលយក» ក្នុង Telegram ភ្លាម') : ''}
      ${seller ? toggle('notify_offers', 'សំណើតថ្លៃថ្មី', 'ពេលអ្នកទិញស្នើតថ្លៃ') : ''}
      <button type="button" class="acc-tg-unlink" data-order-bot-unlink>ផ្តាច់ Telegram</button>
    </div>`
  : `
    <div class="acc-tg-head"><span class="acc-tg-icon">${TG_ICON}</span><span class="acc-tg-copy"><b>តាមដានការបញ្ជាទិញតាម Telegram</b><small>ទទួលដំណឹងភ្លាមៗ គ្រប់ពេលការបញ្ជាទិញប្តូរស្ថានភាព</small></span><button type="button" class="acc-tg-btn" data-order-bot-connect>${TG_ICON}<span>ភ្ជាប់</span></button></div>`;
  box.hidden = false;
}
async function connectOrderBot() {
  const win = window.open('about:blank', '_blank');  // open now (inside the tap) so it is not blocked
  try {
    const { data } = await api('/api/me/order-bot/connect', { method: 'POST', body: '{}' });
    if (win) win.location.href = data.url; else location.href = data.url;
    toast('សូមចុច Start ក្នុង Telegram ដើម្បីបញ្ចប់ការភ្ជាប់។');
    clearInterval(state.orderBotPoll);
    let tries = 0;
    state.orderBotPoll = setInterval(async () => {
      if (++tries > 60 || !$('accOrderBot')) { clearInterval(state.orderBotPoll); return; }
      const linked = (await api('/api/me/order-bot').catch(() => null))?.data?.linked;
      if (linked) { clearInterval(state.orderBotPoll); toast('បានភ្ជាប់ Telegram រួចរាល់'); void renderOrderBotCard(); }
    }, 3000);
  } catch (error) { win?.close(); toast(error.message || 'មិនអាចភ្ជាប់ Telegram បានទេ។', 'error'); }
}
document.addEventListener('click', async event => {
  if (event.target.closest('#accOrderBot [data-order-bot-connect]')) { void connectOrderBot(); return; }
  const more = event.target.closest('#accOrderBot [data-order-bot-more]');
  if (more) { const set = $('accOrderBot').querySelector('.acc-tg-set'); set.hidden = !set.hidden; more.setAttribute('aria-expanded', String(!set.hidden)); more.classList.toggle('is-open', !set.hidden); return; }
  if (event.target.closest('#accOrderBot [data-order-bot-unlink]')) {
    if (!(await appDialog({ mode: 'confirm', title: 'ផ្តាច់ Telegram', message: 'អ្នកនឹងលែងទទួលដំណឹងការបញ្ជាទិញតាម Telegram។ បន្តដែរឬទេ?', confirmLabel: 'ផ្តាច់' }))) return;
    try { await api('/api/me/order-bot', { method: 'DELETE' }); toast('បានផ្តាច់ Telegram'); void renderOrderBotCard(); } catch (error) { toast(error.message || 'មិនអាចផ្តាច់បានទេ', 'error'); }
  }
});
document.addEventListener('change', async event => {
  const flag = event.target.closest('#accOrderBot [data-order-bot-flag]');
  if (!flag) return;
  try { await api('/api/me/order-bot', { method: 'PATCH', body: JSON.stringify({ [flag.dataset.orderBotFlag]: flag.checked }) }); uxFlash(flag.closest('.acc-tg-row')); }
  catch (error) { flag.checked = !flag.checked; toast(error.message || 'មិនអាចរក្សាទុកបានទេ', 'error'); }
});

function syncAccountSection(tab) {
  const view = $('view-profile');
  if (!view) return;
  view.classList.toggle('is-section-open', tab !== 'overview');
  view.querySelectorAll('.acc-nav [data-profile-tab]').forEach((b) => {
    const active = b.dataset.profileTab === tab;
    b.classList.toggle('is-active', active);
    b.setAttribute('aria-current', active ? 'page' : 'false');
  });
  const title = $('accountSectionTitle');
  if (title) title.textContent = ACCOUNT_SECTION_TITLES[tab] || ACCOUNT_SECTION_TITLES.overview;
}

function renderProfileTabSkeleton() {
  const root = $('profileTabContent');
  if (!root) return;
  const bar = (width, height) => `<span class="skeleton profile-sk-bar" style="width:${width};height:${height}px" aria-hidden="true"></span>`;
  root.innerHTML = `<div class="profile-sk-list" role="status" aria-label="កំពុងផ្ទុកព័ត៌មាន">
    ${Array.from({length:3},()=>`<div class="profile-sk-card"><span class="skeleton profile-sk-thumb"></span><div>${bar('76%',10)}${bar('54%',8)}${bar('38%',8)}</div></div>`).join('')}
  </div>`;
}
async function renderProfileTab() {
  if (!state.session) return;
  if (state.uxLastProfileTab !== state.profileTab) { state.uxLastProfileTab = state.profileTab; requestAnimationFrame(() => uxIn($('profileTabContent'))); }
  syncAccountSection(state.profileTab);
  // Each tab sets its own count; clear the previous tab's ("4 ប្រកាស" showed on «ហាងរបស់ខ្ញុំ»).
  if ($('profileActivityCount')) $('profileActivityCount').textContent = '';
  const cancelSkeleton = scheduleSkeleton(renderProfileTabSkeleton);
  try {
    if (state.profileTab === 'overview') {
      await renderAccountOverview();
    } else if (state.profileTab === 'saved') {
      const saved = await loadAllSaved();
      $('profileActivityCount').textContent = `${saved.length} មុខ`;
      $('profileTabContent').innerHTML = saved.length
        ? `<div class="acc-saved-grid">${saved.map(savedEntryCard).join('')}</div>`
        : '<div class="py-10 text-center text-xs text-slate-400">អ្នកមិនទាន់រក្សាទុកទំនិញណាមួយទេ។</div>';
    } else if (state.profileTab === 'history') {
      const [orders, offers] = await Promise.all([loadOrders(), loadOffers()]);
      $('profileActivityCount').textContent = `${orders.length} ការបញ្ជាទិញ · ${offers.length} សំណើ`;
      const orderHtml = orders.map(accountOrderRow).join('');
      const offerHtml = offers.map((o) => `<div class="rounded-2xl border border-slate-100 p-3"><div class="flex justify-between"><b class="text-xs">${esc(o.products?.title || 'ទំនិញ')}</b><span class="text-[10px] font-bold text-amber-600">${esc(o.status)}</span></div><p class="mt-1 text-[10px] text-slate-500">ស្នើ ${money(o.offer_price)} · ${fmtDate(o.created_at)}</p></div>`).join('');
      $('profileTabContent').innerHTML = `<div class="acc-tg" id="accOrderBot" hidden></div><div class="space-y-3"><h4 class="text-xs font-bold">ប្រវត្តិការបញ្ជាទិញ</h4>${orderHtml || '<p class="text-[10px] text-slate-400">មិនទាន់មានការបញ្ជាទិញ។</p>'}<h4 class="pt-2 text-xs font-bold">ប្រវត្តិសំណើតថ្លៃ</h4>${offerHtml || '<p class="text-[10px] text-slate-400">មិនទាន់មានសំណើតម្លៃ។</p>'}</div>`;
      void renderOrderBotCard();
    } else if (state.profileTab === 'reviews') {
      await renderAccountReviewsTab();
    } else if (state.profileTab === 'addresses') {
      await renderAccountAddressesTab();
    } else if (state.profileTab === 'follows') {
      await renderAccountFollowsTab();
    } else if (state.profileTab === 'my-posts') {
      await renderMyPosts();
    } else {
      const v = state.me.vendor;
      if (v) await renderAccountShopTab(v);
      else {
        $('profileActivityCount').textContent = '';
        $('profileTabContent').innerHTML = `<div class="rounded-2xl theme-surface-soft-bg p-4"><b class="text-xs">ចុះឈ្មោះក្លាយជាអ្នកលក់</b><p class="mt-1 text-[11px] text-slate-600">បញ្ចូលព័ត៌មានហាង ដើម្បីចាប់ផ្តើមដាក់លក់។</p><button id="applySellerFromTab" class="mt-3 rounded-full brand-gradient px-5 py-2 text-[11px] font-bold text-white">ចុះឈ្មោះអ្នកលក់</button></div>`;
      }
      $('applySellerFromTab')?.addEventListener('click', openSellerModal);
    }
  } catch (e) {
    $('profileTabContent').innerHTML = `<p class="text-xs text-rose-600">${esc(e.message)}</p>`;
  } finally {
    cancelSkeleton();
  }
}


// «ហាងរបស់ខ្ញុំ»: the same shop data as the page header (logo, name, ID, store_location, phone),
// plus status, live numbers and the three shop actions.
function shopLogoMarkup(v) {
  const logo = v.store_logo_url || '';
  const initial = Array.from(String(v.store_name || '').trim())[0] || '7';
  return logo ? `<img src="${esc(logo)}" alt="" loading="lazy">` : `<span class="acc-shop-initial" aria-hidden="true">${esc(initial)}</span>`;
}
async function renderAccountShopTab(v) {
  // «ហាងរបស់ខ្ញុំ» = the shop's products, straight away. Name, ID, place, phone and the
  // edit/manage buttons are already in the page header, so nothing else is repeated here.
  const content = $('profileTabContent');
  const limit = 24;
  const phoneActions = `<div class="acc-shop-actions acc-shop-phone-only">
      <button type="button" class="acc-btn" data-open-shop-settings>${ic('pencil', 15)} <span>កែព័ត៌មានហាង</span></button>
      <button type="button" class="acc-btn acc-btn-primary" data-account-shop="manage">${ic('layers', 15)} <span>គ្រប់គ្រងហាង</span></button>
    </div>`;
  content.innerHTML = `<div class="acc-shop-grid">${Array.from({ length: 5 }, () => '<div class="acc-shop-skel"></div>').join('')}</div>${phoneActions}`;
  const bind = () => content.querySelector('[data-account-shop="manage"]')?.addEventListener('click', () => void showView('seller'));
  bind();
  let result;
  try {
    result = await api('/api/products?page=1&limit=' + limit + '&vendor_id=' + encodeURIComponent(v.id) + '&include_out_of_stock=true');
  } catch (error) {
    if (state.profileTab !== 'seller') return;
    content.innerHTML = `<div class="acc-shop-empty"><p>មិនអាចផ្ទុកផលិតផលបានទេ។</p><button type="button" class="acc-btn" data-account-shop="retry">ព្យាយាមម្តងទៀត</button></div>${phoneActions}`;
    content.querySelector('[data-account-shop="retry"]')?.addEventListener('click', () => void renderAccountShopTab(v));
    bind();
    return;
  }
  if (state.profileTab !== 'seller') return;
  const products = result?.data || [];
  const total = Number(result?.total || products.length);
  $('profileActivityCount').textContent = total.toLocaleString('km-KH') + ' ផលិតផល';
  content.innerHTML = products.length
    ? `<div class="acc-shop-grid">${products.map(productCard).join('')}</div>
       ${total > products.length ? `<button type="button" class="acc-shop-more" data-account-shop="view">មើលទាំង ${total.toLocaleString('km-KH')} ផលិតផល ${ic('chevronRight', 15)}</button>` : ''}${phoneActions}`
    : `<div class="acc-shop-empty">${ic('package', 28)}<p>ហាងរបស់អ្នកមិនទាន់មានផលិតផលទេ។</p><button type="button" class="acc-btn acc-btn-primary" data-account-shop="manage">${ic('plus', 15)} <span>ដាក់លក់ផលិតផល</span></button></div>${phoneActions}`;
  bind();
  content.querySelectorAll('[data-account-shop="manage"]').forEach(btn => btn.addEventListener('click', () => void showView('seller')));
  content.querySelector('[data-account-shop="view"]')?.addEventListener('click', () => void openStorefront(v.id));
  content.querySelector('.acc-shop-grid')?.addEventListener('click', e => {
    const save = e.target.closest('[data-action="save"]');
    if (save) { e.preventDefault(); e.stopPropagation(); Promise.resolve(saveAction(save.dataset.id, save)); return; }
    const store = e.target.closest('[data-action="store"]');
    if (store) { e.preventDefault(); e.stopPropagation(); void openStorefront(v.id); return; }
    const view = e.target.closest('[data-action="view"]');
    if (view) void openProduct(view.dataset.id, { sourceElement: view });
  });
}

async function renderMyPosts() {
  const result = await api('/api/my-posts');
  state.myPosts = result.data || [];
  state.myPostEditing = null;
  $('profileActivityCount').textContent = `${state.myPosts.length} ប្រកាស`;
  $('profileTabContent').innerHTML = `
    <div class="space-y-3">
      <div class="flex flex-wrap gap-2">
        <input id="myPostsSearch" class="field min-w-[180px] flex-1" type="search" placeholder="ស្វែងរកប្រកាស..." />
        <select id="myPostsFilter" class="field w-auto min-w-[145px]">
          <option value="all">គ្រប់ប្រភេទ</option>
          <option value="product">ផលិតផល</option>
          <option value="job">ការងារ</option>
          <option value="property">អចលនទ្រព្យ</option>
          <option value="rental">ផ្ទះ/បន្ទប់ជួល</option>
          <option value="land">ដី</option>
          <option value="house_sale">ផ្ទះលក់</option>
          <option value="social_post">Community Post</option>
          <option value="story">Story</option>
        </select>
      </div>
      <div id="myPostsList" class="space-y-3"></div>
    </div>`;
  $('myPostsSearch')?.addEventListener('input', renderMyPostsList);
  $('myPostsFilter')?.addEventListener('change', renderMyPostsList);
  renderMyPostsList();
}

function renderMyPostSimpleEditForm(post) {
  return `
    <form data-my-post-edit-form data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="mt-3 grid gap-2 rounded-xl bg-slate-50 p-3">
      ${post.type === 'social_post'
        ? `<label class="text-[10px] font-semibold">Caption<textarea name="caption" class="field mt-1" maxlength="500" rows="3">${esc(post.caption || '')}</textarea></label>`
        : `<label class="text-[10px] font-semibold">ចំណងជើង<input name="title" class="field mt-1" maxlength="160" required value="${esc(post.title || '')}"></label>
           <label class="text-[10px] font-semibold">ពិពណ៌នា<textarea name="description" class="field mt-1" rows="3" maxlength="5000">${esc(post.type === 'product' ? productDescriptionParts(post).full : stripProductDescMarkers(post.description))}</textarea></label>
           <label class="text-[10px] font-semibold">ទីតាំង<input name="location" class="field mt-1" maxlength="300" value="${esc(post.location || '')}"></label>
           <label class="text-[10px] font-semibold">YouTube Video Link<input name="youtube_video_url" class="field mt-1" type="url" maxlength="1000" value="${esc(post.youtube_video_url || '')}"></label>
           ${post.type === 'job'
             ? `<div class="grid grid-cols-2 gap-2"><label class="text-[10px]">ប្រាក់ខែចាប់ពី<input name="salary_min" class="field mt-1" type="number" min="0" step="any" value="${esc(post.salary_min ?? '')}"></label><label class="text-[10px]">ប្រាក់ខែដល់<input name="salary_max" class="field mt-1" type="number" min="0" step="any" value="${esc(post.salary_max ?? '')}"></label></div>`
             : post.type === 'product'
               ? `<div class="grid grid-cols-2 gap-2"><label class="text-[10px]">តម្លៃ<input name="price" class="field mt-1" type="number" min="0" step="any" value="${esc(post.price ?? 0)}"></label><label class="text-[10px]">ស្តុក${stockSelectMarkup('name="stock" class="field mt-1"', post.stock)}</label><label class="text-[10px]">ចំនួនស្តុក${stockQuantityInputMarkup('name="stock_quantity" class="field mt-1"', post.stock_quantity)}</label></div>`
               : `<label class="text-[10px]">តម្លៃ<input name="price" class="field mt-1" type="number" min="0" step="any" value="${esc(post.price ?? post.rent_amount ?? '')}"></label>`}`}
      <div class="flex justify-end gap-2"><button type="button" data-my-post-action="cancel" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full border border-slate-200 px-4 py-2 text-[10px] font-bold">បោះបង់</button><button type="submit" class="brand-gradient rounded-full px-4 py-2 text-[10px] font-bold text-white">រក្សាទុក</button></div>
    </form>`;
}

function renderMyPostFullEditForm(post) {
  const isJob = post.type === 'job';
  const categories = Object.entries(isJob ? LISTING_TAXONOMY.jobs : LISTING_TAXONOMY.properties);
  const hasCurrentCategory = categories.some(([key]) => key === String(post.category || ''));
  const currentCategoryLabel = isJob ? jobCategoryLabel(post.category) : (MARKETPLACE_TAXONOMY.property?.types?.[post.category] || post.category);
  const currentCategoryOption = post.category && !hasCurrentCategory ? `<option value="${esc(post.category)}" selected>${esc(currentCategoryLabel)}</option>` : '';
  const categoryOptions = currentCategoryOption + categories.map(([key, item]) => `<option value="${esc(key)}" ${post.category === key ? 'selected' : ''}>${esc(isJob ? jobCategoryLabel(key) : (MARKETPLACE_TAXONOMY.property?.types?.[key] || item.label || item.name || key))}</option>`).join('');
  const images = Array.isArray(post.image_items) ? post.image_items : [];
  const specs = post.specifications && typeof post.specifications === 'object' ? { ...post.specifications } : {};
  const googleMapUrl = specs.google_map_url || '';
  delete specs.google_map_url;
  const contactPhone = specs.contact_phone || '', contactTelegram = specs.contact_telegram || '';
  delete specs.contact_phone; delete specs.contact_telegram;
  const imageMarkup = images.map((image, index) => `<label class="my-post-image-choice"><img src="${esc(image.image_url)}" alt="រូបភាព ${index + 1}" loading="lazy"><span><input type="checkbox" data-keep-listing-image value="${esc(image.key)}" checked> រក្សារូបនេះ</span></label>`).join('');
  // The detail fields of this category (same as the posting form), filled with what was saved.
  const specLabels = LISTING_SPEC_FIELDS[isJob ? 'jobs' : 'properties'][post.category] || [];
  const specKeys = [...new Set([...specLabels.map((_, index) => 'spec_' + index), ...Object.keys(specs)])];
  const specMarkup = specKeys.map(key => {
    const index = /^spec_(\d+)$/.test(key) ? Number(key.slice(5)) : -1;
    const label = index >= 0 ? (specLabels[index] || key) : key;
    return `<label><span class="label">${esc(label)}</span><input class="field mt-1" data-edit-spec="${esc(key)}" maxlength="200" value="${esc(specs[key] ?? '')}" placeholder="${esc(label)}"></label>`;
  }).join('');
  return `
    <form data-my-post-edit-form data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="my-post-full-edit-form mt-3 grid gap-3 rounded-xl p-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="sm:col-span-2"><span class="label">${isJob ? 'មុខតំណែង / Job Title' : 'ចំណងជើងអចលនទ្រព្យ'} *</span><input name="title" class="field mt-1" maxlength="160" required value="${esc(post.title || '')}"></label>
        <label><span class="label">${isJob ? 'ប្រភេទការងារ' : 'ប្រភេទអចលនទ្រព្យ'} *</span><select name="category" class="field mt-1" required>${categoryOptions}</select></label>
        ${isJob ? `<label><span class="label">ក្រុមហ៊ុន / អ្នកជ្រើសរើស</span><input name="company_name" class="field mt-1" maxlength="160" value="${esc(post.company_name || '')}"></label>` : ''}
        <div class="sm:col-span-2 cambodia-location-picker" data-location-picker="edit" data-province="${esc(post.province_code || '')}" data-district="${esc(post.district_code || '')}" data-commune="${esc(post.commune_code || '')}" data-village="${esc(post.village_code || '')}">
          <span class="label">ទីតាំង</span>
          <div class="grid gap-2 sm:grid-cols-2 mt-1">
            <select class="field" data-location-level="province" aria-label="ជ្រើសរើសរាជធានី ឬខេត្ត"><option value="">ជ្រើសរើសរាជធានី/ខេត្ត</option></select>
            <select class="field" data-location-level="district" aria-label="ជ្រើសរើសស្រុក ឬខណ្ឌ" disabled><option value="">ជ្រើសរើសស្រុក/ខណ្ឌ</option></select>
            <select class="field" data-location-level="commune" aria-label="ជ្រើសរើសឃុំ ឬសង្កាត់" disabled><option value="">ជ្រើសរើសឃុំ/សង្កាត់</option></select>
            <select class="field" data-location-level="village" aria-label="ជ្រើសរើសភូមិ" disabled><option value="">ជ្រើសរើសភូមិ</option></select>
          </div>
          <input type="hidden" name="location" data-location-value value="${esc(post.location || '')}">
          <input type="hidden" name="province_code" data-location-code="province" value="${esc(post.province_code || '')}"><input type="hidden" name="district_code" data-location-code="district" value="${esc(post.district_code || '')}"><input type="hidden" name="commune_code" data-location-code="commune" value="${esc(post.commune_code || '')}"><input type="hidden" name="village_code" data-location-code="village" value="${esc(post.village_code || '')}">
          <small class="block mt-1 text-[11px]" style="color:var(--theme-muted)" data-location-summary>${esc(fullLocationText(post.location))}</small>
        </div>
        ${isJob
          ? `<label><span class="label">ចំនួនត្រូវជ្រើសរើស</span><input name="vacancies" class="field mt-1" type="number" min="1" max="999" value="${esc(post.vacancies ?? 1)}"></label>
             <label><span class="label">ប្រភេទការងារ</span><select name="employment_type" class="field mt-1"><option value="full_time" ${post.employment_type === 'full_time' ? 'selected' : ''}>ពេញម៉ោង</option><option value="part_time" ${post.employment_type === 'part_time' ? 'selected' : ''}>ក្រៅម៉ោង</option><option value="contract" ${post.employment_type === 'contract' ? 'selected' : ''}>កិច្ចសន្យា</option><option value="internship" ${post.employment_type === 'internship' ? 'selected' : ''}>ហាត់ការ</option><option value="freelance" ${post.employment_type === 'freelance' ? 'selected' : ''}>Freelance</option></select></label>
             <label><span class="label">ប្រាក់ខែចាប់ពី (USD)</span><input name="salary_min" class="field mt-1" type="number" min="0" step="any" value="${esc(post.salary_min ?? '')}"></label>
             <label><span class="label">ប្រាក់ខែដល់ (USD)</span><input name="salary_max" class="field mt-1" type="number" min="0" step="any" value="${esc(post.salary_max ?? '')}"></label>
             <label><span class="label">របៀបបង្ហាញប្រាក់ខែ</span><select name="salary_period" class="field mt-1"><option value="monthly" ${post.salary_period === 'monthly' ? 'selected' : ''}>ប្រចាំខែ</option><option value="daily" ${post.salary_period === 'daily' ? 'selected' : ''}>ប្រចាំថ្ងៃ</option><option value="hourly" ${post.salary_period === 'hourly' ? 'selected' : ''}>ប្រចាំម៉ោង</option><option value="negotiable" ${post.salary_period === 'negotiable' ? 'selected' : ''}>ចរចា</option></select></label>
             <label><span class="label">ម៉ោងធ្វើការ</span><input name="work_schedule" class="field mt-1" value="${esc(post.work_schedule || '')}"></label>
             <label><span class="label">បទពិសោធន៍</span><input name="experience" class="field mt-1" value="${esc(post.experience || '')}"></label>
             <label><span class="label">កម្រិតសិក្សា</span><input name="education" class="field mt-1" value="${esc(post.education || '')}"></label>
             <label class="sm:col-span-2"><span class="label">ជំនាញ (បំបែកដោយក្បៀស)</span><input name="skills_text" class="field mt-1" value="${esc(Array.isArray(post.skills) ? post.skills.join(', ') : '')}"></label>
             <label class="sm:col-span-2"><span class="label">អត្ថប្រយោជន៍ (បំបែកដោយក្បៀស)</span><input name="benefits_text" class="field mt-1" value="${esc(Array.isArray(post.benefits) ? post.benefits.join(', ') : '')}"></label>`
          : `<label><span class="label">តម្លៃ (USD)</span><input name="price" class="field mt-1" type="number" min="0" step="any" value="${esc(post.price ?? '')}"></label>
             <label><span class="label">របៀបកំណត់តម្លៃ</span><select name="price_period" class="field mt-1"><option value="total" ${post.price_period === 'total' ? 'selected' : ''}>តម្លៃសរុប</option><option value="monthly" ${post.price_period === 'monthly' ? 'selected' : ''}>ប្រចាំខែ</option><option value="daily" ${post.price_period === 'daily' ? 'selected' : ''}>ប្រចាំថ្ងៃ</option><option value="yearly" ${post.price_period === 'yearly' ? 'selected' : ''}>ប្រចាំឆ្នាំ</option><option value="negotiable" ${post.price_period === 'negotiable' ? 'selected' : ''}>ចរចា</option></select></label>
             <label><span class="label">ទំហំ (m²)</span><input name="area_sqm" class="field mt-1" type="number" min="0" step="any" value="${esc(post.area_sqm ?? '')}"></label>
             <label><span class="label">បន្ទប់គេង</span><input name="bedrooms" class="field mt-1" type="number" min="0" step="1" value="${esc(post.bedrooms ?? '')}"></label>
             <label><span class="label">បន្ទប់ទឹក</span><input name="bathrooms" class="field mt-1" type="number" min="0" step="1" value="${esc(post.bathrooms ?? '')}"></label>
             <label><span class="label">អាសយដ្ឋានលម្អិត</span><input name="address" class="field mt-1" maxlength="300" value="${esc(post.address || '')}"></label>`}
        <label><span class="label">លេខទូរស័ព្ទ (មិនបាច់បំពេញក៏បាន)</span><input name="contact_phone" class="field mt-1" type="tel" maxlength="40" inputmode="tel" placeholder="012 345 678" value="${esc(contactPhone)}"></label>
        <label><span class="label">Telegram (មិនបាច់បំពេញក៏បាន)</span><input name="contact_telegram" class="field mt-1" maxlength="64" placeholder="@username" value="${esc(contactTelegram ? '@' + contactTelegram : '')}"></label>
        ${isJob ? `<input type="hidden" name="youtube_video_url" value="${esc(post.youtube_video_url || '')}">` : `<label class="sm:col-span-2"><span class="label">YouTube Video Link</span><input name="youtube_video_url" class="field mt-1" type="url" maxlength="1000" placeholder="https://www.youtube.com/watch?v=..." value="${esc(post.youtube_video_url || '')}"></label>`}
        <label class="sm:col-span-2"><span class="label">Google Maps Link</span><input name="google_map_url" class="field mt-1" type="url" maxlength="1000" value="${esc(googleMapUrl)}"></label>
        <label class="sm:col-span-2"><span class="label">ការពិពណ៌នាលម្អិត *</span><textarea name="description" class="field mt-1" rows="5" maxlength="5000" required>${esc(post.description || '')}</textarea></label>
        <input type="hidden" name="subcategory" value="${esc(post.subcategory || '')}"><input type="hidden" name="detail_type" value="${esc(post.detail_type || '')}"><input type="hidden" name="days_off" value="${esc(post.days_off || '')}"><input type="hidden" name="languages_text" value="${esc(Array.isArray(post.languages) ? post.languages.join(', ') : '')}"><input type="hidden" name="short_description" value="${esc(post.short_description || '')}">
        ${specMarkup ? `<h3 class="sm:col-span-2 my-post-edit-subtitle">លក្ខណៈសម្បត្តិលម្អិត</h3>${specMarkup}` : ''}
        <input type="hidden" name="specifications" value="${esc(JSON.stringify(specs))}">
        <input type="hidden" name="keep_image_message_ids" value="[]">
      </div>
      ${isJob ? `      <div class="grid gap-2">
        <span class="label">រូបភាព ១ (រូបសញ្ញាក្រុមហ៊ុន ឬ ប័ណ្ណប្រកាស) · ដោះធីកដើម្បីលុប</span>
        <div class="my-post-image-grid">${images.slice(0, 1).map(image => `<label class="my-post-image-choice"><img src="${esc(image.image_url)}" alt="រូបភាពបច្ចុប្បន្ន" loading="lazy"><span><input type="checkbox" data-keep-listing-image value="${esc(image.key)}" checked> រក្សារូបនេះ</span></label>`).join('') || '<span class="text-[10px] text-slate-400">មិនទាន់មានរូបភាព</span>'}</div>
        <label><span class="label">ដាក់ ឬប្តូររូប (JPG / PNG / WEBP · 20MB)</span><input class="field mt-1" type="file" name="images" accept="image/jpeg,image/png,image/webp" data-job-edit-photo></label>
      </div>` : `      <div class="grid gap-2">
        <span class="label">រូបភាពបច្ចុប្បន្ន · ដោះធីករូបដែលចង់លុប</span>
        <div class="my-post-image-grid">${imageMarkup || '<span class="text-[10px] text-slate-400">មិនទាន់មានរូបភាព</span>'}</div>
        <label><span class="label">បន្ថែមរូបភាព (JPG / PNG / WEBP · 20MB/រូប · អតិបរមា ១០ រូបសរុប)</span><input class="field mt-1" type="file" name="images" accept="image/jpeg,image/png,image/webp" multiple></label>
      </div>`}
      <div class="flex justify-end gap-2"><button type="button" data-my-post-action="cancel" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full border border-slate-200 px-4 py-2 text-[10px] font-bold">បោះបង់</button><button type="submit" class="brand-gradient rounded-full px-4 py-2 text-[10px] font-bold text-white">រក្សាទុកព័ត៌មានទាំងអស់</button></div>
    </form>`;
}

function renderMyPostLegacyRealEstateEditForm(post) {
  const categories = Object.entries(LISTING_TAXONOMY.properties);
  const hasCurrentCategory = categories.some(([key]) => key === String(post.category || ''));
  const currentCategoryOption = post.category && !hasCurrentCategory ? `<option value="${esc(post.category)}" selected>${esc(post.category)}</option>` : '';
  const categoryOptions = currentCategoryOption + categories.map(([key, item]) => `<option value="${esc(key)}" ${post.category === key ? 'selected' : ''}>${esc(item.label || item.name || key)}</option>`).join('');
  const image = (post.image_items || [])[0];
  const isRental = post.type === 'rental';
  const isLand = post.type === 'land';
  return `
    <form data-my-post-edit-form data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="my-post-full-edit-form mt-3 grid gap-3 rounded-xl p-3">
      <div class="grid gap-3 sm:grid-cols-2">
        <label class="sm:col-span-2"><span class="label">ចំណងជើងប្រកាស *</span><input name="title" class="field mt-1" maxlength="160" required value="${esc(post.title || '')}"></label>
        <label><span class="label">ប្រភេទអចលនទ្រព្យ</span><select name="category" class="field mt-1">${categoryOptions}</select></label>
        <label><span class="label">ទីតាំង</span><input name="location" class="field mt-1" maxlength="120" value="${esc(post.location || '')}"></label>
        <label class="sm:col-span-2"><span class="label">អាសយដ្ឋានលម្អិត</span><input name="address" class="field mt-1" maxlength="300" value="${esc(post.address || '')}"></label>
        <label><span class="label">តម្លៃ (USD)</span><input name="price" class="field mt-1" type="number" min="0" step="any" value="${esc(post.price ?? post.rent_amount ?? '')}"></label>
        ${isRental ? `<label><span class="label">រយៈពេលជួល</span><select name="rent_period" class="field mt-1"><option value="monthly" ${post.rent_period === 'monthly' ? 'selected' : ''}>ប្រចាំខែ</option><option value="daily" ${post.rent_period === 'daily' ? 'selected' : ''}>ប្រចាំថ្ងៃ</option><option value="yearly" ${post.rent_period === 'yearly' ? 'selected' : ''}>ប្រចាំឆ្នាំ</option></select></label>` : ''}
        ${!isLand ? `<label><span class="label">ប្រភេទអចលនទ្រព្យលម្អិត</span><input name="property_type" class="field mt-1" value="${esc(post.property_type || '')}"></label>` : `<label><span class="label">ប្រភេទដី</span><input name="land_type" class="field mt-1" value="${esc(post.land_type || '')}"></label>`}
        <label><span class="label">ទំហំ (m²)</span><input name="area_sqm" class="field mt-1" type="number" min="0" step="any" value="${esc(post.area_sqm ?? '')}"></label>
        ${!isLand ? `<label><span class="label">បន្ទប់គេង</span><input name="bedrooms" class="field mt-1" type="number" min="0" step="1" value="${esc(post.bedrooms ?? '')}"></label><label><span class="label">បន្ទប់ទឹក</span><input name="bathrooms" class="field mt-1" type="number" min="0" step="1" value="${esc(post.bathrooms ?? '')}"></label><label><span class="label">គ្រឿងសង្ហារិម</span><input name="furnished" class="field mt-1" value="${esc(post.furnished || '')}"></label>` : `<label><span class="label">ប្លង់កម្មសិទ្ធិ</span><input name="title_deed" class="field mt-1" value="${esc(post.title_deed || '')}"></label><label><span class="label">ផ្លូវចូល</span><input name="road_access" class="field mt-1" value="${esc(post.road_access || '')}"></label>`}
        ${!isLand && !isRental ? `<label><span class="label">ប្លង់កម្មសិទ្ធិ</span><input name="title_deed" class="field mt-1" value="${esc(post.title_deed || '')}"></label>` : ''}
        <label class="sm:col-span-2"><span class="label">YouTube Video Link</span><input name="youtube_video_url" class="field mt-1" type="url" maxlength="1000" value="${esc(post.youtube_video_url || '')}"></label>
        <label class="sm:col-span-2"><span class="label">ការពិពណ៌នាលម្អិត *</span><textarea name="description" class="field mt-1" rows="5" maxlength="5000" required>${esc(post.description || '')}</textarea></label>
        <input type="hidden" name="keep_image_message_ids" value="[]">
      </div>
      <div class="grid gap-2">
        <span class="label">រូបភាពបច្ចុប្បន្ន · ដោះធីកដើម្បីលុប</span>
        <div class="my-post-image-grid">${image ? `<label class="my-post-image-choice"><img src="${esc(image.image_url)}" alt="រូបភាពបច្ចុប្បន្ន"><span><input type="checkbox" data-keep-listing-image value="${esc(image.key)}" checked> រក្សារូបនេះ</span></label>` : '<span class="text-[10px] text-slate-400">មិនទាន់មានរូបភាព</span>'}</div>
        <label><span class="label">ជ្រើសរើសរូបថ្មី (JPG / PNG / WEBP · 20MB)</span><input class="field mt-1" type="file" name="image" accept="image/jpeg,image/png,image/webp"></label>
      </div>
      <div class="flex justify-end gap-2"><button type="button" data-my-post-action="cancel" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full border border-slate-200 px-4 py-2 text-[10px] font-bold">បោះបង់</button><button type="submit" class="brand-gradient rounded-full px-4 py-2 text-[10px] font-bold text-white">រក្សាទុកព័ត៌មានទាំងអស់</button></div>
    </form>`;
}

// Editing a job / real-estate post opens this side panel (phone: full-height sheet), from the account or the shop dashboard.
function myPostEditFormHtml(post) {
  return ['job', 'property'].includes(post.type) ? renderMyPostFullEditForm(post) : ['rental', 'land', 'house_sale'].includes(post.type) ? renderMyPostLegacyRealEstateEditForm(post) : renderMyPostSimpleEditForm(post);
}
function openPostEditDrawer(post) {
  if (!post) return;
  let drawer = $('postEditDrawer');
  if (!drawer) {
    drawer = document.createElement('div');
    drawer.id = 'postEditDrawer'; drawer.className = 'pe-drawer'; drawer.hidden = true;
    drawer.innerHTML = `<div class="pe-dim" data-pe-close></div><aside class="pe-panel" role="dialog" aria-modal="true" aria-labelledby="postEditTitle"><header class="pe-head"><button type="button" class="pe-x" data-pe-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button><span class="pe-title"><b id="postEditTitle">កែប្រែប្រកាស</b><small id="postEditSub"></small></span></header><div class="pe-body" id="postEditBody"></div></aside>`;
    document.body.appendChild(drawer);
    drawer.addEventListener('click', event => { if (event.target.closest('[data-pe-close], [data-my-post-action="cancel"]')) closePostEditDrawer(); });
  }
  $('postEditSub').textContent = post.title || post.caption || '';
  $('postEditBody').innerHTML = myPostEditFormHtml(post);
  $('postEditBody').querySelectorAll('[data-location-picker="edit"]').forEach(root => {
    void initCambodiaLocationPicker(root, root.querySelector('[data-location-value]')?.value || '', { province_code: root.dataset.province, district_code: root.dataset.district, commune_code: root.dataset.commune, village_code: root.dataset.village });
  });
  drawer.hidden = false;
  document.documentElement.classList.add('pe-open');
  requestAnimationFrame(() => drawer.classList.add('is-open'));
}
function closePostEditDrawer() {
  const drawer = $('postEditDrawer'); if (!drawer || drawer.hidden) return;
  drawer.classList.remove('is-open');
  document.documentElement.classList.remove('pe-open');
  setTimeout(() => { drawer.hidden = true; $('postEditBody').innerHTML = ''; }, 200);
}
document.addEventListener('keydown', event => { if (event.key === 'Escape') closePostEditDrawer(); });

function renderMyPostsList() {
  const target = $('myPostsList');
  if (!target) return;
  const term = String($('myPostsSearch')?.value || '').trim().toLowerCase();
  const filter = $('myPostsFilter')?.value || 'all';
  const rows = state.myPosts.filter(post =>
    (filter === 'all' || post.type === filter) &&
    (!term || String(post.title || post.caption || '').toLowerCase().includes(term) ||
      String(post.description || '').toLowerCase().includes(term))
  );
  target.innerHTML = rows.map(post => {
    const key = post.type + ':' + post.id;
    const editing = state.myPostEditing === key;
    const status = post.status === 'active' ? 'កំពុងផ្សាយ'
      : ['expired','archived'].includes(post.status) ? 'ផុតសុពលភាព'
      : post.status === 'sold' ? 'លក់រួច' : post.status === 'rented' ? 'ជួលរួច'
      : post.status === 'closed' ? 'បានបិទ' : post.status;
    const amount = post.price ?? post.rent_amount ?? post.salary_min;
    const image = post.image_url ? `<img src="${esc(post.image_url)}" alt="" class="h-16 w-16 shrink-0 rounded-xl object-cover">` : `<div class="grid h-16 w-16 shrink-0 place-items-center rounded-xl bg-slate-100 text-slate-400">${ic('image',20)}</div>`;
    const editForm = editing ? (['job','property'].includes(post.type) ? renderMyPostFullEditForm(post) : ['rental','land','house_sale'].includes(post.type) ? renderMyPostLegacyRealEstateEditForm(post) : renderMyPostSimpleEditForm(post)) : '';
    return `
      <article class="rounded-2xl border border-slate-100 bg-white p-3" data-my-post-card="${esc(key)}">
        <div class="flex items-start gap-3">
          ${image}
          <div class="min-w-0 flex-1">
            <div class="flex flex-wrap items-center gap-2"><span class="text-[9px] font-bold text-slate-500">${esc(post.type_label || post.type)}</span><span class="rounded-full bg-slate-100 px-2 py-1 text-[9px] font-bold text-slate-600">${esc(status)}</span></div>
            <b class="mt-1 block truncate text-xs">${esc(post.title || post.caption || 'Story')}</b>
            <p class="mt-1 line-clamp-2 text-[10px] text-slate-500">${esc(stripProductDescMarkers(post.description) || post.caption || '')}</p>
            <div class="mt-1 text-[9px] text-slate-400">${post.created_at ? fmtDate(post.created_at) : ''}${amount != null ? ' · ' + money(amount) : ''}</div>
          </div>
        </div>
        <div class="mt-3 flex flex-wrap gap-2">
          ${post.editable ? `<button type="button" data-my-post-action="edit" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full border border-slate-200 px-3 py-2 text-[9px] font-bold text-slate-700">កែប្រែ</button>` : ''}
          ${post.renewable ? `<button type="button" data-my-post-action="renew" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full theme-surface-soft-bg px-3 py-2 text-[9px] font-bold theme-accent-text">Renew</button>` : ''}
          ${post.type !== 'social_post' && post.status === 'active' ? `<button type="button" data-my-post-action="expire" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full bg-amber-50 px-3 py-2 text-[9px] font-bold text-amber-700">Expire</button>` : ''}
          <button type="button" data-my-post-action="delete" data-type="${esc(post.type)}" data-id="${esc(post.id)}" class="rounded-full bg-rose-50 px-3 py-2 text-[9px] font-bold text-rose-700">លុប</button>
        </div>
        ${editForm}
      </article>`;
  }).join('') || '<div class="py-10 text-center text-xs text-slate-400">មិនទាន់មានប្រកាសក្នុងប្រភេទនេះទេ។</div>';
  target.querySelectorAll('[data-location-picker="edit"]').forEach(root => {
    void initCambodiaLocationPicker(root, root.querySelector('[data-location-value]')?.value || '', { province_code: root.dataset.province, district_code: root.dataset.district, commune_code: root.dataset.commune, village_code: root.dataset.village });
  });
}

function savedCard(p) {
  if (!p) return '';
  return `<div data-saved-card="${esc(p.id)}" class="flex gap-3 rounded-2xl border border-slate-100 bg-white p-2.5">${productImage(p) ? `<img class="h-20 w-20 shrink-0 rounded-xl object-cover" src="${esc(productImage(p))}">` : `<div class="grid h-20 w-20 place-items-center rounded-xl bg-slate-100">${ic('image', 20)}</div>`}<div class="min-w-0 flex-1"><b class="block truncate text-xs">${esc(p.title)}</b><b class="mt-1 block text-sm theme-accent-text">${money(p.price)}</b><div class="mt-2 flex gap-3"><button data-open-product="${esc(p.id)}" class="text-[10px] font-bold theme-accent-text">មើលទំនិញ</button><button data-remove-saved="${esc(p.id)}" class="text-[10px] font-bold text-rose-600">ដកចេញ</button></div></div></div>`;
}

/* --------------------------------------------------------------------------
   11. Seller Center & Admin Panel
   -------------------------------------------------------------------------- */
function openSellerModal() {
  if (!requireLogin()) return;
  const vendor = state.me?.vendor;
  if (vendor?.status === 'approved') { toast('ហាងរបស់អ្នកបានផ្ទៀងផ្ទាត់រួចហើយ។'); return; }
  if (vendor?.status === 'blocked') { toast('ហាងនេះត្រូវបានបិទដោយអ្នកគ្រប់គ្រង។', 'error'); return; }
  $('sellerApplyForm').reset();
  $('shopName').value = vendor?.store_name || '';
  $('shopContact').value = vendor?.contact_phone || '';
  $('shopAddress').value = vendor?.address || '';
  $('sellerDocThumb').innerHTML = ic('file', 22);
  $('sellerDocPreview').classList.add('hidden');
  $('sellerSignupNote')?.classList.add('hidden');
  openModal('sellerModal');
}

function revokeProductImagePreviews() {
  (state.selectedProductImages || []).forEach((item) => {
    if (item.kind === 'new' && item.previewUrl) URL.revokeObjectURL(item.previewUrl);
  });
}
function updateProductYoutubePreview() {
  const input = $('productYoutubeVideoUrl');
  const preview = $('productYoutubePreview');
  if (!input || !preview) return;
  const value = input.value.trim();
  const videoId = youtubeVideoId(value);
  if (!value) {
    preview.classList.add('hidden');
    preview.innerHTML = '';
    return;
  }
  preview.classList.remove('hidden');
  preview.innerHTML = videoId
    ? `<div class="product-youtube-preview-head"><span>${ic('play',15)} YouTube Preview</span><small>បង្ហាញជាមួយវិចិត្រសាលរូបភាពផលិតផល</small></div><div class="product-youtube-preview-frame">${productGalleryVideoFrameMarkup(videoId, $('productTitle')?.value || 'Product video', false)}</div>`
    : '<p class="product-youtube-preview-invalid">សូមបញ្ចូល YouTube តំណ ដែលមានទម្រង់ត្រឹមត្រូវ។</p>';
}

function renderProductImageAlbum() {
  const album = $('productImageAlbum');
  const images = state.selectedProductImages || [];
  if (!album) return;
  $('productImageName').textContent = images.length ? (images.length + ' / ១០ រូបបានជ្រើសរើស') : 'ជ្រើសរើសរូបភាពផលិតផល';
  album.innerHTML = images.length ? images.map((item, index) => {
    const src = item.kind === 'new' ? item.previewUrl : item.image_url;
    const main = index === 0;
    return '<div class="product-album-item ' + (main ? 'is-main' : '') + '">' +
      '<img src="' + esc(src) + '" alt="រូបភាពផលិតផល ' + (index + 1) + '">' +
      (main ? '<span class="product-album-main-badge">រូបមេ</span>' : '') +
      '<span class="product-album-index">' + (index + 1) + '</span>' +
      (main ? '<span class="product-album-main-label">រូបមេដែលបានជ្រើស</span>' : '<button type="button" class="product-album-set-main" data-product-image-main="' + index + '">កំណត់ជារូបមេ</button>') +
      '<button type="button" class="product-album-remove" data-product-image-remove="' + index + '" aria-label="លុបរូបភាព">' + ic('x', 14) + '</button></div>';
  }).join('') : '<div class="product-album-empty"><span>' + ic('images', 25) + '</span><b>មិនទាន់មានរូបភាពទេ</b><small>ជ្រើសរើសរូបភាពរហូតដល់ ១០ រូប</small></div>';
  document.querySelector('.product-album-picker')?.classList.toggle('is-full', images.length >= 10);
  $('productImage').disabled = images.length >= 10;
}

const listingImageAlbums = new WeakMap();
function listingAlbumMax(root) { return Math.max(1, Number(root?.dataset.listingImageMax) || 10); }
function listingAlbumRoot(kind) { return document.querySelector('[data-listing-image-album="'+kind+'"]'); }
function revokeListingAlbum(kind) {
  const root=listingAlbumRoot(kind); const items=root?listingImageAlbums.get(root)||[]:[];
  items.forEach(item=>{if(item.previewUrl)URL.revokeObjectURL(item.previewUrl);});
  if(root){listingImageAlbums.set(root,[]);renderListingAlbum(root);}
}
function renderListingAlbum(root) {
  if(!root)return;
  const items=listingImageAlbums.get(root)||[];
  const count=root.querySelector('[data-listing-image-count]');
  const grid=root.querySelector('[data-listing-image-grid]');
  const input=root.querySelector('[data-listing-image-input]');
  const max=listingAlbumMax(root);
  if(count)count.textContent=max===1?(items.length?'បានជ្រើសរើស ១ រូប':'មិនទាន់មានរូប'):items.length+' / ១០ រូបបានជ្រើសរើស';
  if(grid)grid.innerHTML=items.length?items.map((item,index)=>'<div class="product-album-item '+(index===0&&max>1?'is-main':'')+'"><img src="'+esc(item.previewUrl)+'" alt="រូបភាព '+(index+1)+'">'+(max===1?'':index===0?'<span class="product-album-main-badge">រូបមេ</span>':'<button type="button" class="product-album-set-main" data-listing-image-main="'+index+'">កំណត់ជារូបមេ</button>')+(max===1?'':'<span class="product-album-index">'+(index+1)+'</span>')+'<button type="button" class="product-album-remove" data-listing-image-remove="'+index+'" aria-label="លុបរូបភាព">'+ic('x',14)+'</button></div>').join(''):'<div class="product-album-empty"><span>'+ic('images',25)+'</span><b>មិនទាន់មានរូបភាពទេ</b><small>ជ្រើសរើសរូបភាពរហូតដល់ ១០ រូប</small></div>';
  if(grid&&max===1&&!items.length)grid.innerHTML='';
  // With a one-photo album, picking again replaces the photo instead of locking the picker.
  root.querySelector('[data-listing-image-picker]')?.classList.toggle('is-full',max>1&&items.length>=max);
  if(input)input.disabled=max>1&&items.length>=max;
  const add=root.querySelector('.product-album-add');
  if(add&&max===1)add.textContent=items.length?'ប្តូររូប':'+ ដាក់រូប';
}
function bindListingImageAlbums() {
  document.querySelectorAll('[data-listing-image-album]').forEach(root=>{
    if(root.dataset.albumBound==='true')return;
    listingImageAlbums.set(root,[]);
    const input=root.querySelector('[data-listing-image-input]');
    input?.addEventListener('change',()=>{
      const max=listingAlbumMax(root);
      let items=listingImageAlbums.get(root)||[];
      if(max===1&&input.files?.length){items.forEach(item=>item.previewUrl&&URL.revokeObjectURL(item.previewUrl));items=[];}
      const allowed=new Set(['image/jpeg','image/png','image/webp']);
      for(const file of Array.from(input.files||[])){
        if(!allowed.has(file.type)){toast('សូមប្រើ JPG, PNG ឬ WEBP ប៉ុណ្ណោះ។','error');continue;}
        if(file.size > 20 * 1024 * 1024){toast('រូបភាពនីមួយៗមិនអាចធំជាង 20MB បានទេ។','error');continue;}
        if(items.length>=max){if(max>1)toast('អាចដាក់រូបភាពបានអតិបរមា ១០ រូប។','error');break;}
        items.push({file,previewUrl:URL.createObjectURL(file)});
      }
      listingImageAlbums.set(root,items);renderListingAlbum(root);input.value='';
    });
    root.querySelector('[data-listing-image-grid]')?.addEventListener('click',event=>{
      const main=event.target.closest('[data-listing-image-main]');
      const remove=event.target.closest('[data-listing-image-remove]');
      const items=listingImageAlbums.get(root)||[];
      if(main){const index=Number(main.dataset.listingImageMain);if(items[index])items.unshift(items.splice(index,1)[0]);}
      if(remove){const index=Number(remove.dataset.listingImageRemove);const item=items[index];if(item?.previewUrl)URL.revokeObjectURL(item.previewUrl);items.splice(index,1);}
      listingImageAlbums.set(root,items);renderListingAlbum(root);
    });
    root.dataset.albumBound='true';renderListingAlbum(root);
  });
}

/* --------------------------------------------------------------------------
   Unified listing creation: jobs and real estate are isolated from products.
   Extend this registry as new marketplace categories are introduced.
   -------------------------------------------------------------------------- */

const MARKETPLACE_TAXONOMY = {
  computers: {
    title:"កុំព្យូទ័រ (Computers)", description:"Laptop, Desktop, Monitor និង Computer Hardware", icon:"💻",
    subs: ['Laptop / កុំព្យូទ័រយួរដៃ','Desktop PC','All-in-One PC','Monitor','Computer Hardware'],
    details: ['Laptop','Desktop PC','All-in-One','Monitor','CPU','RAM','GPU / VGA','Motherboard','HDD','SATA SSD','NVMe / M.2 SSD','External SSD','USB Flash Drive','Power Supply']
  },
  computer_accessories: {
    title:"គ្រឿងបន្លាស់កុំព្យូទ័រ (Accessories)", description:"Keyboard, Mouse, Chargers និង Accessories", icon:"⌨️",
    subs: ['Laptop Bags','Keyboards','Computer Mouse','Chargers','Cables & Adapters','Webcams','Headphones & Speakers','Other Computer Accessories'],
    details: ['Computer Bag','Keyboard','Mouse','Charger','Cable / Adapter','Webcam','Headphones','Speaker','Computer Accessories']
  },
  phones: {
    title:"ទូរស័ព្ទ និង អេឡិចត្រូនិក", description:"Smartphones, Tablets, Cameras និង Electronics", icon:"📱",
    subs: ['ស្មាតហ្វូន','Tablet & iPad','កុំព្យូទ័រ និង Laptop','Computer Hardware','គ្រឿងបន្លាស់ទូរស័ព្ទ','កាមេរ៉ា','សំឡេង និង Audio','Gaming','Network & Internet','Printer & Scanner','Software & License','ឧបករណ៍អេឡិចត្រូនិកផ្សេងៗ'],
    details: ['iPhone','Samsung Galaxy','Xiaomi / Redmi','OPPO','Vivo','Huawei','iPad','Android Tablet','Laptop','Desktop PC','CPU','RAM','GPU / VGA','Motherboard','HDD','SATA SSD','NVMe / M.2 SSD','External SSD','USB Flash Drive','Power Supply','Monitor','Keyboard','Mouse','Webcam','Router','Switch','Printer','Scanner','Headphones','Speaker','Camera Lens','Gaming Console','Software License']
  },
  vehicles: {
    title:"រថយន្ត និង ម៉ូតូ", description:"Cars, Motorcycles និង Vehicle Accessories", icon:"🚗",
    subs: ['រថយន្ត','ម៉ូតូ','ម៉ូតូកង់បី','រថយន្តដឹកទំនិញ','កង់','គ្រឿងបន្លាស់ និង Accessories'],
    details: ['Sedan','SUV','Crossover','Pickup','Van','Luxury Car','Electric Car','Hybrid Car','Sport Motorcycle','Scooter','Underbone','Tuk Tuk','Truck','Bus','Bicycle','Engine Parts','Tires & Wheels','Battery','Accessories']
  },
  property: {
    title:"អចលនទ្រព្យ (Property)", description:"ផ្ទះ ដី ខុនដូ និងអចលនទ្រព្យផ្សេងៗ", icon:"🏠",
    subs: ['ផ្ទះ','ដី','ខុនដូ','អាផាតមិន','អគារពាណិជ្ជកម្ម'],
    details: ['ផ្ទះលក់','ផ្ទះជួល','ដីលក់','ដីជួល','ខុនដូលក់','អាផាតមិនជួល','ហាង','ការិយាល័យ','ឃ្លាំង']
  },
  fashion: {
    title:"សម្លៀកបំពាក់ (Fashion)", description:"សម្លៀកបំពាក់ ស្បែកជើង និងគ្រឿងតុបតែង", icon:"👔",
    subs: ['សម្លៀកបំពាក់បុរស','សម្លៀកបំពាក់នារី','សម្លៀកបំពាក់កុមារ','ស្បែកជើង','កាបូប','នាឡិកា និងគ្រឿងអលង្ការ'],
    details: ['អាវ','ខោ','រ៉ូប','សំពត់','អាវក្រៅ','ស្បែកជើងកីឡា','ស្បែកជើងផ្លូវការ','កាបូបដៃ','កាបូបស្ពាយ','នាឡិកា','វ៉ែនតា','គ្រឿងអលង្ការ']
  },
  furniture: {
    title:"គ្រឿងសង្ហារិម (Furniture)", description:"គ្រឿងសង្ហារិមសម្រាប់គេហដ្ឋាន និងការិយាល័យ", icon:"🛋️",
    subs: ['បន្ទប់គេង','បន្ទប់ទទួលភ្ញៀវ','ផ្ទះបាយ','ការិយាល័យ','គ្រឿងតុបតែងផ្ទះ'],
    details: ['គ្រែ','ពូក','ទូខោអាវ','សាឡុង','តុ','កៅអី','ទូដាក់ឥវ៉ាន់','តុបាយ','ទូរទស្សន៍','ភ្លើងបំភ្លឺ','វាំងនន','គ្រឿងតុបតែង']
  }
};

const MARKETPLACE_SUBCATEGORY_SLUGS = {
  computers: ['laptops','desktop-pcs','all-in-one-pcs','monitors','computer-hardware'],
  computer_accessories: ['laptop-bags','keyboards','computer-mice','chargers','cables-adapters','webcams','headphones-speakers','other-accessories'],
  phones: ['smartphones','tablets-ipad','computers-laptops','computer-hardware','phone-accessories','cameras','audio','gaming','network-internet','printers-scanners','software-licenses','other-electronics'],
  vehicles: ['cars','motorcycles','tuk-tuks','trucks','bicycles','vehicle-parts-accessories'],
  property: ['houses','land','condos','apartments','commercial-buildings'],
  fashion: ['mens-clothing','womens-clothing','kids-clothing','shoes','bags','watches-jewelry'],
  furniture: ['bedroom','living-room','kitchen','office','home-decor']
};
MARKETPLACE_TAXONOMY.property.types = {
  house_sale:'ផ្ទះលក់', house_rent:'ផ្ទះជួល', condo_sale:'ខុនដូលក់',
  apartment_rent:'អាផាតមិនជួល', land:'ដីលក់', land_rent:'ដីជួល',
  commercial_sale:'អគារពាណិជ្ជកម្មលក់', commercial_rent:'អគារពាណិជ្ជកម្មជួល',
  room_rent:'បន្ទប់ជួល', properties_wanted:'ត្រូវការទិញ/ជួល',
  agent_services:'សេវាភ្នាក់ងារ', others_properties:'អចលនទ្រព្យផ្សេងៗ'
};
function initializeMarketplaceTaxonomy() {
  Object.entries(MARKETPLACE_TAXONOMY).forEach(([id, meta]) => {
    const english = String(meta.title || '').match(/\(([^)]+)\)/)?.[1] || String(meta.title || '');
    meta.id = id;
    meta.slug = id;
    meta.label_km = String(meta.title || '').replace(/\s*\([^)]*\)\s*$/, '');
    meta.label_en = english;
    const sourceChildren = id === 'property'
      ? Object.entries(meta.types || {}).map(([value, label]) => ({ value, label, slug: value.replace(/_/g, '-') }))
      : (meta.subs || []).map((label, index) => ({ value: label, label, slug: (MARKETPLACE_SUBCATEGORY_SLUGS[id] || [])[index] || ('subcategory-' + (index + 1)) }));
    const categoryEnglishLabels={computers:'Computers',computer_accessories:'Computer Accessories',phones:'Phones & Electronics',vehicles:'Vehicles',property:'Property',fashion:'Fashion',furniture:'Furniture'};
    const childEnglishLabels={computers:['Laptops','Desktop PCs','All-in-One PCs','Monitors','Computer Hardware'],computer_accessories:['Laptop Bags','Keyboards','Computer Mice','Chargers','Cables & Adapters','Webcams','Headphones & Speakers','Other Accessories'],phones:['Smartphones','Tablets & iPad','Computers & Laptops','Computer Hardware','Phone Accessories','Cameras','Audio','Gaming','Network & Internet','Printers & Scanners','Software & Licenses','Other Electronics'],vehicles:['Cars','Motorcycles','Tuk-Tuks','Trucks','Bicycles','Vehicle Parts & Accessories'],property:['Houses for Sale','Houses for Rent','Condos for Sale','Apartments for Rent','Land for Sale','Land for Rent','Commercial Property for Sale','Commercial Property for Rent','Rooms for Rent','Property Wanted','Agent Services','Other Properties'],fashion:['Men’s Clothing','Women’s Clothing','Kids’ Clothing','Shoes','Bags','Watches & Jewelry'],furniture:['Bedroom','Living Room','Kitchen','Office','Home Decor']};
    meta.label_en=categoryEnglishLabels[id] || meta.label_en;
    const icons = {computers:['💻','🖥️','🖥️','🖥️','🧩'],computer_accessories:['🎒','⌨️','🖱️','🔌','🔗','📷','🎧','🧩'],phones:['📱','📲','💻','🧩','📱','📷','🎧','🎮','🌐','🖨️','💿','🔌'],vehicles:['🚗','🏍️','🛺','🚚','🚲','⚙️'],property:['🏠','🏘️','🏢','🏬','🏡','🌳','🏢','🏬','🚪','🔎','🤝','🏠'],fashion:['👔','👗','🧒','👟','👜','⌚'],furniture:['🛏️','🛋️','🍽️','🪑','🖼️']}[id] || [];
    registerTaxonomyTranslations(meta.label_km, categoryEnglishLabels[id] || meta.label_en);
    if (!String(meta.icon || '').startsWith('<svg')) { meta.iconGlyph = meta.icon; meta.icon = lineIcon(meta.icon, 24); }
    meta.children = sourceChildren.map((child, index) => ({ id: child.slug, slug: child.slug, value: child.value, label_km: child.label, label_en: childEnglishLabels[id]?.[index] || child.label, icon: lineIcon(icons[index] || meta.iconGlyph || '▦', 22)}));
    meta.children.forEach(child => registerTaxonomyTranslations(child.label_km, child.label_en));
  });
}
initializeMarketplaceTaxonomy();
function getMarketplaceSubcategories(category) {
  return (MARKETPLACE_TAXONOMY[category]?.children || []).map(child => ({ value: child.value, label: child.label_km, label_km: child.label_km, label_en: child.label_en, slug: child.slug, icon: child.icon }));
}
function resolveMarketplaceSubcategory(category, routeValue='all') {
  if (!MARKETPLACE_TAXONOMY[category]) return null;
  if (!routeValue || routeValue === 'all') return {value:'all',slug:'all',label:'ទាំងអស់'};
  const items = getMarketplaceSubcategories(category);
  const match = items.find(item => item.slug === routeValue || item.value === routeValue || item.label === routeValue);
  if (match) return match;
  if (category === 'property' && MARKETPLACE_TAXONOMY.property.types[routeValue]) return {value:routeValue,label:MARKETPLACE_TAXONOMY.property.types[routeValue],slug:routeValue.replace(/_/g,'-')};
  return null;
}
function categoryRoute(category, value='all') {
  const item = resolveMarketplaceSubcategory(category,value);
  if (!item) return 'category/' + encodeURIComponent(category);
  return 'category/' + encodeURIComponent(category) + (item.value !== 'all' ? '/' + encodeURIComponent(item.slug) : '');
}

function syncSearchCategoryPicker() {
  const select = $('searchCategory');
  const picker = select?.closest('.search-category-picker');
  if (!select || !picker) return;
  const selected = select.selectedOptions[0];
  const label = picker.querySelector('.search-category-label');
  const trigger = picker.querySelector('.search-category-trigger');
  if (label) label.textContent = selected?.textContent?.trim() || 'ប្រភេទទាំងអស់';
  if (trigger) trigger.setAttribute('aria-label', 'ប្រភេទស្វែងរក៖ ' + (selected?.textContent?.trim() || 'ប្រភេទទាំងអស់'));
  picker.querySelectorAll('[data-search-category-value]').forEach((item) => {
    const active = item.dataset.searchCategoryValue === select.value;
    item.setAttribute('aria-selected', String(active));
    item.classList.toggle('is-selected', active);
    const check = item.querySelector('.search-category-check');
    if (check) check.textContent = active ? '✓' : '';
  });
}
function enhanceSearchCategoryPicker() {
  const select = $('searchCategory');
  if (!select) return;
  let picker = select.closest('.search-category-picker');
  if (!picker) {
    picker = document.createElement('div');
    picker.className = 'search-category-picker';
    select.parentNode.insertBefore(picker, select);
    picker.append(select);
    select.classList.add('search-category-native');
    select.setAttribute('aria-hidden', 'true');
    select.tabIndex = -1;

    const trigger = document.createElement('button');
    trigger.type = 'button';
    trigger.className = 'search-category-trigger';
    trigger.setAttribute('aria-haspopup', 'listbox');
    trigger.setAttribute('aria-expanded', 'false');
    trigger.innerHTML = '<span class="search-category-label"></span><svg viewBox="0 0 24 24" aria-hidden="true"><path d="m6 9 6 6 6-6"></path></svg>';
    picker.append(trigger);

    const menu = document.createElement('div');
    menu.className = 'search-category-menu';
    menu.id = 'searchCategoryMenu';
    menu.setAttribute('role', 'listbox');
    menu.setAttribute('aria-label', 'ប្រភេទផលិតផល');
    picker.append(menu);

    const close = () => {
      picker.classList.remove('is-open');
      trigger.setAttribute('aria-expanded', 'false');
    };
    trigger.addEventListener('click', () => {
      const open = !picker.classList.contains('is-open');
      picker.classList.toggle('is-open', open);
      trigger.setAttribute('aria-expanded', String(open));
    });
    menu.addEventListener('click', (event) => {
      const item = event.target.closest('[data-search-category-value]');
      if (!item) return;
      // "ការងារ" opens the jobs page (jobs are not a product category).
      if (item.dataset.searchCategoryValue === 'jobs') { close(); openJobsPage('all'); return; }
      select.value = item.dataset.searchCategoryValue;
      select.dispatchEvent(new Event('change', { bubbles: true }));
      close();
      trigger.focus();
    });
    document.addEventListener('click', (event) => {
      if (!picker.contains(event.target)) close();
    });
    document.addEventListener('keydown', (event) => {
      if (event.key === 'Escape' && picker.classList.contains('is-open')) {
        close();
        trigger.focus();
      }
    });
    select.addEventListener('change', syncSearchCategoryPicker);
    window.addEventListener('7inone:locale-change', enhanceSearchCategoryPicker);
  }

  const menu = picker.querySelector('.search-category-menu');
  if (menu) {
    menu.innerHTML = Array.from(select.options).map((option) =>
      '<button type="button" role="option" data-search-category-value="' + esc(option.value) +
      '" aria-selected="' + String(option.selected) + '">' +
      '<span>' + esc(option.textContent.trim()) + '</span><span class="search-category-check">' +
      (option.selected ? '✓' : '') + '</span></button>'
    ).join('');
  }
  syncSearchCategoryPicker();
}

function renderMarketplaceTaxonomyNavigation() {
  const categories=Object.entries(MARKETPLACE_TAXONOMY);
  const option=$('searchCategory');
  if(option) option.innerHTML='<option value="all">ប្រភេទទាំងអស់</option>'+categories.map(([id,meta])=>'<option value="'+esc(id)+'">'+esc(meta.label_km || meta.title)+'</option>').join('')+'<option value="jobs">ការងារ</option>';
  enhanceSearchCategoryPicker();
  const productCategory=$('productCategory');
  if(productCategory) productCategory.innerHTML='<option value="">ជ្រើសរើសប្រភេទ</option>'+categories.map(([id,meta])=>'<option value="'+esc(id)+'">'+esc(meta.label_km || meta.title)+'</option>').join('');
  const dock=$('marketplaceTaxonomyDock');
  if(dock) dock.innerHTML=categories.map(([id,meta])=>'<button type="button" class="dk" data-category="'+esc(id)+'"><span class="ico">'+meta.icon+'</span><span class="lb">'+esc(meta.title)+'</span></button>').join('');
  const sidebar=$('marketplaceTaxonomySidebar');
  if(sidebar) sidebar.innerHTML=categories.map(([id,meta])=>'<div class="category-tree-group"><button class="store-filter-link category-parent-option" type="button" data-category="'+esc(id)+'">'+esc(meta.label_km || meta.title)+' <span class="category-parent-count" data-category-count="'+esc(id)+'">0</span></button><div class="category-tree-children">'+getMarketplaceSubcategories(id).map(child=>'<div class="checkbox-wrapper-4"><input class="inp-cbx" id="category-'+esc(id)+'-'+esc(child.value)+'" type="checkbox" data-category="'+esc(id)+'" data-category-sub="'+esc(child.value)+'" aria-label="'+esc(child.label_km)+'"><label class="cbx category-checkbox-option" for="category-'+esc(id)+'-'+esc(child.value)+'" data-category="'+esc(id)+'" data-category-sub="'+esc(child.value)+'"><span><svg width="12" height="10" viewBox="0 0 12 10" aria-hidden="true"><polyline points="1.5 6 4.5 9 10.5 1"></polyline></svg></span><span>'+esc(child.label_km)+'</span></label></div>').join('')+'</div></div>').join('');
  renderHomeTaxonomyTiles();
  void loadMarketplaceSidebarCategoryCounts();
}
let marketplaceSidebarCategoryCountsPromise = null;
async function loadMarketplaceSidebarCategoryCounts() {
  if (marketplaceSidebarCategoryCountsPromise) return marketplaceSidebarCategoryCountsPromise;
  marketplaceSidebarCategoryCountsPromise = (async () => {
    const counts = Object.fromEntries(Object.keys(MARKETPLACE_TAXONOMY).map(category => [category, 0]));
    try {
      const params = new URLSearchParams({ categories: Object.keys(counts).join(',') });
      const response = await api('/api/marketplace/category-counts?' + params.toString());
      Object.entries(response?.data || {}).forEach(([category, count]) => {
        if (Object.prototype.hasOwnProperty.call(counts, category)) counts[category] = Number(count) || 0;
      });
      document.querySelectorAll('[data-category-count]').forEach(node => {
        node.textContent = Number(counts[node.dataset.categoryCount] || 0).toLocaleString('km-KH');
      });
    } catch (error) {
      console.warn('Could not load marketplace sidebar category counts:', error);
    }
    return counts;
  })();
  return marketplaceSidebarCategoryCountsPromise;
}

function renderHomeTaxonomyTiles() {
  const root = document.querySelector('.home-categories-grid');
  if (!root) return;
  // Same order as the category page; "ការងារ" (jobs) sits after phones and opens the job listings.
  // Admin can set a picture per category (small glass buttons on each tile).
  const images = state.siteBranding?.categoryImages || {};
  const visual = (key, icon) => images[key] ? '<img src="' + esc(images[key]) + '" alt="" loading="lazy">' : icon;
  const adminTools = key => '<span class="home-category-admin"><button type="button" data-category-image-edit="' + key + '" aria-label="ប្តូររូប" title="ប្តូររូប">' + ic('camera', 13) + '</button>' + (images[key] ? '<button type="button" data-category-image-remove="' + key + '" aria-label="ដករូបចេញ" title="ដករូបចេញ">' + ic('x', 13) + '</button>' : '') + '</span>';
  const cell = (key, attrs, icon, label) => '<div class="home-category-wrap' + (images[key] ? ' has-image' : '') + '"><button type="button" class="home-category-cell" ' + attrs + '><span class="home-category-image">' + visual(key, icon) + '</span><span class="home-category-name">' + esc(label) + '</span></button>' + adminTools(key) + '</div>';
  const jobsCell = cell('jobs', 'data-home-jobs', ic('briefcase', 24), 'ការងារ');
  root.innerHTML = Object.entries(MARKETPLACE_TAXONOMY).map(([category, meta]) =>
    cell(category, 'data-home-category data-category="' + esc(category) + '"', meta.icon || '▦', meta.label_km || meta.title) +
    (category === 'phones' ? jobsCell : '')
  ).join('');
}
// Admin: change / remove the banner that is showing now (one slot at a time).
function activeHeroSlot() {
  const slides = Array.from(document.querySelectorAll('#homeTopCarousel .home-hero-slide'));
  return Math.max(0, slides.findIndex(slide => slide.classList.contains('is-active')));
}
async function uploadHeroImage(slot, file) {
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) { toast('សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។', 'error'); return; }
  const form = new FormData();
  form.append('slot', String(slot));
  form.append('file', file);
  try {
    const res = await api('/api/admin/hero-image', { method: 'POST', body: form });
    applySiteBranding(res.data || {});
    syncHomeHeroImagesFromProducts();
    toast('បានប្តូររូប banner');
  } catch (error) { toast(error.message || 'មិនអាចប្តូររូបបានទេ។', 'error'); }
}
async function removeHeroImage(slot) {
  try {
    const res = await api('/api/admin/hero-image/' + slot, { method: 'DELETE' });
    applySiteBranding({ ...(res.data || {}), heroImages: res.data?.heroImages || [] });
    const img = document.querySelectorAll('#homeTopCarousel .home-hero-slide img')[slot];
    if (img) img.src = './banner-placeholder-' + (slot + 1) + '.svg';
    syncHomeHeroImagesFromProducts();
    toast('បានដករូបចេញ');
  } catch (error) { toast(error.message || 'មិនអាចដករូបបានទេ។', 'error'); }
}
async function uploadCategoryImage(category, file) {
  if (!file) return;
  if (!['image/jpeg', 'image/png', 'image/webp'].includes(file.type) || file.size > 20 * 1024 * 1024) { toast('សូមប្រើ JPG / PNG / WEBP មិនលើស 20MB។', 'error'); return; }
  const form = new FormData();
  form.append('category', category);
  form.append('file', file);
  try {
    const res = await api('/api/admin/category-image', { method: 'POST', body: form });
    state.siteBranding = { ...state.siteBranding, categoryImages: res.data || {} };
    renderHomeTaxonomyTiles();
    toast('បានប្តូររូបប្រភេទ');
  } catch (error) { toast(error.message || 'មិនអាចប្តូររូបបានទេ។', 'error'); }
}
async function removeCategoryImage(category) {
  try {
    const res = await api('/api/admin/category-image/' + encodeURIComponent(category), { method: 'DELETE' });
    state.siteBranding = { ...state.siteBranding, categoryImages: res.data || {} };
    renderHomeTaxonomyTiles();
    toast('បានដករូបចេញ');
  } catch (error) { toast(error.message || 'មិនអាចដករូបបានទេ។', 'error'); }
}
// Named keys for spec fields, so the product page knows what each value is.
// Fields without a key are saved as spec_<index> (older products use that for every field).
const PRODUCT_SPEC_KEYS = {
  'Brand':'brand','ម៉ាក / Brand':'brand','ម៉ូដែល / Model':'model',
  'CPU':'cpu','CPU Model':'cpu_model','RAM':'ram','RAM Type & Capacity':'ram_type_capacity',
  'Storage':'storage','Storage Type & Capacity':'storage_type_capacity','ទំហំ / Capacity':'capacity',
  'GPU':'gpu','GPU Model & VRAM':'gpu_model_vram',
  'ទំហំអេក្រង់':'screen_size','Screen Size':'screen_size','Resolution':'resolution','Operating System':'operating_system',
  'ពណ៌':'color','Color':'color','ទម្ងន់':'weight','Weight':'weight',
  'Battery (Wh)':'battery','Battery Health':'battery_health',
  'ស្ថានភាពធានា':'warranty','Warranty':'warranty','ប្រភេទ Connection':'connectivity','Compatibility':'compatibility',
  'ឆ្នាំផលិត':'year','ចំណុះម៉ាស៊ីន (cc)':'engine','ប្រអប់លេខ':'transmission','ប្រភេទប្រេង':'fuel_type',
  'ចម្ងាយបើកបរ (km)':'mileage','ឯកសារពន្ធ':'tax_documents',
  'ទំហំ / Size':'size','សម្រាប់ភេទ / Gender':'gender','សម្ភារៈ':'material','ទំហំ (បណ្តោយ × ទទឹង × កម្ពស់)':'dimensions'
};
const PRODUCT_SPEC_FIELDS = {
  computers: ['ម៉ាក / Brand','ម៉ូដែល / Model','CPU','RAM','Storage','GPU','ទំហំអេក្រង់','Operating System','ពណ៌','ទម្ងន់','Battery (Wh)'],
  computer_accessories: ['ម៉ាក / Brand','ម៉ូដែល / Model','ប្រភេទ Connection','ពណ៌','Compatibility','Warranty'],
  phones: ['ម៉ាក / Brand','ម៉ូដែល / Model','ទំហំ / Capacity','RAM','Storage','ពណ៌','ស្ថានភាពធានា'],
  vehicles: ['ម៉ាក / Brand','ម៉ូដែល / Model','ឆ្នាំផលិត','ចំណុះម៉ាស៊ីន (cc)','ប្រអប់លេខ','ប្រភេទប្រេង','ចម្ងាយបើកបរ (km)','ពណ៌','ឯកសារពន្ធ'],
  property: ['ទីតាំងលម្អិត','ទំហំដី (m²)','ទំហំសំណង់ (m²)','បន្ទប់គេង','បន្ទប់ទឹក','ប្រភេទប្លង់'],
  fashion: ['ម៉ាក / Brand','ទំហំ / Size','ពណ៌','សម្ភារៈ','សម្រាប់ភេទ / Gender'],
  furniture: ['ម៉ាក / Brand','សម្ភារៈ','ទំហំ (បណ្តោយ × ទទឹង × កម្ពស់)','ពណ៌','ស្ថានភាព']
};
const PRODUCT_DETAIL_SPEC_FIELDS = {
  'CPU': ['CPU Brand (Intel / AMD)','CPU Series & Model','Generation','Socket','Cores / Threads','Base / Boost Clock (GHz)'],
  'RAM': ['RAM Type (DDR3 / DDR4 / DDR5)','Capacity (4 / 8 / 16 / 32 / 64GB)','Form Factor (Desktop DIMM / Laptop SO-DIMM)','Speed (MHz)','Brand'],
  'GPU / VGA': ['GPU Brand (NVIDIA / AMD / Intel)','GPU Model (RTX / GTX / Radeon)','VRAM (4 / 6 / 8 / 12 / 16GB)','Memory Type (GDDR6 / GDDR6X)','Condition'],
  'HDD': ['Capacity (GB / TB)','RPM (5400 / 7200)','Interface (SATA / USB)','Form Factor (2.5 / 3.5 inch)'],
  'SATA SSD': ['Capacity (128 / 256 / 512GB / 1TB / 2TB)','Interface (SATA III)','Form Factor (2.5 inch / M.2 SATA)','Read / Write Speed'],
  'NVMe / M.2 SSD': ['Capacity (256 / 512GB / 1TB / 2TB)','Interface (NVMe PCIe 3.0 / 4.0 / 5.0)','Form Factor (M.2 2230 / 2242 / 2280)','Read / Write Speed'],
  'External SSD': ['Capacity (256 / 512GB / 1TB / 2TB)','Connection (USB-C / USB 3.0 / Thunderbolt)','Read / Write Speed'],
  'USB Flash Drive': ['Capacity (16 / 32 / 64 / 128 / 256GB)','USB Version (2.0 / 3.0 / 3.2 / Type-C)'],
  'Motherboard': ['Brand & Model','CPU Socket','Chipset','Form Factor (ATX / mATX / ITX)','RAM Type & Slots','M.2 / SATA Slots'],
  'Power Supply': ['Wattage (W)','80 PLUS Rating','Modular Type (Full / Semi / Non)','Connector Support'],
  'Monitor': ['Screen Size (inch)','Resolution (FHD / QHD / 4K)','Refresh Rate (Hz)','Panel (IPS / VA / OLED)','Ports (HDMI / DP / USB-C)'],
  'Laptop': ['Brand','CPU Model','RAM Type & Capacity','GPU Model & VRAM','Storage Type & Capacity','Screen Size','Resolution','Operating System','Color','Weight','Battery Health','Battery (Wh)'],
  'Desktop PC': ['CPU Model','RAM Type & Capacity','GPU Model & VRAM','Storage Type & Capacity','Motherboard','Power Supply Wattage']
};
// Third level: product type inside each sub-category (stored in detail_type).
const HARDWARE_TYPES = ['CPU', 'RAM', 'GPU / VGA', 'Motherboard', 'HDD', 'SATA SSD', 'NVMe / M.2 SSD', 'External SSD', 'USB Flash Drive', 'Power Supply', 'Case & Cooling'];
const SUBCATEGORY_TYPES = {
  computers: {
    'Laptop / កុំព្យូទ័រយួរដៃ': ['Gaming Laptop', 'Office / Business', 'សម្រាប់សិស្ស', 'Design & Creator', 'Thin & Light', '2-in-1 / Touch', 'Workstation'],
    'Desktop PC': ['Gaming PC', 'Office PC', 'Mini PC', 'Workstation', 'Server'],
    'All-in-One PC': ['Office AIO', 'Home AIO', 'Touch AIO'],
    'Monitor': ['Gaming Monitor', 'Office Monitor', 'Design Monitor (4K)', 'Curved Monitor', 'Portable Monitor'],
    'Computer Hardware': HARDWARE_TYPES
  },
  computer_accessories: {
    'Laptop Bags': ['Backpack', 'Sleeve', 'Messenger Bag'],
    'Keyboards': ['Mechanical Keyboard', 'Wireless Keyboard', 'Gaming Keyboard', 'Office Keyboard'],
    'Computer Mouse': ['Wireless Mouse', 'Gaming Mouse', 'Office Mouse', 'Trackpad'],
    'Chargers': ['Laptop Charger', 'USB-C / PD Charger', 'Power Bank'],
    'Cables & Adapters': ['HDMI / DisplayPort', 'USB-C Hub', 'Adapter', 'Network Cable'],
    'Webcams': ['Webcam', 'Microphone'],
    'Headphones & Speakers': ['Headphones', 'Earbuds', 'Gaming Headset', 'Speaker'],
    'Other Computer Accessories': ['Laptop Stand', 'Mouse Pad', 'Cooling Pad', 'Other Accessories']
  },
  phones: {
    'ស្មាតហ្វូន': ['iPhone', 'Samsung Galaxy', 'Xiaomi / Redmi', 'OPPO', 'Vivo', 'Huawei', 'ទូរស័ព្ទផ្សេងៗ'],
    'Tablet & iPad': ['iPad', 'Android Tablet', 'Kids Tablet'],
    'កុំព្យូទ័រ និង Laptop': ['Laptop', 'Desktop PC'],
    'Computer Hardware': HARDWARE_TYPES,
    'គ្រឿងបន្លាស់ទូរស័ព្ទ': ['Case & Cover', 'Screen Protector', 'Charger & Cable', 'Power Bank', 'Phone Holder'],
    'កាមេរ៉ា': ['Mirrorless', 'DSLR', 'Action Camera', 'Camera Lens', 'Security Camera'],
    'សំឡេង និង Audio': ['Headphones', 'Earbuds', 'Speaker', 'Microphone'],
    'Gaming': ['Gaming Console', 'Controller', 'Games'],
    'Network & Internet': ['Router', 'Switch', 'Wi-Fi Extender', '4G / 5G Modem'],
    'Printer & Scanner': ['Printer', 'Scanner', 'Ink & Toner'],
    'Software & License': ['Software License', 'Antivirus', 'Microsoft Office'],
    'ឧបករណ៍អេឡិចត្រូនិកផ្សេងៗ': ['Smartwatch', 'Smart Home', 'TV', 'Other Electronics']
  },
  vehicles: {
    'រថយន្ត': ['Sedan', 'SUV', 'Crossover', 'Pickup', 'Van', 'Luxury Car', 'Electric Car', 'Hybrid Car'],
    'ម៉ូតូ': ['Scooter', 'Underbone', 'Sport Motorcycle', 'Electric Motorcycle'],
    'ម៉ូតូកង់បី': ['Tuk Tuk', 'Remork'],
    'រថយន្តដឹកទំនិញ': ['Truck', 'Mini Truck', 'Bus'],
    'កង់': ['Bicycle', 'Mountain Bike', 'E-Bike', 'Kids Bike'],
    'គ្រឿងបន្លាស់ និង Accessories': ['Engine Parts', 'Tires & Wheels', 'Battery', 'Helmet', 'Accessories']
  },
  fashion: {
    'សម្លៀកបំពាក់បុរស': ['អាវ', 'ខោ', 'អាវក្រៅ', 'ឈុតកីឡា', 'ឈុតផ្លូវការ'],
    'សម្លៀកបំពាក់នារី': ['អាវ', 'ខោ', 'រ៉ូប', 'សំពត់', 'អាវក្រៅ', 'ឈុតកីឡា'],
    'សម្លៀកបំពាក់កុមារ': ['ក្មេងប្រុស', 'ក្មេងស្រី', 'ទារក'],
    'ស្បែកជើង': ['ស្បែកជើងកីឡា', 'ស្បែកជើងផ្លូវការ', 'ស្បែកជើងផ្ទាត់', 'ស្បែកជើងកែងចោត'],
    'កាបូប': ['កាបូបដៃ', 'កាបូបស្ពាយ', 'កាបូបលុយ', 'វ៉ាលី'],
    'នាឡិកា និងគ្រឿងអលង្ការ': ['នាឡិកា', 'វ៉ែនតា', 'គ្រឿងអលង្ការ']
  },
  furniture: {
    'បន្ទប់គេង': ['គ្រែ', 'ពូក', 'ទូខោអាវ', 'តុតុបតែងមុខ'],
    'បន្ទប់ទទួលភ្ញៀវ': ['សាឡុង', 'តុកាហ្វេ', 'ទូទូរទស្សន៍', 'ធ្នើរ'],
    'ផ្ទះបាយ': ['តុបាយ', 'កៅអី', 'ទូចាន', 'គ្រឿងប្រើប្រាស់ផ្ទះបាយ'],
    'ការិយាល័យ': ['តុការិយាល័យ', 'កៅអីការិយាល័យ', 'ទូឯកសារ'],
    'គ្រឿងតុបតែងផ្ទះ': ['ភ្លើងបំភ្លឺ', 'វាំងនន', 'កំរាល', 'គ្រឿងតុបតែង']
  }
};
function subcategoryTypes(category, subcategory) {
  return SUBCATEGORY_TYPES[category]?.[subcategory] || [];
}
// Saved type, or a careful guess from the title for products posted before types existed.
const PRODUCT_TYPE_GUESSES = {
  'Laptop / កុំព្យូទ័រយួរដៃ': [
    [/\b(rog|tuf|legion|predator|omen|nitro|katana|loq|alienware|victus|strix|gaming)\b/, 'Gaming Laptop'],
    [/\b(proart|studiobook|creator|macbook pro)\b/, 'Design & Creator'],
    [/\b(flip|x360|2-in-1|2 in 1|yoga|flow|surface)\b/, '2-in-1 / Touch'],
    [/\b(precision|zbook|workstation|thinkpad p)\b/, 'Workstation'],
    [/\b(expertbook|thinkpad|latitude|probook|elitebook|vostro|travelmate)\b/, 'Office / Business'],
    [/\b(zenbook|swift|xps|gram|macbook air|thin|slim)\b/, 'Thin & Light']
  ],
  'Desktop PC': [[/\b(gaming|rog|rtx|legion|predator|omen)\b/, 'Gaming PC'], [/\b(mini|nuc)\b/, 'Mini PC'], [/\b(server|xeon)\b/, 'Server'], [/\b(workstation|precision|z\d)\b/, 'Workstation']],
  'Monitor': [[/\b(gaming|144hz|165hz|240hz|rog|odyssey)\b/, 'Gaming Monitor'], [/\b(curved)\b/, 'Curved Monitor'], [/\b(portable)\b/, 'Portable Monitor'], [/\b(4k|proart|uhd)\b/, 'Design Monitor (4K)']]
};
function productTypeOf(item, subcategory = inferMarketplaceSubcategory(item)) {
  const saved = String(item?.detail_type || item?.listing_details?.detail_type || '').trim();
  const types = subcategoryTypes(String(item?.category || ''), subcategory);
  if (saved && (!types.length || types.includes(saved))) return saved;
  const title = String(item?.title || '').toLowerCase();
  for (const [pattern, type] of PRODUCT_TYPE_GUESSES[subcategory] || []) if (pattern.test(title)) return type;
  return saved;
}

function renderProductTaxonomy(category) {
  const entry = LISTING_TAXONOMY.marketplace[category];
  const setOptions = (select, placeholder, values) => {
    select.innerHTML = '<option value="">' + placeholder + '</option>' + (values || []).map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
  };
  setOptions($('productSubcategory'), 'ជ្រើសរើសផ្នែករង', entry?.subs || []);
  renderProductTypeOptions(category);
}
// Types follow the chosen sub-category; without one, the category's general list is used.
function renderProductTypeOptions(category = $('productCategory')?.value, keep = $('productDetailType')?.value) {
  const select = $('productDetailType');
  if (!select) return;
  const entry = LISTING_TAXONOMY.marketplace[category];
  const types = subcategoryTypes(category, $('productSubcategory')?.value);
  const values = types.length ? types : (entry?.details || []);
  if (keep && !values.includes(keep)) values.push(keep);
  select.innerHTML = '<option value="">ជ្រើសរើសប្រភេទ</option>' + values.map(value => '<option value="' + esc(value) + '"' + (value === keep ? ' selected' : '') + '>' + esc(value) + '</option>').join('');
  renderProductSpecFields(category);
}
// Suggested values offered in each product spec dropdown (the seller can still type anything).
const SPEC_PRESETS = (() => {
  const year = new Date().getFullYear();
  const group = (title, items) => ({ group: title, items });
  const gens = (tier, from, to) => Array.from({ length: from - to + 1 }, (_, i) => 'Intel Core ' + tier + ' ' + (from - i) + 'th Gen');
  const ryzen = (tier, series) => series.map(s => 'AMD Ryzen ' + tier + ' ' + s + ' Series');
  const cpu = [
    group('Intel Core i9', gens('i9', 14, 8)),
    group('Intel Core i7', gens('i7', 14, 4)),
    group('Intel Core i5', gens('i5', 14, 4)),
    group('Intel Core i3', gens('i3', 14, 4)),
    group('Intel Core Ultra · Series 3 (2026)', ['Intel Core Ultra X9 388H','Intel Core Ultra X7 358H','Intel Core Ultra 9 386H','Intel Core Ultra 7 366H','Intel Core Ultra 7 365','Intel Core Ultra 7 355','Intel Core Ultra 5 338H','Intel Core Ultra 5 335','Intel Core Ultra 5 332','Intel Core Ultra 5 325','Intel Core Ultra 5 322']),
    group('Intel Core Ultra · Series 2', ['Intel Core Ultra 9 285HX','Intel Core Ultra 9 275HX','Intel Core Ultra 7 255HX','Intel Core Ultra 9 285H','Intel Core Ultra 7 255H','Intel Core Ultra 5 225H','Intel Core Ultra 9 288V','Intel Core Ultra 7 268V','Intel Core Ultra 7 258V','Intel Core Ultra 7 256V','Intel Core Ultra 5 228V','Intel Core Ultra 5 226V','Intel Core Ultra 7 255U','Intel Core Ultra 5 225U']),
    group('Intel Core Ultra · Series 1', ['Intel Core Ultra 9 185H','Intel Core Ultra 7 165H','Intel Core Ultra 7 155H','Intel Core Ultra 7 155U','Intel Core Ultra 5 135H','Intel Core Ultra 5 125H','Intel Core Ultra 5 125U']),
    group('Intel Core 5 / 7 · N-Series · Celeron', ['Intel Core 7 240H','Intel Core 5 210H','Intel Core 7 150U','Intel Core 5 120U','Intel N200','Intel N150','Intel N100','Intel Celeron','Intel Pentium']),
    group('AMD Ryzen AI 400', ['AMD Ryzen AI 9 HX 475','AMD Ryzen AI 9 HX 470','AMD Ryzen AI 9 465','AMD Ryzen AI 7 450','AMD Ryzen AI 7 445','AMD Ryzen AI 5 435','AMD Ryzen AI 5 430']),
    group('AMD Ryzen AI 300 · AI Max', ['AMD Ryzen AI Max+ 395','AMD Ryzen AI Max 390','AMD Ryzen AI Max 385','AMD Ryzen AI 9 HX 375','AMD Ryzen AI 9 HX 370','AMD Ryzen AI 9 365','AMD Ryzen AI 7 350','AMD Ryzen AI 5 340']),
    group('AMD Ryzen 9', ryzen(9, [8000, 7000, 6000, 5000, 4000])),
    group('AMD Ryzen 7', ryzen(7, [8000, 7000, 6000, 5000, 4000, 3000])),
    group('AMD Ryzen 5', ryzen(5, [8000, 7000, 6000, 5000, 4000, 3000])),
    group('AMD Ryzen 3', ryzen(3, [7000, 5000, 4000, 3000])),
    group('Apple', ['Apple M5 Max','Apple M5 Pro','Apple M5','Apple M4 Max','Apple M4 Pro','Apple M4','Apple M3 Max','Apple M3 Pro','Apple M3','Apple M2 Max','Apple M2 Pro','Apple M2','Apple M1 Max','Apple M1 Pro','Apple M1']),
    group('Qualcomm Snapdragon', ['Snapdragon X2 Elite','Snapdragon X Elite','Snapdragon X Plus'])
  ];
  const gpu = [
    group('NVIDIA RTX 50', ['NVIDIA RTX 5090 24GB','NVIDIA RTX 5080 16GB','NVIDIA RTX 5070 Ti 12GB','NVIDIA RTX 5070 8GB','NVIDIA RTX 5060 8GB','NVIDIA RTX 5050 8GB']),
    group('NVIDIA RTX 40', ['NVIDIA RTX 4090 16GB','NVIDIA RTX 4080 12GB','NVIDIA RTX 4070 8GB','NVIDIA RTX 4060 8GB','NVIDIA RTX 4050 6GB']),
    group('NVIDIA RTX 30', ['NVIDIA RTX 3080 Ti 16GB','NVIDIA RTX 3080 16GB','NVIDIA RTX 3080 8GB','NVIDIA RTX 3070 Ti 8GB','NVIDIA RTX 3070 8GB','NVIDIA RTX 3060 6GB','NVIDIA RTX 3050 Ti 4GB','NVIDIA RTX 3050 6GB','NVIDIA RTX 3050 4GB']),
    group('NVIDIA RTX 20 · GTX · MX', ['NVIDIA RTX 2080 8GB','NVIDIA RTX 2070 8GB','NVIDIA RTX 2060 6GB','NVIDIA RTX 2050 4GB','NVIDIA GTX 1660 Ti 6GB','NVIDIA GTX 1650 4GB','NVIDIA MX550 2GB','NVIDIA MX450 2GB']),
    group('Intel', ['Intel Arc B390','Intel Arc B370','Intel Arc 140V','Intel Arc 130V','Intel Arc Graphics','Intel Iris Xe','Intel UHD Graphics']),
    group('AMD Radeon', ['AMD Radeon 8060S','AMD Radeon 890M','AMD Radeon 880M','AMD Radeon 860M','AMD Radeon 840M','AMD Radeon 780M','AMD Radeon 760M','AMD Radeon 680M','AMD Radeon 660M','AMD Radeon RX 7600S 8GB','AMD Radeon Graphics']),
    group('Apple · Qualcomm', ['Apple GPU (Integrated)','Qualcomm Adreno'])
  ];
  const ram = ['4GB','8GB','12GB','16GB','18GB','24GB','32GB','36GB','48GB','64GB','96GB','128GB'];
  const ramTyped = [
    group('DDR5', ['8GB DDR5','16GB DDR5','32GB DDR5','64GB DDR5']),
    group('LPDDR5 / LPDDR5X', ['8GB LPDDR5','16GB LPDDR5X','32GB LPDDR5X','64GB LPDDR5X']),
    group('DDR4', ['4GB DDR4','8GB DDR4','16GB DDR4','32GB DDR4','64GB DDR4']),
    group('Apple Unified Memory', ['8GB Unified','16GB Unified','18GB Unified','24GB Unified','32GB Unified','36GB Unified','48GB Unified','64GB Unified','128GB Unified'])
  ];
  const storage = ['64GB','128GB','256GB','512GB','1TB','2TB','4TB','8TB'];
  const storageTyped = [
    group('SSD', ['128GB SSD','256GB SSD','512GB SSD','1TB SSD','2TB SSD','4TB SSD']),
    group('HDD · SSD + HDD', ['500GB HDD','1TB HDD','2TB HDD','256GB SSD + 1TB HDD','512GB SSD + 1TB HDD'])
  ];
  const laptopScreen = ['11.6"','13"','13.3"','13.4"','13.6"','14"','14.2"','14.5"','15"','15.3"','15.6"','16"','16.2"','17.3"','18"'];
  const resolution = ['HD 1366×768','FHD 1920×1080','FHD+ 1920×1200','2K 2560×1440','2.5K 2560×1600','2.8K 2880×1800','3K','4K 3840×2160','Retina'];
  const batteryWh = ['38Wh','41Wh','45Wh','50Wh','53Wh','56Wh','60Wh','65Wh','70Wh','75Wh','80Wh','86Wh','90Wh','99.9Wh'];
  const batteryHealth = ['100%','95%+','90%+','85%+','80%+','70%+'];
  const weight = ['1.0kg','1.2kg','1.4kg','1.6kg','1.8kg','2.0kg','2.3kg','2.5kg','3.0kg'];
  const os = ['Windows 11 Home','Windows 11 Pro','Windows 10','macOS','ChromeOS','Linux / Ubuntu','No OS'];
  const colors = ['ខ្មៅ','ស','ប្រផេះ','ប្រាក់','មាស','ខៀវ','ក្រហម','បៃតង','ផ្កាឈូក'];
  const rooms = ['1','2','3','4','5+'];
  const socket = ['LGA1851','LGA1700','LGA1200','AM5','AM4'];
  return {
    'CPU': cpu, 'CPU Model': cpu, 'CPU Series & Model': cpu,
    'RAM': ram, 'Capacity (4 / 8 / 16 / 32 / 64GB)': ram,
    'RAM Type & Capacity': ramTyped,
    'Storage': storage, 'ទំហំ / Capacity': storage,
    'Storage Type & Capacity': storageTyped,
    'GPU': gpu, 'GPU Model & VRAM': gpu,
    'ទំហំអេក្រង់': laptopScreen, 'Screen Size': laptopScreen,
    'Screen Size (inch)': ['21.5"','23.8"','24"','27"','32"','34"','49"'],
    'Resolution': resolution, 'Resolution (FHD / QHD / 4K)': ['FHD 1080p','QHD 1440p','4K UHD','WQHD Ultrawide'],
    'Refresh Rate (Hz)': ['60Hz','75Hz','100Hz','120Hz','144Hz','165Hz','180Hz','240Hz','360Hz'],
    'Operating System': os,
    'ពណ៌': colors, 'Color': colors,
    'Battery (Wh)': batteryWh, 'Battery Health': batteryHealth,
    'ទម្ងន់': weight, 'Weight': weight,
    'ប្រភេទ Connection': ['Wireless','Bluetooth','2.4GHz','USB','USB-C'],
    'Compatibility': ['Windows','macOS','Android','iOS'],
    'Warranty': ['គ្មានធានា','៣ ខែ','៦ ខែ','១ ឆ្នាំ','២ ឆ្នាំ'],
    'ស្ថានភាពធានា': ['នៅធានា','អស់ធានា','ធានា ៦ ខែ','ធានា ១ ឆ្នាំ'],
    'ឆ្នាំផលិត': Array.from({ length: 20 }, (_, i) => String(year - i)),
    'ចំណុះម៉ាស៊ីន (cc)': ['110cc','125cc','150cc','1500cc','2000cc','2500cc','3000cc'],
    'ប្រអប់លេខ': ['អូតូ','លេខដៃ'],
    'ប្រភេទប្រេង': ['សាំង','ម៉ាស៊ូត','Hybrid','អគ្គិសនី'],
    'ឯកសារពន្ធ': ['ពន្ធគ្រប់','មានផ្លាកលេខ','មិនទាន់មានពន្ធ'],
    'ប្រភេទប្លង់': ['ប្លង់រឹង','ប្លង់ទន់'],
    'បន្ទប់គេង': rooms, 'បន្ទប់ទឹក': rooms,
    'ទំហំ / Size': ['XS','S','M','L','XL','XXL'],
    'សម្រាប់ភេទ / Gender': ['បុរស','នារី','Unisex','កុមារ'],
    'សម្ភារៈ': ['ឈើ','ដែក','ប្លាស្ទិក','កញ្ចក់','ក្រណាត់','ស្បែក','កប្បាស'],
    'ស្ថានភាព': ['ថ្មី','ប្រើរួចស្អាត'], 'Condition': ['ថ្មី','ប្រើរួចស្អាត'],
    'Capacity (GB / TB)': ['500GB','1TB','2TB','4TB'],
    'Interface (NVMe PCIe 3.0 / 4.0 / 5.0)': ['NVMe PCIe 3.0','NVMe PCIe 4.0','NVMe PCIe 5.0'],
    'Speed (MHz)': ['2666MHz','3200MHz','4800MHz','5600MHz','6000MHz','6400MHz'],
    'Wattage (W)': ['450W','550W','650W','750W','850W','1000W'], 'Power Supply Wattage': ['450W','550W','650W','750W','850W','1000W'],
    '80 PLUS Rating': ['80 PLUS','Bronze','Silver','Gold','Platinum'],
    'CPU Socket': socket, 'Socket': socket,
    'Chipset': ['H610','B760','Z790','B860','Z890','A620','B650','X670','B850','X870','B550'],
    'Generation': ['10th Gen','11th Gen','12th Gen','13th Gen','14th Gen','Core Ultra Series 1','Core Ultra Series 2','Core Ultra Series 3']
  };
})();
// Brands come from the category list; labels ending in "(A / B / C)" offer A, B and C.
function specPresetValues(label, category) {
  if (label === 'ម៉ាក / Brand' || label === 'Brand') return KNOWN_BRANDS[category] || [];
  if (SPEC_PRESETS[label]) return SPEC_PRESETS[label];
  const inner = String(label).match(/\(([^()]+)\)\s*$/)?.[1];
  const parts = inner ? inner.split(' / ').map(part => part.trim()).filter(Boolean) : [];
  if (parts.length < 2) return [];
  const unit = parts[parts.length - 1].match(/^[\d.]+\s*([A-Za-z"].*)$/)?.[1] || '';
  return parts.map(part => /^[\d.]+$/.test(part) && unit ? part + (/^[A-Za-z]{1,3}$/.test(unit) ? '' : ' ') + unit : part);
}
// Generation picks start the model code for the seller to finish:
// "Intel Core i5 13th Gen" → "Intel Core i5-13" (+ "34U" typed = i5-1334U); "AMD Ryzen 5 5000 Series" → "AMD Ryzen 5 5" (+ "600H").
function specCodePrefix(value) {
  const intel = String(value).match(/^Intel Core (i[3579]) (\d{1,2})th Gen$/);
  if (intel) return 'Intel Core ' + intel[1] + '-' + intel[2];
  const ryzen = String(value).match(/^AMD Ryzen ([3579]) (\d)000 Series$/);
  return ryzen ? 'AMD Ryzen ' + ryzen[1] + ' ' + ryzen[2] : '';
}
function specOptionsHtml(values) {
  if (!values.length) return '';
  // Inside a family the repeated family name is dropped ("Intel Core i9 14th Gen" → "14th Gen"); search shows the full name.
  const option = (value, family = '') => {
    const short = family && value.startsWith(family + ' ') ? value.slice(family.length + 1) : '';
    const prefix = specCodePrefix(value);
    return '<button type="button" class="spec-option" role="option" tabindex="-1" aria-selected="false" data-spec-option="' + esc(value) + '"' + (prefix ? ' data-spec-prefix="' + esc(prefix) + '"' : '') + '><span class="spec-option-full">' + esc(value) + '</span>' + (short ? '<span class="spec-option-short">' + esc(short) + '</span>' : '') + ic('check', 15) + '</button>';
  };
  const groups = values.filter(entry => entry && typeof entry === 'object');
  if (!groups.length) return '<div class="spec-menu" role="listbox" hidden>' + values.map(value => option(value)).join('') + '</div>';
  // Long lists are two steps: pick the family (e.g. "Intel Core i9"), then its item (e.g. "14th Gen").
  // Typing skips the steps and searches every item.
  return '<div class="spec-menu is-grouped" role="listbox" hidden>' +
    '<div class="spec-family-list">' + groups.map((entry, index) =>
      '<button type="button" class="spec-family" role="option" tabindex="-1" data-spec-family="' + index + '"><span>' + esc(entry.group) + '</span><small>' + entry.items.length + '</small>' + ic('chevronRight', 15) + '</button>'
    ).join('') + '</div>' +
    groups.map((entry, index) =>
      '<div class="spec-option-group" role="group" aria-label="' + esc(entry.group) + '" data-spec-group="' + index + '" hidden>' +
        '<button type="button" class="spec-option-back" tabindex="-1" data-spec-back aria-label="ត្រឡប់ក្រោយ">' + ic('chevronLeft', 15) + '<span>' + esc(entry.group) + '</span></button>' +
        '<div class="spec-option-heading" aria-hidden="true">' + esc(entry.group) + '</div>' + entry.items.map(value => option(value, entry.group)).join('') +
      '</div>'
    ).join('') + '</div>';
}
// Every typed word must start a word of the option (so "i7 12" finds "Intel Core i7 12th Gen"); dashes count as spaces.
function specSearchText(value) { return String(value || '').toLowerCase().replace(/[-_/·]+/g, ' ').replace(/\s+/g, ' ').trim(); }
// Product spec dropdowns: tap the arrow (or the field) to pick, or type to filter; any typed value is kept.
function closeSpecMenus(except = null) {
  document.querySelectorAll('#productSpecificationFields .spec-field.is-open').forEach(field => { if (field !== except) closeSpecMenu(field); });
}
function closeSpecMenu(field) {
  if (!field?.classList.contains('is-open')) return;
  field.classList.remove('is-open');
  field.querySelector('.spec-menu')?.setAttribute('hidden', '');
  field.querySelector('[data-listing-spec]')?.setAttribute('aria-expanded', 'false');
}
function specMenuItems(menu) {
  return [...menu.querySelectorAll('.spec-family, .spec-option-back, [data-spec-option]')].filter(item => !item.hidden && !item.closest('[hidden]') && item.offsetParent !== null);
}
// Grouped menus: show the family list, or one family's items with a back row.
function showSpecFamilies(menu) {
  menu.classList.remove('is-search', 'is-drill');
  menu.querySelector('.spec-family-list')?.removeAttribute('hidden');
  menu.querySelectorAll('.spec-option-group').forEach(group => { group.hidden = true; });
  menu.querySelectorAll('.spec-family').forEach(family => family.classList.remove('is-highlighted'));
  menu.scrollTop = 0;
}
function showSpecGroup(menu, index) {
  menu.classList.remove('is-search');
  menu.classList.add('is-drill');
  menu.querySelector('.spec-family-list')?.setAttribute('hidden', '');
  menu.querySelectorAll('.spec-option-group').forEach(group => { group.hidden = group.dataset.specGroup !== String(index); });
  menu.querySelectorAll('[data-spec-option]').forEach(option => { option.hidden = false; option.classList.remove('is-highlighted'); });
  menu.scrollTop = 0;
  menu.querySelector('.spec-option-group:not([hidden]) .spec-option.is-selected')?.scrollIntoView({ block: 'nearest' });
}
function openSpecMenu(field, { filter = false } = {}) {
  const menu = field?.querySelector('.spec-menu');
  const input = field?.querySelector('[data-listing-spec]');
  if (!menu || !input) return;
  closeSpecMenus(field);
  const words = filter ? specSearchText(input.value).split(' ').filter(Boolean) : [];
  const current = input.value.trim().toLowerCase();
  const grouped = menu.classList.contains('is-grouped');
  let shown = 0;
  menu.querySelectorAll('[data-spec-option]').forEach(option => {
    const value = option.dataset.specOption.toLowerCase();
    const haystack = specSearchText(option.dataset.specOption + ' ' + option.textContent + ' ' + (option.closest('.spec-option-group')?.getAttribute('aria-label') || ''));
    const hayWords = haystack.split(' ');
    const match = !words.length || words.every(word => hayWords.some(hay => hay.startsWith(word)));
    option.hidden = !match;
    option.classList.remove('is-highlighted');
    const prefix = (option.dataset.specPrefix || '').toLowerCase();
    const selected = Boolean(current) && (value === current || (prefix && current.startsWith(prefix) && /^[0-9]/.test(current.slice(prefix.length))));
    option.classList.toggle('is-selected', selected);
    option.setAttribute('aria-selected', String(selected));
    if (match) shown += 1;
  });
  if (grouped) {
    menu.querySelectorAll('.spec-family').forEach(family => {
      family.classList.toggle('is-selected', Boolean(menu.querySelector('.spec-option-group[data-spec-group="' + family.dataset.specFamily + '"] .spec-option.is-selected')));
    });
    if (words.length) {
      menu.classList.add('is-search');
      menu.classList.remove('is-drill');
      menu.querySelector('.spec-family-list')?.setAttribute('hidden', '');
      menu.querySelectorAll('.spec-option-group').forEach(group => { group.hidden = !group.querySelector('[data-spec-option]:not([hidden])'); });
    } else {
      // Re-opening with a chosen value goes straight to its family; otherwise start at the family list.
      const selectedGroup = menu.querySelector('.spec-option.is-selected')?.closest('.spec-option-group')?.dataset.specGroup;
      if (selectedGroup != null) showSpecGroup(menu, selectedGroup); else showSpecFamilies(menu);
      shown = 1;
    }
  }
  if (!shown) { closeSpecMenus(); return; }
  field.classList.add('is-open');
  menu.removeAttribute('hidden');
  input.setAttribute('aria-expanded', 'true');
  if (!grouped) menu.querySelector('.spec-option.is-selected:not([hidden])')?.scrollIntoView({ block: 'nearest' });
  // Bring the whole list on screen when it opens below the fold (mostly on phones).
  if (!filter) requestAnimationFrame(() => menu.scrollIntoView({ block: 'nearest', behavior: 'smooth' }));
}
function chooseSpecOption(option) {
  const field = option.closest('.spec-field');
  const input = field?.querySelector('[data-listing-spec]');
  if (!input) return;
  const prefix = option.dataset.specPrefix || '';
  input.value = prefix || option.dataset.specOption;
  input.dataset.specFallback = prefix ? option.dataset.specOption : '';
  input.dispatchEvent(new Event('input', { bubbles: true }));
  input.dispatchEvent(new Event('change', { bubbles: true }));
  closeSpecMenus();
  field.classList.toggle('is-awaiting-code', Boolean(prefix));
  if (prefix) {
    input.focus({ preventScroll: true });
    const end = input.value.length;
    try { input.setSelectionRange(end, end); } catch (_) {}
  }
}
// Leaving a generation without a code keeps the generation ("Intel Core i5-13" → "Intel Core i5 13th Gen").
function settleSpecCode(field) {
  const input = field?.querySelector('[data-listing-spec]');
  if (!input) return;
  field.classList.remove('is-awaiting-code');
  const fallback = input.dataset.specFallback;
  if (!fallback) return;
  input.dataset.specFallback = '';
  const prefix = specCodePrefix(fallback);
  if (input.value.trim().replace(/[-\s]+$/, '') === prefix.replace(/[-\s]+$/, '')) {
    input.value = fallback;
    input.dispatchEvent(new Event('input', { bubbles: true }));
    input.dispatchEvent(new Event('change', { bubbles: true }));
  }
}
function bindSpecMenus(container) {
  if (!container || container.dataset.specMenusBound) return;
  container.dataset.specMenusBound = 'true';
  // mousedown keeps focus in the input, so the menu does not close before the click lands.
  container.addEventListener('mousedown', event => { if (event.target.closest('.spec-menu, [data-spec-toggle]')) event.preventDefault(); });
  container.addEventListener('click', event => {
    const option = event.target.closest('[data-spec-option]');
    if (option) { chooseSpecOption(option); return; }
    const family = event.target.closest('[data-spec-family]');
    if (family) { showSpecGroup(family.closest('.spec-menu'), family.dataset.specFamily); return; }
    const back = event.target.closest('[data-spec-back]');
    if (back) { showSpecFamilies(back.closest('.spec-menu')); return; }
    const toggle = event.target.closest('[data-spec-toggle]');
    if (toggle) {
      event.preventDefault();
      const field = toggle.closest('.spec-field');
      if (field.classList.contains('is-open')) closeSpecMenus();
      else { openSpecMenu(field); field.querySelector('[data-listing-spec]')?.focus({ preventScroll: true }); }
      return;
    }
    const input = event.target.closest('[data-listing-spec]');
    if (input && !input.closest('.spec-field').classList.contains('is-open')) openSpecMenu(input.closest('.spec-field'));
  });
  container.addEventListener('input', event => {
    if (!event.isTrusted || !event.target.matches?.('[data-listing-spec]')) return;
    openSpecMenu(event.target.closest('.spec-field'), { filter: true });
  });
  container.addEventListener('keydown', event => {
    const input = event.target.closest?.('[data-listing-spec]');
    const field = input?.closest('.spec-field');
    const menu = field?.querySelector('.spec-menu');
    if (!menu) return;
    if (event.key === 'Escape' && field.classList.contains('is-open')) { event.preventDefault(); event.stopPropagation(); closeSpecMenus(); return; }
    if (!['ArrowDown', 'ArrowUp', 'ArrowLeft', 'ArrowRight', 'Enter'].includes(event.key)) return;
    if (!field.classList.contains('is-open')) { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); openSpecMenu(field); } return; }
    const items = specMenuItems(menu);
    const index = items.findIndex(item => item.classList.contains('is-highlighted'));
    const current = items[index];
    if (event.key === 'ArrowLeft' && menu.classList.contains('is-drill') && input.selectionStart === 0) { event.preventDefault(); showSpecFamilies(menu); return; }
    if (event.key === 'ArrowRight' && current?.matches('.spec-family')) { event.preventDefault(); showSpecGroup(menu, current.dataset.specFamily); return; }
    if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') return;
    if (event.key === 'Enter') {
      if (!current) { closeSpecMenus(); return; }
      event.preventDefault();
      if (current.matches('[data-spec-option]')) chooseSpecOption(current);
      else if (current.matches('.spec-family')) showSpecGroup(menu, current.dataset.specFamily);
      else if (current.matches('[data-spec-back]')) showSpecFamilies(menu);
      return;
    }
    event.preventDefault();
    const next = event.key === 'ArrowDown' ? Math.min(items.length - 1, index + 1) : Math.max(0, index - 1);
    items.forEach((item, i) => item.classList.toggle('is-highlighted', i === next));
    items[next]?.scrollIntoView({ block: 'nearest' });
  });
  container.addEventListener('focusout', event => {
    const field = event.target.closest?.('.spec-field');
    if (field && !field.contains(event.relatedTarget)) setTimeout(() => { if (!field.contains(document.activeElement)) { closeSpecMenu(field); settleSpecCode(field); } }, 0);
  });
  document.addEventListener('pointerdown', event => { if (!event.target.closest?.('#productSpecificationFields .spec-field')) closeSpecMenus(); });
}
function renderProductSpecFields(category) {
  const detail = $('productDetailType')?.value || '';
  const fields = PRODUCT_DETAIL_SPEC_FIELDS[detail] || PRODUCT_SPEC_FIELDS[category] || [];
  const stableKeys = PRODUCT_SPEC_KEYS;
  $('productSpecificationFields').innerHTML = fields.length
    ? '<h3 class="sm:col-span-2 text-xs font-bold text-slate-300">លក្ខណៈសម្បត្តិផលិតផល</h3>' + fields.map((label,index) => {
        const options = specPresetValues(label, category);
        const combo = options.length ? ' role="combobox" aria-autocomplete="list" aria-expanded="false"' : '';
        return '<div class="spec-field' + (options.length ? ' has-options' : '') + '"><label><span class="label">' + esc(label) + '</span><span class="spec-input-wrap"><input class="field" data-listing-spec="' + esc(stableKeys[label] || 'spec_' + index) + '" placeholder="' + esc(label) + '" autocomplete="off"' + combo + '>' +
          (options.length ? '<button type="button" class="spec-toggle" data-spec-toggle tabindex="-1" aria-label="បង្ហាញជម្រើស" title="បង្ហាញជម្រើស">' + ic('chevronDown', 16) + '</button>' : '') +
          '</span></label>' + specOptionsHtml(options) + (options.some(entry => entry && typeof entry === 'object' && entry.items.some(specCodePrefix)) ? '<small class="spec-code-hint">វាយលេខកូដបន្ត ឧ. 34U ឬ 500H (មិនដឹងកូដ ទុកដូច្នេះក៏បាន)</small>' : '') + '</div>';
      }).join('')
    : '';
  bindSpecMenus($('productSpecificationFields'));
}

const LISTING_TAXONOMY = {
  marketplace: MARKETPLACE_TAXONOMY,
  jobs: {
    it: { subs: ['Software & Development','IT Support & Networking','Design & Multimedia','Data & AI','Cybersecurity'], details: ['Frontend Developer','Backend Developer','Full Stack Developer','Mobile App Developer','UI/UX Designer','Graphic Designer','IT Support','Network Engineer','System Administrator','Data Analyst','AI Engineer','QA Tester','Cybersecurity Specialist'] },
    office: { subs: ['រដ្ឋបាល','គណនេយ្យ និងហិរញ្ញវត្ថុ','ធនធានមនុស្ស','សេវាអតិថិជន'], details: ['Admin Officer','Receptionist','Accountant','Cashier','HR Officer','Data Entry','Customer Service'] },
    sales: { subs: ['លក់រាយ','លក់ដុំ','ទីផ្សារឌីជីថល','អភិវឌ្ឍន៍អាជីវកម្ម'], details: ['Sales Representative','Sales Manager','Marketing Officer','Digital Marketing','Telemarketing','Business Development'] },
    transport: { subs: ['ដឹកជញ្ជូន','បើកបរ','ឃ្លាំង និងភស្តុភារ'], details: ['Delivery Rider','Driver','Truck Driver','Logistics Officer','Warehouse Staff'] },
    hospitality: { subs: ['ភោជនីយដ្ឋាន','សណ្ឋាគារ','ទេសចរណ៍'], details: ['Waiter / Waitress','Chef','Cook','Barista','Hotel Receptionist','Housekeeping','Tour Guide'] },
    construction: { subs: ['សំណង់','វិស្វកម្ម','ស្ថាបត្យកម្ម'], details: ['Civil Engineer','Site Supervisor','Architect','Electrician','Plumber','Construction Worker'] },
    education: { subs: ['បង្រៀន','គ្រប់គ្រងសាលា','បណ្តុះបណ្តាល'], details: ['English Teacher','Khmer Teacher','Math Teacher','School Administrator','Trainer'] },
    healthcare: { subs: ['ពេទ្យ','គិលានុបដ្ឋាក','ឱសថស្ថាន'], details: ['Doctor','Nurse','Pharmacist','Medical Assistant','Lab Technician'] },
    factory: { subs: ['ផលិតកម្ម','ត្រួតពិនិត្យគុណភាព','ថែទាំម៉ាស៊ីន'], details: ['Production Worker','Quality Control','Machine Operator','Factory Supervisor'] },
    agriculture: { subs: ['កសិកម្ម','ចិញ្ចឹមសត្វ','កែច្នៃផលិតផល'], details: ['Farm Worker','Agronomist','Livestock Technician','Agriculture Supervisor'] },
    services: { subs: ['សម្រស់','សម្អាត និងថែទាំ','សេវាកម្មទូទៅ'], details: ['Hair Stylist','Beautician','Nail Technician','Cleaner','Security Guard','Technician'] },
    other: { subs: ['ការងារផ្សេងៗ'], details: ['General Worker','Other Position'] }
  },
  properties: {
    house_sale: { subs: ['ផ្ទះល្វែង','ផ្ទះអាជីវកម្ម','វីឡា','ផ្ទះអាជីវកម្មលាយលំនៅដ្ឋាន'], details: ['ផ្ទះល្វែង','ផ្ទះអាជីវកម្ម','វីឡាកូនកាត់','វីឡាភ្លោះ','វីឡាទោល'] },
    house_rent: { subs: ['ផ្ទះល្វែង','វីឡា','ផ្ទះអាជីវកម្ម'], details: ['ផ្ទះល្វែង','វីឡា','ផ្ទះអាជីវកម្ម'] },
    condo_sale: { subs: ['Studio','1 Bedroom','2 Bedrooms','3+ Bedrooms'], details: ['Condo Studio','Condo 1BR','Condo 2BR','Condo 3BR+','Penthouse'] },
    apartment_rent: { subs: ['Studio','1 Bedroom','2 Bedrooms','3+ Bedrooms'], details: ['Apartment Studio','Apartment 1BR','Apartment 2BR','Apartment 3BR+'] },
    land: { subs: ['ដីលំនៅដ្ឋាន','ដីកសិកម្ម','ដីពាណិជ្ជកម្ម','ដីឧស្សាហកម្ម'], details: ['ដីក្នុងក្រុង','ដីជាយក្រុង','ដីចម្ការ','ដីផ្លូវធំ'] },
    land_rent: { subs: ['ដីកសិកម្ម','ដីពាណិជ្ជកម្ម','ដីឧស្សាហកម្ម'], details: ['ដីចម្ការ','ដីឃ្លាំង','ដីពាណិជ្ជកម្ម'] },
    commercial_sale: { subs: ['អគារការិយាល័យ','ហាង','ឃ្លាំង','ដីពាណិជ្ជកម្ម'], details: ['Office Building','Shop House','Warehouse','Commercial Building'] },
    commercial_rent: { subs: ['ការិយាល័យ','ហាង','ឃ្លាំង','ទីតាំងអាជីវកម្ម'], details: ['Office Space','Retail Shop','Warehouse','Commercial Space'] },
    room_rent: { subs: ['បន្ទប់ធម្មតា','បន្ទប់មានម៉ាស៊ីនត្រជាក់','បន្ទប់ស្ទូឌីយោ'], details: ['Single Room','Double Room','Studio Room','Shared Room'] },
    properties_wanted: { subs: ['ចង់ទិញ','ចង់ជួល','ដី','ផ្ទះ','ខុនដូ'], details: ['Buyer Request','Tenant Request','Land Wanted','House Wanted','Condo Wanted'] },
    agent_services: { subs: ['ភ្នាក់ងារលក់','ភ្នាក់ងារជួល','គ្រប់គ្រងអចលនទ្រព្យ'], details: ['Sales Agent','Rental Agent','Property Management'] },
    others_properties: { subs: ['អចលនទ្រព្យផ្សេងៗ'], details: ['Other Property'] }
  }
};

const LISTING_SPEC_FIELDS = {
  jobs: {
    it: ['ជំនាញបច្ចេកទេស','ភាសាកម្មវិធី','កម្រិតជំនាញ','Remote / On-site'],
    office: ['កម្មវិធីដែលប្រើ','ជំនាញការិយាល័យ','ភាសា','បទពិសោធន៍'],
    sales: ['ផលិតផល / សេវាកម្ម','គោលដៅលក់','ភាសា','បទពិសោធន៍'],
    transport: ['ប្រភេទបណ្ណបើកបរ','ប្រភេទយានយន្ត','តំបន់ដឹកជញ្ជូន','បទពិសោធន៍'],
    hospitality: ['ជំនាញ','ភាសា','វេនការងារ','បទពិសោធន៍'],
    construction: ['ជំនាញបច្ចេកទេស','វិញ្ញាបនបត្រ','គម្រោងធ្លាប់ធ្វើ','បទពិសោធន៍'],
    education: ['មុខវិជ្ជាបង្រៀន','កម្រិតសិក្សា','ភាសាបង្រៀន','វិញ្ញាបនបត្រ'],
    healthcare: ['ជំនាញឯកទេស','អាជ្ញាបណ្ណ','បទពិសោធន៍','វេនការងារ'],
    factory: ['ជំនាញម៉ាស៊ីន','វេនការងារ','បទពិសោធន៍','សុវត្ថិភាពការងារ'],
    agriculture: ['ប្រភេទដំណាំ / សត្វ','ជំនាញបច្ចេកទេស','ទីតាំងការងារ','បទពិសោធន៍'],
    services: ['ជំនាញសេវាកម្ម','ឧបករណ៍ប្រើប្រាស់','បទពិសោធន៍','ម៉ោងធ្វើការ'],
    other: ['ជំនាញដែលត្រូវការ','លក្ខខណ្ឌបន្ថែម']
  },
  properties: {
    house_sale: ['ប្រភេទផ្ទះ','ចំនួនជាន់','ទំហំដី (m²)','ទំហំសំណង់ (m²)','ប្លង់កម្មសិទ្ធិ','ចំណតរថយន្ត'],
    house_rent: ['ប្រភេទផ្ទះ','ចំនួនជាន់','គ្រឿងសង្ហារិម','ចំណតរថយន្ត','ប្រាក់កក់'],
    condo_sale: ['ជាន់ទី','ទំហំយូនីត (m²)','គ្រឿងសង្ហារិម','អគាររួមមាន','ប្លង់កម្មសិទ្ធិ'],
    apartment_rent: ['ជាន់ទី','ទំហំបន្ទប់ (m²)','គ្រឿងសង្ហារិម','សេវារួមមាន','ប្រាក់កក់'],
    land: ['ទំហំមុខដី','ទំហំបណ្តោយ','ប្រភេទប្លង់','ផ្លូវចូល','ប្រភេទដី'],
    land_rent: ['ទំហំមុខដី','ទំហំបណ្តោយ','ផ្លូវចូល','គោលបំណងជួល'],
    commercial_sale: ['ប្រភេទអាជីវកម្ម','ទំហំសំណង់','ចំនួនជាន់','ចំណត','ប្លង់កម្មសិទ្ធិ'],
    commercial_rent: ['ប្រភេទអាជីវកម្ម','ទំហំសំណង់','ចំនួនជាន់','ចំណត','ប្រាក់កក់'],
    room_rent: ['ទំហំបន្ទប់','ជាន់ទី','គ្រឿងសង្ហារិម','បន្ទប់ទឹកផ្ទាល់ខ្លួន','ច្បាប់ស្នាក់នៅ'],
    properties_wanted: ['ថវិកាអតិបរមា','តំបន់ដែលចង់បាន','ប្រភេទដែលត្រូវការ','ពេលវេលាត្រូវការ'],
    agent_services: ['ប្រភេទសេវាកម្ម','តំបន់បម្រើសេវា','កម្រៃជើងសារ','បទពិសោធន៍'],
    others_properties: ['ប្រភេទអចលនទ្រព្យ','ទំហំ','លក្ខណៈពិសេស']
  }
};
function renderListingSpecFields(kind, category) {
  const target = $(kind === 'job' ? 'jobSpecificationFields' : 'propertySpecificationFields');
  const fields = LISTING_SPEC_FIELDS[kind === 'job' ? 'jobs' : 'properties'][category] || [];
  target.innerHTML = fields.length
    ? '<h3 class="sm:col-span-2 text-xs font-bold text-slate-300">លក្ខណៈសម្បត្តិលម្អិត</h3>' + fields.map((label, index) =>
        '<label><span class="label">' + esc(label) + '</span><input class="field" data-listing-spec="' + esc('spec_' + index) + '" placeholder="' + esc(label) + '"></label>'
      ).join('')
    : '';
}

function normalizeListingFormTaxonomy() {
  const jobLabels={it:'បច្ចេកវិទ្យាព័ត៌មាន',office:'ការិយាល័យ និងរដ្ឋបាល',sales:'លក់ និងទីផ្សារ',transport:'ដឹកជញ្ជូន',hospitality:'ភោជនីយដ្ឋាន និងសណ្ឋាគារ',construction:'សំណង់ និងវិស្វកម្ម',education:'អប់រំ',healthcare:'សុខាភិបាល',factory:'រោងចក្រ និងផលិតកម្ម',agriculture:'កសិកម្ម',services:'សម្រស់ និងសេវាកម្ម',other:'ការងារផ្សេងៗ'};
  const jobEnglish={it:'IT & Technology',office:'Office & Administration',sales:'Sales & Marketing',transport:'Transportation',hospitality:'Hospitality',construction:'Construction & Engineering',education:'Education',healthcare:'Healthcare',factory:'Factory & Manufacturing',agriculture:'Agriculture',services:'Beauty & Services',other:'Other Jobs'};
  const propertyLabels={house_sale:'ផ្ទះលក់',house_rent:'ផ្ទះជួល',condo_sale:'ខុនដូសម្រាប់លក់',apartment_rent:'អាផាតមិនសម្រាប់ជួល',land:'ដីលក់',land_rent:'ដីសម្រាប់ជួល',commercial_sale:'អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់លក់',commercial_rent:'អចលនទ្រព្យពាណិជ្ជកម្មសម្រាប់ជួល',room_rent:'បន្ទប់ជួល',properties_wanted:'ត្រូវការអចលនទ្រព្យ',agent_services:'សេវាកម្មភ្នាក់ងារ',others_properties:'ផ្សេងៗ'};
  const propertyEnglish={house_sale:'House for Sale',house_rent:'House for Rent',condo_sale:'Condo for Sale',apartment_rent:'Apartment for Rent',land:'Land for Sale',land_rent:'Land for Rent',commercial_sale:'Commercial Property for Sale',commercial_rent:'Commercial Property for Rent',room_rent:'Room for Rent',properties_wanted:'Property Wanted',agent_services:'Agent Services',others_properties:'Other Properties'};
  ['jobs','properties'].forEach(group => Object.entries(LISTING_TAXONOMY[group] || {}).forEach(([id,entry]) => {
    entry.id=id; entry.slug=id; entry.label_km=(group==='jobs'?jobLabels:propertyLabels)[id] || id; entry.label_en=(group==='jobs'?jobEnglish:propertyEnglish)[id] || id;
    entry.children=(entry.subs || []).map((label,index)=>({id:id+'-subcategory-'+(index+1),slug:id+'-subcategory-'+(index+1),value:label,label_km:label,label_en:label}));
  }));
  MARKETPLACE_TAXONOMY.property.types=Object.fromEntries(Object.entries(LISTING_TAXONOMY.properties).map(([id,entry])=>[id,entry.label_km]));
  initializeMarketplaceTaxonomy();
  const populate=(id,registry,placeholder)=>{const select=$(id);if(select)select.innerHTML='<option value="">'+placeholder+'</option>'+Object.entries(registry).map(([key,entry])=>'<option value="'+esc(key)+'">'+esc(entry.label_km || key)+'</option>').join('');};
  populate('jobCategory',LISTING_TAXONOMY.jobs,'ជ្រើសរើសប្រភេទ');
  populate('propertyCategory',LISTING_TAXONOMY.properties,'ជ្រើសរើសប្រភេទ');
}
normalizeListingFormTaxonomy();
function fillTaxonomySelect(categorySelect, subSelect, detailSelect, registry) {
  const entry = registry[categorySelect.value];
  const setOptions = (select, placeholder, values) => {
    select.innerHTML = '<option value="">' + placeholder + '</option>' + (values || []).map(value => '<option value="' + esc(value) + '">' + esc(value) + '</option>').join('');
  };
  setOptions(subSelect, 'ជ្រើសរើសផ្នែករង', entry?.children?.map(child => child.value) || entry?.subs || []);
  setOptions(detailSelect, 'ជ្រើសរើសប្រភេទលម្អិត', entry?.details || []);
}
// Official Cambodia administrative geography (MEF DataEF / MLMUPC, 2025).
let cambodiaGeoPromise = null;
function extractCambodiaGeoRows(payload) {
  if (Array.isArray(payload)) return payload;
  if (!payload || typeof payload !== 'object') return [];
  for (const key of ['data','records','results','items','rows','content']) {
    const value = payload[key];
    if (Array.isArray(value)) return value;
    if (value && typeof value === 'object') {
      const nested = extractCambodiaGeoRows(value);
      if (nested.length) return nested;
    }
  }
  return [];
}
async function loadCambodiaGeo() {
  if (!cambodiaGeoPromise) cambodiaGeoPromise = (async () => {
    const response = await fetch('/api/locations/cambodia', { headers: { Accept: 'application/json' } });
    const payload = await response.json().catch(() => null);
    if (!response.ok) throw new Error(payload?.error || payload?.message || 'មិនអាចទាញយកបញ្ជីទីតាំងពី Telegram បានទេ។ សូមព្យាយាមម្ដងទៀត។');
    const rows = extractCambodiaGeoRows(payload?.data || payload);
    const normalized = rows.map(row => ({
      province_code: String(row.province_code || ''),
      province_kh: String(row.province_kh || '').trim(),
      province_en: String(row.province_en || '').trim(),
      district_code: String(row.district_code || ''),
      district_kh: String(row.district_kh || '').trim(),
      district_en: String(row.district_en || '').trim(),
      commune_code: String(row.commune_code || ''),
      commune_kh: String(row.commune_kh || '').trim(),
      commune_en: String(row.commune_en || '').trim(),
      village_code: String(row.village_code || ''),
      village_kh: String(row.village_kh || '').trim(),
      village_en: String(row.village_en || '').trim()
    })).filter(row => row.province_code && row.village_code && row.village_kh);
    if (!normalized.length) throw new Error('ទិន្នន័យទីតាំងទទេ ឬមានទម្រង់មិនត្រឹមត្រូវ។');
    return normalized;
  })().catch(error => { cambodiaGeoPromise = null; throw error; });
  return cambodiaGeoPromise;
}
function locationOptionLabel(kh, en) { return kh + (en ? ' · ' + en : ''); }
async function initCambodiaLocationPicker(root, legacyLocation = '', preset = null) {
  if (!root) return;
  const levels = ['province','district','commune','village'];
  const selects = Object.fromEntries(levels.map(level => [level, root.querySelector('[data-location-level="' + level + '"]')]));
  const locationInput = root.querySelector('[data-location-value]') || root.querySelector('#productLocation');
  const codeInputs = Object.fromEntries(levels.map(level => [level, root.querySelector('[data-location-code="' + level + '"]') || root.querySelector('#product' + level[0].toUpperCase() + level.slice(1) + 'Code')]));
  const summary = root.querySelector('[data-location-summary]');
  const defaultCheckbox = root.querySelector('[data-location-default]');
  if (legacyLocation && locationInput && !locationInput.value) locationInput.value = legacyLocation;
  for (const select of Object.values(selects)) if (select) select.disabled = true;
  try {
    const rows = await loadCambodiaGeo();
    const unique = (items, codeKey, khKey, enKey) => {
      const map = new Map();
      items.forEach(row => { if (row[codeKey] && !map.has(row[codeKey])) map.set(row[codeKey], { code: row[codeKey], kh: row[khKey], en: row[enKey] }); });
      return [...map.values()].sort((a,b) => a.kh.localeCompare(b.kh, 'km'));
    };
    // Commune and village are optional: their empty option reads "stop here".
    const STOP = 'បញ្ចប់ត្រឹមនេះ';
    const fill = (select, label, items) => {
      if (!select) return;
      if (select === selects.commune || select === selects.village) label = STOP;
      select.innerHTML = '<option value="">' + label + '</option>' + items.map(item => '<option value="' + esc(item.code) + '">' + esc(locationOptionLabel(item.kh,item.en)) + '</option>').join('');
      select.disabled = false;
    };
    const provinceItems = unique(rows,'province_code','province_kh','province_en');
    fill(selects.province, 'ជ្រើសរើសរាជធានី/ខេត្ត', provinceItems);
    const getSavedLocation = () => state.me?.profile?.default_location || null;
    const selectedRows = () => Object.fromEntries(levels.map(level => [
      level, rows.find(row => row[level + '_code'] === (selects[level]?.value || '')) || null
    ]));
    const updateLocation = () => {
      const selected = selectedRows();
      levels.forEach(level => {
        if (codeInputs[level]) codeInputs[level].value = selects[level]?.value || '';
      });
      // Valid once a district is chosen; commune and village are added only if picked.
      if (selected.district && selected.province) {
        const commune = selects.commune?.value ? selected.commune : null;
        const village = commune && selects.village?.value ? selected.village : null;
        const names = [selected.province.province_kh, selected.district.district_kh, commune?.commune_kh, village?.village_kh].filter(Boolean);
        if (locationInput) locationInput.value = names.join(' · ');
        if (summary) summary.textContent = fullLocationText(names.join(' · '));
      } else {
        if (locationInput) locationInput.value = '';
        if (summary) summary.textContent = 'សូមជ្រើសរើសរាជធានី/ខេត្ត → ស្រុក/ខណ្ឌ (ឃុំ និងភូមិ មិនចាំបាច់)';
      }
      if (defaultCheckbox) {
        const savedLocation = getSavedLocation();
        defaultCheckbox.checked = Boolean(savedLocation && levels.every(level =>
          String(savedLocation[level + '_code'] || '') === String(selects[level]?.value || '')
        ) && Boolean(selects.district?.value));
      }
    };
    const applySavedLocation = (saved) => {
      if (!saved || !saved.province_code || !saved.district_code) return false;
      if (!provinceItems.some(item => item.code === String(saved.province_code))) return false;
      selects.province.value = String(saved.province_code);
      fill(selects.district, 'ជ្រើសរើសស្រុក/ខណ្ឌ', unique(rows.filter(r => r.province_code === selects.province.value),'district_code','district_kh','district_en'));
      if (!Array.from(selects.district.options).some(option => option.value === String(saved.district_code))) return false;
      selects.district.value = String(saved.district_code);
      fill(selects.commune, 'ជ្រើសរើសឃុំ/សង្កាត់', unique(rows.filter(r => r.district_code === selects.district.value),'commune_code','commune_kh','commune_en'));
      if (saved.commune_code && Array.from(selects.commune.options).some(option => option.value === String(saved.commune_code))) {
        selects.commune.value = String(saved.commune_code);
        fill(selects.village, 'ជ្រើសរើសភូមិ', unique(rows.filter(r => r.commune_code === selects.commune.value),'village_code','village_kh','village_en'));
        if (saved.village_code && Array.from(selects.village.options).some(option => option.value === String(saved.village_code))) selects.village.value = String(saved.village_code);
      }
      updateLocation();
      return true;
    };
    if (root.dataset.locationBound !== 'true') {
      selects.province?.addEventListener('change', () => {
        fill(selects.district, 'ជ្រើសរើសស្រុក/ខណ្ឌ', unique(rows.filter(r => r.province_code === selects.province.value),'district_code','district_kh','district_en'));
        selects.commune.innerHTML = '<option value="">ជ្រើសរើសឃុំ/សង្កាត់</option>'; selects.commune.disabled = true;
        selects.village.innerHTML = '<option value="">ជ្រើសរើសភូមិ</option>'; selects.village.disabled = true; updateLocation();
      });
      selects.district?.addEventListener('change', () => {
        fill(selects.commune, 'ជ្រើសរើសឃុំ/សង្កាត់', unique(rows.filter(r => r.district_code === selects.district.value),'commune_code','commune_kh','commune_en'));
        selects.village.innerHTML = '<option value="">ជ្រើសរើសភូមិ</option>'; selects.village.disabled = true; updateLocation();
      });
      selects.commune?.addEventListener('change', () => {
        fill(selects.village, 'ជ្រើសរើសភូមិ', unique(rows.filter(r => r.commune_code === selects.commune.value),'village_code','village_kh','village_en'));
        if (!selects.commune.value) { selects.village.innerHTML = '<option value="">ជ្រើសរើសភូមិ</option>'; selects.village.disabled = true; }
        updateLocation();
      });
      selects.village?.addEventListener('change', updateLocation);
      defaultCheckbox?.addEventListener('change', async () => {
        if (!defaultCheckbox.checked) {
          if (!state.session) return;
          try {
            await api('/api/me/default-location', { method: 'PATCH', body: JSON.stringify({ default_location: null }) });
            if (state.me) state.me.profile = { ...(state.me.profile || {}), default_location: null };
            toast('បានដកទីតាំងលំនាំដើមចេញ។');
          } catch (error) {
            defaultCheckbox.checked = true;
            toast(error.message || 'មិនអាចដកទីតាំងលំនាំដើមបានទេ។', 'error');
          }
          return;
        }
        if (!requireLogin()) { defaultCheckbox.checked = false; return; }
        const selected = selectedRows();
        if (!selected.district || !selected.province) {
          defaultCheckbox.checked = false;
          toast('សូមជ្រើសរើសទីតាំងយ៉ាងហោចណាស់ដល់ស្រុក/ខណ្ឌ។', 'error');
          return;
        }
        const nextDefault = {
          province_code: selects.province.value,
          district_code: selects.district.value,
          commune_code: selects.commune.value,
          village_code: selects.village.value,
          location: locationInput?.value || ''
        };
        try {
          await api('/api/me/default-location', { method: 'PATCH', body: JSON.stringify({ default_location: nextDefault }) });
          if (state.me) state.me.profile = { ...(state.me.profile || {}), default_location: nextDefault };
          defaultCheckbox.checked = true;
          toast('បានរក្សាទុកទីតាំងលំនាំដើមជោគជ័យ!');
        } catch (error) {
          defaultCheckbox.checked = false;
          toast(error.message || 'មិនអាចរក្សាទុកទីតាំងលំនាំដើមបានទេ។', 'error');
        }
      });
      root.dataset.locationBound = 'true';
    }
    if (preset?.province_code && preset?.district_code && applySavedLocation(preset)) {
      // Editing an existing post: its own province → village are pre-selected.
    } else if (!legacyLocation && !locationInput?.value) {
      if (!applySavedLocation(getSavedLocation())) updateLocation();
    } else if (!legacyLocation) {
      updateLocation();
    }
    root.dataset.locationReady = 'true';
  } catch (error) {
    if (summary) summary.textContent = error.message || 'មិនអាចផ្ទុកទីតាំងបានទេ។';
    toast(error.message || 'មិនអាចផ្ទុកទីតាំងកម្ពុជាបានទេ។', 'error');
  }
}

const POSTING_DRAFT_CONFIG = Object.freeze({
  product: { formId: 'productForm', modalId: 'productFormModal' },
  job: { formId: 'jobListingForm', modalId: 'jobFormModal' },
  property: { formId: 'propertyListingForm', modalId: 'propertyFormModal' }
});
const postingDraftTimers = new Map();

function postingDraftOwnerId() {
  return String(state.session?.user?.id || state.me?.id || 'guest');
}
function postingDraftEntityId(kind, form) {
  return kind === 'product' ? String(form?.querySelector('#editProductId')?.value || 'new') : 'new';
}
function postingDraftStorageKey(kind, form, entityIdOverride = null) {
  const entityId = entityIdOverride == null ? postingDraftEntityId(kind, form) : String(entityIdOverride || 'new');
  return '7inone:posting-draft:v1:' + encodeURIComponent(postingDraftOwnerId()) + ':' +
    kind + ':' + encodeURIComponent(entityId);
}
function postingDraftFieldEntries(form) {
  const counts = new Map();
  return Array.from(form?.elements || []).flatMap(element => {
    if (!element || element.disabled || element.type === 'file' ||
        ['button', 'submit', 'reset'].includes(element.type) ||
        element.hasAttribute?.('data-location-default') || element.type === 'hidden' ||
        !('value' in element)) return [];
    let base = '';
    if (element.dataset?.locationLevel) base = 'location-level:' + element.dataset.locationLevel;
    else if (element.dataset?.listingSpec) base = 'listing-spec:' + element.dataset.listingSpec;
    else if (element.id) base = 'id:' + element.id;
    else if (element.name) base = 'name:' + element.name;
    if (!base || base === 'id:productImage' || base === 'id:editProductId' ||
        base === 'id:productProvinceCode' || base === 'id:productDistrictCode' ||
        base === 'id:productCommuneCode' || base === 'id:productVillageCode' ||
        base === 'id:productLocation' || base === 'name:location' ||
        /name:(province_code|district_code|commune_code|village_code)$/.test(base)) return [];
    const occurrence = counts.get(base) || 0;
    counts.set(base, occurrence + 1);
    const key = base + '#' + occurrence;
    const value = element.type === 'checkbox' || element.type === 'radio'
      ? Boolean(element.checked) : String(element.value ?? '');
    return [{ key, value }];
  });
}
function readPostingDraft(kind, form) {
  try {
    const raw = localStorage.getItem(postingDraftStorageKey(kind, form));
    if (!raw) return null;
    const draft = JSON.parse(raw);
    return draft && draft.version === 1 && Array.isArray(draft.fields) ? draft : null;
  } catch (_) { return null; }
}
function postingDraftImageCount(kind) {
  if (kind === 'product') return (state.selectedProductImages || []).filter(item => item?.kind === 'new').length;
  const root = listingAlbumRoot(kind);
  return root ? (listingImageAlbums.get(root) || []).length : 0;
}
function updatePostingDraftClearButton(form, kind) {
  const button = form?.querySelector('[data-posting-draft-clear]');
  const key = form?.closest('.modal')?.dataset.postingDraftKey || postingDraftStorageKey(kind, form);
  if (button) {
    try { button.hidden = !localStorage.getItem(key); }
    catch (_) { button.hidden = true; }
  }
}
function savePostingDraftNow(form, kind) {
  if (!form || form.dataset.restoringPostingDraft === 'true') return;
  const modal = form.closest('.modal');
  const key = modal?.dataset.postingDraftKey || postingDraftStorageKey(kind, form);
  const fields = postingDraftFieldEntries(form);
  const tags = kind === 'product' ? (state.productFormTags || []).slice(0, PRODUCT_TAG_LIMIT) : [];
  const imageCount = postingDraftImageCount(kind);
  const meaningful = fields.some(item => {
    if (typeof item.value === 'boolean') return item.value;
    return String(item.value ?? '').trim() !== '' &&
      !['id:productCondition#0','id:productStock#0','name:price_period#0'].includes(item.key);
  }) || tags.length > 0 || imageCount > 0;
  try {
    if (!meaningful) localStorage.removeItem(key);
    else localStorage.setItem(key, JSON.stringify({
      version: 1, kind, entityId: postingDraftEntityId(kind, form),
      fields, tags, imageCount, savedAt: Date.now()
    }));
  } catch (error) {
    console.warn('Could not save posting draft locally:', error?.message || error);
  }
  updatePostingDraftClearButton(form, kind);
}
function schedulePostingDraftSave(form, kind) {
  if (!form || form.dataset.restoringPostingDraft === 'true') return;
  const modal = form.closest('.modal');
  const key = modal?.dataset.postingDraftKey || postingDraftStorageKey(kind, form);
  const previous = postingDraftTimers.get(key);
  if (previous) clearTimeout(previous);
  postingDraftTimers.set(key, setTimeout(() => {
    postingDraftTimers.delete(key);
    savePostingDraftNow(form, kind);
  }, 220));
}
function setPostingDraftField(form, key, value, dispatchChange = false) {
  const entries = Array.from(form?.elements || []);
  const counts = new Map();
  let match = null;
  for (const element of entries) {
    if (!element || element.disabled || element.type === 'file' ||
        ['button', 'submit', 'reset'].includes(element.type) ||
        element.hasAttribute?.('data-location-default') || element.type === 'hidden' ||
        !('value' in element)) continue;
    let base = '';
    if (element.dataset?.locationLevel) base = 'location-level:' + element.dataset.locationLevel;
    else if (element.dataset?.listingSpec) base = 'listing-spec:' + element.dataset.listingSpec;
    else if (element.id) base = 'id:' + element.id;
    else if (element.name) base = 'name:' + element.name;
    if (!base || base === 'id:productImage' || base === 'id:editProductId' ||
        base === 'id:productProvinceCode' || base === 'id:productDistrictCode' ||
        base === 'id:productCommuneCode' || base === 'id:productVillageCode' ||
        base === 'id:productLocation' || base === 'name:location' ||
        /name:(province_code|district_code|commune_code|village_code)$/.test(base)) continue;
    const occurrence = counts.get(base) || 0;
    counts.set(base, occurrence + 1);
    if (base + '#' + occurrence === key) { match = element; break; }
  }
  if (!match) return;
  if (match.type === 'checkbox' || match.type === 'radio') match.checked = Boolean(value);
  else match.value = String(value ?? '');
  if (dispatchChange) match.dispatchEvent(new Event('change', { bubbles: true }));
}
async function restorePostingDraft(form, kind, draft) {
  if (!form || !draft) return false;
  const values = new Map(draft.fields.map(item => [item.key, item.value]));
  form.dataset.restoringPostingDraft = 'true';
  try {
    const categoryId = kind === 'product' ? 'productCategory' : kind === 'job' ? 'jobCategory' : 'propertyCategory';
    setPostingDraftField(form, 'id:' + categoryId + '#0', values.get('id:' + categoryId + '#0') || '', true);
    if (kind === 'product') {
      setPostingDraftField(form, 'id:productSubcategory#0', values.get('id:productSubcategory#0') || '', true);
      setPostingDraftField(form, 'id:productDetailType#0', values.get('id:productDetailType#0') || '', true);
    }
    for (const item of draft.fields) {
      if (item.key.startsWith('location-level:') || item.key.startsWith('listing-spec:')) continue;
      if (item.key === 'id:' + categoryId + '#0' ||
          (kind === 'product' && ['id:productSubcategory#0','id:productDetailType#0'].includes(item.key))) continue;
      setPostingDraftField(form, item.key, item.value);
    }
    for (const item of draft.fields) {
      if (item.key.startsWith('listing-spec:')) setPostingDraftField(form, item.key, item.value);
    }
    for (const level of ['province','district','commune','village']) {
      const select = form.querySelector('[data-location-level="' + level + '"]');
      const savedValue = values.get('location-level:' + level + '#0');
      if (select && savedValue) {
        select.value = String(savedValue);
        select.dispatchEvent(new Event('change', { bubbles: true }));
      }
    }
    if (kind === 'product') {
      state.productFormTags = Array.isArray(draft.tags) ? draft.tags.slice(0, PRODUCT_TAG_LIMIT) : [];
      renderProductTagPicker();
      renderProductImageAlbum();
      updateShortDescriptionCounter();
      updateProductYoutubePreview();
    }
  } finally {
    form.dataset.restoringPostingDraft = 'false';
  }
  return true;
}
function clearPostingDraft(kind, form) {
  const target = form || $(POSTING_DRAFT_CONFIG[kind]?.formId);
  if (!target) return;
  const key = target.closest('.modal')?.dataset.postingDraftKey || postingDraftStorageKey(kind, target);
  const timer = postingDraftTimers.get(key);
  if (timer) clearTimeout(timer);
  postingDraftTimers.delete(key);
  try { localStorage.removeItem(key); } catch (_) {}
  updatePostingDraftClearButton(target, kind);
}
function bindPostingDraftPersistence() {
  Object.entries(POSTING_DRAFT_CONFIG).forEach(([kind, config]) => {
    const form = $(config.formId);
    if (!form || form.dataset.postingDraftBound === 'true') return;
    form.dataset.postingDraftBound = 'true';
    form.addEventListener('input', () => schedulePostingDraftSave(form, kind));
    form.addEventListener('change', () => schedulePostingDraftSave(form, kind));
    const footer = form.querySelector('.flex.justify-end');
    if (footer && !footer.querySelector('[data-posting-draft-clear]')) {
      const clear = document.createElement('button');
      clear.type = 'button';
      clear.className = 'posting-draft-clear';
      clear.dataset.postingDraftClear = kind;
      clear.textContent = 'លុបសេចក្តីព្រាង';
      clear.hidden = true;
      footer.insertBefore(clear, footer.firstChild);
    }
  });
  if (!document.documentElement.dataset.postingDraftActionsBound) {
    document.documentElement.dataset.postingDraftActionsBound = 'true';
    document.addEventListener('click', async event => {
      const button = event.target.closest('[data-posting-draft-clear]');
      if (!button) return;
      event.preventDefault();
      const kind = button.dataset.postingDraftClear;
      const config = POSTING_DRAFT_CONFIG[kind];
      const form = config ? $(config.formId) : null;
      const modal = config ? $(config.modalId) : null;
      if (!form || !modal) return;
      const confirmed = await appDialog({
        mode: 'confirm',
        title: 'លុបសេចក្តីព្រាង',
        message: 'តើអ្នកប្រាកដថាចង់លុបសេចក្តីព្រាងនេះមែនទេ?',
        confirmLabel: 'លុបសេចក្តីព្រាង',
        danger: true
      });
      if (!confirmed) return;
      clearPostingDraft(kind, form);
      if (kind === 'product') {
        revokeProductImagePreviews();
        state.selectedProductImages = [];
        state.productFormTags = [];
      } else revokeListingAlbum(kind);
      form.reset();
      modal.dataset.postingDraftKey = '';
      closeModal(config.modalId);
      toast('បានលុបសេចក្តីព្រាង។');
    });
    const flushAll = () => Object.entries(POSTING_DRAFT_CONFIG).forEach(([kind, config]) => {
      const form = $(config.formId);
      if (form && form.closest('.modal')?.dataset.postingDraftKey) savePostingDraftNow(form, kind);
    });
    window.addEventListener('pagehide', flushAll);
    document.addEventListener('visibilitychange', () => {
      if (document.visibilityState === 'hidden') flushAll();
    });
  }
}
function showPostingDraftRestoreNotice(draft, kind) {
  toast('បានស្ដារសេចក្តីព្រាងដែលបានរក្សាទុក។');
  if (Number(draft.imageCount || 0) > postingDraftImageCount(kind)) {
    toast('រូបភាពដែលបានជ្រើសរើសមុន មិនអាចស្ដារឡើងវិញបានទេ។ សូមជ្រើសរើសម្ដងទៀត។', 'warning');
  }
}

function openListingTypeChooser() { openModal('listingTypeModal'); }
async function openJobListingForm() {
  const form = $('jobListingForm'), modal = $('jobFormModal');
  const key = postingDraftStorageKey('job', form);
  if (modal.dataset.postingDraftKey === key) { openModal('jobFormModal'); return; }
  if (modal.dataset.postingDraftKey && modal.dataset.postingDraftKey !== key) revokeListingAlbum('job');
  modal.dataset.postingDraftKey = key;
  form.reset();
  fillTaxonomySelect($('jobCategory'), $('jobSubcategory'), $('jobDetailType'), LISTING_TAXONOMY.jobs);
  $('jobSpecificationFields').innerHTML = '';
  await initCambodiaLocationPicker(form.querySelector('[data-location-picker]'));
  const draft = readPostingDraft('job', form);
  if (draft) {
    await restorePostingDraft(form, 'job', draft);
    showPostingDraftRestoreNotice(draft, 'job');
  }
  updatePostingDraftClearButton(form, 'job');
  openModal('jobFormModal');
}
async function openPropertyListingForm() {
  const form = $('propertyListingForm'), modal = $('propertyFormModal');
  const key = postingDraftStorageKey('property', form);
  if (modal.dataset.postingDraftKey === key) { openModal('propertyFormModal'); return; }
  if (modal.dataset.postingDraftKey && modal.dataset.postingDraftKey !== key) revokeListingAlbum('property');
  modal.dataset.postingDraftKey = key;
  form.reset();
  fillTaxonomySelect($('propertyCategory'), $('propertySubcategory'), $('propertyDetailType'), LISTING_TAXONOMY.properties);
  $('propertySpecificationFields').innerHTML = '';
  await initCambodiaLocationPicker(form.querySelector('[data-location-picker]'));
  const draft = readPostingDraft('property', form);
  if (draft) {
    await restorePostingDraft(form, 'property', draft);
    showPostingDraftRestoreNotice(draft, 'property');
  }
  updatePostingDraftClearButton(form, 'property');
  openModal('propertyFormModal');
}
function collectListingSpecs(form, extraFields) {
  const specs = {};
  for (const input of form.querySelectorAll('[data-listing-spec]')) {
    const value = String(input.value || '').trim();
    if (value) specs[input.dataset.listingSpec] = value;
  }
  return specs;
}
async function submitNewListing(form, endpoint, kind) {
  const submit = form.querySelector('button[type="submit"]');
  if (submit?.disabled) return;
  const original = submit?.textContent || '';
  const data = new FormData(form);
  const albumRoot = listingAlbumRoot(kind);
  const albumItems = albumRoot ? (listingImageAlbums.get(albumRoot) || []) : [];
  if (albumItems.length > 10) { toast('អាចដាក់រូបភាពបានអតិបរមា ១០ រូប។', 'error'); return; }
  albumItems.slice(0, listingAlbumMax(albumRoot)).forEach(item => data.append('images', item.file));
  if (!String(data.get('location') || '').trim() || !String(data.get('district_code') || '').trim()) {
    toast('សូមជ្រើសរើសទីតាំងយ៉ាងហោចណាស់ដល់ស្រុក/ខណ្ឌ។', 'error');
    return;
  }
  const skills = String(data.get('skills_text') || '').split(',').map(v => v.trim()).filter(Boolean);
  const benefits = String(data.get('benefits_text') || '').split(',').map(v => v.trim()).filter(Boolean);
  data.delete('skills_text'); data.delete('benefits_text');
  const listingSpecifications = collectListingSpecs(form);
  const mapUrl = String(data.get('google_map_url') || '').trim();
  if (mapUrl) listingSpecifications.google_map_url = mapUrl;
  else delete listingSpecifications.google_map_url;
  data.delete('google_map_url');
  // Contact: phone and Telegram username (kept in specifications, shown on the detail page).
  const phone = String(data.get('contact_phone') || '').trim();
  const telegram = String(data.get('contact_telegram') || '').trim().replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@/, '');
  data.delete('contact_phone'); data.delete('contact_telegram');
  if (kind === 'job') {
    const salaryMin = String(data.get('salary_min') || '').trim(), salaryMax = String(data.get('salary_max') || '').trim();
    if (salaryMin !== '' && salaryMax !== '' && Number(salaryMax) < Number(salaryMin)) {
      toast('ប្រាក់ខែអតិបរមា ត្រូវតែធំជាង ឬស្មើប្រាក់ខែអប្បបរមា។', 'error');
      form.querySelector('[name="salary_max"]')?.focus();
      return;
    }
  }
  if (phone && !/^[+\d][\d\s\-().]{5,30}$/.test(phone)) { toast('លេខទូរស័ព្ទមិនត្រឹមត្រូវទេ។', 'error'); return; }
  if (telegram && !/^[A-Za-z0-9_]{5,32}$/.test(telegram)) { toast('Telegram username មិនត្រឹមត្រូវទេ។', 'error'); return; }
  if (phone) listingSpecifications.contact_phone = phone; else delete listingSpecifications.contact_phone;
  if (telegram) listingSpecifications.contact_telegram = telegram; else delete listingSpecifications.contact_telegram;
  data.set('specifications', JSON.stringify(listingSpecifications));
  if (kind === 'job') {
    data.set('skills', JSON.stringify(skills));
    data.set('benefits', JSON.stringify(benefits));
  }
  if (kind === 'property' && ['properties_wanted','agent_services','others_properties'].includes(String(data.get('category')))) {
    if (!data.get('price')) data.set('price', '');
  }
  if (submit) { submit.disabled = true; submit.textContent = 'កំពុងបង្ហោះ...'; }
  try {
    if (albumItems.length) {
      if (submit) submit.textContent = 'កំពុងបង្ហោះរូបភាព ' + albumItems.length + ' រូប · 0%';
    }
    const result = albumItems.length
      ? await apiUploadWithProgress(endpoint, data, percent => {
          if (submit) submit.textContent = percent >= 100
            ? 'កំពុងបង្ហោះ...'
            : 'កំពុងបង្ហោះរូបភាព ' + albumItems.length + ' រូប · ' + percent + '%';
        })
      : await api(endpoint, { method: 'POST', body: data });
    revokeListingAlbum(kind);
    clearPostingDraft(kind, form);
    form.reset();
    $(kind === 'job' ? 'jobSpecificationFields' : 'propertySpecificationFields').innerHTML = '';
    const successModalId = kind === 'job' ? 'jobFormModal' : 'propertyFormModal';
    $(successModalId).dataset.postingDraftKey = '';
    closeModal(successModalId);
    state.activeListingType = kind === 'job' ? 'job' : 'real_estate';
    state.productsCacheByKey?.clear();
    state.activeCategory = 'all'; state.activeSubcategory = 'all';
    updateMarketplaceCategoryHeading();
    document.querySelectorAll('[data-listing-type]').forEach((button) => button.classList.toggle('active', button.dataset.listingType === state.activeListingType));
    document.querySelectorAll('[data-property-type]').forEach((button) => button.classList.toggle('active', button.dataset.propertyType === 'all'));
    await loadProducts({ force: true });
    await Promise.all([loadHomeJobs(), loadHomeProperties()]);
    toast(kind === 'job' ? 'បានបង្ហោះប្រកាសការងារជោគជ័យ!' : 'បានបង្ហោះអចលនទ្រព្យជោគជ័យ!');
  } catch (error) {
    toast(error.message || 'មិនអាចបង្ហោះប្រកាសបានទេ។', 'error');
  } finally {
    if (submit) { submit.disabled = false; submit.textContent = original; }
  }
}

async function renderProductForm(product = null) {
  if (!isSellerAccount()) { openSellerModal(); return; }
  const form = $('productForm'), modal = $('productFormModal');
  const draftKey = postingDraftStorageKey('product', form, product?.id || 'new');
  if (modal.dataset.postingDraftKey === draftKey) { openModal('productFormModal'); return; }
  modal.dataset.postingDraftKey = draftKey;
  revokeProductImagePreviews();
  state.selectedProductImages = [];
  $('productForm').reset();
  $('productLocation').value = '';
  ['Province','District','Commune','Village'].forEach(level => { const field = $('product' + level + 'Code'); if (field) field.value = ''; });
  $('productSubcategory').innerHTML = '<option value="">ជ្រើសរើសផ្នែករង</option>';
  $('productDetailType').innerHTML = '<option value="">ជ្រើសរើសប្រភេទលម្អិត</option>';
  $('productSpecificationFields').innerHTML = '';
  $('editProductId').value = product?.id || '';
  if ($('productOriginalPrice')) $('productOriginalPrice').value = '';
  $('productFormTitle').textContent = product ? 'កែប្រែព័ត៌មានទំនិញ' : 'បន្ថែមទំនិញថ្មី';
  $('productImageThumb').innerHTML = ic('image', 21);
  if (product) {
    $('productTitle').value = product.title;
    $('productPrice').value = product.price;
    if ($('productOriginalPrice')) $('productOriginalPrice').value = product.original_price ?? '';
    $('productCategory').value = product.category;
    $('productLocation').value = normalizeKhLocation(product.location);
    $('productCondition').value = product.condition || 'ប្រើរួចស្អាត';
    if ($('productStock')) $('productStock').value = isInStock(product.stock) ? '1' : '0';
    if ($('productStockQuantity')) $('productStockQuantity').value = stockQuantityOf(product) ?? '';
    state.productFormTags = productTagsOf(product).slice(0, PRODUCT_TAG_LIMIT);
    $('productYoutubeVideoUrl').value = product.youtube_video_url || '';
    const mapField = $('productForm').elements.google_map_url;
    if (mapField) mapField.value = product.specifications?.google_map_url || '';
    const desc = productDescriptionParts(product);
    $('productShortDesc').value = desc.short;
    $('productDescription').value = desc.full;
    state.selectedProductImages = (product.product_images || []).filter((item) => item.image_url)
      .slice().sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0))
      .map((item) => ({ kind: 'existing', id: item.id, image_url: item.image_url }));
  }
  if (!product) state.productFormTags = [];
  renderProductTagPicker();
  renderProductTaxonomy($('productCategory').value);
  if (product) {
    // Restore the saved sub-category and type when editing.
    const sub = product.subcategory || product.listing_details?.subcategory || inferMarketplaceSubcategory(product);
    if (sub) { if (![...$('productSubcategory').options].some(o => o.value === sub)) $('productSubcategory').insertAdjacentHTML('beforeend', '<option value="' + esc(sub) + '">' + esc(sub) + '</option>'); $('productSubcategory').value = sub; }
    renderProductTypeOptions($('productCategory').value, productTypeOf(product, sub));
    // Put the saved specs back, so saving the edit does not wipe them.
    const savedSpecs = normalizedProductSpecs(product);
    $('productSpecificationFields').querySelectorAll('[data-listing-spec]').forEach(input => {
      const value = savedSpecs[input.dataset.listingSpec];
      if (value != null && typeof value !== 'object') input.value = String(value);
    });
  }
  await initCambodiaLocationPicker(form.querySelector('[data-location-picker]'), product?.location || '');
  const draft = readPostingDraft('product', form);
  if (draft) {
    await restorePostingDraft(form, 'product', draft);
    showPostingDraftRestoreNotice(draft, 'product');
  } else {
    renderProductImageAlbum();
    updateShortDescriptionCounter();
    updateProductYoutubePreview();
  }
  updatePostingDraftClearButton(form, 'product');
  openModal('productFormModal');
}

function shortDescriptionLineMaxWidth() {
  const cards = Array.from(document.querySelectorAll('.cd'));
  const card = cards.find((item) => item.getClientRects().length);
  if (card) {
    const body = card.querySelector('.cb');
    const description = card.querySelector('.cd-description');
    if (description?.clientWidth) return description.clientWidth;
    if (body?.clientWidth) {
      const style = getComputedStyle(body);
      return Math.max(80, body.clientWidth - parseFloat(style.paddingLeft || 0) - parseFloat(style.paddingRight || 0));
    }
  }
  // Fallback to the minimum desktop product-card width minus its content padding.
  return 150;
}

function shortDescriptionGraphemes(value) {
  if (typeof Intl !== 'undefined' && Intl.Segmenter) {
    return Array.from(new Intl.Segmenter('km', { granularity: 'grapheme' }).segment(value), (part) => part.segment);
  }
  return Array.from(value);
}

function fitShortDescriptionLines(value, maxWidth) {
  const field = $('productShortDesc');
  const style = field ? getComputedStyle(field) : null;
  const canvas = document.createElement('canvas');
  const context = canvas.getContext('2d');
  const cardDescription = document.querySelector('.cd .cd-description');
  const cardStyle = cardDescription ? getComputedStyle(cardDescription) : null;
  context.font = cardStyle?.font || '11px "Kantumruy Pro", "Noto Sans Khmer", sans-serif';
  const lines = String(value || '').replace(/\r/g, '').split('\n').slice(0, 3);
  return lines.map((line) => {
    const parts = shortDescriptionGraphemes(line);
    let result = '';
    for (const part of parts) {
      if (context.measureText(result + part).width > maxWidth) break;
      result += part;
    }
    return result;
  }).join('\n');
}

function updateShortDescriptionCounter() {
  const field = $('productShortDesc');
  const counter = $('productShortDescCount');
  if (!field || !counter) return;
  const previous = field.value;
  const caret = field.selectionStart ?? previous.length;
  const fitted = fitShortDescriptionLines(previous, shortDescriptionLineMaxWidth());
  if (fitted !== previous) {
    field.value = fitted;
    const nextCaret = Math.min(caret, fitted.length);
    field.setSelectionRange(nextCaret, nextCaret);
  }
  const lines = field.value.split('\n');
  const graphemeCounts = lines.map((line) => shortDescriptionGraphemes(line).length);
  counter.textContent = `៣ បន្ទាត់ · ${graphemeCounts.map((count, index) => `បន្ទាត់ ${index + 1}: ${count}`).join(' / ')} · កំណត់តាមទំហំកាត`;
}

async function renderSeller() {
  const v = state.me?.vendor;
  if (!v || v.status === 'blocked') {
    $('sellerGate').classList.remove('hidden');
    $('sellerDashboardContent').classList.add('hidden');
    return;
  }
  $('sellerGate').classList.add('hidden');
  $('sellerDashboardContent').classList.remove('hidden');
  $('sellerVerificationNotice').classList.toggle('hidden', isVerifiedSeller());
  $('sellerVerificationNotice').classList.toggle('flex', !isVerifiedSeller());

  try {
    const [stats, productsRes, offers, ordersRes, postsRes] = await Promise.all([
      api('/api/vendor/overview'),
      api('/api/vendor/products'),
      loadOffers(),
      api('/api/vendor/orders'),
      api('/api/my-posts').catch(() => ({ data: [] }))
    ]);
    state.sellerPosts = (postsRes?.data || []).filter(p => p.type === 'job' || SELLER_PROPERTY_TYPES.includes(p.type));
    const kpi = stats?.data || {};
    const count = value => Number.isFinite(Number(value)) ? Number(value).toLocaleString('en-US') : '0';
    const ownProducts = productsRes.data || [];
    $('kpiListings').textContent = count(kpi.activeListings ?? ownProducts.filter(p => p.status === 'active').length);
    $('kpiViews').textContent = count(kpi.totalViews ?? ownProducts.reduce((sum, p) => sum + Number(p.view_count || 0), 0));
    $('kpiRating').textContent = kpi.averageRating ? Number(kpi.averageRating).toFixed(1) : '—';
    $('kpiSales').textContent = count(kpi.completedSales);
    if ($('kpiFollowers')) $('kpiFollowers').textContent = count(kpi.followers);
    state.sellerShopStatsText = [count(kpi.activeListings ?? ownProducts.filter(p => p.status === 'active').length) + ' កំពុងលក់', count(kpi.totalViews ?? ownProducts.reduce((sum, p) => sum + Number(p.view_count || 0), 0)) + ' អ្នកមើល', count(kpi.followers) + ' អ្នកតាមដាន'].join(' · ');

    state.sellerProductCache = productsRes.data || [];
    $('sellerProductsCount').textContent = String(state.sellerProductCache.length);
    const received = (offers || []).filter((o) => o.vendor_id === v.id);
    const sellerOrders = ordersRes.data || [];
    $('sellerOffersCount').textContent = String(received.length);
    $('sellerOrdersCount').textContent = String(sellerOrders.length);

    renderSellerInventorySummary();
    renderSellerProductList();
    applySellerInventoryView();
    document.querySelectorAll('#view-seller [data-admin-only]').forEach(n => { n.hidden = !isAdmin(); });
    renderSellerShopProfile(productsRes.vendor || v);
    renderSellerHead(productsRes.vendor || v);
    renderSellerOverview(sellerOrders, received);
    renderSellerPosts();
    document.querySelectorAll('[data-sd-mirror]').forEach(node => { node.textContent = $(node.dataset.sdMirror)?.textContent || node.textContent; });
    switchSellerTab(state.sellerActiveTab || 'overview');

    const offerStatus = { pending: 'រង់ចាំឆ្លើយ', accepted: 'បានទទួលយក', rejected: 'បានបដិសេធ' };
    $('sellerOffers').innerHTML = received.map((o) => `
      <article class="sd-row sd-trx">
        <div class="sd-row-main"><b>${esc(o.products?.title || 'ទំនិញ')}</b><small>${esc(o.buyer_name || 'អ្នកទិញ')}${o.buyer_phone ? ' · ' + esc(o.buyer_phone) : ''}</small>${o.message ? `<small class="sd-quote">“${esc(o.message)}”</small>` : ''}</div>
        <div class="sd-row-side"><b class="sd-price">${money(o.offer_price)}</b><small class="sd-status is-${esc(o.status || 'pending')}">${esc(offerStatus[o.status] || o.status || '')}</small></div>
        ${o.status === 'pending' ? `<div class="sd-row-actions"><button type="button" data-offer-action="rejected" data-id="${esc(o.id)}" class="sd-act is-danger">បដិសេធ</button><button type="button" data-offer-action="accepted" data-id="${esc(o.id)}" class="sd-act is-main">ទទួលយក</button></div>` : ''}
      </article>`).join('') || sellerEmptyState('tag', 'មិនទាន់មានសំណើតថ្លៃទេ', 'ពេលអ្នកទិញស្នើតថ្លៃ វានឹងបង្ហាញនៅទីនេះ');

    state.sellerOrderRows = sellerOrders;
    renderSellerOrders();
  } catch (e) {
    toast('មិនអាចផ្ទុក Dashboard៖ ' + e.message, 'error');
  }
}


async function renderAdminGalleryCandidates() {
  const target = $('adminGalleryCandidates');
  if (!target || !isAdmin()) return;
  try {
    const result = await api('/api/admin/product-gallery-candidates?status=pending');
    const items = result.data || [];
    if (!items.length) {
      target.innerHTML = '<p class="text-[10px] text-slate-400">មិនមានរូបភាពរង់ចាំអនុម័តទេ។</p>';
      return;
    }
    target.innerHTML = items.map(item => {
      const evidence = item.match_evidence || {};
      const matches = (evidence.matched_model_tokens || []).join(', ');
      const sourceDomain = evidence.source_domain || (() => { try { return new URL(item.source_url).hostname.replace(/^www\./, ''); } catch { return '—'; } })();
      const codeVerified = evidence.verification_level === 'code_verified';
      const verificationLabel = codeVerified ? 'Model + Code/SKU មានភស្តុតាង' : 'Model match ប៉ុណ្ណោះ · ត្រូវពិនិត្យបន្ថែម';
      const verificationClass = codeVerified ? 'theme-accent-text theme-surface-soft-bg' : 'text-amber-700 bg-amber-50';
      return '<article class="rounded-xl border border-slate-200 bg-white p-3">' +
        '<div class="grid grid-cols-[88px_minmax(0,1fr)] gap-3">' +
          '<a href="' + esc(item.image_url) + '" target="_blank" rel="noopener noreferrer"><img src="' + esc(item.image_url) + '" alt="" loading="lazy" class="h-24 w-full rounded-lg object-contain bg-slate-50"></a>' +
          '<div class="min-w-0"><b class="block text-[11px]">' + esc(item.products?.title || item.source_title || 'ផលិតផល') + '</b>' +
            '<p class="mt-1 text-[10px] text-slate-500">Website: ' + esc(sourceDomain) + ' · Match score: ' + Number(item.match_score || 0) + '/100</p>' +
            '<p class="mt-1 text-[10px] text-slate-500">Model ដែលត្រូវគ្នា: ' + esc(matches || '—') + '</p>' +
            '<p class="mt-1 text-[10px] text-slate-500">Product Code/SKU: ' + esc(evidence.exact_product_code ? 'ត្រូវគ្នា' : (evidence.matched_skus || []).length ? 'SKU ត្រូវគ្នា' : 'មិនទាន់ផ្ទៀងផ្ទាត់') + '</p>' +
            '<span class="mt-1 inline-block rounded-full px-2 py-1 text-[9px] font-bold ' + verificationClass + '">' + verificationLabel + '</span>' +
            '<a class="mt-1 inline-block text-[10px] font-semibold text-violet-700 underline" href="' + esc(item.source_url) + '" target="_blank" rel="noopener noreferrer">មើល Website ប្រភព</a>' +
          '</div></div>' +
        '<p class="mt-2 text-[10px] text-slate-500">' + esc(evidence.review_note || 'អ្នកគ្រប់គ្រងត្រូវពិនិត្យរូបភាព និងម៉ូដែលជាក់ស្តែង មុនអនុម័ត។') + '</p>' +
        '<div class="mt-3 flex gap-2"><button type="button" class="rounded-full theme-accent-strong-bg px-3 py-1.5 text-[10px] font-bold text-white" data-gallery-approve="' + esc(item.id) + '">អនុម័ត និងបង្ហោះ Telegram</button>' +
        '<button type="button" class="rounded-full border border-slate-200 px-3 py-1.5 text-[10px] font-bold" data-gallery-reject="' + esc(item.id) + '">បដិសេធ</button></div></article>';
    }).join('');
  } catch (error) {
    target.innerHTML = '<p class="text-[10px] text-rose-500">' + esc(error.message || 'មិនអាចផ្ទុករូបភាពរង់ចាំអនុម័តបានទេ។') + '</p>';
  }
}

async function searchAdminGalleryProducts() {
  const target = $('adminGalleryProductResults');
  const term = String($('adminGalleryProductSearch')?.value || '').trim();
  if (!target) return;
  if (term.length < 2) {
    target.innerHTML = '<p class="text-[10px] text-rose-500">សូមបញ្ចូលឈ្មោះផលិតផលយ៉ាងតិច ២ តួអក្សរ។</p>';
    return;
  }
  target.innerHTML = '<p class="text-[10px] text-slate-400">កំពុងស្វែងរក...</p>';
  try {
    const result = await api('/api/admin/gallery-products?q=' + encodeURIComponent(term));
    const items = result.data || [];
    target.innerHTML = items.length ? items.map(item =>
      '<article class="flex flex-wrap items-center justify-between gap-2 rounded-lg bg-slate-50 p-3">' +
        '<div class="min-w-0"><b class="block truncate text-[11px]">' + esc(item.title) + '</b><small class="text-[10px] text-slate-500">' + esc(item.category || '—') + ' · រូបបច្ចុប្បន្ន ' + Number(item.image_count || 0) + '/10</small></div>' +
        '<button type="button" class="rounded-full bg-violet-700 px-3 py-1.5 text-[10px] font-bold text-white" data-gallery-search-product="' + esc(item.id) + '" ' + (Number(item.image_count) >= 10 ? 'disabled' : '') + '>ស្វែងរករូបបន្ថែម</button>' +
      '</article>').join('') : '<p class="text-[10px] text-slate-400">រកមិនឃើញផលិតផលទេ។</p>';
  } catch (error) {
    target.innerHTML = '<p class="text-[10px] text-rose-500">' + esc(error.message || 'មិនអាចស្វែងរកផលិតផលបានទេ។') + '</p>';
  }
}

function auroraProductExpiry(product) {
  const source = product?.renewed_at || product?.created_at;
  const baseTime = Date.parse(source || '');
  if (!Number.isFinite(baseTime)) return { label: 'មិនមានទិន្នន័យថ្ងៃចុះផ្សាយ', date: '—', daysLeft: null, canRenew: false };
  const expiresAt = baseTime + 7 * 24 * 60 * 60 * 1000;
  const daysLeft = Math.ceil((expiresAt - Date.now()) / (24 * 60 * 60 * 1000));
  const date = new Intl.DateTimeFormat('km-KH', { dateStyle: 'medium', timeZone: 'Asia/Phnom_Penh' }).format(new Date(expiresAt));
  const label = daysLeft < 0 ? 'ផុតកំណត់' : daysLeft === 0 ? 'ផុតកំណត់ថ្ងៃនេះ' : 'នៅសល់ ' + daysLeft + ' ថ្ងៃ';
  return { label, date, daysLeft, canRenew: product?.status === 'active' && Date.now() - baseTime <= 14 * 24 * 60 * 60 * 1000 };
}

let adminAuroraTab = 'published';
const adminAuroraPages = { published: 1, pending: 1 };

async function renderAdminSupplierProducts() {
  const target = $('adminSupplierProductsList');
  if (!target || !isAdmin()) return;
  target.innerHTML = '<p class="py-6 text-center text-xs text-slate-400">កំពុងផ្ទុកផលិតផល AURORA...</p>';
  try {
    const result = await api('/api/admin/supplier-products');
    state.adminSupplierProducts = result.data || [];
    void renderAdminGalleryCandidates();
    const term = String($('adminSupplierSearch')?.value || '').trim().toLowerCase();
    const allAurora = state.adminSupplierProducts.filter(p =>
      String(p.vendors?.store_name || '').trim().toLowerCase() === 'aurora computer'
    );
    const published = allAurora.filter(p => p.status === 'active');
    const pending = allAurora.filter(p => p.status === 'pending');
    const source = adminAuroraTab === 'published' ? published : pending;
    const filtered = source.filter(p => !term || [p.title,p.category,p.supplier_source?.supplier_name,p.supplier_source?.supplier_product_code].join(' ').toLowerCase().includes(term));
    const pageSize = 10;
    const pageCount = Math.max(1, Math.ceil(filtered.length / pageSize));
    adminAuroraPages[adminAuroraTab] = Math.min(Math.max(1, adminAuroraPages[adminAuroraTab] || 1), pageCount);
    const page = adminAuroraPages[adminAuroraTab];
    const pageItems = filtered.slice((page - 1) * pageSize, page * pageSize);
    const labels={active:'បានផុស',pending:'រង់ចាំអ្នកគ្រប់គ្រង',rejected:'បដិសេធ',archived:'បានលាក់',sold:'លក់រួច'};
    const selectedIds = new Set();
    target.innerHTML =
      '<div class="admin-aurora-list-toolbar"><span>បង្ហាញ '+(filtered.length ? ((page-1)*pageSize+1)+'–'+Math.min(page*pageSize,filtered.length) : '0')+' ក្នុង '+filtered.length+' ផលិតផល</span>'+
      (adminAuroraTab === 'pending' ? '<div class="admin-aurora-bulk-tools"><label><input type="checkbox" data-aurora-select-page> ជ្រើសរើសទាំង ១០</label><button type="button" class="admin-aurora-publish-link" data-aurora-publish-selected><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 16V4m0 0L7 9m5-5 5 5M5 14v5h14v-5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg> ផុសផលិតផលដែលបានជ្រើស</button></div>' : '')+
      '</div>'+
      (pageItems.length ? '<div class="admin-aurora-list">'+pageItems.map(p=>{
        const image=productImage(p);
        return '<article class="admin-aurora-row" data-admin-aurora-edit="'+esc(p.id)+'" tabindex="0" role="button">'+
          (adminAuroraTab === 'pending' ? '<label class="admin-aurora-select" aria-label="ជ្រើសរើស '+esc(p.title||'ផលិតផល')+'"><input type="checkbox" data-aurora-product-select="'+esc(p.id)+'"></label>' : '')+
          '<div class="admin-aurora-thumb">'+(image?'<img src="'+esc(image)+'" alt="">':ic('image',24))+'</div>'+
          '<div class="admin-aurora-info"><strong>'+esc(p.title||'')+'</strong><span>'+esc(p.category==='computers'?'Computer':p.category||'Computer')+' · '+esc(p.listing_details?.detail_type||'Laptop')+' · '+esc(p.supplier_source?.supplier_product_code||'គ្មាន Product Code')+'</span></div>'+
          '<div class="admin-aurora-meta"><strong>'+money(p.price)+'</strong><span>'+(Number(p.stock)>0?'មានលក់':'អស់ស្តុក')+'</span><small class="admin-aurora-status is-'+esc(p.status||'pending')+'">'+esc(labels[p.status]||p.status||'—')+'</small>'+(p.status==='active'?'<small>ផុតកំណត់៖ '+esc(auroraProductExpiry(p).date)+' · '+esc(auroraProductExpiry(p).label)+'</small>':'')+'</div>'+
          '<div class="admin-aurora-actions"><button type="button" class="admin-aurora-edit" data-admin-aurora-edit="'+esc(p.id)+'">'+ic('pencil',14)+' កែប្រែ</button><button type="button" class="admin-aurora-delete" data-admin-aurora-delete="'+esc(p.id)+'" aria-label="លុបផលិតផល">'+ic('trash-2',14)+' លុប</button></div></article>';
      }).join('')+'</div>' : '<div class="admin-aurora-empty">'+(adminAuroraTab==='published'?'មិនទាន់មានផលិតផលដែលបានផុសទេ។':'មិនមានផលិតផលរង់ចាំអ្នកគ្រប់គ្រងពិនិត្យទេ។')+'</div>')+
      (pageCount>1 ? '<nav class="admin-aurora-pagination" aria-label="ទំព័រផលិតផល"><span>ទំព័រ '+page+' / '+pageCount+'</span><div><button type="button" data-aurora-page="'+(page-1)+'" '+(page<=1?'disabled':'')+'>Previous</button><button type="button" data-aurora-page="'+(page+1)+'" '+(page>=pageCount?'disabled':'')+'>Next</button></div></nav>' : '');
    const count=$('adminAuroraPendingCount'); if(count) count.textContent=String(pending.length);
    document.querySelectorAll('[data-aurora-tab]').forEach(button=>button.classList.toggle('is-active',button.dataset.auroraTab===adminAuroraTab));
  } catch(error) {
    target.innerHTML='<p class="py-6 text-center text-xs text-rose-500">មិនអាចផ្ទុកផលិតផល AURORA បានទេ។</p>';
    toast(error.message||'មិនអាចផ្ទុកផលិតផលបានទេ។','error');
  }
}

function closeAdminAuroraProductEditor() {
  const modal=$('adminAuroraProductEditModal');
  if(modal)modal.remove();
  syncBodyScrollLock();
}

function openAdminAuroraProductEditor(productId) {
  if(!isAdmin())return;
  const p=(state.adminSupplierProducts||[]).find(item=>String(item.id)===String(productId));
  if(!p)return toast('រកមិនឃើញផលិតផលនេះទេ។','error');
  closeAdminAuroraProductEditor();
  const source=p.supplier_source||{},details=p.listing_details||{},specs=details.specifications||{};
  const images=(p.product_images||[]).filter(item=>item.image_url),variants=p.product_variants||[];
  const modal=document.createElement('div');
  modal.id='adminAuroraProductEditModal';modal.className='admin-aurora-modal admin-aurora-drawer-overlay';
  modal.setAttribute('role','dialog');modal.setAttribute('aria-modal','true');
  const statusOptions=['active','pending','rejected','archived','sold'].map(v=>'<option value="'+v+'" '+(p.status===v?'selected':'')+'>'+({active:'បង្ហាញលើហាង',pending:'រង់ចាំ',rejected:'បដិសេធ',archived:'លាក់ផលិតផល',sold:'លក់រួច'}[v])+'</option>').join('');
  const categoryOptions=[['computers','Computer'],['computer_accessories','Computer Accessories'],['mobile','Mobile'],['mobile_accessories','Mobile Accessories'],['audio','Audio'],['networking','Networking'],['storage','Storage'],['components','Components']].map(([value,label])=>'<option value="'+value+'" '+((p.category||'computers')===value?'selected':'')+'>'+label+'</option>').join('');
  const variantRows=variants.map(v=>{
    const vs=v.supplier_source||{};
    return '<div class="admin-aurora-variant" data-variant-id="'+esc(v.id)+'">'+
      '<label>ជម្រើស<input class="field" data-variant-field="option_value" value="'+esc(v.option_value||'')+'"></label>'+
      '<label>តម្លៃលក់ ($)<input class="field" data-variant-field="price" type="number" min="0" step="0.01" value="'+Number(v.price||0)+'"></label>'+
      '<label>ស្តុក'+stockSelectMarkup('class="field" data-variant-field="stock"',v.stock)+'</label>'+
      '<label>ចំនួនស្តុក'+stockQuantityInputMarkup('class="field" data-variant-field="stock_quantity"',v.stock_quantity)+'</label>'+
      '<label>ថ្លៃអ្នកផ្គត់ផ្គង់ ($)<input class="field" data-variant-field="supplier_price" type="number" min="0" step="0.01" value="'+Number(vs.supplier_price||0)+'"></label>'+
      '<label>Supplier Code<input class="field" data-variant-field="supplier_product_code" value="'+esc(vs.supplier_product_code||v.sku||'')+'"></label>'+
      '<label>Supplier URL<input class="field" data-variant-field="supplier_url" type="url" value="'+esc(vs.supplier_url||source.supplier_url||'')+'"></label>'+
      '<div class="admin-aurora-variant-actions"><button type="button" data-admin-variant-save="'+esc(v.id)+'">រក្សាទុក ជម្រើស</button><button type="button" class="is-danger" data-admin-variant-delete="'+esc(v.id)+'">លុប</button></div></div>';
  }).join('');
  modal.innerHTML='<div class="admin-aurora-dialog"><header class="admin-aurora-dialog-head"><div><small>AURORA COMPUTER · PRODUCT MANAGEMENT</small><h2>កែប្រែផលិតផល</h2><p>'+esc(p.title||'')+'</p></div><button type="button" data-admin-aurora-close aria-label="បិទ">×</button></header>'+
    '<form id="adminAuroraProductEditForm" data-product-id="'+esc(p.id)+'">'+
    '<section class="admin-aurora-form-section"><h3>ព័ត៌មានផលិតផល</h3><label>ឈ្មោះផលិតផល<input class="field" name="title" required maxlength="160" value="'+esc(p.title||'')+'"></label>'+
    '<div class="admin-aurora-form-grid"><label>តម្លៃលក់ ($)<input class="field" name="price" type="number" min="0" step="0.01" required value="'+Number(p.price||0)+'"></label><label>តម្លៃដើម មុនបញ្ចុះ ($)<input class="field" name="original_price" type="number" min="0" step="0.01" placeholder="មិនចាំបាច់" value="'+esc(p.original_price??'')+'"></label><label>ស្តុក'+stockSelectMarkup('class="field" name="stock"',p.stock)+'</label><label>ចំនួនស្តុក'+stockQuantityInputMarkup('class="field" name="stock_quantity"',p.stock_quantity)+'</label>'+
    '<label>Category<select class="field" name="category">'+categoryOptions+'</select></label><label>Subcategory<input class="field" name="subcategory" value="'+esc(details.subcategory||'laptop')+'"></label><label>ប្រភេទលម្អិត<input class="field" name="detail_type" value="'+esc(details.detail_type||'Laptop')+'"></label></div>'+
    '<label>ការពិពណ៌នា<textarea class="field" name="description" rows="3">'+esc(productDescriptionParts(p).full)+'</textarea></label><label>ស្ថានភាពលក់<select class="field" name="status">'+statusOptions+'</select></label></section>'+
    (p.status==='active'?(()=>{const expiry=auroraProductExpiry(p);const started=p.renewed_at||p.created_at;return '<section class="admin-aurora-form-section"><h3>កាលកំណត់ការផ្សាយ</h3><div class="admin-aurora-expiry-info"><p>ថ្ងៃចាប់ផ្តើម៖ <strong>'+esc(started?new Intl.DateTimeFormat('km-KH',{dateStyle:'medium',timeZone:'Asia/Phnom_Penh'}).format(new Date(started)):'—')+'</strong></p><p>ថ្ងៃផុតកំណត់៖ <strong>'+esc(expiry.date)+'</strong></p><p>'+esc(expiry.label)+'</p><button type="button" data-admin-product-renew '+(expiry.canRenew?'':'disabled')+'>↻ បន្តសុពលភាព · បន្ត ៧ ថ្ងៃ</button>'+(expiry.canRenew?'':'<small>មិនអាចបន្តសុពលភាពបានទេ ព្រោះផលិតផលលើសរយៈពេល ១៤ ថ្ងៃ ឬមិនស្ថិតក្នុងស្ថានភាព Active។</small>')+'</div></section>';})():'')+
    '<section class="admin-aurora-form-section"><h3>លក្ខណៈបច្ចេកទេស</h3><div class="admin-aurora-form-grid">'+
    '<label>CPU<input class="field" name="cpu_model" value="'+esc(specs.cpu_model||specs.processor||'')+'"></label><label>RAM<input class="field" name="ram_type_capacity" value="'+esc(specs.ram_type_capacity||specs.ram||'')+'"></label>'+
    '<label>Storage<input class="field" name="storage_type_capacity" value="'+esc(specs.storage_type_capacity||specs.storage||specs.ssd||'')+'"></label><label>Display<input class="field" name="screen_size" value="'+esc(specs.screen_size||specs.display||'')+'"></label><label>GPU<input class="field" name="gpu_model_vram" value="'+esc(specs.gpu_model_vram||specs.gpu||'')+'"></label></div></section>'+
    '<section class="admin-aurora-form-section"><h3>ព័ត៌មានអ្នកផ្គត់ផ្គង់ (សម្រាប់អ្នកគ្រប់គ្រងប៉ុណ្ណោះ)</h3><div class="admin-aurora-form-grid">'+
    '<label>Supplier<input class="field" name="supplier_name" value="'+esc(source.supplier_name||'')+'"></label><label>Supplier Price ($)<input class="field" name="supplier_price" type="number" min="0" step="0.01" value="'+Number(source.supplier_price||0)+'"></label>'+
    '<label>Supplier Product Code<input class="field" name="supplier_product_code" value="'+esc(source.supplier_product_code||'')+'"></label><label>Supplier URL<input class="field" name="supplier_url" type="url" value="'+esc(source.supplier_url||'')+'"></label></div></section>'+
    '<section class="admin-aurora-form-section"><h3>រូបភាពផលិតផល</h3><div class="admin-aurora-image-strip">'+(images.map(img=>'<img src="'+esc(img.image_url)+'" alt="">').join('')||'<span>មិនទាន់មានរូបភាព</span>')+'</div>'+
    '<input class="field" type="file" name="images" accept="image/jpeg,image/png,image/webp" multiple><small>រូបថ្មីបង្ហោះតាម Telegram channel ដើម។ អាចមានរូបសរុបមិនលើស ១០។</small></section>'+
    '<section class="admin-aurora-form-section"><div class="admin-aurora-section-title"><h3>Variants / ជម្រើសផលិតផល</h3><span>'+variants.length+' ជម្រើស</span></div>'+
    '<div class="admin-aurora-variants">'+(variantRows||'<p class="admin-aurora-no-variants">មិនទាន់មាន ជម្រើស ទេ។</p>')+'</div>'+
    '<div class="admin-aurora-add-variant"><strong>បន្ថែម ជម្រើស ថ្មី</strong><div class="admin-aurora-form-grid">'+
    '<label>ជម្រើស<input class="field" name="new_variant_value" placeholder="512GB SSD"></label><label>តម្លៃលក់ ($)<input class="field" name="new_variant_price" type="number" min="0" step="0.01"></label>'+
    '<label>ស្តុក'+stockSelectMarkup('class="field" name="new_variant_stock"',1)+'</label><label>ចំនួនស្តុក'+stockQuantityInputMarkup('class="field" name="new_variant_stock_quantity"','')+'</label><label>ថ្លៃអ្នកផ្គត់ផ្គង់ ($)<input class="field" name="new_variant_supplier_price" type="number" min="0" step="0.01" value="0"></label>'+
    '<label>Supplier Code<input class="field" name="new_variant_supplier_code"></label><label>Supplier URL<input class="field" name="new_variant_supplier_url" type="url"></label></div><button type="button" data-admin-variant-add>បន្ថែម ជម្រើស</button></div></section>'+
    '<footer class="admin-aurora-form-footer"><button type="button" data-admin-aurora-close>បោះបង់</button><button type="submit" class="is-primary">រក្សាទុកផលិតផល</button></footer></form></div>';

  modal.addEventListener('click',async event=>{
    if(event.target===modal||event.target.closest('[data-admin-aurora-close]')){closeAdminAuroraProductEditor();return;}
    const renewButton=event.target.closest('[data-admin-product-renew]');
    if(renewButton){
      renewButton.disabled=true;renewButton.textContent='កំពុងបន្តកាលកំណត់...';
      try{
        await api('/api/products/'+encodeURIComponent(p.id),{method:'PATCH',body:JSON.stringify({renew:true})});
        toast('បានបន្តសុពលភាពផលិតផល និងបន្តការផ្សាយ ៧ ថ្ងៃទៀត។');
        closeAdminAuroraProductEditor();await renderAdminSupplierProducts();
      }catch(error){toast(error.message||'មិនអាចបន្តសុពលភាពផលិតផលបានទេ។','error');renewButton.disabled=false;renewButton.textContent='↻ បន្តសុពលភាព · បន្ត ៧ ថ្ងៃ';}
      return;
    }
    const remove=event.target.closest('[data-admin-variant-delete]');
    if(remove){
      const confirmed = await appDialog({ mode:'confirm', title:'លុប ជម្រើស', message:'តើអ្នកចង់លុប ជម្រើស នេះមែនទេ?', confirmLabel:'លុប ជម្រើស', danger:true });
      if(!confirmed)return;
      try{await api('/api/admin/supplier-products/'+encodeURIComponent(p.id)+'/variants/'+encodeURIComponent(remove.dataset.adminVariantDelete),{method:'DELETE'});toast('បានលុប ជម្រើស។');closeAdminAuroraProductEditor();await renderAdminSupplierProducts();openAdminAuroraProductEditor(p.id);}
      catch(error){toast(error.message||'មិនអាចលុប ជម្រើស បានទេ។','error');}return;
    }
    const save=event.target.closest('[data-admin-variant-save]');
    if(save){
      const row=save.closest('[data-variant-id]'),get=name=>row.querySelector('[data-variant-field="'+name+'"]')?.value||'';
      const base='/api/admin/supplier-products/'+encodeURIComponent(p.id)+'/variants/'+encodeURIComponent(save.dataset.adminVariantSave);
      save.disabled=true;
      try{await api(base,{method:'PATCH',body:JSON.stringify({option_value:get('option_value'),price:Number(get('price')),stock:Number(get('stock')),stock_quantity:stockQuantityPayload(get('stock_quantity'))})});
        await api(base+'/source',{method:'PUT',body:JSON.stringify({supplier_price:Number(get('supplier_price')),supplier_product_code:get('supplier_product_code'),supplier_url:get('supplier_url')})});
        toast('បានរក្សាទុក ជម្រើស។');closeAdminAuroraProductEditor();await renderAdminSupplierProducts();openAdminAuroraProductEditor(p.id);
      }catch(error){toast(error.message||'មិនអាចរក្សាទុក ជម្រើស បានទេ។','error');}finally{save.disabled=false;}return;
    }
    if(event.target.closest('[data-admin-variant-add]')){
      const form=$('adminAuroraProductEditForm'),get=name=>form.elements[name]?.value||'',price=Number(get('new_variant_price'));
      if(!get('new_variant_value').trim()||!Number.isFinite(price)||price<0)return toast('សូមបញ្ចូលឈ្មោះ ជម្រើស និងតម្លៃលក់។','error');
      const button=event.target.closest('[data-admin-variant-add]');button.disabled=true;
      try{const base='/api/admin/supplier-products/'+encodeURIComponent(p.id)+'/variants';
        const created=await api(base,{method:'POST',body:JSON.stringify({option_name:'Storage',option_value:get('new_variant_value'),price,stock:Number(get('new_variant_stock')||0),stock_quantity:stockQuantityPayload(get('new_variant_stock_quantity')),sku:get('new_variant_supplier_code')})});
        const id=created.data?.id;if(!id)throw new Error('មិនទទួលបាន ជម្រើស ID');
        await api(base+'/'+encodeURIComponent(id)+'/source',{method:'PUT',body:JSON.stringify({supplier_price:Number(get('new_variant_supplier_price')||0),supplier_product_code:get('new_variant_supplier_code'),supplier_url:get('new_variant_supplier_url')})});
        toast('បានបន្ថែម ជម្រើស។');closeAdminAuroraProductEditor();await renderAdminSupplierProducts();openAdminAuroraProductEditor(p.id);
      }catch(error){toast(error.message||'មិនអាចបន្ថែម ជម្រើស បានទេ។','error');}finally{button.disabled=false;}
    }
  });
  modal.addEventListener('submit',async event=>{
    if(event.target.id!=='adminAuroraProductEditForm')return;
    event.preventDefault();
    const form=event.target,data=new FormData(form),button=form.querySelector('[type="submit"]'),files=Array.from(form.elements.images.files||[]);
    if(images.length+files.length>10)return toast('រូបភាពសរុបមិនអាចលើស ១០ រូបទេ។','error');
    if(files.some(file=>!['image/jpeg','image/png','image/webp'].includes(file.type)||file.size>20*1024*1024))return toast('សូមប្រើ JPG / PNG / WEBP មិនលើស ២០MB ក្នុងមួយរូប។','error');
    const get=name=>String(data.get(name)||'').trim();
    button.disabled=true;button.textContent='កំពុងរក្សាទុក...';
    try{
      if(get('original_price')&&Number(get('original_price'))>0&&!(Number(get('original_price'))>Number(get('price')))){toast('តម្លៃដើម មុនបញ្ចុះ ត្រូវតែធំជាងតម្លៃលក់។','error');button.disabled=false;button.textContent='រក្សាទុកផលិតផល';return;}
      const payload={original_price:get('original_price')===''?null:Number(get('original_price')),title:get('title'),price:Number(get('price')),stock:Number(get('stock')),stock_quantity:stockQuantityPayload(get('stock_quantity')),category:get('category'),description:composeProductDescription(productDescriptionParts(p).short,get('description'))};
      await api('/api/products/'+encodeURIComponent(p.id),{method:'PATCH',body:JSON.stringify(payload)});
      const next={...specs};['cpu_model','ram_type_capacity','storage_type_capacity','screen_size','gpu_model_vram'].forEach(key=>{const value=get(key);if(value)next[key]=value;else delete next[key];});
      await api('/api/admin/supplier-products/'+encodeURIComponent(p.id)+'/details',{method:'PUT',body:JSON.stringify({category:payload.category,subcategory:get('subcategory')||'other',detail_type:get('detail_type')||'Laptop',specifications:next})});
      await api('/api/admin/supplier-products/'+encodeURIComponent(p.id)+'/source',{method:'PUT',body:JSON.stringify({supplier_name:get('supplier_name'),supplier_url:get('supplier_url'),supplier_price:Number(get('supplier_price')||0),supplier_product_code:get('supplier_product_code')})});
      if(get('status')!==p.status)await api('/api/admin/products/'+encodeURIComponent(p.id),{method:'PATCH',body:JSON.stringify({status:get('status')})});
      if(files.length){const upload=new FormData();files.forEach(file=>upload.append('images',file));await apiUploadWithProgress('/api/products/'+encodeURIComponent(p.id)+'/images',upload,progress=>{button.textContent=progress>=100?'កំពុងរក្សាទុក...':'កំពុងបង្ហោះរូបភាព '+progress+'%';});}
      toast('បានរក្សាទុកព័ត៌មានផលិតផល AURORA។');closeAdminAuroraProductEditor();await renderAdminSupplierProducts();
    }catch(error){toast(error.message||'មិនអាចរក្សាទុកផលិតផលបានទេ។','error');button.disabled=false;button.textContent='រក្សាទុកផលិតផល';}
  });
  document.body.appendChild(modal);syncBodyScrollLock();
}

function sellerInventoryStatus(product) {
  const expiry = auroraProductExpiry(product);
  const due = product?.status === 'active' && expiry.daysLeft !== null && expiry.daysLeft <= 0 && expiry.canRenew;
  const expired = product?.status === 'active' && expiry.daysLeft !== null && expiry.daysLeft <= 0 && !expiry.canRenew;
  return { ...expiry, due, expired };
}

function applySellerInventoryView() {
  const view = state.sellerInventoryView || 'overview';
  const products = $('inventoryViewProducts');
  if (products) products.hidden = false;
  document.querySelectorAll('[data-inventory-nav]').forEach(button => button.classList.toggle('is-active', button.dataset.inventoryNav === view));
  if (view === 'renewals') {
    state.sellerActiveFilter = 'due';
    document.querySelectorAll('[data-seller-filter]').forEach(button => button.classList.toggle('is-active', button.dataset.sellerFilter === 'due'));
    renderSellerProductList();
  }
}

function renderSellerInventorySummary() {
  const products = state.sellerProductCache || [];
  const rows = products.map(product => ({ product, renewal: sellerInventoryStatus(product) }));
  const set = (id, value) => { const node = $(id); if (node) node.textContent = Number(value || 0).toLocaleString(); };
  set('inventoryTotalProducts', products.length);
  set('inventoryActiveProducts', rows.filter(x => x.product.status === 'active' && !x.renewal.due && !x.renewal.expired).length);
  set('inventoryDueProducts', rows.filter(x => x.renewal.due).length);
  set('inventoryExpiredProducts', rows.filter(x => x.renewal.expired).length);
  set('inventoryInStockCount', products.filter(p => isInStock(p.stock, stockQuantityOf(p))).length);
  set('inventoryOutOfStockCount', products.filter(p => !isInStock(p.stock, stockQuantityOf(p))).length);
  set('inventoryUnlimitedStockCount', products.filter(p => isInStock(p.stock, stockQuantityOf(p)) && stockQuantityOf(p) === null).length);
  const attention = $('inventoryAttentionList');
  if (attention) {
    const due = rows.filter(x => x.renewal.due).slice(0, 3);
    const outOfStock = products.filter(p => !isInStock(p.stock, stockQuantityOf(p))).slice(0, 3);
    attention.innerHTML = [
      ...due.map(({product}) => '<div class="inventory-attention-row"><span class="inventory-attention-dot is-warning"></span><span>' + esc(product.title || 'ផលិតផល') + '</span><small data-i18n="ដល់ពេល Renew">ដល់ពេល Renew</small></div>'),
      ...outOfStock.map(product => '<div class="inventory-attention-row"><span class="inventory-attention-dot is-danger"></span><span>' + esc(product.title || 'ផលិតផល') + '</span><small data-i18n="អស់ស្តុក">អស់ស្តុក</small></div>')
    ].join('') || '<p class="inventory-empty" data-i18n="មិនមានផលិតផលដល់ពេល Renew ទេ">មិនមានផលិតផលដល់ពេល Renew ទេ</p>';
  }
}

function renderSellerProductSelectionState() {
  const inputs = Array.from(document.querySelectorAll('#sellerProducts [data-seller-product-select]'));
  const eligible = inputs.filter(input => !input.disabled);
  const selected = eligible.filter(input => input.checked);
  const count = $('sellerBulkSelectionCount');
  const bulk = $('sellerBulkRenew');
  const selectAll = $('sellerSelectAllEligible');
  if (count) count.textContent = 'បានជ្រើសរើស ' + selected.length.toLocaleString();
  if (bulk) bulk.disabled = selected.length === 0;
  if (selectAll) {
    selectAll.checked = eligible.length > 0 && selected.length === eligible.length;
    selectAll.indeterminate = selected.length > 0 && selected.length < eligible.length;
    selectAll.disabled = eligible.length === 0;
  }
  state.sellerSelectedProductIds = selected.map(input => input.value);
  syncSellerBarRenew();
}

function sellerProductMatchesFilter(p, filter) {
  const renewal = sellerInventoryStatus(p);
  if (filter === 'all') return true;
  if (filter === 'out') return !isInStock(p.stock, stockQuantityOf(p));
  if (filter === 'due') return renewal.due;
  if (filter === 'expired') return renewal.expired;
  if (filter === 'active') return p.status === 'active' && !renewal.due && !renewal.expired;
  return p.status === filter;
}
function renderSellerProductList() {
  const target = $('sellerProducts');
  if (!target) return;
  const all = state.sellerProductCache || [];
  const term = String($('sellerProductSearch')?.value || '').trim().toLowerCase();
  const filter = state.sellerActiveFilter || 'all';
  const category = state.sellerCategoryFilter || 'all';
  const matchesTerm = p => !term || [p.title, p.category, p.sku].some(value => String(value || '').toLowerCase().includes(term));
  // counts on the status tabs (search applied, category not)
  document.querySelectorAll('#view-seller [data-filter-count]').forEach(node => { node.textContent = all.filter(p => matchesTerm(p) && sellerProductMatchesFilter(p, node.dataset.filterCount)).length.toLocaleString('en-US'); });
  // category chips for the current status tab
  const inStatus = all.filter(p => matchesTerm(p) && sellerProductMatchesFilter(p, filter));
  const cats = new Map();
  inStatus.forEach(p => { const key = p.category || 'other'; cats.set(key, (cats.get(key) || 0) + 1); });
  const catSelect = $('sellerCategorySelect');
  if (catSelect) {
    if (category !== 'all' && !cats.has(category)) cats.set(category, 0);
    catSelect.innerHTML = `<option value="all">ទាំងអស់ (${inStatus.length})</option>` + [...cats.entries()].sort((a, b) => b[1] - a[1]).map(([key, n]) => `<option value="${esc(key)}">${esc(String(CATEGORIES[key] || key).replace(/\s*\([^)]*\)\s*$/, ''))} (${n})</option>`).join('');
    catSelect.value = category;
  }
  const sort = $('sellerProductSort')?.value || 'new';
  const sorters = {
    new: (a, b) => new Date(b.renewed_at || b.created_at || 0) - new Date(a.renewed_at || a.created_at || 0),
    views: (a, b) => Number(b.view_count || 0) - Number(a.view_count || 0),
    'price-low': (a, b) => Number(a.price || 0) - Number(b.price || 0),
    'price-high': (a, b) => Number(b.price || 0) - Number(a.price || 0),
    expiry: (a, b) => (sellerInventoryStatus(a).daysLeft ?? 1e9) - (sellerInventoryStatus(b).daysLeft ?? 1e9)
  };
  const filtered = inStatus.filter(p => category === 'all' || (p.category || 'other') === category).sort(sorters[sort] || sorters.new);
  const statusText = { active: 'កំពុងលក់', sold: 'លក់ដាច់', archived: 'បានរក្សាទុក', pending: 'រង់ចាំពិនិត្យ', rejected: 'បានបដិសេធ', hidden: 'លាក់' };
  target.innerHTML = filtered.map(p => {
    const expiry = sellerInventoryStatus(p);
    const selected = (state.sellerSelectedProductIds || []).includes(String(p.id));
    const inStock = isInStock(p.stock, stockQuantityOf(p));
    const qty = stockQuantityOf(p);
    const stockText = !inStock ? 'អស់ស្តុក' : qty !== null ? 'នៅសល់ ' + qty : 'មានស្តុក';
    const status = expiry.expired ? ['expired', 'ផុតសុពលភាព'] : expiry.due ? ['due', 'ដល់ពេល Renew'] : [p.status || 'muted', statusText[p.status] || p.status || ''];
    const canRenew = expiry.canRenew && p.status === 'active';
    const views = Number(p.view_count || 0).toLocaleString('en-US');
    const late = expiry.daysLeft !== null && expiry.daysLeft <= 0;
    return `
    <article class="sd-row sd-prod">
      <label class="sd-check"><input type="checkbox" data-seller-product-select value="${esc(p.id)}" ${canRenew ? '' : 'disabled'} ${selected ? 'checked' : ''} aria-label="ជ្រើសរើស ${esc(p.title || 'ផលិតផល')}"></label>
      <div class="sd-cell-product"><span class="sd-thumb">${productImage(p) ? `<img src="${esc(productImage(p))}" alt="" loading="lazy">` : ic('image', 20)}</span><span class="sd-row-main"><b>${esc(p.title)}</b><small>${esc(CATEGORIES[p.category] || p.category || 'ទូទៅ')}</small>
        <span class="sd-meta sd-ph"><span class="sd-prod-price">${money(p.price)}</span><span class="sd-status is-${esc(status[0])}">${esc(status[1])}</span><span class="${inStock ? '' : 'is-danger'}">${esc(stockText)}</span><span>${ic('eye', 12)} ${views}</span></span></span></div>
      <span class="sd-cell sd-prod-price">${money(p.price)}</span>
      <span class="sd-cell sd-status is-${esc(status[0])}">${esc(status[1])}</span>
      <span class="sd-cell ${inStock ? 'sd-muted' : 'is-danger'}">${esc(stockText)}</span>
      <span class="sd-cell sd-muted">${views}</span>
      <span class="sd-cell ${late ? 'is-danger' : 'sd-muted'}" title="ផុតកំណត់៖ ${esc(expiry.date)}">${esc(expiry.label)}</span>
      <div class="sd-row-actions">
        ${canRenew ? `<button type="button" data-seller-action="renew" data-id="${esc(p.id)}" class="sd-act" title="បន្តសុពលភាព · ៧ ថ្ងៃ" aria-label="Renew">${ic('refresh-cw', 16)}</button>` : ''}
        <button type="button" data-seller-action="edit" data-id="${esc(p.id)}" class="sd-act" title="កែប្រែ" aria-label="កែប្រែ">${ic('edit', 16)}</button>
        <button type="button" data-seller-action="delete" data-id="${esc(p.id)}" class="sd-act is-danger" title="លុប" aria-label="លុប">${ic('trash', 16)}</button>
      </div>
    </article>`;
  }).join('') || sellerEmptyState('package', all.length ? 'មិនមានទំនិញក្នុងបញ្ជីនេះទេ' : 'មិនទាន់មានផលិតផលទេ', all.length ? 'សាកប្តូរតម្រង ឬពាក្យស្វែងរក' : 'ចុច «បន្ថែមផលិតផល» ដើម្បីចាប់ផ្តើមលក់');
  renderSellerProductSelectionState();
}

function sellerEmptyState(icon, title, hint) {
  return `<div class="sd-empty">${ic(icon, 28)}<b>${esc(title)}</b>${hint ? `<small>${esc(hint)}</small>` : ''}</div>`;
}
// Top of the shop dashboard: the shop itself (logo, name, ✓, @id, place).
function renderSellerHead(vendor) {
  if (!vendor) return;
  const name = vendor.store_name || 'ហាងរបស់ខ្ញុំ';
  const logo = vendor.store_logo_url ? `<img src="${esc(vendor.store_logo_url)}" alt="">` : esc(Array.from(name).slice(0, 3).join('').toUpperCase() || '7');
  const place = normalizeKhLocation(vendor.store_location || vendor.address || '');
  const verified = vendor.status === 'approved';
  const badge = verified ? verifiedStoreBadge('') : '';
  const side = $('sellerSideShop');
  if (side) side.innerHTML = `<span class="sd-logo">${logo}</span><div class="sd-shop-copy"><b>${esc(name)}</b><span>${vendor.public_shop_id ? '@' + esc(vendor.public_shop_id) : esc(place)} ${badge}</span></div>`;
  const head = $('sellerHeadShop');
  if (head) head.innerHTML = `<span class="sd-logo">${logo}</span><div class="sd-shop-copy"><b>${esc(name)} ${badge}</b><span>${vendor.public_shop_id ? '@' + esc(vendor.public_shop_id) + ' · ' : ''}★ <span data-sd-mirror="kpiRating">—</span> · <span data-sd-mirror="kpiFollowers">0</span> អ្នកតាមដាន</span></div>${verified ? '' : `<button type="button" class="sd-link" data-sd-verify>${ic('shield', 14)} ផ្ទៀងផ្ទាត់</button>`}<button type="button" class="sd-btn sd-btn-main sd-btn-icon" data-sd-add aria-label="បន្ថែមផលិតផល" title="បន្ថែមផលិតផល">${ic('plus', 18)}</button>`;
  document.querySelectorAll('[data-sd-mirror]').forEach(node => { node.textContent = $(node.dataset.sdMirror)?.textContent || node.textContent; });
}
// «ទិដ្ឋភាពទូទៅ»: what needs doing now, then the products people look at most.
function renderSellerOverview(orders = [], offers = []) {
  const products = state.sellerProductCache || [];
  const rows = products.map(p => ({ p, r: sellerInventoryStatus(p) }));
  const todo = [
    ['file', 'ការបញ្ជាទិញថ្មី', orders.filter(o => (o.fulfillment_status || 'pending') === 'pending').length, 'orders:'],
    ['tag', 'សំណើតថ្លៃរង់ចាំឆ្លើយ', offers.filter(o => o.status === 'pending').length, 'offers:'],
    ['refresh-cw', 'ដល់ពេល Renew', rows.filter(x => x.r.due).length, 'products:due'],
    ['clock', 'ផុតសុពលភាព', rows.filter(x => x.r.expired).length, 'products:expired'],
    ['package', 'អស់ស្តុក', products.filter(p => !isInStock(p.stock, stockQuantityOf(p))).length, 'products:out']
  ];
  const badges = {
    'orders-new': orders.filter(o => (o.fulfillment_status || 'pending') === 'pending').length,
    'offers-new': offers.filter(o => o.status === 'pending').length,
    due: rows.filter(x => x.r.due || x.r.expired).length
  };
  document.querySelectorAll('#view-seller [data-sd-count]').forEach(node => { const n = badges[node.dataset.sdCount] || 0; node.textContent = n > 99 ? '99+' : n ? String(n) : ''; node.hidden = !n; });
  const list = $('sellerTodoList');
  if (list) {
    const open = todo.filter(t => t[2] > 0);
    list.innerHTML = open.length ? open.map(([icon, label, n, go]) => `<button type="button" class="sd-todo-row" data-sd-go="${go}"><span class="sd-todo-icon">${ic(icon, 17)}</span><span class="sd-todo-label">${esc(label)}</span><b>${n.toLocaleString('en-US')}</b>${ic('chevronRight', 16)}</button>`).join('')
      : `<div class="sd-allgood">${ic('checkcircle', 20)}<span>គ្មានអ្វីត្រូវធ្វើទេ · ហាងរបស់អ្នករៀបរយ</span></div>`;
  }
  const top = $('sellerTopProducts');
  if (top) {
    const best = products.filter(p => p.status === 'active').sort((a, b) => Number(b.view_count || 0) - Number(a.view_count || 0)).slice(0, 5);
    top.innerHTML = best.map((p, i) => `<button type="button" class="sd-top-row" data-seller-action="edit" data-id="${esc(p.id)}"><span class="sd-rank">${i + 1}</span><span class="sd-thumb">${productImage(p) ? `<img src="${esc(productImage(p))}" alt="" loading="lazy">` : ic('image', 18)}</span><span class="sd-row-main"><b>${esc(p.title)}</b><span class="sd-prod-price">${money(p.price)}</span></span><span class="sd-views">${ic('eye', 13)} ${Number(p.view_count || 0).toLocaleString('en-US')}</span></button>`).join('')
      || sellerEmptyState('package', 'មិនទាន់មានផលិតផលទេ', 'ចុច «បន្ថែមផលិតផល» ដើម្បីចាប់ផ្តើមលក់');
  }
}
// «ការប្រកាស» in the shop dashboard: products, jobs, real estate — only the kinds the shop really posted.
const SELLER_PROPERTY_TYPES = ['property', 'rental', 'land', 'house_sale'];
function sellerPostStatus(post) {
  const st = post.status;
  if (st === 'active') return ['active', 'កំពុងផ្សាយ'];
  if (['expired', 'archived'].includes(st)) return ['expired', 'ផុតសុពលភាព'];
  if (st === 'sold') return ['sold', 'លក់រួច'];
  if (st === 'rented') return ['sold', 'ជួលរួច'];
  if (st === 'closed') return ['muted', 'បានបិទ'];
  return ['muted', st || ''];
}
function renderSellerPosts() {
  const posts = state.sellerPosts || [];
  const jobs = posts.filter(p => p.type === 'job');
  const property = posts.filter(p => SELLER_PROPERTY_TYPES.includes(p.type));
  const counts = { product: (state.sellerProductCache || []).length, job: jobs.length, property: property.length };
  counts.all = counts.product + counts.job + counts.property;
  document.querySelectorAll('#view-seller [data-sd-kind]').forEach(node => { node.hidden = !counts[node.dataset.sdKind]; });
  document.querySelectorAll('#view-seller [data-sd-post-count]').forEach(node => { node.textContent = String(counts[node.dataset.sdPostCount] || 0); });
  const row = post => {
    const [stKey, stText] = sellerPostStatus(post);
    const amount = post.type === 'job'
      ? (post.salary_min != null || post.salary_max != null ? [post.salary_min, post.salary_max].filter(v => v != null && v !== '').map(v => money(v)).join(' - ') : 'តាមការចរចា')
      : money(post.price ?? post.rent_amount ?? 0);
    const kind = post.type === 'job' ? 'job' : 'real_estate';
    return `<article class="sd-row sd-post">
      <div class="sd-cell-product"><span class="sd-thumb">${post.image_url ? `<img src="${esc(post.image_url)}" alt="" loading="lazy">` : ic(post.type === 'job' ? 'briefcase' : 'home', 20)}</span><span class="sd-row-main"><b>${esc(post.title || '')}</b><small>${esc(post.type_label || '')}${post.location ? ' · ' + esc(normalizeKhLocation(post.location)) : ''}</small>
        <span class="sd-meta sd-ph"><span class="sd-prod-price">${amount}</span><span class="sd-status is-${esc(stKey)}">${esc(stText)}</span><span>${ic('eye', 12)} ${Number(post.view_count || 0).toLocaleString('en-US')}</span></span></span></div>
      <span class="sd-cell sd-prod-price">${amount}</span>
      <span class="sd-cell sd-status is-${esc(stKey)}">${esc(stText)}</span>
      <span class="sd-cell sd-muted">${Number(post.view_count || 0).toLocaleString('en-US')}</span>
      <span class="sd-cell sd-muted">${post.created_at ? esc(fmtDate(post.created_at)) : ''}</span>
      <div class="sd-row-actions">
        <button type="button" class="sd-act" data-sd-post-open="${esc(kind)}" data-id="${esc(post.id)}" title="មើល" aria-label="មើល">${ic('eye', 16)}</button>
        ${post.editable ? `<button type="button" class="sd-act" data-sd-post-edit="${esc(post.type)}" data-id="${esc(post.id)}" title="កែប្រែ" aria-label="កែប្រែ">${ic('edit', 16)}</button>` : ''}
        <button type="button" class="sd-act is-danger" data-sd-post-delete="${esc(post.type)}" data-id="${esc(post.id)}" title="លុប" aria-label="លុប">${ic('trash', 16)}</button>
      </div>
    </article>`;
  };
  // category chips per kind: «ទាំងអស់» + each category with its count
  const catKey = post => post.type === 'job' ? String(post.category || 'other') : String(post.category || post.real_estate_type || post.property_type || post.type);
  const catLabel = (post, key) => post.type === 'job' ? jobCategoryLabel(key) : (MARKETPLACE_TAXONOMY.property?.types?.[key] || post.type_label || key);
  state.sellerPostCategory = state.sellerPostCategory || {};
  const withChips = (kind, list) => {  // category dropdown + search for one kind
    const chosen = state.sellerPostCategory[kind] || 'all';
    const cats = new Map();
    list.forEach(post => { const key = catKey(post); const c = cats.get(key) || { label: catLabel(post, key), n: 0 }; c.n++; cats.set(key, c); });
    const select = document.querySelector('#view-seller [data-sd-post-select="' + kind + '"]');
    if (select) {
      select.innerHTML = `<option value="all">ទាំងអស់ (${list.length})</option>` + [...cats.entries()].sort((a, b) => b[1].n - a[1].n).map(([key, c]) => `<option value="${esc(key)}">${esc(c.label)} (${c.n})</option>`).join('');
      select.value = cats.has(chosen) ? chosen : 'all';
    }
    const term = String(document.querySelector('#view-seller [data-sd-post-search="' + kind + '"]')?.value || '').trim().toLowerCase();
    if (term) list = list.filter(post => [post.title, post.description, post.location, post.company_name].some(v => String(v || '').toLowerCase().includes(term)));
    return chosen === 'all' ? list : list.filter(post => catKey(post) === chosen);
  };
  if ($('sellerJobPosts')) $('sellerJobPosts').innerHTML = withChips('job', jobs).map(row).join('') || sellerEmptyState('briefcase', 'មិនទាន់មានការងារទេ', '');
  if ($('sellerPropertyPosts')) $('sellerPropertyPosts').innerHTML = withChips('property', property).map(row).join('') || sellerEmptyState('home', 'មិនទាន់មានអចលនទ្រព្យទេ', '');
  // if the open section has nothing any more, go back to the dashboard
  if ((state.sellerActiveTab === 'jobs' && !jobs.length) || (state.sellerActiveTab === 'property' && !property.length)) state.sellerActiveTab = 'shop';
}

// ===== Shop dashboard › ការបញ្ជាទិញ: list (tabs, search, period, payment) + detail drawer =====
const SELLER_ORDER_STATUS = { pending: ['new', 'ការបញ្ជាទិញថ្មី'], processing: ['prep', 'កំពុងរៀបចំ'], shipped: ['ship', 'កំពុងដឹក'], completed: ['done', 'បានបញ្ចប់'], cancelled: ['cancel', 'បានបោះបង់'] };
const SELLER_ORDER_NEXT = { pending: ['processing', 'ទទួលយក'], processing: ['shipped', 'ដឹកជញ្ជូន'], shipped: ['completed', 'បញ្ចប់'] };
function sellerOrderPayment(order = {}) {
  const method = order.payment_method === 'bank_transfer' ? 'KHQR / ផ្ទេរប្រាក់' : order.payment_method === 'cash_on_delivery' ? 'ប្រាក់សុទ្ធពេលទទួល' : (order.payment_method || '—');
  const ps = order.payment_status || 'unpaid';
  const status = ps === 'paid' ? ['paid', 'បានបង់'] : ps === 'refunded' ? ['muted', 'បានសងវិញ'] : ps === 'pending_verification' ? ['unpaid', 'រង់ចាំផ្ទៀងផ្ទាត់'] : order.payment_method === 'cash_on_delivery' ? ['unpaid', 'បង់ពេលទទួល'] : ['unpaid', 'មិនទាន់បង់'];
  return { method, status, paid: ps === 'paid' };
}
// Free gifts of a product come from its «កាដូ: …» lines.
function sellerOrderItemGifts(row) {
  const cached = (state.sellerProductCache || []).find(p => String(p.id) === String(row.product_id));
  const description = row.products?.description || cached?.description || '';
  try { return productDetailContentParts(productDescriptionParts({ description }).full || description).freeGifts || []; } catch { return []; }
}
function sellerOrderGroups() {
  const groups = new Map();
  (state.sellerOrderRows || []).forEach(row => {
    const id = String(row.order_id || '');
    if (!groups.has(id)) groups.set(id, { id, order: row.orders || {}, items: [] });
    groups.get(id).items.push(row);
  });
  return [...groups.values()].map(g => {
    const statuses = g.items.map(i => i.fulfillment_status || 'pending');
    const rank = ['pending', 'processing', 'shipped', 'completed', 'cancelled'];
    const status = statuses.every(st => st === 'cancelled') ? 'cancelled' : rank.find(st => statuses.includes(st) && st !== 'cancelled') || 'pending';
    const total = g.items.reduce((sum, i) => sum + Number(i.unit_price || 0) * Number(i.quantity || 0), 0);
    return { ...g, status, total, created: g.order.created_at ? new Date(g.order.created_at) : null };
  });
}
function sellerOrderWhen(date) {
  if (!date) return '';
  const now = new Date(), day = 864e5;
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const time = date.toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' });
  if (date.getTime() >= startToday) return 'ថ្ងៃនេះ ' + time;
  if (date.getTime() >= startToday - day) return 'ម្សិលមិញ ' + time;
  return fmtDate(date.toISOString());
}
function sellerOrderItemHtml(row, big = false, more = 0) {
  const product = (state.sellerProductCache || []).find(p => String(p.id) === String(row.product_id));
  const img = product && productImage(product);
  const gifts = big ? sellerOrderItemGifts(row) : [];  // options + gifts only in the detail panel
  return `<div class="sdo-item${big ? ' is-big' : ''}"><span class="sd-thumb">${img ? `<img src="${esc(img)}" alt="" loading="lazy">` : ic('image', 18)}</span><span class="sdo-item-copy"><b>${esc(row.products?.title || product?.title || 'ទំនិញ')}</b>${big && row.variant_label ? `<span class="sdo-opts">${String(row.variant_label).split(/\s*[·|]\s*/).filter(Boolean).map(v => `<span class="sdo-variant">${esc(v)}</span>`).join('')}</span>` : ''}<small>${money(row.unit_price)} × ${Number(row.quantity || 1)}${more > 0 ? ` · +${more} មុខទៀត` : ''}</small>${gifts.length ? `<span class="sdo-gift">${ic('giftbag', 13)} ថែម៖ ${esc(gifts.join(' · '))}</span>` : ''}</span>${big ? `<b class="sd-price">${money(Number(row.unit_price || 0) * Number(row.quantity || 0))}</b>` : ''}</div>`;
}
function renderSellerOrders() {
  const target = $('sellerOrders');
  if (!target) return;
  const all = sellerOrderGroups();
  const now = new Date();
  const startToday = new Date(now.getFullYear(), now.getMonth(), now.getDate()).getTime();
  const startMonth = new Date(now.getFullYear(), now.getMonth(), 1).getTime();
  const set = (id, v) => { const n = $(id); if (n) n.textContent = v; };
  set('sdoNewToday', all.filter(o => o.status === 'pending' && o.created && o.created.getTime() >= startToday).length);
  set('sdoToShip', all.filter(o => o.status === 'processing' || o.status === 'shipped').length);
  const doneMonth = all.filter(o => o.status === 'completed' && o.created && o.created.getTime() >= startMonth);
  set('sdoDoneMonth', doneMonth.length);
  set('sdoRevenue', money(doneMonth.reduce((sum, o) => sum + o.total, 0)));
  const term = String($('sellerOrderSearch')?.value || '').trim().toLowerCase();
  const period = $('sellerOrderPeriod')?.value || '30';
  const pay = $('sellerOrderPay')?.value || 'all';
  const inScope = all.filter(o => {
    if (period !== 'all' && o.created && o.created.getTime() < Date.now() - Number(period) * 864e5) return false;
    if (pay !== 'all' && (sellerOrderPayment(o.order).paid ? 'paid' : 'unpaid') !== pay) return false;
    if (term && ![o.id, o.order.customer_name, o.order.customer_phone, ...o.items.map(i => i.products?.title)].some(v => String(v || '').toLowerCase().includes(term))) return false;
    return true;
  });
  document.querySelectorAll('#view-seller [data-order-count]').forEach(node => {
    const n = node.dataset.orderCount === 'all' ? inScope.length : inScope.filter(o => o.status === node.dataset.orderCount).length;
    node.textContent = n; if (node.classList.contains('sd-dot')) node.hidden = !n;
  });
  const filter = state.sellerOrderFilter || 'all';
  const rows = inScope.filter(o => filter === 'all' || o.status === filter);
  target.innerHTML = rows.map(o => {
    const [stKey, stText] = SELLER_ORDER_STATUS[o.status] || ['muted', o.status];
    const next = SELLER_ORDER_NEXT[o.status];
    const payInfo = sellerOrderPayment(o.order);
    const first = o.items[0];
    return `<article class="sd-row sdo-row${o.status === 'pending' ? ' is-new' : ''}" data-sdo-open="${esc(o.id)}" tabindex="0">
      <span class="sdo-id"><b>#${esc(o.id.slice(0, 8).toUpperCase())}</b><small>${esc(sellerOrderWhen(o.created))}</small></span>
      <span class="sdo-items">${sellerOrderItemHtml(first, false, o.items.length - 1)}</span>
      <span class="sdo-buyer"><b>${esc(o.order.customer_name || 'អ្នកទិញ')}</b><small>${esc(o.order.customer_phone || '')}${o.order.delivery_address ? ' · ' + esc(o.order.delivery_address) : ''}</small></span>
      <b class="sd-price sdo-sum">${money(o.total)}</b>
      <span class="sdo-pay">${esc(payInfo.method)}<small class="is-${payInfo.status[0]}">${esc(payInfo.status[1])}</small></span>
      <span class="sdo-st is-${stKey}">${esc(stText)}</span>
      <span class="sd-row-actions">${next ? `<button type="button" class="sd-act is-main" data-order-status="${next[0]}" data-order-id="${esc(o.id)}">${next[1]}</button>` : ''}<span class="sdo-chev">${ic('chevronRight', 16)}</span></span>
    </article>`;
  }).join('') || sellerEmptyState('file', all.length ? 'មិនមានការបញ្ជាទិញក្នុងបញ្ជីនេះទេ' : 'មិនទាន់មានការបញ្ជាទិញទេ', all.length ? 'សាកប្តូរតម្រង ឬរយៈពេល' : 'ការបញ្ជាទិញថ្មីនឹងបង្ហាញនៅទីនេះ');
  if (state.sellerOpenOrderId) openSellerOrder(state.sellerOpenOrderId, true);
}
function openSellerOrder(id, refresh = false) {
  const o = sellerOrderGroups().find(x => x.id === String(id));
  const drawer = $('sellerOrderDrawer'), panel = drawer?.querySelector('.sd-opanel');
  if (drawer && drawer.parentElement !== document.body) document.body.appendChild(drawer); // above the bottom menu and any stacking context
  if (!o || !panel) { closeSellerOrder(); return; }
  state.sellerOpenOrderId = o.id;
  const [stKey, stText] = SELLER_ORDER_STATUS[o.status] || ['muted', o.status];
  const steps = [['pending', 'ថ្មី'], ['processing', 'កំពុងរៀបចំ'], ['shipped', 'កំពុងដឹក'], ['completed', 'បានបញ្ចប់']];
  const at = steps.findIndex(([k]) => k === o.status);
  const payInfo = sellerOrderPayment(o.order);
  const next = SELLER_ORDER_NEXT[o.status];
  const phone = String(o.order.customer_phone || '').trim();
  panel.innerHTML = `
    <header class="sdo-head"><button type="button" class="sdo-back" data-sdo-close aria-label="ត្រឡប់ក្រោយ">${ic('chevronLeft', 20)}</button><h2 id="sellerOrderTitle">#${esc(o.id.slice(0, 8).toUpperCase())}</h2><span class="sdo-st is-${stKey}">${esc(stText)}</span><button type="button" class="sdo-x" data-sdo-close aria-label="បិទ">${ic('x', 20)}</button></header>
    <div class="sdo-body">
      ${o.status === 'cancelled' ? '' : `<div class="sdo-sec"><div class="sdo-steps">${steps.map(([k, label], i) => `<span class="sdo-step${i < at || o.status === 'completed' ? ' is-done' : i === at ? ' is-cur' : ''}"><i>${i < at || o.status === 'completed' ? ic('check', 13) : i + 1}</i>${esc(label)}${i === 0 ? `<small>${esc(sellerOrderWhen(o.created))}</small>` : ''}</span>`).join('')}</div></div>`}
      <div class="sdo-sec"><h4>ទំនិញ</h4>${o.items.map(row => sellerOrderItemHtml(row, true)).join('')}<div class="sdo-total"><span>សរុប</span><b class="sd-price">${money(o.total)}</b></div></div>
      <div class="sdo-sec"><h4>អ្នកទិញ</h4><div class="sdo-who"><span class="sdo-av">${esc(Array.from(o.order.customer_name || '?')[0])}</span><span class="sdo-who-copy"><b>${esc(o.order.customer_name || 'អ្នកទិញ')}</b><small>${esc(phone || '—')}</small></span>${phone ? `<a class="sdo-ib" href="tel:${esc(phone.replace(/[^\d+]/g, ''))}" aria-label="ហៅ" title="ហៅ">${ic('call', 17)}</a><button type="button" class="sdo-ib" data-sdo-copy="${esc(phone)}" aria-label="ចម្លងលេខ" title="ចម្លងលេខ">${ic('copy', 17)}</button>` : ''}</div></div>
      <div class="sdo-sec"><h4>ដឹកជញ្ជូន</h4><div class="sdo-kv"><span>អាសយដ្ឋាន</span><span>${esc(o.order.delivery_address || '—')}${o.order.delivery_address ? ` <button type="button" class="sd-link" data-sdo-copy="${esc(o.order.delivery_address)}">${ic('copy', 13)} ចម្លង</button>` : ''}</span></div>${o.order.delivery_note ? `<div class="sdo-note">📝 ${esc(o.order.delivery_note)}</div>` : ''}</div>
      <div class="sdo-sec"><h4>ការទូទាត់</h4><div class="sdo-kv"><span>វិធី</span><span>${esc(payInfo.method)}</span><span>ស្ថានភាព</span><span class="sdo-pay-st is-${payInfo.status[0]}">${esc(payInfo.status[1])}</span><span>ថ្ងៃបញ្ជាទិញ</span><span>${esc(sellerOrderWhen(o.created))}</span></div></div>
    </div>
    <footer class="sdo-foot">${['pending', 'processing'].includes(o.status) ? `<button type="button" class="sdo-cancel" data-order-status="cancelled" data-order-id="${esc(o.id)}">បោះបង់</button>` : ''}<button type="button" class="sd-btn-ghost" data-sdo-print>${ic('printer', 16)}<span>បោះពុម្ព</span></button>${next ? `<button type="button" class="sd-btn sd-btn-main" data-order-status="${next[0]}" data-order-id="${esc(o.id)}">${ic('check', 16)}<span>${next[1]}</span></button>` : ''}</footer>`;
  drawer.hidden = false;
  if (!refresh) { document.body.classList.add('sdo-open'); panel.querySelector('.sdo-x')?.focus({ preventScroll: true }); }
}
function closeSellerOrder() {
  state.sellerOpenOrderId = null;
  const drawer = $('sellerOrderDrawer'); if (drawer) drawer.hidden = true;
  document.body.classList.remove('sdo-open');
}
async function setSellerOrderStatus(orderId, status) {
  if (status === 'cancelled' && !(await appDialog({ mode: 'confirm', title: 'បោះបង់ការបញ្ជាទិញ', message: 'តើអ្នកចង់បោះបង់ការបញ្ជាទិញនេះមែនទេ?', confirmLabel: 'បោះបង់ការបញ្ជាទិញ' }))) return;
  try {
    await api('/api/vendor/orders/' + encodeURIComponent(orderId), { method: 'PATCH', body: JSON.stringify({ status }) });
    toast('បានធ្វើបច្ចុប្បន្នភាពការបញ្ជាទិញ។');
    await renderSeller();
  } catch (err) { toast(err.message || 'មិនអាចកែស្ថានភាពការបញ្ជាទិញបានទេ។', 'error'); }
}
function printSellerOrder() {
  const panel = $('sellerOrderDrawer')?.querySelector('.sdo-body'); if (!panel) return;
  const title = $('sellerOrderTitle')?.textContent || '';
  const w = window.open('', '_blank', 'width=720,height=900'); if (!w) return;
  w.document.write(`<!doctype html><html><head><meta charset="utf-8"><title>${esc(title)}</title><style>body{font-family:system-ui,"Noto Sans Khmer",sans-serif;padding:24px;color:#111}h1{font-size:20px}h4{margin:18px 0 6px;color:#555;font-size:13px}img{width:48px;height:48px;object-fit:cover;border-radius:8px}svg{width:14px;height:14px}.sdo-item{display:flex;gap:10px;align-items:center;margin:6px 0}.sdo-item-copy{flex:1;display:flex;flex-direction:column}.sdo-kv{display:grid;grid-template-columns:110px 1fr;gap:4px 10px}button,.sdo-ib,.sdo-steps{display:none!important}.sdo-total{display:flex;justify-content:space-between;font-weight:700;border-top:1px dashed #ccc;margin-top:6px;padding-top:6px}</style></head><body><h1>${esc(document.title.split('|')[0] || '7inOne')} · ${esc(title)}</h1>${panel.innerHTML}</body></html>`);
  w.document.close(); w.focus(); setTimeout(() => w.print(), 300);
}
function exportSellerOrdersCsv() {
  const rows = [['Order', 'Date', 'Product', 'Option', 'Gift', 'Qty', 'Unit price', 'Line total', 'Buyer', 'Phone', 'Address', 'Payment', 'Payment status', 'Status']];
  sellerOrderGroups().forEach(o => o.items.forEach(i => rows.push(['#' + o.id.slice(0, 8).toUpperCase(), o.created ? o.created.toISOString().slice(0, 16).replace('T', ' ') : '', i.products?.title || '', i.variant_label || '', sellerOrderItemGifts(i).join(' · '), i.quantity, i.unit_price, Number(i.unit_price || 0) * Number(i.quantity || 0), o.order.customer_name || '', o.order.customer_phone || '', o.order.delivery_address || '', o.order.payment_method || '', o.order.payment_status || '', i.fulfillment_status || ''])));
  const csv = '﻿' + rows.map(r => r.map(v => '"' + String(v ?? '').replace(/"/g, '""') + '"').join(',')).join('\r\n');
  const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob([csv], { type: 'text/csv;charset=utf-8' })); a.download = 'orders-' + new Date().toISOString().slice(0, 10) + '.csv'; a.click(); setTimeout(() => URL.revokeObjectURL(a.href), 2000);
}
const SELLER_POST_TABS = ['products', 'jobs', 'property'];
const SELLER_PAGE_TITLES = { supplier: 'ផលិតផលអ្នកផ្គត់ផ្គង់', jobs: 'ការប្រកាស', property: 'ការប្រកាស', overview: 'ផ្ទាំងដើម', products: 'ការប្រកាស', orders: 'ការបញ្ជាទិញ', offers: 'សំណើតថ្លៃ', shop: 'ព័ត៌មានហាង' };
function switchSellerTab(tab, filter) {
  if (!tab || tab === 'overview') tab = 'shop';  // «ផ្ទាំងដើម» was removed: the shop page is the first page
  if (tab === 'offers' || tab === 'supplier') tab = 'shop';  // removed from the shop dashboard
  if (tab === 'supplier' && !state.supplierLoaded) { state.supplierLoaded = true; void renderAdminSupplierProducts(); }
  // «ការប្រកាស» opens the first kind the shop has (products, then jobs, then real estate)
  if (tab === 'posts') {
    const kinds = { products: (state.sellerProductCache || []).length, jobs: (state.sellerPosts || []).filter(p => p.type === 'job').length, property: (state.sellerPosts || []).filter(p => SELLER_PROPERTY_TYPES.includes(p.type)).length };
    tab = SELLER_POST_TABS.includes(state.sellerLastPostTab) && kinds[state.sellerLastPostTab] ? state.sellerLastPostTab : (SELLER_POST_TABS.find(k => kinds[k]) || 'products');
  }
  if (SELLER_POST_TABS.includes(tab)) state.sellerLastPostTab = tab;
  state.sellerActiveTab = tab;
  const kindBar = $('sellerKindTabs'); if (kindBar) kindBar.hidden = !SELLER_POST_TABS.includes(tab);
  document.querySelectorAll('#view-seller [data-seller-tab]').forEach(b => b.classList.toggle('is-active', b.dataset.sellerTab === tab));
  document.querySelectorAll('#view-seller [data-seller-panel]').forEach(p => { const show = p.dataset.sellerPanel === tab; if (show && p.hidden) uxIn(p); p.hidden = !show; });
  document.querySelectorAll('#view-seller .sd-sec [data-seller-tab="posts"]').forEach(b => b.classList.toggle('is-active', SELLER_POST_TABS.includes(tab)));
  if (tab === 'products' && filter) {
    state.sellerActiveFilter = filter; state.sellerSelectedProductIds = [];
    document.querySelectorAll('[data-seller-filter]').forEach(b => b.classList.toggle('is-active', b.dataset.sellerFilter === filter));
    renderSellerProductList();
  }
  const activeFilter = tab === 'products' ? (state.sellerActiveFilter || 'all') : '';
  document.querySelectorAll('#view-seller .sd-nav[data-sd-go]').forEach(b => {
    const [t, f] = b.dataset.sdGo.split(':');
    b.classList.toggle('is-active', t === tab || (t === 'posts' && SELLER_POST_TABS.includes(tab)));
  });
  const title = $('sellerPageTitle'); if (title) title.textContent = SELLER_PAGE_TITLES[tab] || '';
  const exportBtn = $('sellerOrdersExport'); if (exportBtn) exportBtn.hidden = tab !== 'orders';
  if (tab !== 'orders') closeSellerOrder();
  syncSellerBarRenew();
  document.querySelector('.sd-sec [data-seller-tab="' + tab + '"]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
}
function syncSellerBarRenew() {
  const btn = $('sellerBarRenew'); if (!btn) return;
  const n = (state.sellerSelectedProductIds || []).length;
  btn.hidden = state.sellerActiveTab !== 'products' || !n;
  const label = btn.querySelector('span:last-child'); if (label) label.textContent = 'Renew ' + n + ' មុខ';
}

function renderSellerShopProfile(vendor) {
  if (!vendor) return;
  state.sellerShopVendor = vendor;
  $('sellerShopName').value = vendor.store_name || '';
  $('sellerShopLocation').value = vendor.store_location || vendor.address || '';
  $('sellerShopDescription').value = vendor.description || '';
  $('sellerShopLogoPreview').innerHTML = vendor.store_logo_url ? `<img src="${esc(vendor.store_logo_url)}" alt="">` : ic('store', 24);
  $('sellerShopCoverPreview').innerHTML = vendor.store_cover_url ? `<img src="${esc(vendor.store_cover_url)}" alt="">` : '<span>រូបគម្របហាង</span>';
  renderSellerShopFields();
}
// «ព័ត៌មានហាង»: each value is plain text with a small ✏️ beside it; tap it to edit just that value in place.
const SHOP_FIELDS = [
  { key: 'store_name', input: 'sellerShopName', label: 'ឈ្មោះហាង', max: 80, required: true },
  { key: 'store_location', input: 'sellerShopLocation', label: 'ទីតាំងហាង', max: 160, placeholder: 'ឧ. បឹងកេងកង ភ្នំពេញ' },
  { key: 'description', input: 'sellerShopDescription', label: 'ការណែនាំហាង', max: 1000, multi: true, placeholder: 'សរសេរអំពីហាងរបស់អ្នក ទំនិញដែលមានលក់ សេវាកម្ម និងអ្វីដែលអតិថិជនគួរដឹង...' }
];
function shopFieldEditor(f, value) {
  const attrs = `data-si-input="${f.key}" maxlength="${f.max}" placeholder="${esc(f.placeholder || '')}"`;
  return `<span class="sd-si-edit">${f.multi ? `<textarea ${attrs} rows="4">${esc(value)}</textarea>` : `<input ${attrs} value="${esc(value)}">`}
    <span class="sd-si-ok"><button type="button" class="sd-si-cancel" data-si-cancel>បោះបង់</button><button type="button" class="sd-si-save" data-si-save="${f.key}">${ic('check', 15)}<span>រក្សាទុក</span></button></span></span>`;
}
function renderSellerShopFields() {
  const v = state.sellerShopVendor || state.me?.vendor || {};
  const editing = state.sellerShopEditing || '';
  const value = f => $(f.input)?.value || '';
  const pen = key => `<button type="button" class="sd-si-pen" data-si-edit="${key}" aria-label="កែ" title="កែ">${ic('edit', 15)}</button>`;
  const name = SHOP_FIELDS[0];
  const head = $('sellerShopStats');
  if (head) head.innerHTML = `${editing === 'store_name' ? shopFieldEditor(name, value(name)) : `<h2 class="sd-si-name"><span>${esc(value(name))}</span>${v.status === 'approved' ? verifiedStoreBadge('') : ''}${pen('store_name')}</h2>`}
    <p class="sd-si-meta">${v.public_shop_id ? '@' + esc(v.public_shop_id) + ' · ' : ''}${esc(state.sellerShopStatsText || '')}</p>`;
  const box = $('sellerShopFields'); if (!box) return;
  box.innerHTML = SHOP_FIELDS.slice(1).map(f => `<div class="sd-si-row${editing === f.key ? ' is-editing' : ''}">
      <span class="sd-si-label">${esc(f.label)}</span>
      ${editing === f.key ? shopFieldEditor(f, value(f)) : `<span class="sd-si-val${value(f) ? '' : ' is-empty'}${f.multi ? ' is-multi' : ''}">${value(f) ? esc(value(f)) : 'មិនទាន់មាន'}${pen(f.key)}</span>`}
    </div>`).join('');
  const field = document.querySelector('#sellerTabShop [data-si-input]');
  if (field) { field.focus(); field.setSelectionRange?.(field.value.length, field.value.length); }
}
async function saveSellerShopProfile(patch = {}, files = {}) {
  const form = new FormData();
  const changed = Object.keys(patch)[0] || (files.logo ? 'logo' : files.cover ? 'cover' : '');
  const photo = files.logo ? document.querySelector('#sellerTabShop .sd-si-logo') : files.cover ? document.querySelector('#sellerTabShop .sd-si-cover') : null;
  photo?.classList.add('ux-uploading');
  const pick = (key, input) => (key in patch ? patch[key] : $(input)?.value || '').trim();
  const name = pick('store_name', 'sellerShopName');
  if (!name) { toast('សូមបញ្ចូលឈ្មោះហាង។', 'error'); return false; }
  form.append('store_name', name);
  form.append('store_location', pick('store_location', 'sellerShopLocation'));
  form.append('description', pick('description', 'sellerShopDescription'));
  if (files.logo) form.append('logo', files.logo);
  if (files.cover) form.append('cover', files.cover);
  try {
    await api('/api/vendor/profile', { method: 'PATCH', body: form });
    state.sellerShopEditing = '';
    await refreshSession(); await renderSeller();
    photo?.classList.remove('ux-uploading');
    uxFlash(changed === 'store_name' ? '#sellerTabShop .sd-si-name' : changed === 'logo' ? '#sellerTabShop .sd-si-logo' : changed === 'cover' ? '#sellerTabShop .sd-si-cover' : document.querySelector(`#sellerTabShop [data-si-edit="${changed}"]`)?.closest('.sd-si-row'));
    toast('បានរក្សាទុកព័ត៌មានហាង។');
    return true;
  } catch (err) { photo?.classList.remove('ux-uploading'); toast(err.message || 'មិនអាចរក្សាទុកព័ត៌មានហាងបានទេ។', 'error'); return false; }
}
document.addEventListener('click', event => {
  const t = event.target; if (!t.closest?.('#sellerTabShop')) return;
  const edit = t.closest('[data-si-edit]'); if (edit) { state.sellerShopEditing = edit.dataset.siEdit; renderSellerShopFields(); return; }
  if (t.closest('[data-si-cancel]')) { state.sellerShopEditing = ''; renderSellerShopFields(); return; }
  const save = t.closest('[data-si-save]');
  if (save) { const input = document.querySelector('#sellerTabShop [data-si-input]'); save.disabled = true; void saveSellerShopProfile({ [save.dataset.siSave]: input?.value || '' }).finally(() => { save.disabled = false; }); }
});
document.addEventListener('keydown', event => {
  const input = event.target.closest?.('#sellerTabShop [data-si-input]'); if (!input) return;
  if (event.key === 'Escape') { state.sellerShopEditing = ''; renderSellerShopFields(); }
  else if (event.key === 'Enter' && input.tagName === 'INPUT') { event.preventDefault(); document.querySelector('#sellerTabShop [data-si-save]')?.click(); }
});

async function renderAdminManagedShop(vendors = null) {
  const panel = $('adminManagedShopPanel');
  if (!panel || !isAdmin()) return;
  try {
    const list = vendors || (await api('/api/admin/vendors')).data || [];
    const shop = list.find(v => v.public_shop_id === 'A001' || v.shop_code === 'A001' || v.store_name === 'AURORA Computer');
    const status = $('adminManagedShopStatus');
    if (!shop) {
      if (status) status.textContent = 'រកមិនឃើញហាង AURORA Computer (A001)។';
      panel.dataset.vendorId = '';
      return;
    }
    panel.dataset.vendorId = shop.id;
    const form = $('adminManagedShopForm');
    form.elements.store_name.value = shop.store_name || '';
    form.elements.store_location.value = shop.store_location || shop.address || '';
    form.elements.description.value = shop.description || '';
    $('adminManagedShopId').value = shop.public_shop_id || shop.shop_code || '—';
    $('adminManagedShopLogoPreview').innerHTML = shop.store_logo_url ? '<img class="h-16 w-16 rounded-full object-cover" src="' + esc(shop.store_logo_url) + '" alt="Shop logo">' : 'មិនទាន់មានរូបសញ្ញា';
    $('adminManagedShopCoverPreview').innerHTML = shop.store_cover_url ? '<img class="h-20 w-full rounded-xl object-cover" src="' + esc(shop.store_cover_url) + '" alt="Shop cover">' : 'មិនទាន់មានគម្រប';
    if (status) status.textContent = shop.store_name + ' · ' + (shop.public_shop_id || 'A001') + ' · ' + shop.status;
  } catch (error) {
    const status = $('adminManagedShopStatus');
    if (status) status.textContent = error.message || 'មិនអាចផ្ទុកព័ត៌មានហាងបានទេ។';
  }
}


async function loadAdminImageWatermark() {
  try {
    const result = await api('/api/admin/image-watermark');
    const value = result.data || {};
    $('imageWatermarkEnabled').checked = value.enabled !== false;
    $('imageWatermarkText').value = value.text || 'Phsar';
    $('imageWatermarkFontSize').value = value.fontSize || 72;
    $('imageWatermarkColor').value = value.color || '#e5e7eb';
    $('imageWatermarkOpacity').value = Math.round((value.opacity || 0.22) * 100);
    window.imageWatermarkPosition = { x: Number.isFinite(Number(value.x)) ? Number(value.x) : 50, y: Number.isFinite(Number(value.y)) ? Number(value.y) : 50 };
    syncImageWatermarkPreview();
  } catch (error) { toast(error.message || 'មិនអាចផ្ទុកការកំណត់ Watermark បានទេ។', 'error'); }
}
function syncImageWatermarkPreview() {
  const marker = $('imageWatermarkPreviewText'), stage = $('imageWatermarkPreview');
  if (!marker || !stage) return;
  const position = window.imageWatermarkPosition || { x: 50, y: 50 };
  const sampleImage = $('imageWatermarkPreviewImage');
  const homeProductImage = (Array.isArray(state.products) ? state.products : []).map(productImage).find(Boolean)
    || document.querySelector('#productGrid .cd-main, #view-home .cd-main')?.currentSrc
    || document.querySelector('#productGrid .cd-main, #view-home .cd-main')?.src
    || '';
  if (sampleImage && homeProductImage && sampleImage.dataset.source !== homeProductImage) {
    sampleImage.src = homeProductImage;
    sampleImage.dataset.source = homeProductImage;
  }
  marker.textContent = $('imageWatermarkText')?.value || 'Phsar';
  marker.style.left = position.x + '%'; marker.style.top = position.y + '%';
  const configuredSize = Math.max(8, Number($('imageWatermarkFontSize')?.value) || 72);
  const stageRect = stage.getBoundingClientRect();
  const imageWidth = sampleImage?.naturalWidth || 0, imageHeight = sampleImage?.naturalHeight || 0;
  const imageScale = imageWidth && imageHeight
    ? Math.max(stageRect.width / imageWidth, stageRect.height / imageHeight)
    : 1;
  const previewFontSize = imageWidth && imageHeight
    ? configuredSize * Math.min(imageWidth, imageHeight) / 1440 * imageScale
    : configuredSize * Math.min(stageRect.width, stageRect.height) / 1440;
  marker.style.fontSize = Math.max(1, previewFontSize) + 'px';
  if (sampleImage && !sampleImage.dataset.watermarkLoadBound) {
    sampleImage.dataset.watermarkLoadBound = 'true';
    sampleImage.addEventListener('load', syncImageWatermarkPreview);
  }
  marker.style.color = $('imageWatermarkColor')?.value || '#ffffff';
  marker.style.textShadow = 'none';
  marker.style.fontWeight = '700';
  const opacity = Math.max(3, Number($('imageWatermarkOpacity')?.value) || 12);
  marker.style.opacity = String(opacity / 100);
  if ($('imageWatermarkOpacityValue')) $('imageWatermarkOpacityValue').textContent = opacity + '%';
  if ($('imageWatermarkPosition')) $('imageWatermarkPosition').textContent = 'X: ' + Math.round(position.x) + '% · Y: ' + Math.round(position.y) + '%';
  marker.style.display = $('imageWatermarkEnabled')?.checked === false ? 'none' : '';
}
function bindImageWatermarkControls() {
  const stage = $('imageWatermarkPreview'), marker = $('imageWatermarkPreviewText');
  if (!stage || !marker || stage.dataset.bound) return;
  stage.dataset.bound = 'true';
  const modal = $('imageWatermarkModal');
  // Keep the fixed dialog outside transformed Admin ancestors so its position is viewport-relative.
  if (modal && modal.parentElement !== document.body) document.body.appendChild(modal);
  const openButton = $('openImageWatermarkSettings');
  const closeModal = () => {
    if (!modal) return;
    modal.hidden = true;
    modal.setAttribute('aria-hidden', 'true');
    document.body.classList.remove('admin-watermark-modal-open');
    openButton?.focus();
  };
  const openModal = () => {
    if (!modal) return;
    modal.hidden = false;
    modal.setAttribute('aria-hidden', 'false');
    document.body.classList.add('admin-watermark-modal-open');
    syncImageWatermarkPreview();
    modal.querySelector('.admin-watermark-close')?.focus();
  };
  openButton?.addEventListener('click', openModal);
  modal?.querySelectorAll('[data-close-watermark-modal]').forEach(button => button.addEventListener('click', closeModal));
  if (!document.body.dataset.watermarkEscapeBound) {
    document.body.dataset.watermarkEscapeBound = 'true';
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && !$('imageWatermarkModal')?.hidden) {
        $('imageWatermarkModal').hidden = true;
        $('imageWatermarkModal').setAttribute('aria-hidden', 'true');
        document.body.classList.remove('admin-watermark-modal-open');
        $('openImageWatermarkSettings')?.focus();
      }
    });
  }
  ['imageWatermarkText','imageWatermarkFontSize','imageWatermarkColor','imageWatermarkOpacity','imageWatermarkEnabled'].forEach(id => $(id)?.addEventListener('input', syncImageWatermarkPreview));
  let dragging = false;
  marker.addEventListener('pointerdown', event => { dragging = true; marker.setPointerCapture(event.pointerId); event.preventDefault(); });
  marker.addEventListener('pointermove', event => {
    if (!dragging) return;
    const rect = stage.getBoundingClientRect();
    window.imageWatermarkPosition = { x: Math.min(100, Math.max(0, (event.clientX - rect.left) / rect.width * 100)), y: Math.min(100, Math.max(0, (event.clientY - rect.top) / rect.height * 100)) };
    syncImageWatermarkPreview();
  });
  ['pointerup','pointercancel','lostpointercapture'].forEach(name => marker.addEventListener(name, () => { dragging = false; }));
  $('saveImageWatermark')?.addEventListener('click', async () => {
    const position = window.imageWatermarkPosition || { x: 50, y: 50 };
    const payload = { enabled: Boolean($('imageWatermarkEnabled')?.checked), text: $('imageWatermarkText')?.value || 'Phsar', fontSize: Number($('imageWatermarkFontSize')?.value) || 12, color: $('imageWatermarkColor')?.value || '#ffffff', opacity: (Number($('imageWatermarkOpacity')?.value) || 12) / 100, x: position.x, y: position.y };
    try { await api('/api/admin/image-watermark', { method: 'PATCH', body: JSON.stringify(payload) }); toast('បានរក្សាទុក Watermark ជោគជ័យ។'); closeModal(); }
    catch (error) { toast(error.message || 'មិនអាចរក្សាទុក Watermark បានទេ។', 'error'); }
  });
}

// ===== Admin page: one section at a time (sidebar on PC, icon tabs on phone) =====
const ADMIN_PANEL_TITLES = { system: 'ស្ថានភាពប្រព័ន្ធ', moderation: 'ពិនិត្យការផុស', applications: 'ពាក្យស្នើសុំអ្នកលក់', shop: 'ហាងផ្លូវការ', brand: 'Brand & បដា', safety: 'ការណែនាំសុវត្ថិភាព', watermark: 'Watermark រូបភាព' };
function switchAdminPanel(key) {
  if (!ADMIN_PANEL_TITLES[key]) key = 'system';
  state.adminPanel = key;
  document.querySelectorAll('#view-admin [data-admin-panel]').forEach(panel => {
    const show = panel.dataset.adminPanel === key;
    if (show && panel.hidden) uxIn(panel);
    panel.hidden = !show;
    panel.setAttribute('aria-hidden', show ? 'false' : 'true');
    panel.classList.toggle('is-active', show);
  });
  document.querySelectorAll('#view-admin [data-admin-go]').forEach(b => b.classList.toggle('is-active', b.dataset.adminGo === key));
  const title = $('adminPageTitle'); if (title) title.textContent = ADMIN_PANEL_TITLES[key];
  document.querySelector('#view-admin .ad-tabs [data-admin-go="' + key + '"]')?.scrollIntoView({ block: 'nearest', inline: 'center', behavior: 'smooth' });
  if (key === 'moderation' && !state.modLoaded) void renderModeration();
  if (key === 'applications' && state.adminVendors && !$('adminApplications')?.children.length) renderAdminApplications();
}
document.addEventListener('click', event => {
  const go = event.target.closest?.('#view-admin [data-admin-go]');
  if (!go) return;
  switchAdminPanel(go.dataset.adminGo);
  if (isAdmin() && state.adminLoadedFor !== state.session?.user?.id) void renderAdmin();
});
function renderAdminApplications() {
  const vendors = state.adminVendors || [];
  // «រង់ចាំ» = only requests an admin can act on (same rule as the count card and badge).
  // Shops that registered without a document are listed apart, so the numbers always match.
  const groups = { pending: vendors.filter(v => v.status === 'pending' && v.document_url), approved: vendors.filter(v => v.status === 'approved'), rejected: vendors.filter(v => ['rejected', 'blocked'].includes(v.status)), nodoc: vendors.filter(v => v.status === 'pending' && !v.document_url) };
  if (!groups.nodoc.length) delete groups.nodoc;
  const tab = groups[state.adminAppTab] ? state.adminAppTab : 'pending';
  const labels = { pending: 'រង់ចាំ', approved: 'បានអនុម័ត', rejected: 'បានបដិសេធ / បិទ', nodoc: 'មិនទាន់ដាក់ឯកសារ' };
  const statusText = { pending: 'រង់ចាំ', approved: 'បានអនុម័ត', rejected: 'បានបដិសេធ', blocked: 'បានបិទ' };
  const box = $('adminApplications'); if (!box) return;
  box.innerHTML = `<div class="ad-seg" role="tablist">${Object.keys(groups).map(k => `<button type="button" class="${k === tab ? 'is-active' : ''}" data-admin-app-tab="${k}">${esc(labels[k])} <small>${groups[k].length}</small></button>`).join('')}</div>
    ${groups[tab].map(v => `<div class="ad-row" data-admin-vendor="${esc(v.id)}">
      <span class="ad-shop-logo">${v.store_logo_url ? `<img src="${esc(v.store_logo_url)}" alt="">` : esc(Array.from(v.store_name || '?').slice(0, 2).join('').toUpperCase())}</span>
      <span class="ad-row-main"><b>${esc(v.store_name || '')}</b><small>${[v.public_shop_id ? 'ID ' + v.public_shop_id : '', v.contact_phone, normalizeKhLocation(v.store_location || v.address || ''), v.created_at ? fmtDate(v.created_at) : ''].filter(Boolean).map(esc).join(' · ')}</small></span>
      ${v.document_url ? `<a class="ad-doc" href="${esc(v.document_url)}" target="_blank" rel="noopener" title="មើលឯកសារ" aria-label="មើលឯកសារ">${ic('file', 18)}<span>ឯកសារ</span></a>` : '<span class="ad-muted">គ្មានឯកសារ</span>'}
      <span class="ad-row-acts">${v.status === 'pending' && v.document_url ? `<button type="button" class="ad-quiet" data-admin-review="rejected" data-id="${esc(v.id)}">បដិសេធ</button><button type="button" class="ad-line" data-admin-review="approved" data-id="${esc(v.id)}">${ic('check', 14)} អនុម័ត</button>` : `<span class="ad-state is-${esc(v.status)}">${esc(statusText[v.status] || v.status)}</span>`}</span>
    </div>`).join('') || '<p class="ad-empty">មិនមានពាក្យស្នើសុំក្នុងផ្នែកនេះទេ។</p>'}`;
}
document.addEventListener('click', event => {
  const t = event.target.closest?.('[data-admin-app-tab]'); if (!t) return;
  state.adminAppTab = t.dataset.adminAppTab; renderAdminApplications(); uxIn($('adminApplications'));
});

// ===== «ពិនិត្យការផុស» =====
const MOD_REASONS = { fake: 'ព័ត៌មានក្លែងក្លាយ / បោកប្រាស់', banned: 'ទំនិញហាមឃាត់', image: 'រូបភាពមិនសមរម្យ', spam: 'ផុសស្ទួន / Spam', other: 'ផ្សេងៗ' };
const MOD_MAX = 3;
function modPostPrice(p) {
  if (p.type === 'job') return p.price != null ? (p.price_max ? money(p.price) + ' – ' + money(p.price_max) : money(p.price)) : 'តាមការចរចា';
  return p.price != null ? money(p.price) : '';
}
function modPostRow(p, { select = false, big = false } = {}) {
  const shop = p.vendor?.store_name ? `ហាង ${esc(p.vendor.store_name)}${p.vendor.public_shop_id ? ' · ' + esc(p.vendor.public_shop_id) : ''}` : (p.owner?.display_name ? 'គណនី ' + esc(p.owner.display_name) : '');
  return `<div class="ad-row ad-post${big ? ' is-big' : ''}" data-mod-row="${esc(p.type)}:${esc(p.id)}">
    ${select ? `<label class="ad-check"><input type="checkbox" data-mod-select="${esc(p.type)}:${esc(p.id)}"><span></span></label>` : ''}
    <span class="ad-thumb">${p.image_url ? `<img src="${esc(p.image_url)}" alt="" loading="lazy">` : ic(p.type === 'job' ? 'briefcase' : p.type === 'product' ? 'package' : 'home', 20)}</span>
    <span class="ad-row-main"><b>${esc(p.title || p.type_label)}</b>
      <small><span class="ad-code">${esc(p.code)}</span> · <span>${esc(p.type_label)}</span>${modPostPrice(p) ? ' · ' + esc(modPostPrice(p)) : ''} · ${esc(fmtDate(p.created_at))}${p.status && p.status !== 'active' ? ' · ' + esc(p.status) : ''}${p.reports ? ` · <span class="ad-flag">${ic('flag', 12)} ${p.reports} រាយការណ៍</span>` : ''}</small>
      ${!select && shop ? `<small>${shop}</small>` : ''}
      ${p.reasons?.length ? `<small class="ad-reasons">“${esc(p.reasons.slice(0, 2).join('” · “'))}”</small>` : ''}
    </span>
    <span class="ad-row-acts">
      <button type="button" class="ad-ib" data-mod-open="${esc(p.type)}:${esc(p.id)}" title="មើល" aria-label="មើល">${ic('eye', 17)}</button>
      ${p.reports && !select ? `<button type="button" class="ad-quiet" data-mod-dismiss="${esc(p.type)}:${esc(p.id)}">មិនអីទេ</button>` : ''}
      ${big ? `<button type="button" class="ad-danger-line" data-mod-delete="${esc(p.type)}:${esc(p.id)}">${ic('trash', 15)} លុបភ្លាម</button>` : `<button type="button" class="ad-ib is-danger" data-mod-delete="${esc(p.type)}:${esc(p.id)}" title="លុប" aria-label="លុប">${ic('trash', 17)}</button>`}
    </span>
  </div>`;
}
function modFind(key) { return (state.modPosts || []).find(p => p.type + ':' + p.id === key); }
async function renderModeration(q = state.modQuery || '') {
  const box = $('adminModResult'); if (!box) return;
  state.modLoaded = true; state.modQuery = q;
  box.innerHTML = '<div class="ad-loading"><span class="skeleton"></span><span class="skeleton"></span><span class="skeleton"></span></div>';
  try {
    if (!q) {
      const res = await api('/api/admin/moderation/reports');
      state.modPosts = res.data || [];
      syncReportsBadge(res.total || 0);
      box.innerHTML = `<p class="ad-sec">${ic('flag', 14)} ការផុសដែលអ្នកប្រើរាយការណ៍ <small>${state.modPosts.length}</small></p>` +
        (state.modPosts.map(p => modPostRow(p)).join('') || '<p class="ad-empty">គ្មានការរាយការណ៍ថ្មីទេ 🎉</p>');
    } else {
      const { data } = await api('/api/admin/moderation/search?q=' + encodeURIComponent(q));
      if (data.kind === 'none') { state.modPosts = []; box.innerHTML = '<p class="ad-empty">រកមិនឃើញហាង ឬការផុសនេះទេ។</p>'; }
      else if (data.kind === 'shops') {
        state.modPosts = [];
        box.innerHTML = `<p class="ad-sec">រកឃើញហាង ${data.shops.length}</p>` + data.shops.map(v => `<button type="button" class="ad-row ad-pick" data-mod-q="${esc(v.public_shop_id || v.store_name)}"><span class="ad-shop-logo">${v.store_logo_url ? `<img src="${esc(v.store_logo_url)}" alt="">` : esc(Array.from(v.store_name || '?')[0])}</span><span class="ad-row-main"><b>${esc(v.store_name)}</b><small>${esc(v.public_shop_id || '')}${v.status === 'blocked' ? ' · បានបិទ' : ''}</small></span>${ic('chevron-right', 16)}</button>`).join('');
      } else if (data.kind === 'posts') {
        state.modPosts = data.posts || [];
        box.innerHTML = state.modPosts.length ? `<p class="ad-sec">រកឃើញការផុស ${state.modPosts.length}</p>` + state.modPosts.map(p => modPostRow(p, { big: true })).join('') : '<p class="ad-empty">រកមិនឃើញការផុសដែលមានកូដនេះទេ។</p>';
      } else {
        const v = data.shop; state.modShop = v; state.modPosts = data.posts || [];
        const kinds = [['all', 'ទាំងអស់'], ['product', 'ផលិតផល'], ['job', 'ការងារ'], ['property', 'អចលនទ្រព្យ'], ['other', 'ផ្សេងៗ']];
        const kindOf = p => ['product', 'job', 'property'].includes(p.type) ? p.type : 'other';
        const counts = Object.fromEntries(kinds.map(([k]) => [k, k === 'all' ? state.modPosts.length : state.modPosts.filter(p => kindOf(p) === k).length]));
        const kind = counts[state.modKind] ? state.modKind : 'all';
        const list = state.modPosts.filter(p => kind === 'all' || kindOf(p) === kind);
        const blocked = v.status === 'blocked';
        box.innerHTML = `<div class="ad-shead">
            <span class="ad-shop-logo is-big">${v.store_logo_url ? `<img src="${esc(v.store_logo_url)}" alt="">` : esc(Array.from(v.store_name || '?').slice(0, 2).join(''))}</span>
            <span class="ad-row-main"><b>${esc(v.store_name)}${blocked ? ' <em class="ad-state is-blocked">បានបិទ</em>' : ''}</b><small>${[v.public_shop_id ? 'ID ' + v.public_shop_id : '', v.contact_phone, normalizeKhLocation(v.store_location || v.address || ''), state.modPosts.length + ' ផុស'].filter(Boolean).map(x => '<span>' + esc(x) + '</span>').join(' · ')}</small>
              <span class="ad-strikes">${Array.from({ length: MOD_MAX }, (_, i) => `<i class="${i < data.strikes ? (data.strikes >= MOD_MAX ? 'is-red' : 'is-on') : ''}"></i>`).join('')}<small>ការព្រមាន ${data.strikes}/${MOD_MAX}</small></span></span>
            ${blocked ? `<button type="button" class="ad-line" data-mod-unblock="${esc(v.user_id)}">${ic('check', 15)} បើកហាងវិញ</button>` : `<button type="button" class="ad-danger-line" data-mod-block="${esc(v.id)}">${ic('ban', 15)} បិទហាង</button>`}
          </div>
          <div class="ad-seg">${kinds.filter(([k]) => counts[k] || k === 'all').map(([k, l]) => `<button type="button" class="${k === kind ? 'is-active' : ''}" data-mod-kind="${k}">${esc(l)} <small>${counts[k]}</small></button>`).join('')}</div>
          ${list.length ? `<div class="ad-bulk"><label class="ad-check"><input type="checkbox" data-mod-all><span></span></label><span>ជ្រើសទាំងអស់</span><span class="ad-sp"></span><button type="button" class="ad-danger-text" data-mod-bulk disabled>${ic('trash', 15)} លុបដែលបានជ្រើស <b data-mod-count></b></button></div>` : ''}
          ${list.map(p => modPostRow(p, { select: true })).join('') || '<p class="ad-empty">ហាងនេះមិនទាន់មានការផុសទេ។</p>'}`;
      }
    }
    uxIn(box);
  } catch (error) {
    state.modLoaded = false;
    box.innerHTML = `<p class="ad-empty is-error">${esc(error.message || 'មិនអាចផ្ទុកបានទេ')}</p>`;
  }
}
function syncReportsBadge(n) {
  ['adminReportsBadge', 'adminReportsBadgeTab'].forEach(id => { const b = $(id); if (b) { b.textContent = n > 99 ? '99+' : String(n || ''); b.hidden = !n; } });
}
function syncModBulk() {
  const picked = document.querySelectorAll('#adminModResult [data-mod-select]:checked').length;
  const btn = document.querySelector('#adminModResult [data-mod-bulk]'); if (!btn) return;
  btn.disabled = !picked; btn.querySelector('[data-mod-count]').textContent = picked ? '(' + picked + ')' : '';
}
// Delete dialog: reason chips, note for the owner, «ការព្រមាន N/3».
function modDeleteDialog(posts) {
  return new Promise(resolve => {
    let dlg = $('modDeleteDialog');
    if (!dlg) { dlg = document.createElement('div'); dlg.id = 'modDeleteDialog'; dlg.className = 'ad-dlg'; document.body.appendChild(dlg); }
    const first = posts[0];
    const strikes = Math.max(0, ...posts.map(p => Number(p.strikes || 0)));
    const next = Math.min(MOD_MAX, strikes + 1);
    const owners = new Set(posts.map(p => p.owner_id).filter(Boolean)).size;
    dlg.innerHTML = `<div class="ad-dlg-dim" data-mdlg-close></div><form class="ad-dlg-box" role="dialog" aria-modal="true" aria-labelledby="modDlgTitle">
      <h3 id="modDlgTitle">${posts.length > 1 ? 'លុបការផុស ' + posts.length : 'លុបការផុស'}</h3>
      <div class="ad-dlg-post">${posts.length > 1 ? `<span class="ad-thumb">${ic('trash', 20)}</span><span class="ad-row-main"><b>${posts.length} ការផុស</b><small>${esc(posts.slice(0, 3).map(p => p.code).join(' · '))}${posts.length > 3 ? ' …' : ''}</small></span>` : `<span class="ad-thumb">${first.image_url ? `<img src="${esc(first.image_url)}" alt="">` : ic('package', 20)}</span><span class="ad-row-main"><b>${esc(first.title || first.type_label)}</b><small><span class="ad-code">${esc(first.code)}</span>${first.vendor?.store_name ? ' · ' + esc(first.vendor.store_name) : ''}</small></span>`}</div>
      <p class="ad-lbl">មូលហេតុ</p>
      <div class="ad-chips">${Object.entries(MOD_REASONS).map(([k, l], i) => `<label><input type="radio" name="reason" value="${k}" ${i === 0 ? 'checked' : ''}><span>${esc(l)}</span></label>`).join('')}</div>
      <p class="ad-lbl">ពាក្យណែនាំទៅម្ចាស់ (មិនចាំបាច់)</p>
      <textarea name="note" maxlength="600" rows="2" placeholder="ឧ. សូមប្រើរូបថតពិតរបស់ទំនិញ"></textarea>
      ${owners ? `<div class="ad-warn${next >= MOD_MAX ? ' is-red' : ''}"><span class="ad-strikes">${Array.from({ length: MOD_MAX }, (_, i) => `<i class="${i < next ? (next >= MOD_MAX ? 'is-red' : 'is-on') : ''}"></i>`).join('')}</span><span>${next >= MOD_MAX ? 'លើកទី ' + MOD_MAX + ' — ហាង/គណនីនឹងត្រូវបិទដោយស្វ័យប្រវត្តិ' : 'នេះជាការព្រមានលើកទី ' + next + '/' + MOD_MAX + ' · លើកទី ' + MOD_MAX + ' ហាងនឹងត្រូវបិទ'}</span></div>` : ''}
      <div class="ad-dlg-foot"><button type="button" class="ad-quiet" data-mdlg-close>បោះបង់</button><button type="submit" class="ad-danger-line">${ic('trash', 15)} លុប និងជូនដំណឹង</button></div>
    </form>`;
    const close = value => { dlg.classList.remove('is-open'); setTimeout(() => { dlg.hidden = true; }, 160); resolve(value); };
    dlg.hidden = false; requestAnimationFrame(() => dlg.classList.add('is-open'));
    dlg.querySelectorAll('[data-mdlg-close]').forEach(b => b.addEventListener('click', () => close(null)));
    dlg.querySelector('form').addEventListener('submit', event => {
      event.preventDefault();
      const f = new FormData(event.currentTarget);
      close({ reason: f.get('reason') || 'other', note: String(f.get('note') || '').trim(), submitter: event.submitter });
    });
    dlg.onkeydown = e => { if (e.key === 'Escape') close(null); };
    dlg.querySelector('textarea')?.focus({ preventScroll: true });
  });
}
async function modDelete(posts) {
  if (!posts.length) return;
  const choice = await modDeleteDialog(posts);
  if (!choice) return;
  try {
    const { data } = await api('/api/admin/moderation/delete', { method: 'POST', body: JSON.stringify({ items: posts.map(p => ({ type: p.type, id: p.id })), reason: choice.reason, note: choice.note }) });
    await Promise.all(posts.map(p => uxRemove(document.querySelector(`#adminModResult [data-mod-row="${CSS.escape(p.type + ':' + p.id)}"]`))));
    const owner = data.owners?.[0];
    toast(owner?.blocked ? 'បានលុប · ហាង/គណនីត្រូវបានបិទ (លើកទី ' + owner.strike + ')' : owner ? 'បានលុប និងជូនដំណឹង · ការព្រមាន ' + owner.strike + '/' + (data.max_strikes || MOD_MAX) : 'បានលុបការផុស', owner?.blocked ? 'warning' : 'success');
    await renderModeration();
  } catch (error) { toast(error.message || 'មិនអាចលុបការផុសបានទេ។', 'error'); }
}
document.addEventListener('click', async event => {
  const t = event.target; if (!t.closest?.('#adminModResult, #adminModSearchRun')) return;
  if (t.closest('#adminModSearchRun')) { void renderModeration($('adminModSearch').value.trim()); return; }
  const pick = t.closest('[data-mod-q]'); if (pick) { $('adminModSearch').value = pick.dataset.modQ; void renderModeration(pick.dataset.modQ); return; }
  const kind = t.closest('[data-mod-kind]'); if (kind) { state.modKind = kind.dataset.modKind; void renderModeration(); return; }
  const open = t.closest('[data-mod-open]');
  if (open) { const [type, id] = open.dataset.modOpen.split(':'); if (type === 'product') void openProduct(id); else void openMarketplaceListing(type === 'job' ? 'job' : 'real_estate', id); return; }
  const del = t.closest('[data-mod-delete]'); if (del) { void modDelete([modFind(del.dataset.modDelete)].filter(Boolean)); return; }
  if (t.closest('[data-mod-bulk]')) { void modDelete([...document.querySelectorAll('#adminModResult [data-mod-select]:checked')].map(x => modFind(x.dataset.modSelect)).filter(Boolean)); return; }
  const dismiss = t.closest('[data-mod-dismiss]');
  if (dismiss) {
    const [type, id] = dismiss.dataset.modDismiss.split(':');
    try { await api('/api/admin/moderation/reports/dismiss', { method: 'POST', body: JSON.stringify({ type, id }) }); await uxRemove(dismiss.closest('.ad-row')); void renderModeration(); } catch (error) { toast(error.message, 'error'); }
    return;
  }
  const block = t.closest('[data-mod-block]');
  if (block) {
    if (!(await appDialog({ mode: 'confirm', title: 'បិទហាង', message: 'ហាងនេះនឹងលែងបង្ហាញ ហើយមិនអាចលក់បានទៀតទេ។ បន្តដែរឬទេ?', confirmLabel: 'បិទហាង', danger: true }))) return;
    try { await api('/api/admin/vendors/' + encodeURIComponent(block.dataset.modBlock), { method: 'PATCH', body: JSON.stringify({ status: 'blocked', review_note: 'បិទដោយអ្នកគ្រប់គ្រង' }) }); toast('បានបិទហាង'); await renderModeration(); } catch (error) { toast(error.message, 'error'); }
    return;
  }
  const unblock = t.closest('[data-mod-unblock]');
  if (unblock) { try { await api('/api/admin/moderation/unblock', { method: 'POST', body: JSON.stringify({ user_id: unblock.dataset.modUnblock }) }); toast('បានបើកហាងវិញ'); await renderModeration(); } catch (error) { toast(error.message, 'error'); } }
});
document.addEventListener('change', event => {
  const all = event.target.closest?.('#adminModResult [data-mod-all]');
  if (all) document.querySelectorAll('#adminModResult [data-mod-select]').forEach(x => { x.checked = all.checked; });
  if (event.target.closest?.('#adminModResult')) syncModBulk();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Enter' && event.target.id === 'adminModSearch') { event.preventDefault(); void renderModeration(event.target.value.trim()); }
});

async function renderAdmin() {
  if (!isAdmin()) return;
  state.adminLoadedFor = state.session?.user?.id;
  const meName = profileName();
  if ($('adminMeName')) $('adminMeName').textContent = meName;
  document.querySelectorAll('[data-admin-me-name]').forEach(n => { n.textContent = meName; });
  switchAdminPanel(state.adminPanel || 'system');
  api('/api/admin/moderation/reports').then(res => syncReportsBadge(res.total || 0)).catch(() => {});
  const b = state.siteBranding;
  $('brandTitleInput').value = b.siteTitle || '7inOne';
  $('brandSubtitleInput').value = b.siteSubtitle || '';
  $('heroBadgeInput').value = b.heroBadge || '';
  $('heroTitleInput').value = b.heroTitle || '';
  $('heroSubtitleInput').value = b.heroSubtitle || '';
  $('maintenanceToggle').checked = state.maintenanceMode;
  $('maintenanceMessageInput').value = state.maintenanceMessage;
  if ($('buyerSafetyTipsInput')) $('buyerSafetyTipsInput').value = buyerSafetyTips().join('\n');
  loadAdminImageWatermark();

  // All Admin sections are regular panels; edit forms use their own focused dialogs.
  const managedPanel = $('adminManagedShopPanel');
  if (managedPanel && managedPanel.dataset.bound !== 'true') {
    managedPanel.dataset.bound = 'true';
    const shopModal = $('adminManagedShopModal');
    const closeShopModal = () => {
      if (!shopModal) return;
      shopModal.hidden = true;
      shopModal.setAttribute('aria-hidden', 'true');
    };
    const openShopModal = () => {
      if (!managedPanel.dataset.vendorId) return toast('មិនទាន់រកឃើញហាង AURORA Computer។', 'warning');
      if (!shopModal) return;
      shopModal.hidden = false;
      shopModal.setAttribute('aria-hidden', 'false');
      requestAnimationFrame(() => {
        shopModal.scrollIntoView({ block: 'nearest', behavior: 'smooth' });
        shopModal.querySelector('input[name="store_name"]')?.focus({ preventScroll: true });
      });
    };
    $('adminManagedShopReload')?.addEventListener('click', () => void renderAdminManagedShop());
    $('adminManagedShopEdit')?.addEventListener('click', openShopModal);
    $('adminManagedShopOpen')?.addEventListener('click', () => {
      const vendorId = managedPanel.dataset.vendorId;
      if (vendorId) { location.hash = 'store/' + encodeURIComponent(vendorId); }
      else toast('មិនទាន់រកឃើញហាង AURORA Computer។', 'warning');
    });
    shopModal?.querySelectorAll('[data-admin-shop-close]').forEach(button => button.addEventListener('click', closeShopModal));
    shopModal?.querySelector('.admin-official-shop-dialog')?.addEventListener('click', event => event.stopPropagation());
    document.addEventListener('keydown', event => {
      if (event.key === 'Escape' && shopModal && !shopModal.hidden) closeShopModal();
    });
    $('adminManagedShopForm')?.addEventListener('submit', async event => {
      event.preventDefault();
      const vendorId = managedPanel.dataset.vendorId;
      if (!vendorId) return toast('មិនទាន់រកឃើញហាង AURORA Computer។', 'error');
      const form = event.currentTarget;
      const payload = new FormData();
      payload.append('store_name', form.elements.store_name.value || '');
      payload.append('store_location', form.elements.store_location.value || '');
      payload.append('description', form.elements.description.value || '');
      if (form.elements.logo.files[0]) payload.append('logo', form.elements.logo.files[0]);
      if (form.elements.cover.files[0]) payload.append('cover', form.elements.cover.files[0]);
      const button = form.querySelector('button[type="submit"]');
      if (button) button.disabled = true;
      try {
        await api('/api/admin/vendors/' + encodeURIComponent(vendorId) + '/profile', { method: 'PATCH', body: payload });
        form.elements.logo.value = '';
        form.elements.cover.value = '';
        toast('បានរក្សាទុកព័ត៌មាន AURORA Computer។');
        await renderAdminManagedShop();
        closeShopModal();
      } catch (error) {
        toast(error.message || 'មិនអាចរក្សាទុកព័ត៌មានហាងបានទេ។', 'error');
      } finally { if (button) button.disabled = false; }
    });
  }
  try {
    const res = await api('/api/admin/vendors');
    const vendors = res.data || [];
    $('adminPendingCount').textContent = vendors.filter((v) => v.status === 'pending' && v.document_url).length;
    $('adminApprovedCount').textContent = vendors.filter((v) => v.status === 'approved').length;
    $('adminRejectedCount').textContent = vendors.filter((v) => ['rejected', 'blocked'].includes(v.status)).length;
    state.adminVendors = vendors;
    renderAdminApplications();
    document.querySelectorAll('[data-admin-pending-badge]').forEach(badge => { const n = vendors.filter(v => v.status === 'pending' && v.document_url).length; badge.textContent = n; badge.hidden = !n; });
    await renderAdminManagedShop(vendors);
  } catch (e) {
    const message = e?.message || 'មិនអាចផ្ទុកទិន្នន័យអ្នកគ្រប់គ្រងបានទេ។';
    const applications = $('adminApplications');
    const shopStatus = $('adminManagedShopStatus');
    if (applications) applications.innerHTML = '<p class="ad-empty is-error">' + esc(message) + '</p>';
    if (shopStatus) shopStatus.textContent = message;
    state.adminLoadedFor = null;
    toast('មិនអាចផ្ទុកអ្នកគ្រប់គ្រង៖ ' + message, 'error');
  }
}

/* --------------------------------------------------------------------------
   12. Unified Buyer / Seller Chat System
   -------------------------------------------------------------------------- */
function scrollSellerChatToBottom() {
  const target = $('sellerChatMessages');
  if (!target) return;
  const apply = () => { target.scrollTop = target.scrollHeight; };
  apply();
  requestAnimationFrame(() => { apply(); setTimeout(apply, 60); });
}

function renderSellerChatDraftProduct() {
  const banner = $('sellerChatProductBanner');
  if (!banner) return;
  const p = state.chatDraftProduct;
  if (!p) {
    banner.classList.add('hidden');
    banner.classList.remove('is-closing');
    banner.innerHTML = '';
    return;
  }
  const img = productImage(p);
  banner.classList.remove('hidden', 'is-closing');
  banner.innerHTML = `
    <div class="seller-chat-draft-thumb">${img ? `<img src="${esc(img)}" alt="">` : ic('bag', 20)}</div>
    <div class="seller-chat-draft-meta"><small>សួរអំពីផលិតផលនេះ</small><b>${esc(p.title || 'ផលិតផល')}</b><strong>${money(p.price)}</strong></div>
    <button type="button" class="seller-chat-draft-close" data-dismiss-draft-product aria-label="ដកផលិតផលចេញ">${ic('x', 14)}</button>`;
}

function dismissSellerChatDraftProduct() {
  const banner = $('sellerChatProductBanner');
  if (!banner || banner.classList.contains('hidden')) { state.chatDraftProduct = null; return; }
  banner.classList.add('is-closing');
  setTimeout(() => { state.chatDraftProduct = null; renderSellerChatDraftProduct(); }, 230);
}

function renderSellerChatMessages(messages, forceScroll = false) {
  const target = $('sellerChatMessages');
  if (!target) return;
  const wasNearBottom = forceScroll || (target.scrollHeight - target.scrollTop - target.clientHeight < 110);

  target.innerHTML = (messages || []).map((msg) => {
    const own = msg.sender_role === state.chatMode;
    const senderIsShop = msg.sender_role === 'seller';
    const participant = state.chatConversation || {};
    const senderName = senderIsShop
      ? (participant.vendor?.store_name || 'ហាងអ្នកលក់')
      : (participant.buyer?.display_name || 'អ្នកទិញ');
    const senderAvatar = senderIsShop ? participant.vendor?.store_logo_url : participant.buyer?.avatar_url;
    const avatar = senderAvatar
      ? `<img class="seller-chat-message-avatar" src="${esc(senderAvatar)}" alt="${esc(senderName)}">`
      : `<span class="seller-chat-message-avatar seller-chat-message-avatar-fallback">${ic(senderIsShop ? 'store' : 'user', 15)}</span>`;
    let content = '';
    if (msg.message_type === 'product') {
      const prod = msg.product || null;
      const img = prod?.image_url
        ? `<img src="${esc(prod.image_url)}" alt="${esc(prod.title || 'ផលិតផល')}" loading="lazy">`
        : `<span class="seller-chat-product-placeholder">${ic('bag', 24)}</span>`;
      content = `<article class="seller-chat-product-card" ${prod?.id ? `data-chat-product-id="${esc(prod.id)}"` : ''}>${img}<div class="seller-chat-product-info"><small>ផលិតផលដែលបានសួរ</small><b>${esc(prod?.title || msg.body || 'ផលិតផល')}</b>${prod ? `<strong>${money(prod.price)}</strong>` : '<span class="seller-chat-product-unavailable">ព័ត៌មានផលិតផលមិនទាន់មាន</span>'}</div></article>`;
    } else if (msg.message_type === 'image' && (msg.media_url || msg.local_image_url)) {
      const src = msg.local_image_url || msg.media_url;
      content = `<img class="seller-chat-image" src="${esc(src)}" alt="រូបភាពក្នុងសារ" loading="lazy" role="button" tabindex="0" aria-label="មើលរូបភាពធំ">`;
    } else {
      content = `<p>${esc(msg.body || '').replace(/\n/g, '<br>')}</p>`;
    }
    const time = esc(new Date(msg.created_at).toLocaleTimeString('km-KH', { hour: '2-digit', minute: '2-digit' }));
    return `<div class="seller-chat-message-row ${own ? 'own' : 'other'}">${own ? '' : avatar}<div class="seller-chat-bubble ${own ? 'own' : 'other'}">${content}<small>${time}</small></div>${own ? avatar : ''}</div>`;
  }).join('') || '<p class="py-8 text-center text-xs text-slate-400">មិនទាន់មានសារទេ។ សូមចាប់ផ្ដើមសន្ទនា។</p>';

  if (wasNearBottom) scrollSellerChatToBottom();
}

function renderSellerChatInbox() {
  const target = $('sellerChatInboxList');
  if (!target) return;
  const total = state.chatInbox.reduce((sum, row) => sum + Number(row.unread_count || 0), 0);
  const badge = $('sellerChatUnreadBadge');
  badge.textContent = total > 99 ? '99+' : String(total);
  badge.classList.toggle('hidden', !total);

  // Archived chats stay out of the inbox until a new message arrives (server decides `archived`).
  const archivedCount = state.chatInbox.filter(chat => chat.archived).length;
  const showArchived = Boolean(state.chatShowArchived && archivedCount);
  if (!archivedCount) state.chatShowArchived = false;
  const rows = state.chatInbox.filter(chat => Boolean(chat.archived) === showArchived);
  const head = $('sellerChatInboxTitle');
  if (head) head.textContent = showArchived ? 'បណ្ណសារ' : 'ប្រអប់សារ';
  const toggle = $('sellerChatArchiveToggle');
  if (toggle) {
    toggle.hidden = !archivedCount;
    toggle.textContent = showArchived ? '← ប្រអប់សារ' : 'បណ្ណសារ (' + archivedCount + ')';
  }
  target.innerHTML = rows.map((chat) => {
    // Show the other participant: shop identity to buyers, personal identity to shop owners.
    const otherIsShop = String(chat.other_role || '').toLowerCase() === 'seller';
    const displayName = otherIsShop
      ? (chat.vendor?.store_name || 'ហាងអ្នកលក់')
      : (chat.buyer?.display_name || chat.other_name || 'អ្នកប្រើប្រាស់');
    const avatarUrl = otherIsShop ? chat.vendor?.store_logo_url : chat.buyer?.avatar_url;
    const img = avatarUrl
      ? `<img src="${esc(avatarUrl)}" alt="${esc(displayName)}" class="h-11 w-11 shrink-0 rounded-full object-cover">`
      : `<span class="grid h-11 w-11 shrink-0 place-items-center rounded-full bg-slate-100 text-slate-400">${ic(otherIsShop ? 'store' : 'user', 20)}</span>`;
    const online = chat.other_online ? '<i class="chat-online-dot" aria-hidden="true"></i>' : '';
    const unread = Number(chat.unread_count) > 0 ? `<span class="chat-unread-count">${Number(chat.unread_count)}</span>` : '';
    const archiveLabel = chat.archived ? 'យកចេញពីបណ្ណសារ' : 'ដាក់ក្នុងបណ្ណសារ';
    return `<div class="seller-chat-inbox-row"><button type="button" data-unified-chat="${esc(chat.id)}" class="seller-chat-inbox-item ${Number(chat.unread_count) > 0 ? 'unread' : ''} ${String(chat.id) === String(state.chatConversationId || '') ? 'active' : ''}"><span class="chat-avatar-wrap">${img}${online}</span><span class="min-w-0 flex-1"><b class="block truncate">${esc(displayName)}</b><small class="block truncate">${chat.other_online ? '<span class="chat-online-text">អនឡាញ</span> · ' : ''}${esc(chat.last_message_preview || 'ចុចដើម្បីបើកសន្ទនា')}</small></span>${unread}</button><button type="button" class="chat-archive-btn" data-chat-archive="${esc(chat.id)}" data-archived="${chat.archived ? '1' : '0'}" aria-label="${archiveLabel}" title="${archiveLabel}">${ic(chat.archived ? 'inbox' : 'archive', 16)}</button></div>`;
  }).join('') || `<p class="py-8 text-center text-xs text-slate-400">${showArchived ? 'មិនមានសន្ទនាក្នុងបណ្ណសារទេ។' : 'មិនទាន់មានសន្ទនាទេ។'}</p>`;
}

async function setSellerChatArchived(id, archived) {
  const chat = state.chatInbox.find(row => String(row.id) === String(id));
  if (chat) chat.archived = archived;
  renderSellerChatInbox();
  try {
    await api('/api/seller-chat/conversations/' + encodeURIComponent(id) + '/archive', { method: 'PATCH', body: JSON.stringify({ archived }) });
    toast(archived ? 'បានដាក់សន្ទនាក្នុងបណ្ណសារ។' : 'បានយកសន្ទនាចេញពីបណ្ណសារ។');
  } catch (error) {
    if (chat) chat.archived = !archived;
    renderSellerChatInbox();
    toast(error.message || 'មិនអាចរក្សាទុកសន្ទនាក្នុងបណ្ណសារបានទេ។', 'error');
  }
}

async function loadUnifiedSellerChatInbox() {
  if (!state.session) return;
  try {
    const res = await api('/api/seller-chat/inbox');
    state.chatInbox = res.data || [];
    renderSellerChatInbox();
  } catch (err) {
    console.warn('Chat inbox load failed:', err.message);
  }
}

async function loadSellerChatConversation(scrollToBottom = false) {
  if (!state.chatConversationId || !state.session) return;
  const res = await api('/api/seller-chat/conversations/' + encodeURIComponent(state.chatConversationId));
  const data = res.data || {};
  const conv = data.conversation || {};
  const messages = data.messages || [];

  // current_role identifies the viewer; display the opposite participant's identity.
  state.chatConversation = conv;
  const currentRole = String(conv.current_role || state.chatMode || 'buyer').toLowerCase();
  state.chatMode = currentRole === 'seller' ? 'seller' : 'buyer';
  const otherIsShop = state.chatMode === 'buyer';
  const otherName = otherIsShop
    ? (conv.vendor?.store_name || 'ហាងអ្នកលក់')
    : (conv.buyer?.display_name || 'អ្នកទិញ');
  const otherAvatar = otherIsShop ? conv.vendor?.store_logo_url : conv.buyer?.avatar_url;
  $('sellerChatTitle').textContent = otherName;
  $('sellerChatSubtitle').textContent = '';
  $('sellerChatHeaderTitle').textContent = otherName;
  const headerStatus = $('sellerChatHeaderStatus');
  if (headerStatus) { headerStatus.hidden = !conv.other_online; headerStatus.textContent = 'អនឡាញ'; }
  $('sellerChatHeaderAvatar')?.classList.toggle('is-online', Boolean(conv.other_online));
  $('sellerChatHeaderSubtitle').classList.add('hidden');
  $('sellerChatHeaderIdentity').classList.remove('hidden');
  $('sellerChatHeaderDefault').classList.add('hidden');
  $('sellerChatHeaderAvatar').innerHTML = otherAvatar
    ? `<img src="${esc(otherAvatar)}" alt="${esc(otherName)}" class="h-full w-full rounded-full object-cover">`
    : `<span class="grid h-full w-full place-items-center text-slate-400">${ic(otherIsShop ? 'store' : 'user', 18)}</span>`;
  $('sellerChatProductImage').innerHTML = otherAvatar
    ? `<img src="${esc(otherAvatar)}" alt="${esc(otherName)}" class="h-full w-full object-cover">`
    : `<span class="grid h-full w-full place-items-center text-slate-400">${ic(otherIsShop ? 'store' : 'user', 18)}</span>`;

  state.chatLoadedMessages = messages;
  const pending = state.chatPendingMedia.filter((m) => m.conversation_id === state.chatConversationId);
  renderSellerChatMessages([...messages, ...pending], scrollToBottom);

  $('sellerChatInboxPane').classList.add('mobile-hidden');
  $('sellerChatBack').classList.remove('hidden');
  $('sellerChatHeaderBack').classList.remove('hidden');
  $('sellerChatThread').classList.add('mobile-active');
}

async function openSellerChat(conversationId, mode, draftProduct = null) {
  state.chatConversationId = conversationId;
  state.chatDraftProduct = draftProduct || null;
  renderSellerChatInbox();
  renderSellerChatDraftProduct();
  if (mode) state.chatMode = mode;

  openModal('sellerChatModal');
  $('sellerChatMessages').innerHTML = '<div class="global-loading" role="status" aria-label="កំពុងផ្ទុកសន្ទនា"><div class="loader" aria-hidden="true"></div><span>កំពុងផ្ទុកសន្ទនា...</span></div>';
  await loadSellerChatConversation(true);
  await loadUnifiedSellerChatInbox();
  scrollSellerChatToBottom();
  setTimeout(() => $('sellerChatInput')?.focus(), 80);
}

async function openSellerChatInbox() {
  if (!requireLogin()) return;
  state.chatConversationId = null;
  state.chatDraftProduct = null;
  renderSellerChatDraftProduct();
  $('sellerChatInboxPane').classList.remove('mobile-hidden');
  $('sellerChatThread').classList.remove('mobile-active');
  $('sellerChatBack').classList.add('hidden');
  $('sellerChatHeaderBack').classList.add('hidden');
  $('sellerChatHeaderIdentity').classList.add('hidden');
  $('sellerChatHeaderDefault').classList.remove('hidden');
  $('sellerChatHeaderSubtitle').classList.remove('hidden');
  $('sellerChatTitle').textContent = 'ជ្រើសរើសសន្ទនា';
  $('sellerChatSubtitle').textContent = 'ព័ត៌មានផលិតផលនឹងបង្ហាញនៅទីនេះ';
  openModal('sellerChatModal');
  await loadUnifiedSellerChatInbox();
}

async function startListingPosterChat(item) {
  if (!requireLogin()) return;
  if (!item?.id || !['job','real_estate'].includes(item.listing_type)) return;
  try {
    const result = await api('/api/seller-chat/listing-conversations', {
      method: 'POST',
      body: JSON.stringify({ listing_type: item.listing_type, listing_id: item.id })
    });
    if (!result.data?.id) throw new Error('មិនអាចបើកសន្ទនាបានទេ។');
    await openSellerChat(result.data.id, 'buyer', null);
  } catch (error) {
    toast(error.message || 'មិនអាចឆាតជាមួយអ្នកផុសបានទេ។', 'error');
  }
}

async function startStoreChat(vendorId) {
  if (!requireLogin()) return;
  const storeId = String(vendorId || '').trim();
  if (!storeId) { toast('មិនមានព័ត៌មានហាងនេះទេ។', 'warning'); return; }
  try {
    await loadUnifiedSellerChatInbox();
    const existing = state.chatInbox.find(conversation => String(conversation.vendor_id || conversation.vendor?.id || '') === storeId);
    if (existing?.id) { await openSellerChat(existing.id, 'buyer', null); return; }
    const result = await api('/api/seller-chat/store-conversations', { method: 'POST', body: JSON.stringify({ vendor_id: storeId }) });
    if (!result.data?.id) throw new Error('មិនអាចបើកសន្ទនាជាមួយហាងបានទេ។');
    await openSellerChat(result.data.id, 'buyer', null);
  } catch (error) { toast(error.message || 'មិនអាចឆាតជាមួយហាងបានទេ។', 'error'); }
}

async function startBuyerSellerChat(productId) {
  if (!requireLogin()) return;
  const targetProduct = (state.currentProduct && String(state.currentProduct.id) === String(productId))
    ? state.currentProduct
    : state.products.find((x) => String(x.id) === String(productId));

  try {
    await loadUnifiedSellerChatInbox();
    let existingId = null;
    if (targetProduct?.vendor_id) {
      const match = state.chatInbox.find((c) => String(c.vendor_id || c.vendor?.id) === String(targetProduct.vendor_id));
      if (match) existingId = match.id;
    }
    if (existingId) {
      await openSellerChat(existingId, 'buyer', targetProduct || null);
      return;
    }
    const res = await api('/api/seller-chat/conversations', {
      method: 'POST',
      body: JSON.stringify({ product_id: productId, attach_product: false })
    });
    if (!res.data?.id) throw new Error('មិនអាចបើកសន្ទនាបានទេ។');
    await openSellerChat(res.data.id, 'buyer', targetProduct || null);
  } catch (error) {
    toast(error.message, 'error');
  }
}

function minimizeSellerChatPanel() {
  closeModal('sellerChatModal');
}

function toggleSellerChatPanel() {
  const modal = $('sellerChatModal');
  if (modal.classList.contains('open')) { minimizeSellerChatPanel(); return; }
  if (state.chatConversationId) { openModal('sellerChatModal'); scrollSellerChatToBottom(); return; }
  void openSellerChatInbox();
}

function syncSellerChatComposer() {
  const input = $('sellerChatInput');
  const send = $('sellerChatSend');
  if (!input || !send) return;
  send.disabled = input.disabled || (!input.value.trim() && !state.chatDraftProduct);
  input.style.height = 'auto';
  input.style.height = Math.min(100, Math.max(40, input.scrollHeight)) + 'px';
}

/* --------------------------------------------------------------------------
   13. Checkout, Telegram & Presence Helpers
   -------------------------------------------------------------------------- */
/* --------------------------------------------------------------------------
   Shopping cart: kept in this browser (localStorage), one line per product +
   option. The server re-checks every price and stock level at checkout
   (POST /api/orders already takes several items).
   -------------------------------------------------------------------------- */
const CART_KEY = '7inone.cart.v1';
// The cart belongs to the signed-in account (kept per account on this device):
// signed out → empty cart; signing in again brings that account's cart back.
function cartStorageKey() {
  const userId = state.session?.user?.id;
  return userId ? CART_KEY + ':' + userId : null;
}
function loadCart() {
  const key = cartStorageKey();
  if (!key) return [];
  try {
    // A cart made before carts were per account moves to the first account that signs in here.
    const legacy = localStorage.getItem(CART_KEY);
    if (legacy && !localStorage.getItem(key)) localStorage.setItem(key, legacy);
    if (legacy) localStorage.removeItem(CART_KEY);
  } catch {}
  try { const rows = JSON.parse(localStorage.getItem(key) || '[]'); return Array.isArray(rows) ? rows.filter(row => row && row.product_id && row.quantity > 0) : []; }
  catch { return []; }
}
function saveCart(rows) {
  state.cart = rows;
  const key = cartStorageKey();
  if (key) { try { localStorage.setItem(key, JSON.stringify(rows)); } catch {} }
  updateCartCount();
  if ($('cartDrawer')?.classList.contains('open')) renderCart();
}
function cartLineKey(productId, variantId) { return String(productId) + ':' + String(variantId || ''); }
function updateCartCount() {
  const count = (state.cart || []).reduce((sum, row) => sum + row.quantity, 0);
  const grew = count > (state.uxCartCount ?? count);
  state.uxCartCount = count;
  document.querySelectorAll('[data-cart-count]').forEach(badge => { badge.hidden = count < 1; badge.textContent = count > 99 ? '99+' : String(count); if (grew) { badge.classList.remove('ux-pop'); void badge.offsetWidth; badge.classList.add('ux-pop'); const host = badge.parentElement; host?.classList.remove('ux-bump'); void host?.offsetWidth; host?.classList.add('ux-bump'); } });
  document.querySelectorAll('[data-home-side="cart"]').forEach(button => button.setAttribute('aria-label', marketplaceUiText('កន្ត្រកទំនិញ') + (count ? ' (' + count + ')' : '')));
}
function addToCart(p, { variant = null, price = null } = {}) {
  if (!p?.id) return;
  if (!requireLogin()) return;
  const stockItem = variant || p;
  if (!isInStock(stockItem.stock, stockQuantityOf(stockItem))) { toast('ទំនិញនេះអស់ស្តុកហើយ។', 'warning'); return; }
  const rows = [...(state.cart || loadCart())];
  const key = cartLineKey(p.id, variant?.id);
  const existing = rows.find(row => cartLineKey(row.product_id, row.variant_id) === key);
  // Unlimited unless the seller entered a count.
  const left = stockQuantityOf(stockItem);
  const cap = left === null ? 99 : Math.min(99, left);
  if (existing) {
    if (existing.quantity >= cap) { toast('នៅសល់ត្រឹម ' + cap + ' ប៉ុណ្ណោះ។', 'warning'); return; }
    existing.quantity += 1;
  } else {
    if (rows.length >= 50) { toast('កន្ត្រកអាចមានយ៉ាងច្រើន 50 មុខ។', 'warning'); return; }
    const v = p.vendors || p.vendor || {};
    rows.push({ product_id: p.id, variant_id: variant?.id || null, quantity: 1, max: cap,
      title: p.title || '', variant_label: variant?.label || variant?.name || variant?.title || '',
      price: Number(price ?? (variant ? variant.price : p.price)) || 0, image: productImage(p) || '', store: v.store_name || '' });
  }
  saveCart(rows);
  toast('បានបញ្ចូលក្នុងកន្ត្រក');
}
function renderCart() {
  const rows = state.cart || [];
  const list = $('cartItems'); if (!list) return;
  const count = rows.reduce((sum, row) => sum + row.quantity, 0);
  $('cartHeadCount').textContent = count ? '(' + count + ')' : '';
  $('cartFoot').hidden = !rows.length;
  $('cartTotal').textContent = money(rows.reduce((sum, row) => sum + row.price * row.quantity, 0));
  list.innerHTML = rows.length ? rows.map(row => {
    const key = esc(cartLineKey(row.product_id, row.variant_id));
    return `<article class="cart-line" data-cart-line="${key}">
      <button type="button" class="cart-thumb" data-cart-open="${esc(row.product_id)}" aria-label="${esc(row.title)}">${row.image ? `<img src="${esc(row.image)}" alt="" loading="lazy">` : ic('image', 20)}</button>
      <div class="cart-info">
        <button type="button" class="cart-title" data-cart-open="${esc(row.product_id)}">${esc(row.title)}</button>
        ${row.variant_label ? `<small>${esc(row.variant_label)}</small>` : ''}${row.store ? `<small>${esc(row.store)}</small>` : ''}
        <div class="cart-row-bottom">
          <b>${money(row.price * row.quantity)}</b>
          <div class="cart-qty" role="group" aria-label="ចំនួន">
            <button type="button" data-cart-step="-1" data-cart-key="${key}" aria-label="បន្ថយ">${ic('minus', 14)}</button>
            <span>${row.quantity}</span>
            <button type="button" data-cart-step="1" data-cart-key="${key}" aria-label="បន្ថែម" ${row.quantity >= (row.max || 99) ? 'disabled' : ''}>${ic('plus', 14)}</button>
          </div>
        </div>
      </div>
      <button type="button" class="cart-remove" data-cart-remove="${key}" aria-label="ដកចេញ">${ic('trash', 16)}</button>
    </article>`;
  }).join('') : `<div class="cart-empty">${ic('cart', 34)}<b>កន្ត្រករបស់អ្នកនៅទទេ</b><p>ចុច "បញ្ចូលកន្ត្រក" នៅទំព័រផលិតផល ដើម្បីបន្ថែមទំនិញ។</p><button type="button" data-close-cart>បន្តទិញទំនិញ</button></div>`;
}
// ===== «បានមើលថ្មីៗ» (recently viewed, per account) =====
function countJobView(id) {
  if (!id) return;
  const key = '7inone.jobViewed.' + id;
  try { if (sessionStorage.getItem(key)) return; sessionStorage.setItem(key, '1'); } catch {}
  void api('/api/jobs/' + encodeURIComponent(id) + '/view', { method: 'POST' }).catch(() => {});
}
function recordRecentlyViewed(type, id) {
  if (!state.session || !id || !['product', 'job', 'real_estate'].includes(type)) return;
  void api('/api/recently-viewed', { method: 'POST', body: JSON.stringify({ listing_type: type, id: String(id) }) }).catch(() => {});
}
function viewedDayGroup(iso) {
  const d = new Date(iso); if (Number.isNaN(d.getTime())) return 'មុននេះ';
  const start = new Date(); start.setHours(0, 0, 0, 0);
  if (d >= start) return 'ថ្ងៃនេះ';
  if (d >= new Date(start.getTime() - 86400000)) return 'ម្សិលមិញ';
  return 'មុននេះ';
}
function viewedPriceLabel(item) {
  if (item.listing_type === 'product') return money(item.price);
  if (item.listing_type === 'job') {
    const period = ({ hourly: ' / ម៉ោង', daily: ' / ថ្ងៃ', monthly: ' / ខែ' })[item.salary_period] || '';
    return item.price_label === 'ចរចា' ? 'ចរចាប្រាក់ខែ' : '$' + String(item.price_label).replace(' - ', ' - $') + period;
  }
  const period = ({ daily: ' / ថ្ងៃ', monthly: ' / ខែ', yearly: ' / ឆ្នាំ' })[item.price_period] || '';
  return item.price_label == null ? 'ទាក់ទងសួរតម្លៃ' : money(item.price_label) + period;
}
function viewedRowMarkup(item) {
  const key = esc(item.listing_type) + ':' + esc(item.id);
  const time = viewedDayGroup(item.viewed_at) === 'ថ្ងៃនេះ'
    ? new Date(item.viewed_at).toLocaleTimeString('en-GB', { hour: '2-digit', minute: '2-digit' })
    : fmtDate(item.viewed_at);
  const sub = item.listing_type === 'product' ? (item.store_name || '') : [item.listing_subtitle, cardLocation(item.location)].filter(Boolean).join(' · ');
  const inStock = item.listing_type === 'product' && isInStock(item.stock, item.stock_quantity ?? null);
  let action = `<span class="viewed-go" aria-hidden="true">${ic('chevronRight', 18)}</span>`;
  // Vehicles are arranged by chat (no cart), like on the product page.
  if (item.listing_type === 'product' && !item.has_variants && item.category !== 'vehicles') {
    const inCart = (state.cart || []).some(row => String(row.product_id) === String(item.id));
    action = inCart
      ? `<button type="button" class="viewed-cart is-in" data-viewed-gocart aria-label="មានក្នុងកន្ត្រក · បើកកន្ត្រក">${ic('check', 15)}<span>មានក្នុងកន្ត្រក</span></button>`
      : inStock
        ? `<button type="button" class="viewed-cart" data-viewed-cart="${key}">${ic('cart', 15)}<span>បញ្ចូលកន្ត្រក</span></button>`
        : `<span class="viewed-out">អស់ស្តុក</span>`;
  }
  return `<article class="viewed-row" data-viewed-row="${key}">
    <button type="button" class="viewed-thumb" data-viewed-open="${key}" aria-label="${esc(item.title)}">${item.image_url ? `<img src="${esc(item.image_url)}" alt="" loading="lazy">` : ic(item.listing_type === 'job' ? 'briefcase' : item.listing_type === 'real_estate' ? 'building' : 'image', 20)}</button>
    <button type="button" class="viewed-info" data-viewed-open="${key}">
      <b data-user-content>${esc(item.title)}</b>
      <span class="viewed-price">${esc(viewedPriceLabel(item))}</span>
      <small>${sub ? `<span data-user-content>${esc(sub)}</span> · ` : ''}${esc(time)}</small>
    </button>
    <div class="viewed-actions">${action}<button type="button" class="viewed-remove" data-viewed-remove="${key}" aria-label="ដកចេញ" title="ដកចេញ">${ic('x', 16)}</button></div>
  </article>`;
}
function renderViewedList() {
  const list = $('viewedList'); if (!list) return;
  const items = state.recentlyViewed || [];
  $('viewedHeadCount').textContent = items.length ? '(' + items.length + ')' : '';
  $('viewedFoot').hidden = !items.length;
  if (!items.length) {
    list.innerHTML = `<div class="viewed-empty">${ic('clock', 28)}<b>មិនទាន់មានអ្វីដែលបានមើលទេ។</b><small>ទំនិញ ការងារ និងអចលនទ្រព្យដែលអ្នកបើកមើល នឹងបង្ហាញនៅទីនេះ។</small></div>`;
    return;
  }
  const groups = ['ថ្ងៃនេះ', 'ម្សិលមិញ', 'មុននេះ'].map(name => [name, items.filter(item => viewedDayGroup(item.viewed_at) === name)]).filter(([, rows]) => rows.length);
  list.innerHTML = groups.map(([name, rows]) => `<section class="viewed-group"><h3>${name}</h3>${rows.map(viewedRowMarkup).join('')}</section>`).join('');
}
// «បានរក្សាទុក»: right-side panel like the cart (products, jobs, real estate).
async function openSavedDrawer() {
  if (!requireLogin()) return;
  bindSavedDrawer();
  openModal('savedDrawer');
  const list = $('savedDrawerList');
  list.innerHTML = Array.from({ length: 4 }, () => '<div class="viewed-row is-loading"><span class="skeleton viewed-thumb"></span><span class="viewed-info"><span class="skeleton" style="width:70%;height:12px"></span><span class="skeleton" style="width:40%;height:10px"></span></span></div>').join('');
  await renderSavedDrawer();
}
async function renderSavedDrawer() {
  const list = $('savedDrawerList'); if (!list) return;
  try {
    const saved = await loadAllSaved();
    $('savedHeadCount').textContent = saved.length ? '(' + saved.length + ')' : '';
    list.innerHTML = saved.length ? saved.map(savedEntryCard).join('')
      : `<div class="viewed-empty">${ic('heart', 28)}<b>មិនទាន់មានអ្វីបានរក្សាទុកទេ</b><small>ចុច ♡ លើទំនិញ ការងារ ឬអចលនទ្រព្យ ដើម្បីរក្សាទុកនៅទីនេះ</small></div>`;
  } catch (error) { list.innerHTML = `<div class="viewed-empty"><small>${esc(error.message || 'មិនអាចផ្ទុកបានទេ')}</small></div>`; }
}
function bindSavedDrawer() {
  const drawer = $('savedDrawer'); if (!drawer || drawer.dataset.bound) return;
  drawer.dataset.bound = '1';
  drawer.addEventListener('click', async event => {
    if (event.target === drawer || event.target.closest('[data-close-saved]')) { closeModal('savedDrawer'); return; }
    const open = event.target.closest('[data-open-saved-id]');
    if (open) {
      closeModal('savedDrawer');
      if (open.dataset.openSavedType === 'product') void openProduct(open.dataset.openSavedId); else void openMarketplaceListing(open.dataset.openSavedType, open.dataset.openSavedId);
      return;
    }
    const remove = event.target.closest('[data-remove-saved-id]');
    if (remove) {
      await toggleSave(remove.dataset.removeSavedType, remove.dataset.removeSavedId, remove).catch(() => {});
      remove.closest('.saved-item')?.remove();
      const left = drawer.querySelectorAll('.saved-item').length;
      $('savedHeadCount').textContent = left ? '(' + left + ')' : '';
      if (!left) void renderSavedDrawer();
    }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drawer.classList.contains('open')) closeModal('savedDrawer'); });
}
async function openViewedDrawer() {
  if (!requireLogin()) return;
  openModal('viewedDrawer');
  const list = $('viewedList');
  if (!state.recentlyViewed) list.innerHTML = Array.from({ length: 4 }, () => '<div class="viewed-row is-loading"><span class="skeleton viewed-thumb"></span><span class="viewed-info"><span class="skeleton" style="width:70%;height:12px"></span><span class="skeleton" style="width:40%;height:10px"></span></span></div>').join('');
  else renderViewedList();
  try {
    const res = await api('/api/recently-viewed');
    state.recentlyViewed = res.data || [];
    renderViewedList();
  } catch (error) {
    list.innerHTML = `<div class="viewed-empty"><small>${esc(error.message || 'មិនអាចផ្ទុកបញ្ជីដែលបានមើលបានទេ។')}</small></div>`;
  }
}
function bindViewedDrawer() {
  const drawer = $('viewedDrawer'); if (!drawer || drawer.dataset.bound) return;
  drawer.dataset.bound = '1';
  const find = key => (state.recentlyViewed || []).find(item => item.listing_type + ':' + item.id === key);
  drawer.addEventListener('click', async event => {
    if (event.target === drawer || event.target.closest('[data-close-viewed]')) { closeModal('viewedDrawer'); return; }
    const open = event.target.closest('[data-viewed-open]');
    if (open) {
      const item = find(open.dataset.viewedOpen); if (!item) return;
      closeModal('viewedDrawer');
      if (item.listing_type === 'product') void openProduct(item.id); else void openMarketplaceListing(item.listing_type, item.id);
      return;
    }
    const cart = event.target.closest('[data-viewed-cart]');
    if (cart) { const item = find(cart.dataset.viewedCart); if (item?.product) { addToCart(item.product); renderViewedList(); } return; }
    if (event.target.closest('[data-viewed-gocart]')) { closeModal('viewedDrawer'); openCart(); return; }
    const remove = event.target.closest('[data-viewed-remove]');
    if (remove) {
      const item = find(remove.dataset.viewedRemove); if (!item) return;
      state.recentlyViewed = state.recentlyViewed.filter(row => row !== item); renderViewedList();
      try { await api('/api/recently-viewed/' + encodeURIComponent(item.listing_type) + '/' + encodeURIComponent(item.id), { method: 'DELETE' }); }
      catch (error) { toast(error.message || 'មិនអាចដកចេញបានទេ។', 'error'); }
    }
  });
  $('viewedClear')?.addEventListener('click', async () => {
    const ok = await appDialog({ mode: 'confirm', title: 'សម្អាតបញ្ជីដែលបានមើល?', message: 'បញ្ជីនេះនឹងត្រូវលុបចេញពីគណនីរបស់អ្នក។', confirmLabel: 'សម្អាតទាំងអស់', danger: true });
    if (!ok) return;
    try { await api('/api/recently-viewed', { method: 'DELETE' }); state.recentlyViewed = []; renderViewedList(); }
    catch (error) { toast(error.message || 'មិនអាចសម្អាតបញ្ជីបានទេ។', 'error'); }
  });
  document.addEventListener('keydown', event => { if (event.key === 'Escape' && drawer.classList.contains('open')) closeModal('viewedDrawer'); });
  document.addEventListener('click', event => { if (event.target.closest('[data-open-viewed]')) { event.preventDefault(); void openViewedDrawer(); } });
}

function openCart() { state.cart = loadCart(); renderCart(); openModal('cartDrawer'); }
function checkoutCart() {
  const rows = state.cart || [];
  if (!rows.length || !requireLogin()) return;
  closeModal('cartDrawer');
  openCheckoutForItems(rows);
}
function openCheckoutForItems(rows) {
  ensureCheckoutModal();
  state.checkoutItems = rows.map(row => ({ ...row }));
  $('checkoutTotal').textContent = money(rows.reduce((sum, row) => sum + row.price * row.quantity, 0));
  $('checkoutName').value = profileName();
  $('checkoutPhone').value = state.me?.profile?.phone || '';
  $('checkoutForm').querySelector('[name="payment_method"][value="cash_on_delivery"]').checked = true;
  $('checkoutPaymentNote').hidden = true;
  if ($('checkoutNote')) $('checkoutNote').value = '';
  void fillCheckoutAddresses();
  openModal('checkoutModal');
}
function initCart() {
  bindViewedDrawer();
  state.cart = loadCart();
  updateCartCount();
  const drawer = $('cartDrawer');
  if (!drawer) return;
  drawer.addEventListener('click', (event) => {
    if (event.target === drawer || event.target.closest('[data-close-cart]')) { closeModal('cartDrawer'); return; }
    const step = event.target.closest('[data-cart-step]');
    if (step) {
      const rows = (state.cart || []).map(row => ({ ...row }));
      const row = rows.find(r => cartLineKey(r.product_id, r.variant_id) === step.dataset.cartKey);
      if (!row) return;
      row.quantity = Math.max(1, Math.min(row.max || 99, row.quantity + Number(step.dataset.cartStep)));
      saveCart(rows); return;
    }
    const remove = event.target.closest('[data-cart-remove]');
    if (remove) { saveCart((state.cart || []).filter(r => cartLineKey(r.product_id, r.variant_id) !== remove.dataset.cartRemove)); return; }
    const open = event.target.closest('[data-cart-open]');
    if (open) { closeModal('cartDrawer'); void openProduct(open.dataset.cartOpen); }
  });
  $('cartCheckout')?.addEventListener('click', checkoutCart);
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape' && drawer.classList.contains('open')) closeModal('cartDrawer'); });
  window.addEventListener('storage', (event) => { if (event.key && event.key === cartStorageKey()) { state.cart = loadCart(); updateCartCount(); if (drawer.classList.contains('open')) renderCart(); } });
}

function ensureCheckoutModal() {
  if (!$('checkoutModal')) {
    const wrap = document.createElement('div');
    wrap.id = 'checkoutModal';
    wrap.className = 'modal';
    wrap.innerHTML = `<section class="modal-box app-checkout-box max-w-[520px] p-6">
      <div class="mb-4 flex items-center justify-between"><h2 class="text-lg font-bold">ព័ត៌មានដឹកជញ្ជូន និងទូទាត់</h2><button type="button" class="close-btn" data-close="checkoutModal">${ic('x', 16)}</button></div>
      <form id="checkoutForm" class="space-y-3">
        <div id="checkoutSavedAddr" class="checkout-addr" hidden></div>
        <input id="checkoutName" required class="field" placeholder="ឈ្មោះអ្នកទទួល">
        <input id="checkoutPhone" required class="field" placeholder="លេខទូរស័ព្ទ">
        <textarea id="checkoutAddress" required class="field min-h-20" placeholder="អាសយដ្ឋានដឹកជញ្ជូន"></textarea>
        <input id="checkoutNote" class="field" maxlength="300" placeholder="ចំណាំសម្រាប់អ្នកដឹក (មិនចាំបាច់)">
        <fieldset class="checkout-payment-options">
          <legend>ជ្រើសរើសវិធីទូទាត់</legend>
          <label><input type="radio" name="payment_method" value="cash_on_delivery" checked><span><b>${ic('truck',15)} ទូទាត់ពេលទទួលទំនិញ</b><small>Cash on Delivery</small></span></label>
          <label><input type="radio" name="payment_method" value="bank_transfer"><span><b>${ic('wallet',15)} KHQR / ផ្ទេរប្រាក់តាមធនាគារ</b><small>Bank Transfer · រង់ចាំការផ្ទៀងផ្ទាត់</small></span></label>
        </fieldset>
        <p id="checkoutPaymentNote" class="checkout-payment-note" hidden>ការបញ្ជាទិញនឹងរង់ចាំការផ្ទៀងផ្ទាត់។ ប្រព័ន្ធមិនទាន់មាន QR Code របស់អ្នកលក់ក្នុងព័ត៌មានហាងទេ។ សូមទាក់ទងអ្នកលក់ដើម្បីទទួល KHQR ឬព័ត៌មានគណនីផ្ទេរប្រាក់។</p>
        <div class="flex justify-between pt-2 font-bold"><span>សរុប</span><span id="checkoutTotal"></span></div>
        <button id="checkoutSubmit" class="brand-gradient w-full rounded-full py-3 text-xs font-bold text-white">បញ្ជាក់ការបញ្ជាទិញ</button>
      </form>
    </section>`;
    document.body.appendChild(wrap);
    wrap.querySelector('[data-close]').onclick = () => closeModal('checkoutModal');
    $('checkoutForm').querySelectorAll('[name="payment_method"]').forEach(input => input.addEventListener('change', () => {
      $('checkoutPaymentNote').hidden = input.value !== 'bank_transfer' || !input.checked;
    }));
    $('checkoutForm').onsubmit = async e => {
      e.preventDefault();
      const submit = $('checkoutSubmit');
      const original = submit.innerHTML;
      submit.disabled = true;
      submit.textContent = 'កំពុងបញ្ជាទិញ...';
      try {
        const paymentMethod = new FormData($('checkoutForm')).get('payment_method') || 'cash_on_delivery';
        const checkoutProduct = state.currentProduct;
        const checkoutVariant = (checkoutProduct?.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || (checkoutProduct?.variants || [])[0] || null;
        const fromCart = Array.isArray(state.checkoutItems) && state.checkoutItems.length > 0;
        const orderItems = fromCart
          ? state.checkoutItems.map(item => ({ product_id: item.product_id, variant_id: item.variant_id || null, quantity: item.quantity }))
          : [{ product_id: checkoutProduct.id, variant_id: checkoutVariant?.id || null, quantity: 1 }];
        await api('/api/orders', {
          method: 'POST',
          body: JSON.stringify({
            customer_name: $('checkoutName').value.trim(),
            customer_phone: $('checkoutPhone').value.trim(),
            delivery_address: $('checkoutAddress').value.trim(),
            delivery_note: $('checkoutNote')?.value.trim() || '',
            payment_method: paymentMethod,
            items: orderItems
          })
        });
        closeModal('checkoutModal');
        if (fromCart) { state.checkoutItems = null; saveCart([]); }
        toast(paymentMethod === 'bank_transfer' ? 'បានទទួលការបញ្ជាទិញ។ ស្ថានភាពទូទាត់កំពុងរង់ចាំការផ្ទៀងផ្ទាត់។' : 'បានបញ្ជាទិញជោគជ័យ!');
        await Promise.all([loadOrders(), loadProducts()]);
      } catch (err) {
        toast(err.message, 'error');
      } finally {
        submit.disabled = false;
        submit.innerHTML = original;
      }
    };
  }
}

function openCheckout(p) {
  if (!requireLogin()) return;
  const selectedVariant = (p?.variants || []).find(item => String(item.id) === String(state.currentVariantId)) || (p?.variants || [])[0] || null;
  const checkoutPrice = selectedVariant ? Number(selectedVariant.price) : Number(p?.price || 0);
  if (!p || !isInStock((selectedVariant || p).stock, stockQuantityOf(selectedVariant || p))) { toast('ទំនិញនេះអស់ស្តុកហើយ។', 'warning'); return; }
  ensureCheckoutModal();
  state.checkoutItems = null;
  $('checkoutTotal').textContent = money(checkoutPrice);
  $('checkoutName').value = profileName();
  $('checkoutPhone').value = state.me?.profile?.phone || '';
  $('checkoutForm').querySelector('[name="payment_method"][value="cash_on_delivery"]').checked = true;
  $('checkoutPaymentNote').hidden = true;
  if ($('checkoutNote')) $('checkoutNote').value = '';
  void fillCheckoutAddresses();
  openModal('checkoutModal');
}

function openAuth(mode = 'login') {
  setAuthMode(mode);
  openModal('authModal');
  mountTelegramLoginWidget();
}

function mountTelegramLoginWidget() {
  return mountTelegramWidget('telegramLoginWidget', 'on7inOneTelegramLogin', 'telegramLoginWidgetMounted');
}

function mountTelegramWidget(containerId, callbackName, mountedKey) {
  const container = $(containerId);
  const username = String(state.telegramBotUsername || '').replace(/^@/, '').trim();
  if (!container || !/^[A-Za-z0-9_]{5,32}$/.test(username)) return false;
  if (state[mountedKey]) return true;

  container.replaceChildren();
  const script = document.createElement('script');
  script.async = true;
  script.src = 'https://telegram.org/js/telegram-widget.js?22';
  script.dataset.telegramLogin = username;
  script.dataset.size = 'medium';
  script.dataset.radius = '12';
  script.dataset.userpic = 'false';
  script.dataset.onauth = callbackName + '(user)';
  container.appendChild(script);
  state[mountedKey] = true;
  return true;
}

async function completeTelegramLogin(identity) {
  if (state.telegramAuthPending) return;
  state.telegramAuthPending = true;
  try {
    if (!state.supabase) throw new Error('ប្រព័ន្ធ Supabase មិនទាន់ភ្ជាប់ទេ។');
    const response = await fetch('/api/auth/telegram', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(identity),
      cache: 'no-store'
    });
    const payload = await response.json().catch(() => ({}));
    if (!response.ok) throw new Error(payload.error || 'មិនអាចចូលតាម Telegram បានទេ។');

    const session = payload.data?.session;
    if (!session?.access_token || !session?.refresh_token) {
      throw new Error('Telegram មិនបានផ្ដល់ Session ត្រឹមត្រូវទេ។');
    }

    const { data, error } = await state.supabase.auth.setSession({
      access_token: session.access_token,
      refresh_token: session.refresh_token
    });
    if (error) throw error;
    state.session = data.session || session;
    await refreshSession();
    if (!state.session) throw new Error('មិនអាចរក្សាទុក Session របស់ Telegram បានទេ។');

    syncHeader();
    closeModal('authModal');
    toast(payload.data?.isNewUser
      ? 'បានបង្កើតគណនី និងចូលតាម Telegram ជោគជ័យ!'
      : 'បានចូលគណនីតាម Telegram ជោគជ័យ!');
    void Promise.all([loadSaved(), loadOrders(), loadUnifiedSellerChatInbox()])
      .catch(error => console.warn('Could not load Telegram account data:', error.message));
  } catch (error) {
    toast(error.message || 'មិនអាចចូលតាម Telegram បានទេ។', 'error');
  } finally {
    state.telegramAuthPending = false;
  }
}

async function completeTelegramLink(identity) {
  if (state.telegramAuthPending) return;
  if (!state.session) {
    toast('សូមចូលគណនី 7inOne ជាមុនសិន។', 'warning');
    return;
  }
  state.telegramAuthPending = true;
  try {
    await api('/api/me/telegram', {
      method: 'POST',
      body: JSON.stringify(identity)
    });
    state.telegramProfileWidgetMounted = false;
    $('telegramProfileWidget')?.replaceChildren();
    await renderTelegramSecurity();
    toast('បានភ្ជាប់ Telegram Login ជាមួយគណនីនេះរួចរាល់។');
  } catch (error) {
    toast(error.message || 'មិនអាចភ្ជាប់ Telegram បានទេ។', 'error');
  } finally {
    state.telegramAuthPending = false;
  }
}

window.on7inOneTelegramLogin = identity => { void completeTelegramLogin(identity); };
window.on7inOneTelegramLink = identity => { void completeTelegramLink(identity); }

// Sign-up: buyer or seller. A seller is sent straight to the open-shop form after the
// account exists (password, Google or Telegram), so the account becomes a shop account.
const PENDING_SELLER_SIGNUP_KEY = '7inone.pendingSellerSignup';
function setSignupRole(role) {
  state.signupRole = role === 'seller' ? 'seller' : 'buyer';
  document.querySelectorAll('[data-auth-role]').forEach(button => {
    const active = button.dataset.authRole === state.signupRole;
    button.classList.toggle('is-active', active);
    button.setAttribute('aria-pressed', String(active));
  });
  // Reminder under the switch, so nobody picks without reading: what this type does + that it can change.
  if ($('authRoleHint')) $('authRoleHint').innerHTML = state.signupRole === 'seller'
    ? `${ic('store', 15)}<span><b>បើកហាង និងលក់ទំនិញ</b><small>ក្រោយបង្កើតគណនី អ្នកនឹងបំពេញព័ត៌មានហាង។</small></span>`
    : `${ic('bag', 15)}<span><b>ទិញ និងឆាតជាមួយហាង</b><small>ចង់លក់? អាចបើកហាងពេលក្រោយបាន។</small></span>`;
  try {
    if (state.signupRole === 'seller') localStorage.setItem(PENDING_SELLER_SIGNUP_KEY, String(Date.now()));
    else localStorage.removeItem(PENDING_SELLER_SIGNUP_KEY);
  } catch {}
}
function continueSellerSignup() {
  if (!state.session || !state.me?.user) return;
  let startedAt = 0;
  try { startedAt = Number(localStorage.getItem(PENDING_SELLER_SIGNUP_KEY) || 0); } catch {}
  if (!startedAt) return;
  try { localStorage.removeItem(PENDING_SELLER_SIGNUP_KEY); } catch {}
  state.signupRole = 'buyer';
  if (Date.now() - startedAt > 24 * 60 * 60 * 1000 || state.me.vendor) return;
  setTimeout(() => {
    if (state.me?.vendor) return;
    openSellerModal();
    $('sellerSignupNote')?.classList.remove('hidden');
  }, 350);
}

// Creating an account needs «ខ្ញុំយល់ព្រមលើច្បាប់ការប្រើប្រាស់».
function syncAuthAgree() {
  const reg = state.authMode === 'register';
  const ok = !reg || Boolean($('authAgree')?.checked);
  $('authSubmit')?.classList.toggle('is-locked', !ok);
  $('googleLoginBtn')?.classList.toggle('is-locked', !ok);
}
function authNeedsAgreement() {
  if (state.authMode !== 'register' || $('authAgree')?.checked) return false;
  const wrap = $('authAgreeWrap');
  if (wrap) { wrap.classList.remove('ux-fail'); void wrap.offsetWidth; wrap.classList.add('ux-fail'); setTimeout(() => wrap.classList.remove('ux-fail'), 600); }
  toast('សូមអាន និងយល់ព្រមលើច្បាប់ការប្រើប្រាស់ជាមុនសិន។', 'warning');
  return true;
}
document.addEventListener('change', event => { if (event.target.id === 'authAgree') syncAuthAgree(); });

// «ច្បាប់ការប្រើប្រាស់ 7inOne»: read before creating an account; also linked in the footer and in notices.
const SITE_RULES = [
  ['ព័ត៌មានពិត', 'ឈ្មោះ តម្លៃ ស្ថានភាព និងរូបភាពទំនិញ ត្រូវតែពិត។ ប្រើរូបថតផ្ទាល់របស់ទំនិញ។'],
  ['ទំនិញ និងសេវាហាមឃាត់', 'ហាមផុស ឬលក់៖', ['គ្រឿងញៀន', 'អាវុធ / គ្រឿងផ្ទុះ', 'ឯកសារក្លែង', 'ទំនិញលួច / ក្លែងក្លាយ', 'សត្វព្រៃការពារ', 'ថ្នាំគ្មានច្បាប់', 'ល្បែងស៊ីសង', 'សេវាផ្លូវភេទ']],
  ['រូបភាព និងពាក្យសម្តីសមរម្យ', 'គ្មានរូបអាសអាភាស ហិង្សា ឬពាក្យជេរប្រមាថ រើសអើង។'],
  ['គ្មាន Spam', 'មិនផុសស្ទួន មិនផុសខុសប្រភេទ មិនដាក់តំណបោកប្រាស់។'],
  ['ទិញលក់ដោយស្មោះត្រង់', 'មិនបោកប្រាស់ មិនសុំប្រាក់កក់មុនដោយគ្មានទំនិញ។ គោរពការបញ្ជាទិញ និងអ្នកទិញ។'],
  ['ឯកជនភាព', 'មិនផុសព័ត៌មានផ្ទាល់ខ្លួនរបស់អ្នកដទៃ ដោយគ្មានការអនុញ្ញាត។']
];
function openRules({ agree = false } = {}) {
  let sheet = $('rulesSheet');
  if (!sheet) { sheet = document.createElement('div'); sheet.id = 'rulesSheet'; sheet.className = 'rules-sheet'; sheet.hidden = true; document.body.appendChild(sheet); }
  sheet.innerHTML = `<div class="rules-dim" data-rules-close></div>
    <section class="rules-box" role="dialog" aria-modal="true" aria-labelledby="rulesTitle">
      <header class="rules-head"><span class="rules-icon">${ic('shield', 20)}</span><span class="rules-title"><b id="rulesTitle">ច្បាប់ការប្រើប្រាស់ 7inOne</b><small>សូមអានមុនបង្កើតគណនី និងមុនផុស</small></span><button type="button" class="rules-x" data-rules-close aria-label="បិទ" title="បិទ">${ic('x', 18)}</button></header>
      <div class="rules-body">
        ${SITE_RULES.map(([title, text, banned], i) => `<div class="rules-row"><span class="rules-n">${i + 1}</span><span><b>${esc(title)}</b><p>${esc(text)}</p>${banned ? `<span class="rules-ban">${banned.map(x => `<span>✕ <span>${esc(x)}</span></span>`).join('')}</span>` : ''}</span></div>`).join('')}
        <div class="rules-row is-warn"><span class="rules-n">!</span><span><b>បើបំពានច្បាប់</b><p>អ្នកគ្រប់គ្រងនឹងលុបការផុស ហើយផ្ញើសារជូនដំណឹងប្រាប់មូលហេតុ។</p>
          <span class="rules-steps"><span><b>លើកទី 1</b>លុប + ព្រមាន</span><span><b>លើកទី 2</b>លុប + ព្រមានចុងក្រោយ</span><span class="is-red"><b>លើកទី 3</b>បិទហាង / គណនី</span></span></span></div>
      </div>
      <footer class="rules-foot"><small>មានសំណួរ? សួរអ្នកគ្រប់គ្រងតាម Live Chat</small><button type="button" class="rules-ok" data-rules-agree>${agree ? 'ខ្ញុំយល់ព្រម' : 'យល់ហើយ'}</button></footer>
    </section>`;
  sheet.dataset.agree = agree ? '1' : '';
  sheet.hidden = false;
  document.documentElement.classList.add('pe-open');
  requestAnimationFrame(() => sheet.classList.add('is-open'));
}
function closeRules(agreed = false) {
  const sheet = $('rulesSheet'); if (!sheet || sheet.hidden) return;
  if (agreed && sheet.dataset.agree && $('authAgree')) { $('authAgree').checked = true; syncAuthAgree(); uxFlash($('authAgreeWrap')); }
  sheet.classList.remove('is-open');
  if (!$('postEditDrawer') || $('postEditDrawer').hidden) document.documentElement.classList.remove('pe-open');
  setTimeout(() => { sheet.hidden = true; }, 200);
}
document.addEventListener('click', event => {
  const open = event.target.closest?.('[data-open-rules]');
  if (open) { event.preventDefault(); openRules({ agree: Boolean(open.closest('#authModal')) }); return; }
  if (event.target.closest?.('#rulesSheet [data-rules-agree]')) { closeRules(true); return; }
  if (event.target.closest?.('#rulesSheet [data-rules-close]')) closeRules(false);
});
document.addEventListener('keydown', event => { if (event.key === 'Escape') closeRules(false); });

// 🔔 Notices about the account's own posts (e.g. a post removed by admin, with the reason and the strike count).
async function loadNotices(force = false) {
  const uid = state.session?.user?.id;
  if (!uid) { state.notices = []; renderNotices(); return; }
  if (!force && state.noticesFor === uid && Date.now() - (state.noticesAt || 0) < 60000) return;
  state.noticesFor = uid; state.noticesAt = Date.now();
  try { const res = await api('/api/me/notices'); state.notices = Array.isArray(res?.data) ? res.data : []; state.noticeMax = res.max_strikes || 3; }
  catch { state.notices = []; }
  renderNotices();
}
function renderNotices() {
  const list = $('notificationList'); if (!list) return;
  const groups = [];
  (state.notices || []).forEach(n => { let g = groups.find(x => x.batch_id === n.batch_id); if (!g) { g = { ...n, posts: [] }; groups.push(g); } g.posts.push(n); });
  const max = state.noticeMax || 3;
  list.innerHTML = groups.slice(0, 8).map(g => `<div class="ntc${g.posts.some(p => !p.read_at) ? ' is-unread' : ''}">
      <span class="ntc-icon">${ic('flag', 16)}</span>
      <span class="ntc-main"><b>${g.blocked ? 'ហាង/គណនីរបស់អ្នកត្រូវបានបិទ' : 'ការផុសរបស់អ្នកត្រូវបានលុប'}</b>
        <span class="ntc-posts">${g.posts.slice(0, 3).map(p => `«${esc(p.post_title || p.post_code)}» <span class="ntc-code">${esc(p.post_code)}</span>`).join('<br>')}${g.posts.length > 3 ? '<br>+' + (g.posts.length - 3) : ''}</span>
        <span>មូលហេតុ៖ ${esc(g.reason_label || g.reason)}</span>
        ${g.note ? `<span class="ntc-note">📝 ${esc(g.note)}</span>` : ''}
        <span class="ntc-strike${g.blocked ? ' is-red' : ''}">${g.blocked ? '⛔ បំពានច្បាប់ ' + max + ' ដង · សូមទាក់ទងអ្នកគ្រប់គ្រង' : '⚠️ ការព្រមាន ' + g.strike + '/' + max + ' · បើបំពានដល់ ' + max + ' ដង ហាងនឹងត្រូវបិទ'}</span>
        <small>${esc(fmtDate(g.created_at))} · <button type="button" class="ntc-link" data-open-rules>អានច្បាប់ការប្រើប្រាស់</button></small>
      </span></div>`).join('');
  const unread = (state.notices || []).some(n => !n.read_at);
  document.body.classList.toggle('has-unread-notices', unread);
  const empty = document.querySelector('#notificationMenu .notification-empty'); if (empty) empty.hidden = groups.length > 0;
}
async function markNoticesRead() {
  if (!(state.notices || []).some(n => !n.read_at)) return;
  try { await api('/api/me/notices/read', { method: 'POST', body: '{}', silent: true }); (state.notices || []).forEach(n => { n.read_at = n.read_at || new Date().toISOString(); }); setTimeout(renderNotices, 1500); } catch {}
}
function setAuthMode(mode) {
  state.authMode = mode;
  const reg = mode === 'register';
  $('authNameWrap').classList.toggle('hidden', !reg);
  $('authName').required = reg;
  $('authPassword').minLength = reg ? 8 : 6;
  $('authPassword').setAttribute('autocomplete', reg ? 'new-password' : 'current-password');
  $('authTitle').textContent = reg ? 'បង្កើតគណនី 7inOne' : 'សូមស្វាគមន៍មកកាន់ 7inOne';
  $('authSubmit').textContent = reg ? 'បង្កើតគណនី' : 'ចូលគណនី';
  $('authRoleWrap')?.classList.toggle('hidden', !reg);
  $('authAgreeWrap')?.classList.toggle('hidden', !reg);
  syncAuthAgree();
  setSignupRole(reg ? (state.signupRole || 'buyer') : 'buyer');
  document.querySelectorAll('[data-auth-mode]').forEach((b) => {
    const active = b.dataset.authMode === mode;
    b.classList.toggle('active', active);
    b.setAttribute('aria-pressed', String(active));
  });
}

async function renderTelegramSecurity() {
  if (!state.session) return;
  mountTelegramWidget('telegramProfileWidget', 'on7inOneTelegramLink', 'telegramProfileWidgetMounted');
  try {
    const res = await api('/api/me/telegram');
    const connected = Boolean(res.data?.connected);
    $('telegramAccountStatus').textContent = connected ? 'Telegram បូត Chat បានភ្ជាប់រួចរាល់ ✓' : 'Telegram បូត Chat មិនទាន់ភ្ជាប់';
    $('sendTelegramOtpBtn').disabled = !connected;
    $('changeTelegramPasswordBtn').disabled = !connected;
  } catch {}
}

function createProductGalleryVideoFrame(videoId, title = 'Product video', autoplay = true) {
  const frame = document.createElement('iframe');
  frame.className = 'product-gallery-video-frame';
  frame.dataset.productGalleryVideo = 'true';
  frame.src = 'https://www.youtube-nocookie.com/embed/' + encodeURIComponent(videoId) + '?autoplay=' + (autoplay ? '1' : '0') + '&controls=1&rel=0&playsinline=1';
  frame.title = title || 'Product video';
  frame.allow = 'accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share';
  frame.allowFullscreen = true;
  frame.referrerPolicy = 'strict-origin-when-cross-origin';
  return frame;
}
function productGalleryVideoFrameMarkup(videoId, title = 'Product video', autoplay = false) {
  return '<iframe class="product-gallery-video-frame" data-product-gallery-video="true" src="https://www.youtube-nocookie.com/embed/' +
    encodeURIComponent(videoId) + '?autoplay=' + (autoplay ? '1' : '0') +
    '&controls=1&rel=0&playsinline=1" title="' + esc(title || 'Product video') +
    '" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>';
}

function youtubeVideoId(value) {
  try {
    const url = new URL(String(value || '').trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, '');
    if (host === 'youtu.be') return url.pathname.split('/').filter(Boolean)[0]?.match(/^[A-Za-z0-9_-]{11}$/)?.[0] || '';
    if (!['youtube.com','m.youtube.com','youtube-nocookie.com'].includes(host)) return '';
    const id = url.searchParams.get('v') || url.pathname.match(/^\/(?:embed|live|shorts)\/([A-Za-z0-9_-]{11})\/?$/)?.[1] || '';
    return /^[A-Za-z0-9_-]{11}$/.test(id) ? id : '';
  } catch { return ''; }
}
let listingVideoPlayer = null;
let listingVideoProgressTimer = null;
let listingVideoSession = 0;
let listingProductAutoSlideTimer = null;

function startListingProductAutoSlide(metaHost) {
  if (listingProductAutoSlideTimer) clearInterval(listingProductAutoSlideTimer);
  listingProductAutoSlideTimer = null;
  const rail = metaHost?.querySelector('.is-similar-products .home-shorts-related-list');
  if (!rail) return;
  const originals = Array.from(rail.children);
  if (originals.length < 2) return;
  const originalWidth = rail.scrollWidth;
  originals.forEach(item => rail.appendChild(item.cloneNode(true)));
  let paused = false;
  rail.addEventListener('mouseenter', () => { paused = true; });
  rail.addEventListener('mouseleave', () => { paused = false; });
  rail.addEventListener('pointerdown', () => { paused = true; });
  rail.addEventListener('pointerup', () => { paused = false; });
  rail.addEventListener('pointercancel', () => { paused = false; });
  listingProductAutoSlideTimer = setInterval(() => {
    if (paused || !rail.isConnected || document.hidden) return;
    rail.scrollLeft += 0.7;
    if (rail.scrollLeft >= originalWidth) rail.scrollLeft -= originalWidth;
  }, 25);
}
let listingVideoApiPromise = null;

function loadYouTubeIframeApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT);
  if (listingVideoApiPromise) return listingVideoApiPromise;
  listingVideoApiPromise = new Promise((resolve, reject) => {
    const previousReady = window.onYouTubeIframeAPIReady;
    window.onYouTubeIframeAPIReady = () => {
      try { if (typeof previousReady === 'function') previousReady(); } catch {}
      if (window.YT?.Player) resolve(window.YT);
      else reject(new Error('YouTube Player API មិនអាចដំណើរការបានទេ។'));
    };
    let script = document.querySelector('script[src="https://www.youtube.com/iframe_api"]');
    if (!script) {
      script = document.createElement('script');
      script.src = 'https://www.youtube.com/iframe_api';
      script.async = true;
      script.onerror = () => reject(new Error('មិនអាចផ្ទុក YouTube Player API បានទេ។'));
      document.head.appendChild(script);
    }
  }).catch(error => {
    if (!window.YT?.Player) {
      document.querySelector('script[src="https://www.youtube.com/iframe_api"]')?.remove();
    }
    listingVideoApiPromise = null;
    throw error;
  });
  return listingVideoApiPromise;
}

function stopListingVideoProgress() {
  if (listingVideoProgressTimer) {
    window.clearInterval(listingVideoProgressTimer);
    listingVideoProgressTimer = null;
  }
}

function closeListingVideoPopup() {
  listingVideoSession += 1;
  if (listingProductAutoSlideTimer) clearInterval(listingProductAutoSlideTimer);
  listingProductAutoSlideTimer = null;
  stopListingVideoProgress();
  if (listingVideoPlayer) {
    try { listingVideoPlayer.stopVideo(); } catch {}
    try { listingVideoPlayer.destroy(); } catch {}
    listingVideoPlayer = null;
  }
  const popup = $('homeShortsPopup');
  const stage = $('homeShortsPopupStage');
  if (stage) stage.replaceChildren();
  if (popup?.open) popup.close();
}

function openListingVideoPopup(url, title = 'វីដេអូ', meta = {}) {
  const videoId = youtubeVideoId(url);
  const popup = $('homeShortsPopup');
  const stage = $('homeShortsPopupStage');
  if (!videoId || !popup || !stage) {
    toast('YouTube Video តំណ មិនត្រឹមត្រូវទេ។', 'error');
    return;
  }

  closeListingVideoPopup();
  const session = listingVideoSession;
  const isProductGalleryPopup = meta.source === 'product-gallery';
  popup.classList.toggle('is-product-gallery-popup', isProductGalleryPopup);
  $('homeShortsPopupTitle').textContent = title || 'វីដេអូប្រកាស';
  const metaHost = $('homeShortsPopupMeta');
  if (metaHost && isProductGalleryPopup) {
    // Product gallery video: just the video, no shop/related strip above it.
    metaHost.innerHTML = '';
    metaHost.hidden = true;
    metaHost.onclick = null;
  } else if (metaHost) {
    const shopName = meta.storeName || 'ហាងអ្នកលក់';
    const shopAvatar = meta.storeAvatar || '';
    const currentId = String(meta.listingId || '');
    const vendorId = String(meta.vendorId || '');
    const category = String(meta.category || '');
    const renderShopMeta = () =>
      '<div class="home-shorts-shop-meta">' +
        (shopAvatar ? '<img src="' + esc(shopAvatar) + '" alt="' + esc(shopName) + '">' : '<span class="home-shorts-shop-fallback">' + esc(Array.from(shopName)[0] || 'S') + '</span>') +
        '<span class="home-shorts-shop-name">' + esc(shopName) + '</span>' +
        (meta.storeVerified ? verifiedStoreBadge(vendorId) : '') +
      '</div>';
    const renderCurrentProduct = () => {
      const image = meta.productImage || '';
      const price = meta.productPrice != null && meta.productPrice !== '' ? money(meta.productPrice) : '';
      return '<button type="button" class="home-shorts-current-product" data-related-product-id="' + esc(currentId) + '">' +
        (image ? '<img src="' + esc(image) + '" alt="" loading="lazy">' : '<span class="home-shorts-related-placeholder">' + ic('image',16) + '</span>') +
        '<span class="home-shorts-current-product-info"><strong>' + esc(meta.productTitle || title || 'ផលិតផល') + '</strong>' +
        (price ? '<span>' + esc(price) + '</span>' : '') + '</span></button>';
    };
    const renderProductSection = (sectionTitle, products, isSimilar = false) => {
      if (!products.length && !isSimilar) return '';
      const rows = products.map(product => {
        const productImage = (Array.isArray(product.product_images) ? product.product_images.slice().sort((a, b) => Number(a.sort_order || 0) - Number(b.sort_order || 0)).find(image => image?.image_url)?.image_url : '') ||
          (Array.isArray(product.images) ? product.images.map(image => typeof image === 'string' ? image : (image?.image_url || image?.url || '')).find(Boolean) : '') ||
          (Array.isArray(product.image_urls) ? product.image_urls.find(Boolean) : '') ||
          product.primary_image_url || product.image_url || product.cover_url || product.thumbnail_url || product.photo_url || '';
        const productPrice = product.price_label != null ? money(product.price_label) :
          product.price != null ? money(product.price) : '';
        return '<div class="home-shorts-related-row">' +
          '<button type="button" class="home-shorts-related-open" data-related-product-id="' + esc(product.id) + '">' +
            (productImage ? '<img src="' + esc(productImage) + '" alt="" loading="lazy">' : '<span class="home-shorts-related-placeholder">' + ic('image',16) + '</span>') +
            '<span class="home-shorts-related-title">' + esc(product.title || 'ផលិតផល') + '</span>' +
            (productPrice ? '<strong>' + esc(productPrice) + '</strong>' : '') +
          '</button>' +
        '</div>';
      }).join('');
      const content = rows || '<div class="home-shorts-related-empty">មិនទាន់មានផលិតផលស្រដៀងទេ</div>';
      return '<section class="home-shorts-product-section' + (isSimilar ? ' is-similar-products' : '') + '">' +
        (isSimilar
          ? '<div class="home-shorts-related-heading"><h4>' + esc(sectionTitle) + '</h4><div class="home-shorts-related-controls">' +
              '<button type="button" class="home-shorts-gallery-close" aria-label="បិទវីដេអូ">×</button>' +
            '</div></div>'
          : '<h4>' + esc(sectionTitle) + '</h4>') +
        '<div class="home-shorts-related-list">' + content + '</div></section>';
    };
    const renderContext = (shopProducts = [], similarProducts = []) => isProductGalleryPopup
      ? '<div class="home-shorts-popup-context">' + renderShopMeta() + renderCurrentProduct() +
        renderProductSection('ផលិតផលស្រដៀង', similarProducts, true) + '</div>'
      : renderShopMeta() + renderProductSection('ផលិតផលរបស់ហាង', shopProducts) + renderProductSection('ផលិតផលស្រដៀង', similarProducts);
    metaHost.innerHTML = renderContext();
    metaHost.hidden = false;
    {
      const loadRelatedProducts = async () => {
        const requests = [];
        if (vendorId) {
          const params = new URLSearchParams({ vendor_id: vendorId, limit: '50' });
          requests.push(api('/api/products?' + params.toString()).then(result => ({
            type: 'shop', products: Array.isArray(result.data) ? result.data : []
          })));
        }
        {
          const params = new URLSearchParams({ limit: '100' });
          if (category) params.set('category', category);
          requests.push(api('/api/products?' + params.toString()).then(result => ({
            type: 'similar', products: Array.isArray(result.data) ? result.data : []
          })));
        }
        const results = await Promise.allSettled(requests);
        if (session !== listingVideoSession || !metaHost.isConnected) return;
        let shopProducts = [], similarProducts = [];
        results.forEach(result => {
          if (result.status !== 'fulfilled') {
            console.warn('Could not load popup related products:', result.reason);
            return;
          }
          if (result.value.type === 'shop') {
            shopProducts = result.value.products.filter(product => product && String(product.id) !== currentId &&
              String(product.vendor_id || '') === vendorId).slice(0, 4);
          } else {
            similarProducts = result.value.products.filter(product => product && String(product.id) !== currentId &&
              (!category || String(product.category || '') === category)).slice(0, 12);
          }
        });
        metaHost.innerHTML = renderContext(shopProducts, similarProducts);
        if (isProductGalleryPopup) startListingProductAutoSlide(metaHost);
      };
      void loadRelatedProducts().catch(error => console.warn('Could not load popup related products:', error));
    }
    metaHost.onclick = event => {
      if (event.target.closest('.home-shorts-gallery-close')) {
        event.preventDefault();
        closeListingVideoPopup();
        return;
      }
      const scrollButton = event.target.closest('[data-related-scroll]');
      if (scrollButton) {
        event.preventDefault();
        const rail = metaHost.querySelector('.is-similar-products .home-shorts-related-list');
        if (rail) rail.scrollBy({ left: (scrollButton.dataset.relatedScroll === 'right' ? 1 : -1) * Math.max(160, rail.clientWidth * 0.75), behavior: 'smooth' });
        return;
      }
      const productButton = event.target.closest('[data-related-product-id]');
      if (productButton) {
        event.preventDefault();
        const productId = productButton.dataset.relatedProductId;
        closeListingVideoPopup();
        void openProduct(productId);
      }
    };
  }

  const playerShell = document.createElement('div');
  playerShell.className = 'custom-youtube-player';
  playerShell.innerHTML =
    '<div class="custom-youtube-screen">' +
      '<div class="custom-youtube-frame" id="customYoutubeFrame"></div>' +
      '<button type="button" class="custom-youtube-center-play" data-video-action="toggle" aria-label="ចាក់វីដេអូ"><span data-video-play-icon></span></button>' +
      '<div class="custom-youtube-loading">កំពុងផ្ទុកវីដេអូ...</div>' +
      '<div class="custom-youtube-controls">' +
      '<div class="custom-youtube-progress-row"><span class="custom-youtube-current">0:00</span><input class="custom-youtube-seek" data-video-seek type="range" min="0" max="1000" value="0" step="1" aria-label="ទីតាំងវីដេអូ"><span class="custom-youtube-duration">0:00</span></div>' +
      '<div class="custom-youtube-control-row">' +
        '<button type="button" data-video-action="toggle" aria-label="ចាក់ / ផ្អាក"><span data-video-play-icon>▶</span></button>' +
        '<button type="button" data-video-action="back" aria-label="ថយក្រោយ 10 វិនាទី">−10</button>' +
        '<button type="button" data-video-action="forward" aria-label="ទៅមុខ 10 វិនាទី">+10</button>' +
        '<button type="button" data-video-action="captions" aria-label="បើក/បិទ Caption" aria-pressed="false" title="បើក/បិទ Caption">CC</button>' +
        '<button type="button" data-video-action="mute" aria-label="បិទសំឡេង"><span data-video-volume-icon>' + ic('volume', 18) + '</span></button>' +
        '<input class="custom-youtube-volume" data-video-volume type="range" min="0" max="100" value="85" aria-label="កម្រិតសំឡេង">' +
        '<span class="custom-youtube-spacer"></span>' +
        '<button type="button" data-video-action="settings" aria-label="ការកំណត់">' + ic('settings', 18) + '</button>' +
        '<button type="button" data-video-action="fullscreen" aria-label="ពេញអេក្រង់">' + ic('maximize', 18) + '</button>' +
      '</div>' +
      '<div class="custom-youtube-settings" hidden><label>ល្បឿនចាក់<select data-video-speed aria-label="ល្បឿនចាក់"><option value="0.5">0.5×</option><option value="0.75">0.75×</option><option value="1" selected>ធម្មតា 1×</option><option value="1.25">1.25×</option><option value="1.5">1.5×</option><option value="1.75">1.75×</option><option value="2">2×</option></select></label></div>' +
      '</div>' +
    '</div>' +
    '';

  stage.replaceChildren(playerShell);

  // Drag the floating popup directly from the video surface with the left mouse button.
  // Keep custom controls interactive while making the YouTube iframe click-through.
  const videoScreen = playerShell.querySelector('.custom-youtube-screen');
  if (videoScreen && !videoScreen.dataset.popupDragBound) {
    videoScreen.dataset.popupDragBound = '1';
    let videoDrag = null;
    videoScreen.addEventListener('pointerdown', event => {
      if (event.button !== 0 || event.target.closest('.custom-youtube-controls, button, input, select, a')) return;
      const rect = popup.getBoundingClientRect();
      videoDrag = { pointerId: event.pointerId, startX: event.clientX, startY: event.clientY, left: rect.left, top: rect.top };
      try { videoScreen.setPointerCapture(event.pointerId); } catch {}
      popup.style.position = 'fixed';
      popup.style.margin = '0';
      popup.style.transform = 'none';
      popup.style.left = rect.left + 'px';
      popup.style.top = rect.top + 'px';
      event.preventDefault();
    });
    videoScreen.addEventListener('pointermove', event => {
      if (!videoDrag || event.pointerId !== videoDrag.pointerId) return;
      const left = Math.max(8, Math.min(window.innerWidth - popup.offsetWidth - 8, videoDrag.left + event.clientX - videoDrag.startX));
      const top = Math.max(8, Math.min(window.innerHeight - popup.offsetHeight - 8, videoDrag.top + event.clientY - videoDrag.startY));
      popup.style.left = left + 'px';
      popup.style.top = top + 'px';
    });
    const stopVideoDrag = event => {
      if (videoDrag && event.pointerId === videoDrag.pointerId) videoDrag = null;
    };
    videoScreen.addEventListener('pointerup', stopVideoDrag);
    videoScreen.addEventListener('pointercancel', stopVideoDrag);
  }
  // Non-modal floating player: keep the marketplace interactive behind it.
  if (!popup.open) popup.show();

  const frameHost = playerShell.querySelector('#customYoutubeFrame');
  const seek = playerShell.querySelector('[data-video-seek]');
  const volume = playerShell.querySelector('[data-video-volume]');
  const settings = playerShell.querySelector('.custom-youtube-settings');
  const loading = playerShell.querySelector('.custom-youtube-loading');

  const formatTime = seconds => {
    const value = Math.max(0, Math.floor(Number(seconds) || 0));
    return Math.floor(value / 60) + ':' + String(value % 60).padStart(2, '0');
  };
  const setPlayingUi = playing => {
    const playSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8 5.5v13l10-6.5-10-6.5Z" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linejoin="round"/></svg>';
    const pauseSvg = '<svg viewBox="0 0 24 24" aria-hidden="true" focusable="false"><path d="M8.5 5.5v13M15.5 5.5v13" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>';
    playerShell.querySelectorAll('[data-video-play-icon]').forEach(node => {
      node.innerHTML = playing ? pauseSvg : playSvg;
    });
    const centerPlay = playerShell.querySelector('.custom-youtube-center-play');
    if (centerPlay) {
      centerPlay.classList.toggle('is-playing', playing);
      centerPlay.setAttribute('aria-label', playing ? 'ផ្អាកវីដេអូ' : 'ចាក់វីដេអូ');
    }
  };
  const updateProgress = () => {
    if (!listingVideoPlayer || session !== listingVideoSession) return;
    try {
      const duration = listingVideoPlayer.getDuration() || 0;
      const current = listingVideoPlayer.getCurrentTime() || 0;
      seek.value = duration ? String(Math.round(current / duration * 1000)) : '0';
      playerShell.querySelector('.custom-youtube-current').textContent = formatTime(current);
      playerShell.querySelector('.custom-youtube-duration').textContent = formatTime(duration);
    } catch {}
  };

  let captionsEnabled = false;
  const captionsButton = playerShell.querySelector('[data-video-action="captions"]');
  playerShell.addEventListener('click', event => {
    const button = event.target.closest('[data-video-action]');
    if (!button || !listingVideoPlayer) return;
    const action = button.dataset.videoAction;
    try {
      if (action === 'toggle') {
        if (listingVideoPlayer.getPlayerState() === 1) listingVideoPlayer.pauseVideo();
        else listingVideoPlayer.playVideo();
      } else if (action === 'back') {
        listingVideoPlayer.seekTo(Math.max(0, listingVideoPlayer.getCurrentTime() - 10), true);
      } else if (action === 'forward') {
        listingVideoPlayer.seekTo(Math.min(listingVideoPlayer.getDuration() || Infinity, listingVideoPlayer.getCurrentTime() + 10), true);
      } else if (action === 'captions') {
        captionsEnabled = !captionsEnabled;
        if (captionsEnabled) listingVideoPlayer.loadModule('captions');
        else listingVideoPlayer.unloadModule('captions');
        captionsButton?.setAttribute('aria-pressed', String(captionsEnabled));
        captionsButton?.classList.toggle('is-active', captionsEnabled);
      } else if (action === 'mute') {
        if (listingVideoPlayer.isMuted()) listingVideoPlayer.unMute();
        else listingVideoPlayer.mute();
        playerShell.querySelector('[data-video-volume-icon]').innerHTML = ic(listingVideoPlayer.isMuted() ? 'volumeOff' : 'volume', 18);
      } else if (action === 'settings') {
        settings.hidden = !settings.hidden;
      } else if (action === 'fullscreen') {
        if (document.fullscreenElement) document.exitFullscreen?.();
        else playerShell.requestFullscreen?.();
      }
    } catch {}
  });

  let seekCommitFrame = 0;
  const commitSeek = () => {
    if (!listingVideoPlayer || session !== listingVideoSession) return;
    const duration = listingVideoPlayer.getDuration() || 0;
    if (!duration) return;
    const targetTime = Math.max(0, Math.min(duration, Number(seek.value) / 1000 * duration));
    playerShell.querySelector('.custom-youtube-current').textContent = formatTime(targetTime);
    try { listingVideoPlayer.seekTo(targetTime, true); } catch {}
  };
  seek.addEventListener('input', () => {
    if (!listingVideoPlayer) return;
    const duration = listingVideoPlayer.getDuration() || 0;
    if (!duration) return;
    const targetTime = Math.max(0, Math.min(duration, Number(seek.value) / 1000 * duration));
    playerShell.querySelector('.custom-youtube-current').textContent = formatTime(targetTime);
    if (seekCommitFrame) cancelAnimationFrame(seekCommitFrame);
    seekCommitFrame = requestAnimationFrame(commitSeek);
  });
  seek.addEventListener('change', commitSeek);
  seek.addEventListener('pointerup', commitSeek);
  seek.addEventListener('keyup', event => { if (event.key.startsWith('Arrow') || event.key === 'Home' || event.key === 'End') commitSeek(); });
  volume.addEventListener('input', () => {
    if (!listingVideoPlayer) return;
    const level = Number(volume.value);
    listingVideoPlayer.setVolume(level);
    if (level > 0 && listingVideoPlayer.isMuted()) listingVideoPlayer.unMute();
    playerShell.querySelector('[data-video-volume-icon]').innerHTML = ic(level === 0 ? 'volumeOff' : 'volume', 18);
  });
  playerShell.querySelector('[data-video-speed]').addEventListener('change', event => {
    try { listingVideoPlayer?.setPlaybackRate(Number(event.target.value)); } catch {}
  });

  loadYouTubeIframeApi().then(YT => {
    if (session !== listingVideoSession || !frameHost.isConnected) return;
    listingVideoPlayer = new YT.Player(frameHost, {
      width: '100%',
      height: '100%',
      videoId,
      playerVars: { autoplay: 1, cc_load_policy: 0, controls: 0, disablekb: 1, fs: 0, modestbranding: 1, playsinline: 1, rel: 0, enablejsapi: 1, origin: window.location.origin },
      events: {
        onReady: event => {
          if (session !== listingVideoSession) {
            try { event.target.destroy(); } catch {}
            return;
          }
          loading.hidden = true;
          // Start with captions disabled; viewers can enable them with the CC control.
          captionsEnabled = false;
          captionsButton?.setAttribute('aria-pressed', 'false');
          captionsButton?.classList.remove('is-active');
          try { event.target.unloadModule('captions'); } catch {}
          try { event.target.setOption('captions', 'track', {}); } catch {}
          event.target.setVolume(Number(volume.value));
          event.target.playVideo();
          stopListingVideoProgress();
          listingVideoProgressTimer = window.setInterval(updateProgress, 250);
        },
        onStateChange: event => {
          if (session !== listingVideoSession) return;
          setPlayingUi(event.data === YT.PlayerState.PLAYING);
          if (!captionsEnabled) {
            try { listingVideoPlayer?.unloadModule('captions'); } catch {}
            try { listingVideoPlayer?.setOption('captions', 'track', {}); } catch {}
          }
          if (event.data === YT.PlayerState.ENDED) {
            updateProgress();
            stopListingVideoProgress();
          } else if (event.data === YT.PlayerState.PLAYING && !listingVideoProgressTimer) {
            listingVideoProgressTimer = window.setInterval(updateProgress, 250);
          }
        },
        onError: () => {
          if (session !== listingVideoSession) return;
          loading.textContent = 'មិនអាចចាក់វីដេអូនេះបានទេ។ សូមពិនិត្យ តំណ YouTube។';
          loading.hidden = false;
        }
      }
    });
  }).catch(error => {
    if (session !== listingVideoSession) return;
    loading.textContent = error.message || 'មិនអាចផ្ទុក YouTube Player បានទេ។';
    loading.hidden = false;
  });
}
function listingVideoButton(item) {
  if (!item?.youtube_video_url || !youtubeVideoId(item.youtube_video_url)) return '';
  const store = item.vendors || item.vendor || {};
  const poster = item.poster || {};
  const image = (Array.isArray(item.image_urls) ? item.image_urls[0] : '') || item.image_url || item.cover_url || '';
  const price = item.price_label == null ? '' : money(item.price_label);
  const meta = {
    storeName: store.store_name || item.store_name || 'ហាងអ្នកលក់',
    storeAvatar: store.store_logo_url || store.logo_url || '',
    listingId: item.id || '',
    vendorId: item.vendor_id || store.id || '',
    category: item.category || ''
  };
  return '<button type="button" class="listing-video-open" data-listing-video="' + esc(item.youtube_video_url) + '" data-listing-video-title="' + esc(item.title || 'វីដេអូប្រកាស') + '" data-video-store-name="' + esc(meta.storeName) + '" data-video-store-avatar="' + esc(meta.storeAvatar) + '" data-video-listing-id="' + esc(meta.listingId) + '" data-video-vendor-id="' + esc(meta.vendorId) + '" data-video-category="' + esc(meta.category) + '">' + ic('play',17) + '<span>មើលវីដេអូ YouTube</span></button>';
}

async function syncVendorPresence() {
  const nextId = state.session && !document.hidden && state.me?.vendor?.status === 'approved' ? String(state.me.vendor.id || '') : '';
  if (nextId) {
    try { await fetch('/api/vendor/presence?tab_id=' + encodeURIComponent(state.vendorPresenceTabId), { method: 'POST', headers: { Authorization: 'Bearer ' + state.session.access_token } }); } catch {}
  }
}

/* --------------------------------------------------------------------------
   14. Event Bindings & Bootstrapping
   -------------------------------------------------------------------------- */

// Home: latest job posts in the box beside the banner.
function jobSalaryLabel(item) {
  const period = ({ hourly: ' / ម៉ោង', daily: ' / ថ្ងៃ' })[item.salary_period] || '';
  const min = Number(item.salary_min), max = Number(item.salary_max);
  if (item.price_label === 'ចរចា' || item.salary_period === 'negotiable' || (!min && !max)) return 'ចរចាប្រាក់ខែ';
  if (min && max && min !== max) return '$' + min.toLocaleString('en') + ' - $' + max.toLocaleString('en') + period;
  return '$' + (max || min).toLocaleString('en') + period;
}
let homeJobsRequestId = 0;
let homePropertiesRequestId = 0;
let homeHighlightsRequestId = 0;

async function loadHomeJobs() {
  const requestId = ++homeJobsRequestId;
  const list = $('homeJobsList');
  if (!list) return;
  if (!list.children.length) list.innerHTML = Array.from({ length: 4 }, () => '<div class="home-job-row is-loading"><span class="skeleton home-job-logo"></span><span class="home-job-text"><span class="skeleton" style="width:70%;height:10px"></span><span class="skeleton" style="width:45%;height:8px"></span></span></div>').join('');
  try {
    const res = await api('/api/marketplace/listings?type=job&limit=6');
    if (requestId !== homeJobsRequestId) return;
    const jobs = (res.data || []).filter(item => item.listing_type === 'job').slice(0, 6);
    list.innerHTML = jobs.length ? jobs.map(job => {
      return jobStdRowHtml(job, 'data-home-job="' + esc(job.id) + '"');
    }).join('') : '<div class="home-jobs-empty">' + ic('briefcase', 22) + '<span>មិនទាន់មានការងារថ្មីទេ</span></div>';
  } catch (error) {
    if (requestId !== homeJobsRequestId) return;
    console.warn('Could not load home jobs:', error.message);
    list.innerHTML = '<div class="home-jobs-empty">' + ic('briefcase', 22) + '<span>មិនទាន់មានការងារថ្មីទេ</span></div>';
  }
}

// Home: best sellers and discounted products (small tiles: photo + price).
// Rows marked [data-drag-scroll] scroll sideways by dragging with the mouse (touch swipes natively).
function enableDragScroll(root) {
  if (!root || root.dataset.dragReady) return;
  root.dataset.dragReady = '1';
  let startX = 0, startLeft = 0, moved = false, down = false;
  root.addEventListener('pointerdown', e => {
    if (e.pointerType !== 'mouse' || e.button !== 0) return;
    down = true; moved = false; startX = e.clientX; startLeft = root.scrollLeft;
  });
  root.addEventListener('pointermove', e => {
    if (!down) return;
    const dx = e.clientX - startX;
    if (!moved && Math.abs(dx) > 5) { moved = true; root.classList.add('is-dragging'); root.setPointerCapture?.(e.pointerId); }
    if (moved) root.scrollLeft = startLeft - dx;
  });
  const end = () => { down = false; setTimeout(() => root.classList.remove('is-dragging'), 0); };
  root.addEventListener('pointerup', end); root.addEventListener('pointercancel', end);
  // a drag is not a click
  root.addEventListener('click', e => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
}
document.querySelectorAll('[data-drag-scroll]').forEach(enableDragScroll);

async function loadHomeHighlights() {
  const requestId = ++homeHighlightsRequestId;
  const deals = $('homeDeals');
  if (!deals) return;
  const best = $('homeBestSellers') || document.createElement('div'); // «លក់ដាច់» block removed from home
  const skeleton = Array.from({ length: 4 }, () => '<div class="home-hl-item is-loading"><span class="skeleton home-hl-img"></span><span class="skeleton" style="width:60%;height:9px"></span></div>').join('');
  if (!best.children.length) best.innerHTML = skeleton;
  if (!deals.children.length) deals.innerHTML = skeleton;
  const shortText = (value, max = 72) => {
    const clean = String(value || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
    return clean.length > max ? clean.slice(0, max).trimEnd() + '…' : clean;
  };
  const tile = item => {
    const off = discountPercent(item.original_price, item.price);
    const store = item.store || item.shop || item.vendor || item.seller || {};
    const storeName = item.store_name || item.shop_name || store.store_name || store.name || item.seller_name || 'ហាង';
    const storeImage = item.store_logo_url || item.shop_logo_url || store.store_logo_url || store.logo_url || item.vendors?.store_logo_url || item.vendor?.store_logo_url || '';
    const summary = shortText(item.short_description || item.description || item.summary || item.title, 66);
    const storeMark = storeImage ? '<img src="' + esc(storeImage) + '" alt="" loading="lazy">' : ic('store', 11);
    return '<button type="button" class="home-hl-item" data-home-product="' + esc(item.id) + '" title="' + esc(item.title || '') + '">' +
      '<span class="home-hl-img">' + (item.image_url ? '<img src="' + esc(item.image_url) + '" alt="" loading="lazy">' : ic('image', 18)) + (off ? '<em class="home-hl-off">-' + off + '%</em>' : '') + '</span>' +
      '<b class="home-hl-name">' + esc(item.title || 'ទំនិញបញ្ចុះតម្លៃ') + '</b>' +
      '<span class="home-hl-summary">' + esc(summary) + '</span>' +
      '<span class="home-hl-store"><span class="home-hl-store-img">' + storeMark + '</span><span>' + esc(storeName) + '</span></span>' +
      '<span class="home-hl-prices"><b class="home-hl-price">' + esc(money(item.price)) + '</b>' + (off ? '<s>' + esc(money(item.original_price)) + '</s>' : '') + '</span>' +
      '</button>';
  };
  const empty = text => '<p class="home-hl-empty">' + text + '</p>';
  try {
    const res = await api('/api/products/highlights');
    if (requestId !== homeHighlightsRequestId) return;
    const bestItems = (res.data?.best_sellers || []).slice(0, 4), dealItems = (res.data?.deals || []).slice(0, 4);
    best.innerHTML = bestItems.length ? bestItems.map(tile).join('') : empty('មិនទាន់មានទំនិញទេ');
    deals.innerHTML = dealItems.length ? dealItems.map(tile).join('') : empty('មិនទាន់មានទំនិញបញ្ចុះតម្លៃទេ');
  } catch (error) {
    if (requestId !== homeHighlightsRequestId) return;
    console.warn('Could not load home highlights:', error.message);
    best.innerHTML = empty('មិនទាន់មានទំនិញទេ');
    deals.innerHTML = empty('មិនទាន់មានទំនិញបញ្ចុះតម្លៃទេ');
  }
}

// Home: newest rooms for rent / real estate (two per row), shown under the jobs block.
async function loadHomeProperties() {
  const requestId = ++homePropertiesRequestId;
  const list = $('homePropertyList');
  if (!list) return;
  if (!list.children.length) list.innerHTML = Array.from({ length: 6 }, () => '<div class="home-store-row is-loading"><span class="skeleton home-prop-img"></span><span class="home-store-text"><span class="skeleton" style="width:70%;height:10px"></span><span class="skeleton" style="width:40%;height:8px"></span></span></div>').join('');
  try {
    const res = await api('/api/marketplace/listings?type=real_estate&limit=6');
    if (requestId !== homePropertiesRequestId) return;
    const items = (res.data || []).filter(item => item.listing_type === 'real_estate').slice(0, 6);
    list.innerHTML = items.length ? items.map(item => {
      const amount = item.price ?? item.rent_amount ?? item.price_label;
      const period = ({ daily: ' / ថ្ងៃ', yearly: ' / ឆ្នាំ' })[item.price_period || item.rent_period] || '';
      const price = amount != null && amount !== '' && Number(amount) > 0 ? money(amount) + period : 'ទាក់ទងសួរតម្លៃ';
      const img = item.image_url ? '<img src="' + esc(item.image_url) + '" alt="" loading="lazy">' : ic('home', 18);
      const summary = String(item.short_description || item.description || item.summary || '').replace(/<[^>]*>/g, ' ').replace(/\s+/g, ' ').trim();
      const details = [item.bedrooms ? item.bedrooms + ' បន្ទប់គេង' : '', item.bathrooms ? item.bathrooms + ' បន្ទប់ទឹក' : ''].filter(Boolean).join(' · ');
      const brief = (summary || details || cardLocation(item.location) || 'ព័ត៌មានលម្អិតអចលនទ្រព្យ').slice(0, 82);
      return '<button type="button" class="home-store-row home-prop-row" data-home-property="' + esc(item.id) + '"><span class="home-prop-img">' + img + '</span><span class="home-store-text"><b>' + esc(item.title || 'អចលនទ្រព្យ') + '</b><span class="home-prop-summary">' + esc(brief) + '</span><span class="home-prop-price">' + esc(price) + '</span><small>' + ic('pin', 11) + ' ' + esc(cardLocation(item.location) || 'ភ្នំពេញ') + (details ? ' · ' + esc(details) : '') + '</small></span></button>';
    }).join('') : '<div class="home-jobs-empty">' + ic('home', 22) + '<span>មិនទាន់មានអចលនទ្រព្យទេ</span></div>';
  } catch (error) {
    if (requestId !== homePropertiesRequestId) return;
    console.warn('Could not load home properties:', error.message);
    list.innerHTML = '<div class="home-jobs-empty">' + ic('home', 22) + '<span>មិនទាន់មានអចលនទ្រព្យទេ</span></div>';
  }
}

// Home: popular stores (ranked on the server by product views), shown under the jobs block.
async function loadHomeStores() {
  const list = $('homeStoresList');
  if (!list) return;
  if (!list.children.length) list.innerHTML = Array.from({ length: 6 }, () => '<div class="home-store-row is-loading"><span class="skeleton home-store-logo"></span><span class="home-store-text"><span class="skeleton" style="width:60%;height:10px"></span><span class="skeleton" style="width:40%;height:8px"></span></span></div>').join('');
  try {
    const res = await api('/api/vendors/popular');
    const stores = (res.data || []).slice(0, 6);
    list.innerHTML = stores.length ? stores.map(store => {
      const logo = store.store_logo_url ? '<img src="' + esc(store.store_logo_url) + '" alt="" loading="lazy">' : esc(Array.from(store.store_name || '7')[0]);
      const meta = [store.product_count + ' ទំនិញ', cardLocation(store.store_location)].filter(Boolean).map(part => '<span>' + esc(part) + '</span>').join(' · ');
      return '<button type="button" class="home-store-row" data-home-store="' + esc(store.id) + '"><span class="home-store-logo">' + logo + '</span><span class="home-store-text"><b>' + esc(store.store_name) + (store.verified ? '<span class="home-store-verified" title="អ្នកលក់ផ្ទៀងផ្ទាត់" aria-label="អ្នកលក់ផ្ទៀងផ្ទាត់">' + ic('checkcircle', 13) + '</span>' : '') + '</b><small>' + meta + '</small></span><span class="home-store-go" aria-hidden="true">' + ic('chevron-right', 15) + '</span></button>';
    }).join('') : '<div class="home-jobs-empty">' + ic('store', 22) + '<span>មិនទាន់មានហាងទេ</span></div>';
  } catch (error) {
    console.warn('Could not load popular stores:', error.message);
    list.innerHTML = '<div class="home-jobs-empty">' + ic('store', 22) + '<span>មិនទាន់មានហាងទេ</span></div>';
  }
}

function initHomeTopCarousel() {
  const root = $('homeTopCarousel');
  if (!root || root.dataset.ready === 'true') return;
  root.dataset.ready = 'true';
  const slides = Array.from(root.querySelectorAll('.home-hero-slide'));
  const dots = Array.from(root.querySelectorAll('[data-hero-go]'));
  if (slides.length < 2) return;
  // Banners slide sideways (like an app): the next one pushes the current one out,
  // and on touch the banner follows the finger.
  root.classList.add('is-sliding-hero');
  let active = 0, timer = null, busy = false;
  const place = (slide, percent, animate) => {
    slide.style.transition = animate ? '' : 'none';
    slide.style.transform = 'translate3d(' + percent + '%,0,0)';
    // slide + fade: the banner fades as it moves away from the centre
    slide.style.setProperty('--hero-o', String(Math.max(0, 1 - Math.abs(percent) / 100 * 0.85)));
  };
  slides.forEach((slide, i) => place(slide, i === 0 ? 0 : 100, false));
  const mark = () => { slides.forEach((s, i) => s.classList.toggle('is-active', i === active)); dots.forEach((d, i) => d.classList.toggle('is-active', i === active)); };
  const show = (index, dir) => {
    const next = (index + slides.length) % slides.length;
    if (next === active || busy) return;
    // Always moves right → left (loops), unless the finger swiped the other way.
    const direction = dir || 1;
    const current = slides[active], incoming = slides[next];
    place(incoming, direction * 100, false);
    void incoming.offsetWidth;
    busy = true;
    place(incoming, 0, true);
    place(current, -direction * 100, true);
    active = next; mark();
    window.setTimeout(() => { busy = false; slides.forEach((s, i) => { if (i !== active) place(s, 100, false); }); }, 560);
  };
  const stop = () => { if (timer) window.clearInterval(timer); timer = null; };
  const start = () => { stop(); timer = window.setInterval(() => { if (!document.hidden) show(active + 1, 1); }, 4500); };
  root.addEventListener('click', event => {
    const step = event.target.closest('[data-hero-step]'), dot = event.target.closest('[data-hero-go]');
    if (step) { const d = Number(step.dataset.heroStep || 1); show(active + d, d > 0 ? 1 : -1); start(); }
    if (dot) { show(Number(dot.dataset.heroGo || 0)); start(); }
  });
  // Swipe: drag with the finger, release to go to the next / previous banner.
  let startX = 0, startY = 0, dx = 0, dragging = false, locked = null;
  root.addEventListener('touchstart', event => {
    if (busy || event.touches.length !== 1) return;
    startX = event.touches[0].clientX; startY = event.touches[0].clientY; dx = 0; dragging = true; locked = null; stop();
  }, { passive: true });
  root.addEventListener('touchmove', event => {
    if (!dragging) return;
    const x = event.touches[0].clientX - startX, y = event.touches[0].clientY - startY;
    if (locked === null && (Math.abs(x) > 6 || Math.abs(y) > 6)) locked = Math.abs(x) > Math.abs(y) ? 'x' : 'y';
    if (locked !== 'x') return;
    dx = x;
    const width = root.clientWidth || 1, pct = dx / width * 100;
    const neighbour = slides[(active + (dx < 0 ? 1 : -1) + slides.length) % slides.length];
    slides.forEach(s => { if (s !== slides[active] && s !== neighbour) place(s, 100, false); });
    place(slides[active], pct, false);
    place(neighbour, pct + (dx < 0 ? 100 : -100), false);
  }, { passive: true });
  const endDrag = () => {
    if (!dragging) return;
    dragging = false;
    const width = root.clientWidth || 1;
    if (locked === 'x' && Math.abs(dx) > width * 0.18) {
      const direction = dx < 0 ? 1 : -1;
      const next = (active + direction + slides.length) % slides.length;
      busy = true;
      place(slides[next], 0, true);
      place(slides[active], -direction * 100, true);
      active = next; mark();
      window.setTimeout(() => { busy = false; slides.forEach((s, i) => { if (i !== active) place(s, 100, false); }); }, 560);
    } else if (locked === 'x') {
      const neighbour = slides[(active + (dx < 0 ? 1 : -1) + slides.length) % slides.length];
      place(slides[active], 0, true);
      place(neighbour, dx < 0 ? 100 : -100, true);
    }
    start();
  };
  root.addEventListener('touchend', endDrag); root.addEventListener('touchcancel', endDrag);
  root.addEventListener('mouseenter', stop); root.addEventListener('mouseleave', start); root.addEventListener('focusin', stop); root.addEventListener('focusout', start);
  document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); else start(); });
  start();
}

function initNavIcons(root = document) {
  root.querySelectorAll('[data-nav-icon]').forEach(node => {
    const name = String(node.dataset.navIcon || '');
    if (!Object.prototype.hasOwnProperty.call(ICON_PATHS, name)) {
      console.warn('Unknown marketplace navigation icon:', name);
      node.replaceChildren();
      return;
    }
    node.innerHTML = ic(name, node.closest('#mobileMarketNav') ? 24 : (name === 'chat' ? 22 : 19));
  });
}

function initIcons() {
  $('logoIcon').innerHTML = ic('bag', 20);
  $('searchIcon').innerHTML = ic('search', 17);
  $('searchBtn').innerHTML = ic('search', 16);
  $('postIcon').innerHTML = ic('plus', 16);
  $('mobilePostBtn').innerHTML = ic('plus', 18);
  $('bellIcon').innerHTML = ic('bell', 18);
  $('chevronIcon').innerHTML = ic('chev', 13);
  $('menuUserIcon').innerHTML = ic('user', 15);
  $('menuStoreIcon').innerHTML = ic('store', 15);
  $('menuAdminIcon').innerHTML = ic('shield', 15);
  $('menuSaveIcon').innerHTML = ic('heart', 15);
  $('menuLoginIcon').innerHTML = ic('logout', 15);
  $('emptyIcon').innerHTML = ic('search', 24);
  $('coverCam').innerHTML = ic('camera', 14);
  $('avatarCam').insertAdjacentHTML('afterbegin', ic('camera', 13));
  $('sellerGateIcon').innerHTML = ic('shield', 22);
  $('kpiListingsIcon').innerHTML = ic('package', 15);
  $('kpiViewsIcon').innerHTML = ic('eye', 15);
  $('kpiRatingIcon').innerHTML = ic('star', 15);
  $('kpiSalesIcon').innerHTML = ic('checkcircle', 15);
  $('addProductIcon').innerHTML = ic('plus', 15);
  $('sellerDocThumb').innerHTML = ic('file', 22);
  $('year').textContent = new Date().getFullYear();

  document.querySelectorAll('[data-icon]').forEach((node) => { node.innerHTML = ic(node.dataset.icon, Number(node.dataset.iconSize) || 18); });
  document.querySelectorAll('[data-seller-icon]').forEach((node) => { node.innerHTML = ic(node.dataset.sellerIcon, 16); });
  initNavIcons();
  document.querySelectorAll('.close-btn').forEach((b) => { b.innerHTML = ic('x', 16); });
}

function jobsSalaryValue(job) {
  const min = Number(job.salary_min);
  const max = Number(job.salary_max);
  if (Number.isFinite(min) && job.salary_min !== null && job.salary_min !== '') return min;
  if (Number.isFinite(max) && job.salary_max !== null && job.salary_max !== '') return max;
  return null;
}

function renderJobs() {
  const root = $('jobsList');
  if (!root) return;
  const query = $('jobsSearchInput')?.value?.trim() || '';
  const category = state.activeJobCategory || 'all';
  const subcategory = state.activeJobSubcategory || 'all';
  const sort = state.jobsSort || 'newest';
  let jobs = (state.jobs || []).filter(job => subcategory === 'all' || String(job.subcategory || '') === subcategory);
  if (sort === 'salary_asc' || sort === 'salary_desc') {
    jobs.sort((a,b) => {
      const av = jobsSalaryValue(a), bv = jobsSalaryValue(b);
      if (av === null && bv === null) return 0;
      if (av === null) return 1;
      if (bv === null) return -1;
      return sort === 'salary_asc' ? av - bv : bv - av;
    });
  } else {
    jobs.sort((a,b) => new Date(b.created_at || 0).getTime() - new Date(a.created_at || 0).getTime());
  }
  const heading = document.querySelector('.jobs-results-heading b');
  if (heading) {
    const active = $('jobsCategoryList')?.querySelector('[data-job-category].is-active');
    heading.textContent = category === 'all' ? 'ការងារទាំងអស់' : (active?.textContent?.trim() || 'ការងារ');
  }
  const count = $('jobsResultCount');
  if (count) count.textContent = jobs.length + ' ការងារ';
  if (!jobs.length) {
    root.innerHTML = `<div class="jobs-empty-state"><span aria-hidden="true">▤</span><b>មិនមានការងារត្រូវនឹងលក្ខខណ្ឌទេ</b><p>${query ? 'សូមសាកល្បងពាក្យស្វែងរកផ្សេង។' : 'ការងារថ្មីៗនឹងបង្ហាញនៅទីនេះ នៅពេលមានការប្រកាស។'}</p></div>`;
    return;
  }
  root.innerHTML = jobs.map(job => {
    const image = job.image_url || job.image_urls?.[0] || '';
    const salary = job.price_label === 'ចរចា' ? 'ចរចាប្រាក់ខែ' : (job.price_label ? '$' + String(job.price_label).replace(' - ', ' - $') : 'ទាក់ទងសួរប្រាក់ខែ');
    return `<button type="button" class="jobs-result-card" data-job-open="${esc(job.id)}">
      <span class="jobs-result-image">${image ? `<img src="${esc(image)}" alt="" loading="lazy">` : ic('briefcase',22)}</span>
      <span class="jobs-result-content">
        <span class="jobs-result-poster"><span class="listing-poster-avatar">${job.poster?.avatar_url ? `<img src="${esc(job.poster.avatar_url)}" alt="">` : esc(Array.from(job.poster?.display_name || '7')[0])}</span><b>${esc(job.poster?.display_name || job.company_name || 'អ្នកប្រើប្រាស់')}</b><time>${timeAgoKm(job.created_at)}</time></span>
        <b>${esc(job.title || 'ការងារ')}</b>
        <small>${esc(job.company_name || 'និយោជក')} · ${esc(normalizeKhLocation(job.location))}</small>
        <strong>${esc(salary)}${({hourly:' / ម៉ោង',daily:' / ថ្ងៃ',monthly:' / ខែ'}[job.salary_period] || '')}</strong>
      </span>
      <span class="jobs-result-arrow" aria-hidden="true">›</span>
    </button>`;
  }).join('');
}

function scheduleSkeleton(render, delay = 160) {
  let timer = setTimeout(render, delay);
  return () => { if (timer) { clearTimeout(timer); timer = null; } };
}

function renderJobsSkeleton() {
  const root = $('jobsList');
  if (!root) return;
  const bar = (className = '') => `<span class="skeleton jobs-skeleton-block ${className}" aria-hidden="true"></span>`;
  root.innerHTML = Array.from({ length: 5 }, (_, index) => `
    <div class="jobs-result-card jobs-skeleton-card" aria-hidden="true">
      <span class="jobs-result-image jobs-skeleton-image">${bar('jobs-sk-image')}</span>
      <span class="jobs-result-content jobs-skeleton-content">
        <span class="jobs-result-poster jobs-skeleton-poster">
          ${bar('jobs-sk-avatar')}${bar('jobs-sk-poster-name')}${bar('jobs-sk-time')}
        </span>
        ${bar('jobs-sk-title ' + (index % 2 ? 'is-short' : ''))}
        ${bar('jobs-sk-company')}
        ${bar('jobs-sk-salary')}
      </span>
      <span class="jobs-result-arrow" aria-hidden="true">${bar('jobs-sk-arrow')}</span>
    </div>`).join('');
}

async function loadJobs() {
  const requestId = ++state.jobsRequestId;
  const params = new URLSearchParams({ limit: '50', type: 'job' });
  const query = $('jobsSearchInput')?.value?.trim() || '';
  if (query) params.set('q', query);
  if (state.activeJobCategory && state.activeJobCategory !== 'all') params.set('category', state.activeJobCategory);
  const root = $('jobsList');
  if (root) root.setAttribute('aria-busy','true');
  const cancelSkeleton = root ? scheduleSkeleton(renderJobsSkeleton) : () => {};
  try {
    const result = await api('/api/marketplace/listings?' + params.toString());
    if (requestId !== state.jobsRequestId) return;
    cancelSkeleton();
    state.jobs = Array.isArray(result.data) ? result.data : [];
    renderJobs();
  } catch (error) {
    if (requestId !== state.jobsRequestId) return;
    cancelSkeleton();
    state.jobs = [];
    renderJobs();
    toast('មិនអាចទាញយកការងារបានទេ៖ ' + error.message, 'error');
  } finally {
    cancelSkeleton();
    if (requestId === state.jobsRequestId && root) root.setAttribute('aria-busy','false');
  }
}

function renderJobSubcategories() {
  const root = $('jobsSubcategoryList');
  if (!root) return;
  const category = state.activeJobCategory;
  const subs = category === 'all' ? [] : (LISTING_TAXONOMY.jobs[category]?.subs || []);
  if (!subs.length) {
    root.hidden = true;
    root.innerHTML = '';
    state.activeJobSubcategory = 'all';
    return;
  }
  root.hidden = false;
  root.innerHTML = ['all', ...subs].map((value,index) => {
    const label = index === 0 ? 'ទាំងអស់' : value;
    const selected = state.activeJobSubcategory === value;
    return `<button type="button" data-job-subcategory="${esc(value)}" class="${selected ? 'is-active' : ''}">${esc(label)}</button>`;
  }).join('');
}

function applySiteTheme(theme, persist = true) {
  const selected = theme === 'colorful' ? 'colorful' : 'dark';
  document.documentElement.dataset.theme = selected;
  const button = $('themeToggleBtn');
  if (button) {
    const isColorful = selected === 'colorful';
    button.setAttribute('aria-pressed', String(isColorful));
    button.setAttribute('aria-label', isColorful ? 'ប្ដូរទៅងងឹត' : 'ប្ដូរទៅពណ៌ស្រស់');
    button.title = isColorful ? 'ប្ដូរទៅងងឹត' : 'ប្ដូរទៅពណ៌ស្រស់';
    const icon = button.querySelector('.theme-toggle-icon');
    const label = button.querySelector('.theme-toggle-label');
    if (icon) icon.innerHTML = isColorful
      ? '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M20.5 14.2A8.5 8.5 0 0 1 9.8 3.5 8.6 8.6 0 1 0 20.5 14.2Z"/></svg>'
      : '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><circle cx="12" cy="12" r="4"/><path d="M12 2v2m0 16v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42"/></svg>';
    if (label) label.textContent = isColorful ? 'ងងឹត' : 'ពណ៌ស្រស់';
  }
  const themeColor = document.querySelector('meta[name="theme-color"]');
  if (themeColor) themeColor.setAttribute('content', selected === 'colorful' ? '#F5F7FF' : '#1B2838');
  if (persist) {
    try { localStorage.setItem('7inone.theme', selected); } catch (error) {
      console.warn('Could not save theme preference:', error.message);
    }
  }
}

function bindEvents() {
  bindImageWatermarkControls();
  // Keep the visible language control connected to the shared translation engine.
  const languageSelect = $('siteLanguageSelect');
  // Modern language switch: globe button + small menu; the hidden select keeps the old wiring.
  const langBtn = $('siteLanguageBtn'), langMenu = $('siteLanguageMenu');
  const LANG_SHORT = { km: 'ខ្មែរ', en: 'EN', 'zh-CN': '中文' };
  const syncLangSwitch = () => {
    const locale = window.SiteI18n?.locale || 'km';
    if ($('siteLanguageShort')) $('siteLanguageShort').textContent = LANG_SHORT[locale] || 'ខ្មែរ';
    langMenu?.querySelectorAll('[data-lang]').forEach(b => b.classList.toggle('active', b.dataset.lang === locale));
  };
  const closeLang = () => { if (langMenu) langMenu.hidden = true; langBtn?.setAttribute('aria-expanded', 'false'); };
  langBtn?.addEventListener('click', (event) => {
    event.stopPropagation();
    const open = langMenu.hidden;
    langMenu.hidden = !open; langBtn.setAttribute('aria-expanded', String(open));
    syncLangSwitch();
  });
  langMenu?.addEventListener('click', (event) => {
    const pick = event.target.closest('[data-lang]');
    if (!pick || !languageSelect) return;
    languageSelect.value = pick.dataset.lang;
    languageSelect.dispatchEvent(new Event('change'));
    closeLang(); syncLangSwitch();
  });
  document.addEventListener('click', (event) => { if (!event.target.closest?.('#siteLanguageControl')) closeLang(); });
  document.addEventListener('keydown', (event) => { if (event.key === 'Escape') closeLang(); });
  window.addEventListener('7inone:locale-change', syncLangSwitch);
  syncLangSwitch();
  if (languageSelect && window.SiteI18n) {
    languageSelect.value = window.SiteI18n.locale;
    languageSelect.addEventListener('change', () => {
      try {
        window.SiteI18n.setLanguage(languageSelect.value);
      } catch (error) {
        languageSelect.value = window.SiteI18n.locale;
        toast(error.message || 'មិនអាចប្ដូរភាសាបានទេ។', 'error');
      }
    });
  }

  // Jobs category, subcategory, keyword and salary sorting filters.
  const jobsSearch = $('jobsSearchInput');
  const jobsCategories = $('jobsCategoryList');
  jobsCategories?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-job-category]');
    if (!button) return;
    state.activeJobCategory = button.dataset.jobCategory || 'all';
    state.activeJobSubcategory = 'all';
    jobsCategories.querySelectorAll('[data-job-category]').forEach(item => item.classList.toggle('is-active', item === button));
    document.querySelectorAll('[data-marketplace-job-category]').forEach(item => {
      const selected = item.dataset.marketplaceJobCategory === state.activeJobCategory;
      item.classList.toggle('active', selected);
    });
    renderJobSubcategories();
    void loadJobs();
  });
  document.addEventListener('click', (event) => {
    const button = event.target.closest('[data-marketplace-job-category]');
    if (!button) return;
    state.activeJobCategory = button.dataset.marketplaceJobCategory || 'all';
    state.activeJobSubcategory = 'all';
    document.querySelectorAll('[data-marketplace-job-category]').forEach(item => {
      item.classList.toggle('active', item === button);
    });
    jobsCategories?.querySelectorAll('[data-job-category]').forEach(item => {
      item.classList.toggle('is-active', item.dataset.jobCategory === state.activeJobCategory);
    });
    renderJobSubcategories();
    void loadJobs();
  });
  $('jobsSubcategoryList')?.addEventListener('click', event => {
    const button = event.target.closest('[data-job-subcategory]');
    if (!button) return;
    state.activeJobSubcategory = button.dataset.jobSubcategory || 'all';
    $('jobsSubcategoryList').querySelectorAll('[data-job-subcategory]').forEach(item => item.classList.toggle('is-active', item === button));
    renderJobs();
  });
  $('jobsSortSelect')?.addEventListener('change', event => {
    state.jobsSort = event.target.value || 'newest';
    renderJobs();
  });
  jobsSearch?.addEventListener('input', () => {
    clearTimeout(window.jobsSearchWait);
    window.jobsSearchWait = setTimeout(() => void loadJobs(), 300);
  });
  $('jobsList')?.addEventListener('click', event => {
    const card = event.target.closest('[data-job-open]');
    if (!card) return;
    void openMarketplaceListing('job', card.dataset.jobOpen, { sourceElement: card });
  });

  // Search & Category Filters
  document.querySelectorAll('[data-property-type]').forEach((button) => {
    button.addEventListener('click', () => setPropertyType(button.dataset.propertyType));
  });
  document.querySelectorAll('[data-listing-type]').forEach((button) => {
    button.addEventListener('click', () => setListingType(button.dataset.listingType));
  });
  $('homeShortsPopupClose')?.addEventListener('click', closeListingVideoPopup);
  (() => {
    const dialog = $('homeShortsPopup');
    if (!dialog || dialog.dataset.popupControlsBound) return;
    dialog.dataset.popupControlsBound = '1';

    // Keep dragging optional: the old metadata/header strip is intentionally removed.
    const handle = dialog.querySelector('#homeShortsPopupMeta') || dialog.querySelector('.home-shorts-popup-head');
    if (handle) {
      let dragState = null;
      handle.dataset.dragBound = '1';
      handle.style.cursor = 'move';
      handle.style.touchAction = 'none';
      handle.addEventListener('pointerdown', event => {
        if (event.target.closest('button, a, input, select, textarea, [data-related-product-id]')) return;
        const rect = dialog.getBoundingClientRect();
        dragState = { pointerId: event.pointerId, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top };
        try { handle.setPointerCapture(event.pointerId); } catch {}
        dialog.style.position = 'fixed';
        dialog.style.margin = '0';
        dialog.style.transform = 'none';
        dialog.style.left = rect.left + 'px';
        dialog.style.top = rect.top + 'px';
        event.preventDefault();
      });
      dialog.addEventListener('pointermove', event => {
        if (!dragState || event.pointerId !== dragState.pointerId) return;
        const left = Math.max(8, Math.min(window.innerWidth - dialog.offsetWidth - 8, dragState.left + event.clientX - dragState.x));
        const top = Math.max(8, Math.min(window.innerHeight - dialog.offsetHeight - 8, dragState.top + event.clientY - dragState.y));
        dialog.style.left = left + 'px';
        dialog.style.top = top + 'px';
      });
      const stopDrag = event => { if (dragState && event.pointerId === dragState.pointerId) dragState = null; };
      dialog.addEventListener('pointerup', stopDrag);
      dialog.addEventListener('pointercancel', stopDrag);
    }

    // Resize handles must be installed even when the popup header is absent.
    ['n','s','e','w','ne','nw','se','sw'].forEach(edge => {
      const grip = document.createElement('span');
      grip.className = 'home-shorts-resize-handle';
      grip.dataset.edge = edge;
      grip.setAttribute('aria-hidden', 'true');
      dialog.appendChild(grip);
      let resize = null;
      grip.addEventListener('pointerdown', event => {
        if (event.button !== 0) return;
        const rect = dialog.getBoundingClientRect();
        resize = { id: event.pointerId, edge, x: event.clientX, y: event.clientY, left: rect.left, top: rect.top, width: rect.width };
        grip.setPointerCapture(event.pointerId);
        dialog.style.position = 'fixed';
        dialog.style.margin = '0';
        dialog.style.transform = 'none';
        dialog.style.left = rect.left + 'px';
        dialog.style.top = rect.top + 'px';
        event.preventDefault();
        event.stopPropagation();
      });
      grip.addEventListener('pointermove', event => {
        if (!resize || event.pointerId !== resize.id) return;
        const dx = event.clientX - resize.x;
        const dy = event.clientY - resize.y;
        const e = resize.edge;
        const horizontal = e.includes('e') ? dx : e.includes('w') ? -dx : 0;
        const vertical = e.includes('s') ? dy : e.includes('n') ? -dy : 0;
        const delta = horizontal || (vertical ? vertical * 16 / 9 : 0);
        const maxWidth = Math.max(650, window.innerWidth - 16);
        const width = Math.max(650, Math.min(maxWidth, resize.width + delta));
        dialog.style.width = width + 'px';
        if (e.includes('w')) dialog.style.left = (resize.left + resize.width - width) + 'px';
        if (e.includes('n')) dialog.style.top = Math.max(8, resize.top + (resize.width - width) * 9 / 16) + 'px';
      });
      const stop = event => { if (resize && event.pointerId === resize.id) resize = null; };
      grip.addEventListener('pointerup', stop);
      grip.addEventListener('pointercancel', stop);
    });

    dialog.addEventListener('close', () => {
      dialog.style.left = '';
      dialog.style.top = '';
      dialog.style.position = '';
      dialog.style.margin = '';
      dialog.style.transform = '';
      dialog.style.width = '';
      dialog.style.height = '';
    });
  })();
  $('homeShortsPopup')?.addEventListener('close', closeListingVideoPopup);
  document.addEventListener('click', event => {
    const videoButton = event.target.closest('[data-listing-video]');
    if (videoButton) openListingVideoPopup(videoButton.dataset.listingVideo, videoButton.dataset.listingVideoTitle || 'វីដេអូប្រកាស', {
      storeName: videoButton.dataset.videoStoreName,
      storeAvatar: videoButton.dataset.videoStoreAvatar,
      listingId: videoButton.dataset.videoListingId,
      vendorId: videoButton.dataset.videoVendorId,
      category: videoButton.dataset.videoCategory
    });
  });
  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    state.searchTerm = $('searchInput').value.trim();
    state.activeCategory = $('searchCategory').value;
    if (state.activeCategory !== 'all') state.activeListingType = 'product';
    updateMarketplaceCategoryHeading();
    document.querySelectorAll('[data-listing-type]').forEach((b) => b.classList.toggle('active', b.dataset.listingType === state.activeListingType));
    void loadProducts();
  });
  $('searchInput').addEventListener('input', (e) => {
    state.searchTerm = e.target.value.trim();
    clearTimeout(window.searchWait);
    window.searchWait = setTimeout(() => void loadProducts(), 350);
  });
  $('searchCategory').addEventListener('change', (e) => {
    const category=e.target.value;
    if(category!=='all') openCategoryPage(category);
    else if(document.querySelector('.view.active')?.id==='view-category') leaveCategoryPage();
    else setCategory('all');
  });
  document.addEventListener('input', (e) => {
    const salary = e.target.closest?.('[data-jobs-salary]');
    if (salary && state.jobsPage) { state.jobsPage.salaryMin = salary.value.trim(); clearTimeout(window.jobsSalaryWait); window.jobsSalaryWait = setTimeout(() => renderProducts(), 250); }
  });
  document.addEventListener('click', (e) => {
  const homeLanding = e.target.closest('[data-home-nav="home"]');
  if (homeLanding) { leaveCategoryPage(); return; }
  const jobHome = e.target.closest('[data-job-home]');
  if (jobHome) { void showView('home'); return; }
  if (e.target.closest('[data-hero-image-edit]')) {
    const slot = activeHeroSlot();
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'image/jpeg,image/png,image/webp';
    input.addEventListener('change', () => uploadHeroImage(slot, input.files?.[0]), { once: true });
    input.click(); return;
  }
  if (e.target.closest('[data-hero-image-remove]')) { void removeHeroImage(activeHeroSlot()); return; }
  const catImageEdit = e.target.closest('[data-category-image-edit]');
  if (catImageEdit) {
    const input = document.createElement('input');
    input.type = 'file'; input.accept = 'image/jpeg,image/png,image/webp';
    input.addEventListener('change', () => uploadCategoryImage(catImageEdit.dataset.categoryImageEdit, input.files?.[0]), { once: true });
    input.click(); return;
  }
  const catImageRemove = e.target.closest('[data-category-image-remove]');
  if (catImageRemove) { void removeCategoryImage(catImageRemove.dataset.categoryImageRemove); return; }
  const homeCategory = e.target.closest('[data-home-category]');
  if (homeCategory) { openCategoryPage(homeCategory.dataset.category, homeCategory.dataset.homeSubcategory || 'all'); return; }
  const homeNav = e.target.closest('[data-category-page="true"]');
  if (homeNav) { openCategoryPage(homeNav.dataset.category); return; }
  const homeBack = e.target.closest('[data-category-home]');
  if (homeBack) { leaveCategoryPage(); return; }
  if (e.target.closest('[data-category-jobs], [data-home-jobs], [data-jobs-crumb]')) { openJobsPage('all'); return; }
  const jobsCat = e.target.closest('[data-jobs-category]');
  if (jobsCat) { openJobsPage(jobsCat.dataset.jobsCategory, { keepFilters: true }); return; }
  const jobsEmp = e.target.closest('[data-jobs-employment]');
  if (jobsEmp && state.jobsPage) { state.jobsPage.employment = jobsEmp.dataset.jobsEmployment; renderProducts(); return; }
  const homeProperty = e.target.closest('[data-home-property]');
  if (homeProperty) { void openMarketplaceListing('real_estate', homeProperty.dataset.homeProperty, { sourceElement: homeProperty }); return; }
  const homeProduct = e.target.closest('[data-home-product]');
  if (homeProduct) { void openProduct(homeProduct.dataset.homeProduct); return; }
  const homeStore = e.target.closest('[data-home-store]');
  if (homeStore) { void openStorefront(homeStore.dataset.homeStore); return; }
  const locPick = e.target.closest('[data-jobs-loc-pick]');
  if (locPick && state.jobsPage) {
    const at = JOB_LOCATION_LEVELS.indexOf(locPick.dataset.jobsLocPick);
    const value = state.jobsPage[locPick.dataset.jobsLocPick] === locPick.dataset.value ? '' : locPick.dataset.value;
    JOB_LOCATION_LEVELS.forEach((level, i) => { if (i === at) state.jobsPage[level] = value; else if (i > at) state.jobsPage[level] = ''; });
    renderProducts(); return;
  }
  const locUp = e.target.closest('[data-jobs-loc-up]');
  if (locUp && state.jobsPage) {
    const keep = Number(locUp.dataset.jobsLocUp);
    JOB_LOCATION_LEVELS.forEach((level, i) => { if (i > keep) state.jobsPage[level] = ''; });
    renderProducts(); return;
  }
  if (e.target.closest('[data-category-unsorted]')) {
    if (state.activeSubcategory !== 'all') openCategoryPage(state.activeCategory, 'all');
    state.categoryUnsortedOnly = !state.categoryUnsortedOnly; state.activeDetailType = 'all'; renderProducts(); return;
  }
  const typeLink = e.target.closest('[data-category-type]');
  if (typeLink) { state.activeDetailType = state.activeDetailType === typeLink.dataset.categoryType ? 'all' : typeLink.dataset.categoryType; renderProducts(); return; }
  const subCategory = e.target.closest('[data-category-sub]');
  if (subCategory) {
    const category=subCategory.dataset.category || state.activeCategory;
    openCategoryPage(category,subCategory.dataset.categorySub||'all');
    return;
  }
  const b = e.target.closest('[data-category]');
  if (b) {
     const activeView=document.querySelector('.view.active')?.id;
     if(activeView==='view-category' && b.dataset.category!=='all') openCategoryPage(b.dataset.category);
     else if(activeView==='view-category' && b.dataset.category==='all') leaveCategoryPage();
     else if(activeView==='view-home' && b.closest('#categoryStrip') && b.dataset.category!=='all') openCategoryPage(b.dataset.category);
     else setCategory(b.dataset.category);
     return;
   }
  const subcategory = e.target.closest('[data-marketplace-subcategory]');
  if (subcategory) {
    state.activeSubcategory = subcategory.dataset.marketplaceSubcategory || 'all';
    state.activeDetailType = 'all';
    state.activeSpecFilters = {};
    renderProducts();
  }
});
  document.querySelectorAll('[data-tag]').forEach((b) => b.addEventListener('click', () => {
    state.searchTerm = b.dataset.tag;
    $('searchInput').value = state.searchTerm;
    void loadProducts();
  }));
  $('clearCategoryFilters')?.addEventListener('click', () => {
    document.querySelectorAll('[data-spec-filter]').forEach(input => { input.checked = false; });
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
    const allCondition=document.querySelector('[data-condition-filter][value="all"]');
    if(allCondition) allCondition.checked=true;
    if(state.activeCategory && state.activeCategory!=='all') openCategoryPage(state.activeCategory,'all');
  });
  $('clearFilters').addEventListener('click', () => {
    state.searchTerm = '';
    state.activeCondition = 'all';
    state.activeSpecFilters = {};
    state.activeSubcategory = 'all';
    state.activeDetailType = 'all';
    state.specPriceMin = '';
    state.specPriceMax = '';
    document.querySelectorAll('[data-spec-filter]').forEach(input => { input.checked = false; });
    document.querySelectorAll('[data-price-filter]').forEach(input => { input.value = ''; });
    document.querySelector('[data-condition-filter][value="all"]')?.click();
    $('searchInput').value = '';
    setCategory('all');
  });

  // Marketplace sort controls
  const sortButtons = document.querySelectorAll('[data-sort-value]');
  const syncMarketplaceSortState = () => {
    sortButtons.forEach((button) => {
      const active = button.dataset.sortValue === state.marketplaceSort;
      button.classList.toggle('active', active);
      button.setAttribute('aria-pressed', String(active));
    });
    const categorySortSelect = $('categorySortSelect');
    if (categorySortSelect) categorySortSelect.value = state.marketplaceSort;
  };
  syncMarketplaceSortState();
  $('categorySortSelect')?.addEventListener('change', (event) => {
    const sortValue = event.target.value;
    if (!['low', 'high', 'newest'].includes(sortValue)) return;
    state.marketplaceSort = sortValue;
    syncMarketplaceSortState();
    renderProducts();
  });
  initProductInfiniteScroll();
  document.querySelectorAll('[data-category-grid-mode]').forEach(button => button.addEventListener('click', () => {
    state.categoryGridMode = button.dataset.categoryGridMode === 'list' ? 'list' : 'grid';
    document.querySelectorAll('[data-category-grid-mode]').forEach(item => {
      const active = item.dataset.categoryGridMode === state.categoryGridMode;
      item.classList.toggle('is-active', active);
      item.setAttribute('aria-pressed', String(active));
    });
    renderProducts();
  }));
  $('categoryActiveFilters')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-remove-filter]');
    if (button) removeCategoryFilter(button);
  });
  $('categoryFilterToggle')?.addEventListener('click', (event) => {
    const open = $('view-category').classList.toggle('category-filters-open');
    event.currentTarget.setAttribute('aria-expanded', String(open));
  });
  $('specificationFilters')?.addEventListener('input', event => {
    const priceRange = event.target.closest('[data-price-range]');
    if (!priceRange) return;
    const box = $('specificationFilters');
    const ranges = box.querySelectorAll('[data-price-range]');
    const [low, high] = [Number(ranges[0].value), Number(ranges[1].value)].sort((a, b) => a - b);
    const minInput = box.querySelector('[data-price-filter="min"]'), maxInput = box.querySelector('[data-price-filter="max"]');
    if (minInput) minInput.value = String(low);
    if (maxInput) maxInput.value = String(high);
  });
  $('specificationFilters')?.addEventListener('change', event => {
    const subcategoryInput = event.target.closest('[data-subcategory-filter]');
    if (subcategoryInput) {
      state.activeSubcategory = subcategoryInput.value || 'all';
      state.activeDetailType = 'all';
      state.activeSpecFilters = {};
      renderProducts();
      return;
    }
    const detailTypeInput = event.target.closest('[data-detail-type-filter]');
    if (detailTypeInput) {
      state.activeDetailType = detailTypeInput.value || 'all';
      state.activeSpecFilters = {};
      renderProducts();
      return;
    }
    const input = event.target.closest('[data-spec-filter]');
    if (input) {
      const key = input.dataset.specFilter;
      const selected = new Set(state.activeSpecFilters[key] || []);
      if (input.checked) selected.add(input.value); else selected.delete(input.value);
      state.activeSpecFilters[key] = [...selected];
      renderProducts();
      return;
    }
    const locationSelect = event.target.closest('[data-location-filter]');
    if (locationSelect) {
      if (locationSelect.dataset.locationFilter === 'district') state.activeLocationDistrict = locationSelect.value || '';
      else { state.activeLocation = locationSelect.value || ''; state.activeLocationDistrict = ''; }
      renderProducts(); return;
    }
    const jobsLocSelect = event.target.closest('[data-jobs-loc-select]');
    if (jobsLocSelect && state.jobsPage) {
      const at = JOB_LOCATION_LEVELS.indexOf(jobsLocSelect.dataset.jobsLocSelect);
      JOB_LOCATION_LEVELS.forEach((level, i) => { if (i === at) state.jobsPage[level] = jobsLocSelect.value || ''; else if (i > at) state.jobsPage[level] = ''; });
      renderProducts(); return;
    }
    const priceRange = event.target.closest('[data-price-range]');
    if (priceRange) {
      const ranges = $('specificationFilters').querySelectorAll('[data-price-range]');
      const [low, high] = [Number(ranges[0].value), Number(ranges[1].value)].sort((a, b) => a - b);
      state.specPriceMin = low <= Number(ranges[0].min) ? '' : String(low);
      state.specPriceMax = high >= Number(ranges[0].max) ? '' : String(high);
      renderProducts();
      return;
    }
    const priceInput = event.target.closest('[data-price-filter]');
    if (priceInput) {
      state.specPriceMin = $('specificationFilters').querySelector('[data-price-filter="min"]')?.value || '';
      state.specPriceMax = $('specificationFilters').querySelector('[data-price-filter="max"]')?.value || '';
      renderProducts();
    }
  });

  document.querySelector('.amazon-filter-sidebar')?.addEventListener('click', (event) => {
    const button = event.target.closest('[data-sort-value]');
    if (!button) return;
    const sortValue = button.dataset.sortValue;
    if (!['low', 'high', 'newest'].includes(sortValue)) return;
    state.marketplaceSort = sortValue;
    syncMarketplaceSortState();
    renderProducts();
  });

  bindProductDetailTransitionNavigation();

  // Product Grid Delegation
  document.querySelectorAll('[data-condition-filter]').forEach((input) => {
    input.addEventListener('change', () => {
      if (!input.checked) return;
      state.activeCondition = input.value || 'all';
      renderProducts();
    });
  });
  $('productGrid').addEventListener('click', (e) => {
    const copyId=e.target.closest('[data-copy-product-code]');
    if(copyId){e.preventDefault();e.stopPropagation();void copyProductCode(copyId);return;}
    const listingHeart = e.target.closest('[data-action="save-listing"]');
    if (listingHeart) { e.preventDefault(); e.stopPropagation(); void toggleSave(listingHeart.dataset.saveType, listingHeart.dataset.saveId, listingHeart).catch(() => {}); return; }
    const otherListing = e.target.closest('[data-action="view-listing"]');
    if (otherListing) { openMarketplaceListing(otherListing.dataset.type, otherListing.dataset.id, { sourceElement: otherListing }); return; }
    const heart = e.target.closest('[data-action="save"]');
    if (heart) { e.preventDefault(); e.stopPropagation(); Promise.resolve(saveAction(heart.dataset.id, heart)); return; }
    const store = e.target.closest('[data-action="store"]');
    if (store) { e.preventDefault(); e.stopPropagation(); void openStorefront(store.dataset.vendorId); return; }
    const view = e.target.closest('[data-action="view"]');
    if (view) void openProduct(view.dataset.id, { sourceElement: view });
  });

  // Keep the visible view in sync with browser Back / Forward navigation.
  window.addEventListener('hashchange', () => {
    const routeParts = String(window.location.hash || '#home')
      .replace(/^#/, '')
      .split('/')
      .filter(Boolean);
    const routeName = routeParts[0] || 'home';
    let routeId = '';
    try { routeId = routeParts[1] ? decodeURIComponent(routeParts[1]) : ''; } catch {}

    const activeView = document.querySelector('.view.active')?.id?.replace(/^view-/, '') || '';
    if (activeView === 'product' && productDetailTransition?.canReturn &&
        routeName === productDetailTransition.sourceViewName &&
        beginProductDetailBack(routeName, true)) return;
    if (routeName === 'category' && routeId === 'jobs') {
      let jobCat='all'; try { jobCat=routeParts[2]?decodeURIComponent(routeParts[2]):'all'; } catch {}
      if (activeView === 'category' && state.jobsPage && state.jobsPage.category === (LISTING_TAXONOMY.jobs?.[jobCat] ? jobCat : 'all')) return;
      openJobsPage(jobCat, { fromHistory: true, preserveScroll: true });
      return;
    }
    if (routeName === 'category') {
      let categorySubroute='all'; try { categorySubroute=routeParts[2]?decodeURIComponent(routeParts[2]):'all'; } catch {}
      const resolved=resolveMarketplaceSubcategory(routeId,categorySubroute);
      if(!MARKETPLACE_TAXONOMY[routeId] || !resolved){ renderCategoryNotFound(routeId,categorySubroute); return; }
      const canonical=categoryRoute(routeId,resolved.value);
      if(window.location.hash.replace(/^#/,'')!==canonical) history.replaceState(null,'','#'+canonical);
      const currentCategorySelection=state.activeSubcategory;
      if(activeView==='category' && state.activeCategory===routeId && (currentCategorySelection||'all')===resolved.value) return;
      openCategoryPage(routeId, resolved.value, {fromHistory:true,preserveScroll:true});
      return;
    }
    if (routeName === 'home') {
      if (activeView === 'category') leaveCategoryPage({fromHistory:true,preserveScroll:true});
      else {
        document.querySelector('.home-layout-shell')?.classList.remove('is-category-results');
        $('marketplaceCategoryPage')?.setAttribute('hidden','');
        if (activeView !== 'home') void showView('home',{fromHistory:true,preserveScroll:true});
      }
      return;
    }
    if (routeName === 'product' && ['job', 'real_estate'].includes(routeParts[1]) && routeParts[2]) {
      let listingId = '';
      try { listingId = decodeURIComponent(routeParts[2]); } catch {}
      if (activeView === 'product' && String(state.currentProduct?.id || '') === listingId && state.currentProduct?.listing_type === routeParts[1]) return;
      const navigationId = ++state.routeSyncNavigationId;
      void openMarketplaceListing(routeParts[1], listingId, { preserveScroll: true, routeSyncNavigationId: navigationId });
      return;
    }
    if (routeName === 'product' && routeId) {
      if (activeView === 'product' && String(state.currentProduct?.id || '') === routeId && !state.currentProduct?.listing_type) return;
      const navigationId = ++state.routeSyncNavigationId;
      void openProduct(routeId, { preserveScroll: true, routeSyncNavigationId: navigationId });
      return;
    }
    if (routeName === 'store' && routeId) {
      if (activeView === 'store' && String(state.currentStoreId || '') === routeId) return;
      const navigationId = ++state.routeSyncNavigationId;
      void openStorefront(routeId, { preserveScroll: true, routeSyncNavigationId: navigationId });
      return;
    }

    const allowedRoutes = ['home', 'profile', 'seller', 'admin'];
    const nextView = allowedRoutes.includes(routeName) ? routeName : 'home';
    if (activeView === nextView) return;
    ++state.routeSyncNavigationId;
    void showView(nextView, { fromHistory: true, preserveScroll: true });
  });

  // Header & Navigation

  $('postAdBtn').addEventListener('click', () => { if (requireLogin()) openListingTypeChooser(); });
  $('mobilePostBtn').addEventListener('click', () => $('postAdBtn').click());
  $('floatingPostBtn')?.addEventListener('click', () => $('postAdBtn').click());
  document.querySelectorAll('[data-create-kind]').forEach((button) => button.addEventListener('click', () => {
    const kind = button.dataset.createKind;
    closeModal('listingTypeModal');
    if (kind === 'product') {
      if (isSellerAccount()) renderProductForm();
      else openSellerModal();
    } else if (kind === 'job') openJobListingForm();
    else if (kind === 'real_estate') openPropertyListingForm();
  }));
  $('productCategory').addEventListener('change', () => { renderProductTaxonomy($('productCategory').value); renderProductTagPicker(); });
  $('productTagSuggest')?.addEventListener('click', e => { const b = e.target.closest('[data-tag-add]'); if (b) addProductFormTag(b.dataset.tagAdd); });
  $('productTagChosen')?.addEventListener('click', e => { const b = e.target.closest('[data-tag-remove]'); if (b) { state.productFormTags.splice(Number(b.dataset.tagRemove), 1); renderProductTagPicker(); savePostingDraftNow($('productForm'), 'product'); } });
  $('productTagInput')?.addEventListener('keydown', e => {
    if (e.isComposing) return;
    if (e.key === 'Enter' || e.key === ',') { e.preventDefault(); addProductFormTag(e.target.value); e.target.value = ''; }
    else if (e.key === 'Backspace' && !e.target.value && state.productFormTags?.length) { state.productFormTags.pop(); renderProductTagPicker(); }
  });
  $('productTagInput')?.addEventListener('blur', e => { if (e.target.value.trim()) { addProductFormTag(e.target.value); e.target.value = ''; } });

  $('productDetailType').addEventListener('change', () => renderProductSpecFields($('productCategory').value));
  $('productSubcategory').addEventListener('change', () => renderProductTypeOptions($('productCategory').value, ''));
  $('jobCategory').addEventListener('change', () => { fillTaxonomySelect($('jobCategory'), $('jobSubcategory'), $('jobDetailType'), LISTING_TAXONOMY.jobs); renderListingSpecFields('job', $('jobCategory').value); });
  $('propertyCategory').addEventListener('change', () => { fillTaxonomySelect($('propertyCategory'), $('propertySubcategory'), $('propertyDetailType'), LISTING_TAXONOMY.properties); renderListingSpecFields('property', $('propertyCategory').value); });
  // Rooms only make sense for homes / rooms / condos, not land or shops.
  const syncPropertyRooms = () => {
    const noRooms = ['land', 'land_rent', 'commercial_sale', 'commercial_rent', 'agent_services'].includes($('propertyCategory')?.value);
    document.querySelectorAll('#propertyListingForm [data-property-rooms]').forEach(label => { label.classList.toggle('hidden', noRooms); const input = label.querySelector('input'); if (input && noRooms) input.value = ''; });
  };
  $('propertyCategory').addEventListener('change', syncPropertyRooms);
  bindListingImageAlbums();
  $('jobListingForm').addEventListener('submit', (event) => { event.preventDefault(); void submitNewListing(event.currentTarget, '/api/jobs', 'job'); });
  $('propertyListingForm').addEventListener('submit', (event) => { event.preventDefault(); void submitNewListing(event.currentTarget, '/api/real-estate', 'property'); });
  bindPostingDraftPersistence();
  applySiteTheme(document.documentElement.dataset.theme, false);
  $('themeToggleBtn')?.addEventListener('click', () => {
    const nextTheme = document.documentElement.dataset.theme === 'colorful' ? 'dark' : 'colorful';
    applySiteTheme(nextTheme);
  });
  $('notificationBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleDrop('notificationMenu'); void markNoticesRead(); });
  // Phones: notifications live in the bottom bar (next to «គណនី»); the menu opens as a sheet above it.
  // The header's backdrop-filter traps position:fixed children, so on phones the menu is moved to <body>
  // (as a sheet above the bottom bar) and moved back under the bell for the PC header.
  const notifMenu = $('notificationMenu');
  const notifHome = notifMenu?.parentElement;
  const placeNotifMenu = (asSheet) => {
    if (!notifMenu) return;
    if (asSheet && notifMenu.parentElement !== document.body) document.body.appendChild(notifMenu);
    if (!asSheet && notifHome && notifMenu.parentElement !== notifHome) notifHome.appendChild(notifMenu);
    notifMenu.classList.toggle('is-sheet', asSheet);
  };
  $('notificationBtn').addEventListener('click', () => placeNotifMenu(false), true);
  $('mobileNotifBtn')?.addEventListener('click', (e) => { e.stopPropagation(); placeNotifMenu(true); toggleDrop('notificationMenu'); void markNoticesRead(); });
  $('profileMenuBtn').addEventListener('click', (e) => { e.stopPropagation(); toggleDrop('profileMenu'); });
  document.addEventListener('click', (e) => {
    if (!e.target.closest('#profileMenu,#profileMenuBtn,#notificationMenu,#notificationBtn,#mobileNotifBtn')) closeDropdowns();
  });

  document.querySelectorAll('[data-view]').forEach((b) => b.addEventListener('click', () => showView(b.dataset.view)));
  document.querySelectorAll('[data-action]').forEach((b) => b.addEventListener('click', () => {
    const a = b.dataset.action;
    if (a === 'profile') showView('profile');
    if (a === 'seller-dashboard') showView('seller');
    if (a === 'admin') showView('admin');
    if (a === 'saved') void openSavedDrawer();
    if (a === 'open-chat') void openSellerChatInbox();
    if (a === 'post-ad') $('postAdBtn')?.click();
    if (a === 'cart' && b.closest('#mobileMarketNav')) openCart();
    if (a === 'login') openAuth();
    if (a === 'logout') void (async () => {
      await state.supabase.auth.signOut();
      state.session = null;
      state.me = null;
      state.savedIds.clear();
      state.savedListingKeys.clear();
      state.savedListings = [];
      updateSavedCount();
      
      syncHeader();
      showView('home');
      toast('បានចាកចេញពីគណនីរួចរាល់។');
    })();
  }));

  // Auth Form
  document.querySelectorAll('[data-auth-mode]').forEach((b) => b.addEventListener('click', () => setAuthMode(b.dataset.authMode)));
  document.querySelectorAll('[data-auth-role]').forEach(button => button.addEventListener('click', () => setSignupRole(button.dataset.authRole)));
  $('googleLoginBtn').addEventListener('click', async () => {
    if (authNeedsAgreement()) return;
    const button = $('googleLoginBtn');
    if (!state.supabase) {
      toast('ប្រព័ន្ធ Login មិនទាន់ភ្ជាប់ Supabase ទេ។ សូមទាក់ទងអ្នកគ្រប់គ្រង។', 'error');
      return;
    }

    button.disabled = true;
    try {
      sessionStorage.setItem('7inone.googleOAuthPending', '1');
      const redirectTo = window.location.origin + window.location.pathname + window.location.search;
      const { error } = await state.supabase.auth.signInWithOAuth({
        provider: 'google',
        options: { redirectTo }
      });
      if (error) throw error;
    } catch (error) {
      try { sessionStorage.removeItem('7inone.googleOAuthPending'); } catch {}
      toast(error.message || 'មិនអាចចូលតាម Google បានទេ។', 'error');
      button.disabled = false;
    }
  });
  $('authForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    if (authNeedsAgreement()) return;
    const identity = $('authIdentity').value.trim();
    const password = $('authPassword').value;
    const isEmail = identity.includes('@');
    $('authSubmit').disabled = true;
    try {
      if (!state.supabase) {
        throw new Error('ប្រព័ន្ធ Login មិនទាន់ភ្ជាប់ Supabase ទេ។ សូមទាក់ទងអ្នកគ្រប់គ្រង។');
      }

      const isRegister = state.authMode === 'register';
      const res = isRegister
        ? await state.supabase.auth.signUp(isEmail
            ? { email: identity, password, options: { data: { display_name: $('authName').value.trim() } } }
            : { phone: identity, password })
        : await state.supabase.auth.signInWithPassword(isEmail
            ? { email: identity, password }
            : { phone: identity, password });

      if (res.error) throw res.error;

      state.session = res.data.session || null;
      const authRevision = ++state.authRevision;
      if (!state.session) {
        if (isRegister) {
          toast('បានបង្កើតគណនី។ សូមពិនិត្យ Email ឬ SMS ដើម្បីផ្ទៀងផ្ទាត់ មុនចូលប្រើ។');
          return;
        }
        throw new Error('ការផ្ទៀងផ្ទាត់មិនបានបង្កើត Session ទេ។ សូមពិនិត្យគណនី ឬការកំណត់ Supabase។');
      }

      let profileLoaded = true;
      try {
        await loadIdentity(state.session, authRevision);
      } catch (profileError) {
        // Authentication already succeeded; keep the valid session and let profile data retry later.
        profileLoaded = false;
        console.warn('Login succeeded but profile loading failed:', profileError.message);
        state.me = {
          user: {
            id: state.session.user?.id,
            email: state.session.user?.email || null,
            phone: state.session.user?.phone || null
          },
          profile: {
            display_name: state.session.user?.user_metadata?.display_name
              || state.session.user?.email?.split('@')[0]
              || 'គណនីអ្នកប្រើប្រាស់'
          },
          vendor: null,
          isAdmin: false
        };
      }

      syncHeader();
      closeModal('authModal');
      if (profileLoaded) toast(isRegister && state.signupRole !== 'seller' ? 'បានបង្កើតគណនីអ្នកទិញ។ ចង់លក់? អាចបើកហាងបាននៅក្នុងគណនី។' : 'បានចូលគណនីជោគជ័យ!');
      else toast('បានចូលគណនី ប៉ុន្តែព័ត៌មានប្រវត្តិរូបមិនទាន់អាចទាញបានទេ។', 'warning');
      void syncVendorPresence();
    } catch (err) {
      toast(err.message || 'មិនអាចចូលគណនីបានទេ។', 'error');
    } finally {
      $('authSubmit').disabled = false;
    }
  });

  // Seller Dashboard & Forms
  $('addProductBtn').addEventListener('click', () => renderProductForm());
  $('sellerGateApply').addEventListener('click', openSellerModal);
  $('sellerVerifyNow').addEventListener('click', openSellerModal);
  $('productShortDesc')?.addEventListener('input', updateShortDescriptionCounter);
  $('productYoutubeVideoUrl')?.addEventListener('input', updateProductYoutubePreview);
  $('productImage')?.addEventListener('change', (event) => {
    const selected = Array.from(event.currentTarget.files || []);
    const current = state.selectedProductImages || [];
    const accepted = [];
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    for (const file of selected) {
      if (!allowed.has(file.type)) { toast('សូមប្រើ JPG, PNG ឬ WEBP ប៉ុណ្ណោះ។', 'error'); continue; }
      if (file.size > 20 * 1024 * 1024) { toast('រូបភាពនីមួយៗមិនអាចធំជាង ២០MB បានទេ។', 'error'); continue; }
      if (current.length + accepted.length >= 10) { toast('អាចដាក់រូបភាពបានអតិបរមា ១០ រូបប៉ុណ្ណោះ។', 'error'); break; }
      accepted.push({ kind: 'new', file: file, previewUrl: URL.createObjectURL(file) });
    }
    state.selectedProductImages = current.concat(accepted);
    renderProductImageAlbum();
    event.currentTarget.value = '';
  });
  $('productImageAlbum')?.addEventListener('click', (event) => {
    const mainButton = event.target.closest('[data-product-image-main]');
    const removeButton = event.target.closest('[data-product-image-remove]');
    const images = state.selectedProductImages || [];
    if (mainButton) {
      const index = Number(mainButton.dataset.productImageMain);
      if (index > 0 && images[index]) { images.unshift(images.splice(index, 1)[0]); renderProductImageAlbum(); }
      return;
    }
    if (removeButton) {
      const index = Number(removeButton.dataset.productImageRemove);
      const removed = images[index];
      if (!removed) return;
      if (removed.kind === 'new' && removed.previewUrl) URL.revokeObjectURL(removed.previewUrl);
      images.splice(index, 1);
      renderProductImageAlbum();
    }
  });

  // Typing a count keeps the stock status in step: 0 left = out of stock, more = in stock.
  $('productStockQuantity')?.addEventListener('input', (e) => {
    const v = e.target.value.trim();
    if (v === '' || !$('productStock')) return;
    $('productStock').value = Number(v) > 0 ? '1' : '0';
  });
  $('productForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const saveButton = $('productSaveButton');
    if (saveButton?.disabled) return;
    const id = $('editProductId').value;
    const selectedImages = (state.selectedProductImages || []).slice();
    const newImages = selectedImages.filter((item) => item.kind === 'new');
    const existingImages = selectedImages.filter((item) => item.kind === 'existing');
    if (selectedImages.length > 10) { toast('អាចដាក់រូបភាពបានអតិបរមា ១០ រូប។', 'error'); return; }
    const allowed = new Set(['image/jpeg', 'image/png', 'image/webp']);
    if (newImages.some((item) => !allowed.has(item.file.type) || item.file.size > 20 * 1024 * 1024)) {
      toast('សូមប្រើ JPG / PNG / WEBP ហើយរូបនីមួយៗមិនលើស ២០MB។', 'error'); return;
    }
    const shortDesc = $('productShortDesc').value.trim();
    const fullDesc = $('productDescription').value.trim();
    if (!$('productLocation').value.trim()) { toast('សូមជ្រើសរើសទីតាំងយ៉ាងហោចណាស់ដល់ស្រុក/ខណ្ឌ។', 'error'); return; }
    { const op = $('productOriginalPrice')?.value, sell = Number($('productPrice').value);
      if (op !== undefined && op !== '' && Number(op) > 0 && !(Number(op) > sell)) { toast('តម្លៃដើម មុនបញ្ចុះ ត្រូវតែធំជាងតម្លៃលក់។', 'error'); $('productOriginalPrice')?.focus(); return; } }
    const payload = {
      title: $('productTitle').value.trim(), price: Number($('productPrice').value),
      original_price: $('productOriginalPrice')?.value === '' ? null : Number($('productOriginalPrice')?.value),
      category: $('productCategory').value, location: $('productLocation').value,
      condition: $('productCondition').value, short_description: stripProductDescMarkers(shortDesc),
      description: composeProductDescription(shortDesc, fullDesc),
      stock: Number($('productStock')?.value ?? 1), stock_quantity: stockQuantityPayload($('productStockQuantity')?.value),
      tags: (state.productFormTags || []).slice(0, PRODUCT_TAG_LIMIT),
      youtube_video_url: $('productYoutubeVideoUrl').value.trim()
    };
    const originalSaveButtonHTML = saveButton?.innerHTML || '';
    if (saveButton) {
      saveButton.disabled = true;
      saveButton.setAttribute('aria-busy', 'true');
      saveButton.innerHTML = '<span class="product-save-spinner" aria-hidden="true"></span><span>កំពុងរក្សាទុក...</span>';
    }
    try {
      const r = id
        ? await api('/api/products/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify(payload) })
        : await api('/api/products', { method: 'POST', body: JSON.stringify(payload) });
      const productId = r.data.id;
      // The server keeps original_price only when it saved it; say so instead of failing silently.
      if (payload.original_price && r.data && Object.prototype.hasOwnProperty.call(r.data, 'original_price') && Number(r.data.original_price) !== payload.original_price) toast('មិនអាចរក្សាទុកតម្លៃដើម មុនបញ្ចុះ បានទេ។', 'error');
      const existingProduct = id ? state.sellerProductCache.find((item) => String(item.id) === String(id)) : null;
      const keepIds = new Set(existingImages.map((item) => String(item.id)));
      for (const oldImage of (existingProduct?.product_images || [])) {
        if (oldImage.id && !keepIds.has(String(oldImage.id))) {
          await api('/api/products/' + encodeURIComponent(productId) + '/images/' + encodeURIComponent(oldImage.id), { method: 'DELETE' });
        }
      }
      let uploadedImages = [];
      const uploadStatus = $('productUploadStatus');
      const uploadLabel = $('productUploadLabel');
      const uploadProgress = $('productUploadProgressBar');
      if (uploadStatus) uploadStatus.hidden = newImages.length === 0;
      if (uploadProgress) uploadProgress.style.width = '0%';
      if (newImages.length) {
        const form = new FormData();
        newImages.forEach(item => form.append('images', item.file));
        if (uploadLabel) uploadLabel.textContent = 'កំពុងបង្ហោះរូបភាព ' + newImages.length + ' រូប · 0%';
        const uploaded = await apiUploadWithProgress(
          '/api/products/' + encodeURIComponent(productId) + '/images',
          form,
          percent => {
            if (uploadLabel) uploadLabel.textContent = 'កំពុងបង្ហោះរូបភាព ' + newImages.length + ' រូប · ' + percent + '%';
            if (uploadProgress) uploadProgress.style.width = percent + '%';
          }
        );
        uploadedImages = uploaded.data || [];
      }
      if (uploadStatus) uploadStatus.hidden = true;
      const uploadedByFile = new Map(newImages.map((item, index) => [item, uploadedImages[index]]));
      const orderedIds = selectedImages.map((item) => item.kind === 'existing' ? item.id : uploadedByFile.get(item)?.id).filter(Boolean);
      if (orderedIds.length) {
        await api('/api/products/' + encodeURIComponent(productId) + '/images/order', {
          method: 'PATCH', body: JSON.stringify({ image_ids: orderedIds })
        });
      }
      try {
        await api('/api/products/' + encodeURIComponent(productId) + '/listing-details', {
          method: 'PUT',
          body: JSON.stringify({
            category: payload.category,
            subcategory: $('productSubcategory').value,
            detail_type: $('productDetailType').value,
            specifications: {...collectListingSpecs($('productForm')), ...($('productForm').elements.google_map_url?.value.trim() ? {google_map_url:$('productForm').elements.google_map_url.value.trim()} : {})},
            province_code: $('productProvinceCode').value,
            district_code: $('productDistrictCode').value,
            commune_code: $('productCommuneCode').value,
            village_code: $('productVillageCode').value
          })
        });
      } catch (detailsError) {
        console.warn('Product taxonomy details were not saved:', detailsError.message);
      }
      revokeProductImagePreviews();
      clearPostingDraft('product', $('productForm'));
      if (state.profileTab === 'my-posts' && $('view-profile')?.classList.contains('active')) void renderMyPosts();
      $('productForm').reset();
      state.selectedProductImages = [];
      state.productFormTags = [];
      renderProductTagPicker();
      renderProductImageAlbum();
      updateShortDescriptionCounter();
      updateProductYoutubePreview();
      $('productFormModal').dataset.postingDraftKey = '';
      closeModal('productFormModal');
      state.productsCacheByKey?.clear();
      await Promise.all([renderSeller(), loadProducts({ force: true }), loadHomeHighlights()]);
      toast('បានរក្សាទុកទំនិញជោគជ័យ!');
    } catch (err) {
      toast(err.message || 'មិនអាចរក្សាទុកទំនិញបានទេ។', 'error');
    } finally {
      if ($('productUploadStatus')) $('productUploadStatus').hidden = true;
      if (saveButton) {
        saveButton.disabled = false;
        saveButton.removeAttribute('aria-busy');
        saveButton.innerHTML = originalSaveButtonHTML;
      }
    }
  });

  $('sellerDashboardContent').addEventListener('click', async (e) => {
    const inventoryNav = e.target.closest('[data-inventory-nav]');
    if (inventoryNav) {
      const view = inventoryNav.dataset.inventoryNav;
      state.sellerInventoryView = view;
      state.sellerActiveFilter = view === 'renewals' ? 'due' : 'all';
      document.querySelectorAll('[data-seller-filter]').forEach(button => button.classList.toggle('is-active', button.dataset.sellerFilter === state.sellerActiveFilter));
      applySellerInventoryView();
      renderSellerProductList();
      return;
    }
    const bulkRenew = e.target.closest('#sellerBulkRenew');
    if (bulkRenew) {
      const ids = (state.sellerSelectedProductIds || []).slice();
      const eligible = ids.filter(id => {
        const product = state.sellerProductCache.find(item => String(item.id) === String(id));
        return product && product.status === 'active' && sellerInventoryStatus(product).canRenew;
      });
      if (!eligible.length) { toast('សូមជ្រើសរើសផលិតផលដែលអាច Renew បាន។', 'error'); return; }
      const confirmed = await appDialog({ mode: 'confirm', title: 'Renew ផលិតផលជាក្រុម', message: 'តើអ្នកចង់ Renew ផលិតផលចំនួន ' + eligible.length + ' មុខ រយៈពេល ៧ ថ្ងៃទៀតមែនទេ?', confirmLabel: 'Renew ' + eligible.length + ' ផលិតផល' });
      if (!confirmed) return;
      bulkRenew.disabled = true;
      let succeeded = 0;
      const failed = [];
      for (const id of eligible) {
        try { await api('/api/products/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ renew: true }) }); succeeded++; }
        catch (error) { failed.push(error.message || id); }
      }
      state.sellerSelectedProductIds = [];
      toast('Renew បាន ' + succeeded + '/' + eligible.length + ' ផលិតផល' + (failed.length ? ' · បរាជ័យ ' + failed.length + ' មុខ' : ''));
      await Promise.all([renderSeller(), loadProducts()]);
      return;
    }
    const postOpen = e.target.closest('[data-sd-post-open]');
    if (postOpen) { void openMarketplaceListing(postOpen.dataset.sdPostOpen, postOpen.dataset.id); return; }
    const postEdit = e.target.closest('[data-sd-post-edit]');
    if (postEdit) {
      const { sdPostEdit: type, id } = postEdit.dataset;
      openPostEditDrawer((state.sellerPosts || []).find(post => post.type === type && String(post.id) === String(id)));
      return;
    }
    const postDelete = e.target.closest('[data-sd-post-delete]');
    if (postDelete) {
      const type = postDelete.dataset.sdPostDelete, id = postDelete.dataset.id;
      if (!(await appDialog({ mode: 'confirm', title: 'លុបប្រកាស', message: 'តើអ្នកចង់លុបប្រកាសនេះមែនទេ?', confirmLabel: 'លុប' }))) return;
      try {
        await api('/api/my-posts/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method: 'DELETE' });
        await uxRemove(postDelete.closest('.sd-row'));
        state.sellerPosts = (state.sellerPosts || []).filter(p => !(p.type === type && String(p.id) === String(id)));
        renderSellerPosts(); switchSellerTab(state.sellerActiveTab || 'overview');
        toast('បានលុបប្រកាស');
      } catch (error) { toast(error.message || 'មិនអាចលុបប្រកាសបានទេ', 'error'); }
      return;
    }
    const postCat = e.target.closest('[data-sd-post-cat]');
    if (postCat) { const [kind, key] = postCat.dataset.sdPostCat.split(/:(.*)/); state.sellerPostCategory = { ...(state.sellerPostCategory || {}), [kind]: key }; renderSellerPosts(); return; }
    const cat = e.target.closest('[data-sd-cat]');
    if (cat) { state.sellerCategoryFilter = cat.dataset.sdCat; state.sellerSelectedProductIds = []; renderSellerProductList(); return; }
    if (e.target.closest('[data-sd-add]')) { renderProductForm(); return; }
    if (e.target.closest('#sellerBarRenew')) { $('sellerBulkRenew')?.click(); return; }
    const go = e.target.closest('[data-sd-go]');
    if (go) { const [tab, filter] = go.dataset.sdGo.split(':'); switchSellerTab(tab, filter || null); return; }
    if (e.target.closest('[data-sd-verify]')) { openSellerModal(); return; }
    if (e.target.closest('#sellerShareShop')) { const v = state.me?.vendor; if (v?.id) openShareSheet({ url: location.origin + location.pathname + '#store/' + encodeURIComponent(v.id), title: v.store_name || '7inOne' }); return; }
    if (e.target.closest('#sellerViewShop')) { const id = state.me?.vendor?.id; if (id) void openStorefront(id); return; }
    const tab = e.target.closest('[data-seller-tab]');
    if (tab) { switchSellerTab(tab.dataset.sellerTab); return; }
    const actionBtn = e.target.closest('[data-seller-action]');
    if (actionBtn) {
      const id = actionBtn.dataset.id;
      if (actionBtn.dataset.sellerAction === 'renew') {
        const product = state.sellerProductCache.find((x) => String(x.id) === String(id));
        const expiry = product ? auroraProductExpiry(product) : null;
        if (!product || !expiry?.canRenew || product.status !== 'active') { toast('ផលិតផលនេះមិនអាចបន្តសុពលភាពបានទេ។', 'error'); return; }
        if (!(await appDialog({ title: 'បន្តការផ្សាយផលិតផល', message: 'តើអ្នកចង់បន្តការផ្សាយ "' + product.title + '" រយៈពេល ៧ ថ្ងៃទៀតមែនទេ?', confirmLabel: 'បន្តសុពលភាព៧ ថ្ងៃ' }))) return;
        actionBtn.disabled = true;
        try {
          await api('/api/products/' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ renew: true }) });
          state.sellerSelectedProductIds = [];
          toast('បានបន្តសុពលភាពផលិតផល ៧ ថ្ងៃជោគជ័យ។');
          await Promise.all([renderSeller(), loadProducts()]);
        } catch (error) {
          toast(error.message || 'មិនអាចបន្តសុពលភាពផលិតផលបានទេ។', 'error');
          actionBtn.disabled = false;
        }
      } else if (actionBtn.dataset.sellerAction === 'edit') {
        const prod = state.sellerProductCache.find((x) => String(x.id) === String(id));
        if (prod) renderProductForm(prod);
      } else if (actionBtn.dataset.sellerAction === 'delete') {
        if (!(await appDialog({ title:'លុបទំនិញ', message:'តើអ្នកពិតជាចង់លុបទំនិញនេះមែនទេ? សកម្មភាពនេះមិនអាចត្រឡប់ក្រោយបានទេ។', confirmLabel:'លុបទំនិញ', danger:true }))) return;
        await api('/api/products/' + id, { method: 'DELETE' });
        toast('បានលុបទំនិញរួចរាល់។');
        await Promise.all([renderSeller(), loadProducts()]);
      }
    }
  });

  // Unified Chat Events
  $('supportChatLauncher').addEventListener('click', toggleSellerChatPanel);
  $('sellerChatClose').addEventListener('click', minimizeSellerChatPanel);
  $('sellerChatHeaderBack').addEventListener('click', () => void openSellerChatInbox());
  $('sellerChatInboxRefresh').addEventListener('click', () => void loadUnifiedSellerChatInbox());
  $('sellerChatArchiveToggle')?.addEventListener('click', () => { state.chatShowArchived = !state.chatShowArchived; renderSellerChatInbox(); });
  $('sellerChatInboxList').addEventListener('click', (e) => {
    const archiveBtn = e.target.closest('[data-chat-archive]');
    if (archiveBtn) { e.stopPropagation(); void setSellerChatArchived(archiveBtn.dataset.chatArchive, archiveBtn.dataset.archived !== '1'); return; }
    const btn = e.target.closest('[data-unified-chat]');
    if (btn) void openSellerChat(btn.dataset.unifiedChat);
  });
  $('sellerChatBack').addEventListener('click', () => {
    $('sellerChatInboxPane').classList.remove('mobile-hidden');
    $('sellerChatThread').classList.remove('mobile-active');
    state.chatConversationId = null;
    state.chatDraftProduct = null;
    renderSellerChatDraftProduct();
    renderSellerChatInbox();
  });
  $('sellerChatProductBanner')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-dismiss-draft-product]')) {
      dismissSellerChatDraftProduct();
      syncSellerChatComposer();
    }
  });
  $('sellerChatInput').addEventListener('input', syncSellerChatComposer);
  $('sellerChatInput').addEventListener('keydown', (e) => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); $('sellerChatForm').requestSubmit(); }
  });
  $('sellerChatForm').addEventListener('submit', async (e) => {
    e.preventDefault();
    const input = $('sellerChatInput');
    const body = input.value.trim();
    if ((!body && !state.chatDraftProduct) || !state.chatConversationId) return;

    const draft = state.chatDraftProduct;
    try {
      if (draft) {
        await api(`/api/seller-chat/conversations/${encodeURIComponent(state.chatConversationId)}/messages`, {
          method: 'POST',
          body: JSON.stringify({ product_id: draft.id, message_type: 'product', body: draft.title || '' })
        });
        state.chatDraftProduct = null;
        renderSellerChatDraftProduct();
      }
      if (body) {
        await api(`/api/seller-chat/conversations/${encodeURIComponent(state.chatConversationId)}/messages`, {
          method: 'POST',
          body: JSON.stringify({ body })
        });
      }
      input.value = '';
      syncSellerChatComposer();
      await loadSellerChatConversation(true);
      await loadUnifiedSellerChatInbox();
    } catch (err) { toast(err.message, 'error'); }
  });

  // Modals & Lightbox Close
  document.querySelectorAll('[data-close]').forEach((b) => b.addEventListener('click', () => {
    const kind = Object.keys(POSTING_DRAFT_CONFIG).find(key => POSTING_DRAFT_CONFIG[key].modalId === b.dataset.close);
    if (kind) savePostingDraftNow($(POSTING_DRAFT_CONFIG[kind].formId), kind);
    closeModal(b.dataset.close);
  }));
  document.querySelectorAll('.modal').forEach((m) => m.addEventListener('mousedown', (e) => {
    if (e.target !== m) return;
    if (Object.values(POSTING_DRAFT_CONFIG).some(config => config.modalId === m.id)) return;
    closeModal(m.id);
  }));
  $('productLightboxClose')?.addEventListener('click', closeProductLightbox);
  document.addEventListener('keydown', (e) => {
    if (state.productLightboxOpen && !e.target.closest('input, textarea, select, [contenteditable="true"]')) {
      if (e.key === '+' || e.key === '=') { e.preventDefault(); productDetailZoomController?.zoomIn(); }
      else if (e.key === '-') { e.preventDefault(); productDetailZoomController?.zoomOut(); }
      else if (e.key === '0') { e.preventDefault(); productDetailZoomController?.reset(); }
    }
    if (e.key === 'Escape') {
      document.querySelectorAll('.modal.open').forEach((m) => {
        const kind = Object.keys(POSTING_DRAFT_CONFIG).find(key => POSTING_DRAFT_CONFIG[key].modalId === m.id);
        if (kind) savePostingDraftNow($(POSTING_DRAFT_CONFIG[kind].formId), kind);
        closeModal(m.id);
      });
      closeDropdowns();
      if (state.productLightboxOpen) closeProductLightbox();
      document.querySelector('.seller-chat-image-preview')?.remove();
      syncBodyScrollLock();
    }
  });

  // Home sidebar navigation
  document.querySelectorAll('[data-home-side]').forEach((button) => button.addEventListener('click', () => {
    const action = button.dataset.homeSide;
    if (action === 'home') { state.searchTerm = ''; if ($('searchInput')) $('searchInput').value = ''; setCategory('all'); void showView('home'); }
    else if (action === 'cart') openCart();
    else if (action === 'viewed') void openViewedDrawer();
    else if (action === 'saved') void openSavedDrawer();
    else if (action === 'orders') { if (!requireLogin()) return; state.profileTab = 'history'; void showView('profile').then(() => renderProfileTab()); }
  }));
  const moveProductGallery = (direction) => { const images = (state.currentProduct?.product_images || []).filter((item) => item?.image_url); if (!images.length) return; state.productGalleryIndex = (state.productGalleryIndex + direction + images.length) % images.length; updateProductLightbox(); };
  $('productLightboxPrev')?.addEventListener('click', () => moveProductGallery(-1));
  $('productLightboxNext')?.addEventListener('click', () => moveProductGallery(1));
  const lightbox = $('productLightbox');
  const lightboxImage = $('productLightboxImage');
  productDetailZoomController = createDetailImageZoomController(lightbox, ({ zoom, panX, panY }) => {
    state.productLightboxZoom = zoom;
    state.productLightboxPanX = panX;
    state.productLightboxPanY = panY;
  });
  productDetailZoomController.setImage(lightboxImage);
  $('productLightboxZoomIn')?.setAttribute('data-detail-zoom', 'in');
  $('productLightboxZoomOut')?.setAttribute('data-detail-zoom', 'out');
  $('productLightboxZoomReset')?.setAttribute('data-detail-zoom', 'reset');

  $('offerForm')?.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!requireLogin()) return;
    const product = state.currentOfferProduct || state.currentProduct;
    if (!product?.id) { toast('មិនអាចកំណត់ទំនិញសម្រាប់សំណើតម្លៃបានទេ។', 'error'); return; }
    try { await api('/api/offers', { method: 'POST', body: JSON.stringify({ product_id: product.id, offer_price: Number($('offerAmount')?.value || 0), message: $('offerMessage')?.value?.trim() || '' }) }); closeModal('offerModal'); $('offerForm').reset(); toast('បានផ្ញើសំណើតម្លៃជោគជ័យ!'); }
    catch (err) { toast(err.message || 'មិនអាចផ្ញើសំណើតម្លៃបានទេ។', 'error'); }
  });

  // Shared image preview for image upload controls across the marketplace.
  // Product album and existing profile/document previews keep their dedicated flows.
  const uploadPreviewUrls = new WeakMap();
  const uploadPreviewNodes = new WeakMap();
  document.addEventListener('change', (event) => {
    const input = event.target;
    if (!(input instanceof HTMLInputElement) || input.type !== 'file') return;
    if (!String(input.accept || '').toLowerCase().includes('image')) return;
    if (['productImage', 'avatarUpload', 'coverUpload', 'sellerDocument', 'sellerShopLogo', 'sellerShopCover'].includes(input.id)) return;  // these show the new photo in place

    const files = Array.from(input.files || []).filter(file => file.type.startsWith('image/'));
    const previousUrls = uploadPreviewUrls.get(input) || [];
    previousUrls.forEach(url => URL.revokeObjectURL(url));
    uploadPreviewUrls.set(input, []);

    let preview = uploadPreviewNodes.get(input);
    if (!preview) {
      preview = document.createElement('div');
      preview.className = 'global-image-upload-preview';
      const anchor = input.closest('label') || input;
      anchor.insertAdjacentElement('afterend', preview);
      uploadPreviewNodes.set(input, preview);
    }
    preview.replaceChildren();
    if (!files.length) {
      preview?.remove();
      uploadPreviewNodes.delete(input);
      return;
    }

    const urls = files.map(file => URL.createObjectURL(file));
    uploadPreviewUrls.set(input, urls);
    const grid = document.createElement('div');
    grid.className = 'global-image-upload-grid';
    files.forEach((file, index) => {
      const item = document.createElement('div');
      item.className = 'global-image-upload-item';
      const image = document.createElement('img');
      image.src = urls[index];
      image.alt = file.name || 'Image preview';
      image.loading = 'lazy';
      item.appendChild(image);
      if (files.length > 1) {
        const name = document.createElement('span');
        name.textContent = file.name;
        item.appendChild(name);
      }
      grid.appendChild(item);
    });
    preview.appendChild(grid);
  });

  $('sellerDocument')?.addEventListener('change', () => {
    const file = $('sellerDocument').files?.[0], preview = $('sellerDocPreview');
    if (!preview) return; preview.innerHTML = '';
    if (!file) { preview.classList.add('hidden'); return; }
    if (!file.type.startsWith('image/')) { toast('សូមជ្រើសរើសឯកសាររូបភាព។', 'error'); return; }
    const img = document.createElement('img'); img.src = URL.createObjectURL(file); img.alt = 'Document preview'; img.className = 'max-h-48 w-full object-contain'; preview.appendChild(img); preview.classList.remove('hidden');
  });
  $('sellerApplyForm')?.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!requireLogin()) return;
    const form = new FormData(); form.append('store_name', $('shopName')?.value.trim() || ''); form.append('contact_phone', $('shopContact')?.value.trim() || ''); form.append('address', $('shopAddress')?.value.trim() || '');
    const file = $('sellerDocument')?.files?.[0]; if (file) form.append('document', file);
    try { await api('/api/vendors/register', { method: 'POST', body: form }); closeModal('sellerModal'); $('sellerApplyForm').reset(); await refreshSession(); toast('បានដាក់ពាក្យស្នើសុំអ្នកលក់ជោគជ័យ!'); await showView('seller'); }
    catch (err) { toast(err.message || 'មិនអាចដាក់ពាក្យបានទេ។', 'error'); }
  });

  const selectProfileTab = (tab) => { if (!['overview', 'saved', 'history', 'my-posts', 'seller', 'reviews', 'addresses', 'follows'].includes(tab) || !requireLogin()) return; state.profileTab = tab; document.querySelectorAll('[data-profile-tab]').forEach((b) => { const active = b.dataset.profileTab === tab; b.classList.toggle('is-active', active); b.classList.toggle('active', active); }); void renderProfileTab(); };
  document.querySelectorAll('[data-profile-tab]').forEach((b) => b.addEventListener('click', () => { selectProfileTab(b.dataset.profileTab); if (window.matchMedia('(max-width: 860px)').matches) window.scrollTo({ top: 0 }); }));
  document.querySelectorAll('[data-profile-jump]').forEach((b) => b.addEventListener('click', () => selectProfileTab(b.dataset.profileJump)));
  $('profileApplyTop')?.addEventListener('click', () => isAdmin() ? showView('admin') : state.me?.vendor ? showView('seller') : openSellerModal());
  $('profileForm')?.addEventListener('submit', async (e) => {
    e.preventDefault(); if (!requireLogin()) return;
    try { await api('/api/me', { method: 'PATCH', body: JSON.stringify({ display_name: $('profileName')?.value.trim() || '', phone: $('profilePhone')?.value.trim() || '', province: $('profileLocation')?.value || '', bio: $('profileBio')?.value.trim() || '' }) }); await refreshSession(); toast('បានរក្សាទុកព័ត៌មានប្រវត្តិរូបជោគជ័យ!'); await renderProfileTab(); }
    catch (err) { toast(err.message || 'មិនអាចរក្សាទុកប្រវត្តិរូបបានទេ។', 'error'); }
  });
  // Profile settings dialogs (forms and Telegram widget IDs remain unchanged).
  document.addEventListener('click', event => {
    if (event.target.closest('[data-open-shop-settings]')) { event.preventDefault(); void openShopSettings(); }
  });
  document.querySelectorAll('[data-open-profile-modal]').forEach((button) => {
    button.addEventListener('click', () => {
      const dialog = $(button.dataset.openProfileModal);
      if (dialog && !dialog.open) {
        dialog.showModal();
        syncBodyScrollLock();
      }
    });
  });
  document.querySelectorAll('[data-close-profile-modal]').forEach((button) => {
    button.addEventListener('click', () => $(button.dataset.closeProfileModal)?.close());
  });
  ['profileInfoModal', 'telegramSecurityModal'].forEach((id) => {
    const dialog = $(id);
    dialog?.addEventListener('click', (event) => {
      if (event.target === dialog) dialog.close();
    });
    dialog?.addEventListener('close', syncBodyScrollLock);
  });

  const uploadProfileImage = async (inputId, type) => {
    const file = $(inputId)?.files?.[0];
    if (!file) return;

    const previewUrl = URL.createObjectURL(file);
    if (type === 'avatar') {
      setAvatar($('profileAvatar'), previewUrl, profileName());
    } else {
      setProfileCover($('view-profile')?.querySelector('.cover'), previewUrl);
    }

    const form = new FormData();
    form.append('file', file);
    form.append('type', type);
    try {
      const uploadResult = await api('/api/me/media', { method: 'POST', body: form });
      await refreshSession();

      const savedUrl = uploadResult?.data?.[type === 'avatar' ? 'avatar_url' : 'cover_url']
        || state.me?.profile?.[type === 'avatar' ? 'avatar_url' : 'cover_url'];
      if (savedUrl) {
        if (type === 'avatar') setAvatar($('profileAvatar'), savedUrl, profileName());
        else setProfileCover($('view-profile')?.querySelector('.cover'), savedUrl);
      }

      await renderProfileTab();
      toast('បានប្ដូររូបភាពប្រវត្តិរូបជោគជ័យ!');
    } catch (err) {
      toast(err.message || 'មិនអាចបង្ហោះរូបភាពបានទេ។', 'error');
      setProfileCover($('view-profile')?.querySelector('.cover'), state.me?.profile?.cover_url || '');
    } finally {
      URL.revokeObjectURL(previewUrl);
    }
  };
  $('avatarUpload')?.addEventListener('change', () => void uploadProfileImage('avatarUpload', 'avatar'));
  $('coverUpload')?.addEventListener('change', () => void uploadProfileImage('coverUpload', 'cover'));
  $('profileTabContent')?.addEventListener('click', async (e) => {
    const jump = e.target.closest('[data-profile-jump]');
    if (jump) { selectProfileTab(jump.dataset.profileJump); window.scrollTo({ top: 0, behavior: 'smooth' }); return; }
    const viewLink = e.target.closest('[data-view]');
    if (viewLink) { void showView(viewLink.dataset.view); return; }
    const action = e.target.closest('[data-my-post-action]');
    if (action) {
      const { type, id } = action.dataset;
      if (action.dataset.myPostAction === 'edit') {
        // Products: the full product editor (photos, category, specs, discount…), same as when posting.
        if (type === 'product') {
          void api('/api/products/' + encodeURIComponent(id)).then(result => { if (result?.data) renderProductForm(result.data); }).catch(error => toast(error.message || 'មិនអាចបើកទំនិញនេះបានទេ។', 'error'));
          return;
        }
        openPostEditDrawer((state.myPosts || []).find(post => post.type === type && String(post.id) === String(id)));
        return;
      }
      if (action.dataset.myPostAction === 'cancel') {
        state.myPostEditing = null;
        renderMyPostsList();
        return;
      }
      const labels = { renew:'បន្តសុពលភាពប្រកាសនេះ?', expire:'បញ្ចប់សុពលភាពប្រកាសនេះ?', delete:'លុបប្រកាសនេះមែនទេ?' };
      const verb = action.dataset.myPostAction;
      if (!(await appDialog({ title:verb === 'delete' ? 'លុបប្រកាស' : verb === 'renew' ? 'បន្តសុពលភាពប្រកាស' : 'បញ្ចប់សុពលភាពប្រកាស', message:labels[verb] || 'តើអ្នកចង់បន្តសកម្មភាពនេះមែនទេ?', confirmLabel:verb === 'delete' ? 'លុបប្រកាស' : 'បញ្ជាក់', danger:verb === 'delete' }))) return;
      try {
        let response;
        if (verb === 'delete') response = await api('/api/my-posts/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method:'DELETE' });
        else response = await api('/api/my-posts/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method:'PATCH', body:JSON.stringify({ action:verb }) });
        toast(verb === 'delete' && response?.archived ? 'ប្រកាសនេះមានប្រវត្តិលក់ ដូច្នេះបានដាក់ Archive។' : verb === 'delete' ? 'បានលុបប្រកាសរួចរាល់។' : verb === 'renew' ? 'បានបន្តសុពលភាពប្រកាសជោគជ័យ។' : 'បានបញ្ចប់សុពលភាពប្រកាស។');
        await renderMyPosts();
      } catch (err) { toast(err.message || 'មិនអាចធ្វើសកម្មភាពបានទេ។', 'error'); }
      return;
    }
    const open = e.target.closest('[data-open-product]');
    if (open) { void openProduct(open.dataset.openProduct); return; }
    const openSaved = e.target.closest('[data-open-saved-id]');
    if (openSaved) {
      const type = openSaved.dataset.openSavedType;
      if (type === 'product') void openProduct(openSaved.dataset.openSavedId);
      else void openMarketplaceListing(type, openSaved.dataset.openSavedId);
      return;
    }
    const removeSaved = e.target.closest('[data-remove-saved-id]');
    if (removeSaved) { void toggleSave(removeSaved.dataset.removeSavedType, removeSaved.dataset.removeSavedId, removeSaved).catch(() => {}); return; }
    const remove = e.target.closest('[data-remove-saved]');
    if (remove) Promise.resolve(saveAction(remove.dataset.removeSaved, remove));
  });
  document.addEventListener('submit', async (e) => {
    const form = e.target.closest?.('[data-my-post-edit-form]');
    if (!form) return;
    e.preventDefault();
    const type = form.dataset.type, id = form.dataset.id, values = new FormData(form);
    const payload = { action:'edit' };
    let requestBody = null;
    if (['job','property','rental','land','house_sale'].includes(type)) {
      const get = name => String(values.get(name) ?? '');
      payload.title = get('title');
      payload.description = get('description');
      payload.short_description = get('short_description');
      payload.category = get('category');
      payload.subcategory = get('subcategory');
      payload.detail_type = get('detail_type');
      payload.location = get('location');
      payload.youtube_video_url = get('youtube_video_url');
      payload.province_code = get('province_code');
      payload.district_code = get('district_code');
      payload.commune_code = get('commune_code');
      payload.village_code = get('village_code');
      const specsField = get('specifications');
      let specifications = {};
      try { specifications = JSON.parse(specsField || '{}'); } catch { toast('ព័ត៌មានបន្ថែមមិនត្រឹមត្រូវទេ។', 'error'); return; }
      const googleMapUrl = get('google_map_url');
      if (googleMapUrl) specifications.google_map_url = googleMapUrl;
      else delete specifications.google_map_url;
      if (values.has('contact_phone')) {
        const phone = get('contact_phone').trim();
        const telegram = get('contact_telegram').trim().replace(/^https?:\/\/(t\.me|telegram\.me)\//i, '').replace(/^@/, '');
        if (phone && !/^[+\d][\d\s\-().]{5,30}$/.test(phone)) { toast('លេខទូរស័ព្ទមិនត្រឹមត្រូវទេ។', 'error'); return; }
        if (telegram && !/^[A-Za-z0-9_]{5,32}$/.test(telegram)) { toast('Telegram username មិនត្រឹមត្រូវទេ។', 'error'); return; }
        if (phone) specifications.contact_phone = phone; else delete specifications.contact_phone;
        if (telegram) specifications.contact_telegram = telegram; else delete specifications.contact_telegram;
      }
      form.querySelectorAll('[data-edit-spec]').forEach(input => {
        const value = String(input.value || '').trim();
        if (value) specifications[input.dataset.editSpec] = value; else delete specifications[input.dataset.editSpec];
      });
      payload.specifications = specifications;
      // A job keeps one photo: choosing a new one replaces the old one.
      if (type === 'job' && form.querySelector('[data-job-edit-photo]')?.files?.length) form.querySelectorAll('[data-keep-listing-image]').forEach(input => { input.checked = false; });
      if (type === 'job') {
        if (get('salary_min').trim() !== '' && get('salary_max').trim() !== '' && Number(get('salary_max')) < Number(get('salary_min'))) {
          toast('ប្រាក់ខែអតិបរមា ត្រូវតែធំជាង ឬស្មើប្រាក់ខែអប្បបរមា។', 'error'); return;
        }
        payload.company_name = get('company_name');
        payload.vacancies = get('vacancies');
        payload.salary_min = get('salary_min');
        payload.salary_max = get('salary_max');
        payload.salary_period = get('salary_period');
        payload.employment_type = get('employment_type');
        payload.work_schedule = get('work_schedule');
        payload.days_off = get('days_off');
        payload.experience = get('experience');
        payload.education = get('education');
        payload.skills = get('skills_text').split(',').map(value => value.trim()).filter(Boolean);
        payload.languages = get('languages_text').split(',').map(value => value.trim()).filter(Boolean);
        payload.benefits = get('benefits_text').split(',').map(value => value.trim()).filter(Boolean);
      } else if (type === 'property') {
        payload.address = get('address');
        payload.price = get('price');
        payload.price_period = get('price_period');
        payload.area_sqm = get('area_sqm');
        payload.bedrooms = get('bedrooms');
        payload.bathrooms = get('bathrooms');
      } else {
        payload.address = get('address');
        payload.price = get('price');
        payload.area_sqm = get('area_sqm');
        if (type === 'rental') {
          payload.rent_period = get('rent_period');
          payload.property_type = get('property_type');
          payload.bedrooms = get('bedrooms');
          payload.bathrooms = get('bathrooms');
          payload.furnished = get('furnished');
        } else if (type === 'land') {
          payload.land_type = get('land_type');
          payload.title_deed = get('title_deed');
          payload.road_access = get('road_access');
        } else {
          payload.property_type = get('property_type');
          payload.bedrooms = get('bedrooms');
          payload.bathrooms = get('bathrooms');
          payload.furnished = get('furnished');
          payload.title_deed = get('title_deed');
        }
      }
      const keepImageIds = Array.from(form.querySelectorAll('[data-keep-listing-image]:checked')).map(input => input.value);
      if (form.querySelector('[data-keep-listing-image], input[name="images"]')) values.set('keep_image_message_ids', JSON.stringify(keepImageIds));
      else values.delete('keep_image_message_ids');
      values.set('payload', JSON.stringify(payload));
      requestBody = values;
    } else {
      if (type === 'social_post') payload.caption = values.get('caption') || '';
      else {
        payload.title = values.get('title') || '';
        payload.description = values.get('description') || '';
        if (type === 'product') {
          // Keep the short caption; the textarea only holds the full description.
          const original = (state.myPosts || []).find(post => post.type === 'product' && String(post.id) === String(id));
          payload.description = composeProductDescription(original ? productDescriptionParts(original).short : '', payload.description);
        }
        payload.location = values.get('location') || '';
        if (type === 'job') {
          payload.salary_min = values.get('salary_min');
          payload.salary_max = values.get('salary_max');
        } else if (type === 'product') {
          payload.price = values.get('price');
          payload.stock = values.get('stock');
          payload.stock_quantity = stockQuantityPayload(values.get('stock_quantity'));
        } else payload.price = values.get('price');
      }
      requestBody = JSON.stringify(payload);
    }
    try {
      await api('/api/my-posts/' + encodeURIComponent(type) + '/' + encodeURIComponent(id), { method:'PATCH', body:requestBody });
      state.myPostEditing = null;
      closePostEditDrawer();
      toast('បានកែប្រែប្រកាសជោគជ័យ។');
      if (document.querySelector('#view-seller.active')) {
        await renderSeller();
        uxFlash(document.querySelector(`#view-seller [data-sd-post-edit="${CSS.escape(type)}"][data-id="${CSS.escape(id)}"]`)?.closest('.sd-row'));
      } else if (state.profileTab === 'my-posts' && $('myPostsList')) {
        await renderMyPosts();
        uxFlash(document.querySelector(`[data-my-post-card="${CSS.escape(type + ':' + id)}"]`));
      }
    } catch (err) { toast(err.message || 'មិនអាចកែប្រែប្រកាសបានទេ។', 'error'); }
  });

  $('telegramConnectLink')?.addEventListener('click', (event) => { if (!event.currentTarget.hasAttribute('href')) event.preventDefault(); });
  $('connectTelegramBtn')?.addEventListener('click', async () => { try { const res = await api('/api/me/telegram/connect', { method: 'POST', body: JSON.stringify({}) }); const url = res.data?.url || res.data?.link || res.data?.telegram_url; if (url && $('telegramConnectLink')) { $('telegramConnectLink').href = url; $('telegramConnectLink').classList.remove('hidden'); } $('refreshTelegramStatusBtn')?.classList.remove('hidden'); toast('បានបង្កើតតំណភ្ជាប់ Telegram។'); } catch (err) { toast(err.message || 'មិនអាចភ្ជាប់ Telegram បានទេ។', 'error'); } });
  $('refreshTelegramStatusBtn')?.addEventListener('click', () => void renderTelegramSecurity());
  $('sendTelegramOtpBtn')?.addEventListener('click', async () => { try { const res = await api('/api/me/telegram/password-otp', { method: 'POST', body: JSON.stringify({}) }); if (res.data?.sent === false) toast('សូមរង់ចាំបន្តិច ឬព្យាយាមម្ដងទៀតក្រោយ ១៥ នាទី មុនស្នើ OTP ថ្មី។', 'warning'); else toast('បានផ្ញើ OTP តាម Telegram។'); } catch (err) { toast(err.message || 'មិនអាចផ្ញើ OTP បានទេ។', 'error'); } });
  $('telegramPasswordForm')?.addEventListener('submit', async (e) => { e.preventDefault(); try { await api('/api/me/telegram/change-password', { method: 'POST', body: JSON.stringify({ code: $('telegramPasswordOtp')?.value.trim() || '', password: $('telegramNewPassword')?.value || '' }) }); $('telegramPasswordForm').reset(); toast('បានប្ដូរពាក្យសម្ងាត់ជោគជ័យ!'); } catch (err) { toast(err.message || 'មិនអាចប្ដូរពាក្យសម្ងាត់បានទេ។', 'error'); } });
  $('forgotPasswordBtn')?.addEventListener('click', () => { $('authForm')?.classList.add('hidden'); $('telegramRecoveryForm')?.classList.remove('hidden'); });
  $('backToLoginBtn')?.addEventListener('click', () => { $('telegramRecoveryForm')?.classList.add('hidden'); $('authForm')?.classList.remove('hidden'); });
  $('requestRecoveryOtpBtn')?.addEventListener('click', async () => { try { await api('/api/auth/telegram/recovery/request', { method: 'POST', body: JSON.stringify({ email: $('recoveryEmail')?.value.trim() || '' }) }); toast('បានស្នើសុំ OTP សង្គ្រោះតាម Telegram។'); } catch (err) { toast(err.message || 'មិនអាចស្នើសុំ OTP បានទេ។', 'error'); } });
  $('telegramRecoveryForm')?.addEventListener('submit', async (e) => { e.preventDefault(); try { await api('/api/auth/telegram/recovery/confirm', { method: 'POST', body: JSON.stringify({ email: $('recoveryEmail')?.value.trim() || '', code: $('recoveryOtp')?.value.trim() || '', password: $('recoveryNewPassword')?.value || '' }) }); $('telegramRecoveryForm').reset(); $('backToLoginBtn')?.click(); toast('បានសង្គ្រោះពាក្យសម្ងាត់ជោគជ័យ។ សូមចូលគណនីម្ដងទៀត។'); } catch (err) { toast(err.message || 'មិនអាចសង្គ្រោះពាក្យសម្ងាត់បានទេ។', 'error'); } });

  $('sellerProductSearch')?.addEventListener('input', () => renderSellerProductList());
  $('sellerProductSort')?.addEventListener('change', () => renderSellerProductList());
  $('sellerCategorySelect')?.addEventListener('change', event => { state.sellerCategoryFilter = event.target.value; state.sellerSelectedProductIds = []; renderSellerProductList(); });
  $('sellerDashboardContent')?.addEventListener('change', event => { const sel = event.target.closest('[data-sd-post-select]'); if (sel) { state.sellerPostCategory = { ...(state.sellerPostCategory || {}), [sel.dataset.sdPostSelect]: sel.value }; renderSellerPosts(); } });
  $('sellerDashboardContent')?.addEventListener('input', event => { if (event.target.closest('[data-sd-post-search]')) renderSellerPosts(); });
  document.querySelectorAll('[data-seller-filter]').forEach((b) => b.addEventListener('click', () => { state.sellerActiveFilter = b.dataset.sellerFilter; state.sellerCategoryFilter = 'all'; state.sellerSelectedProductIds = []; document.querySelectorAll('[data-seller-filter]').forEach((x) => x.classList.toggle('is-active', x === b)); renderSellerProductList(); }));
  $('sellerProducts')?.addEventListener('change', event => { if (event.target.matches('[data-seller-product-select]')) renderSellerProductSelectionState(); });
  $('sellerSelectAllEligible')?.addEventListener('change', event => {
    document.querySelectorAll('#sellerProducts [data-seller-product-select]:not(:disabled)').forEach(input => { input.checked = event.target.checked; });
    renderSellerProductSelectionState();
  });
  $('sellerOffers')?.addEventListener('click', async (e) => { const b = e.target.closest('[data-offer-action]'); if (!b) return; try { await api('/api/offers/' + encodeURIComponent(b.dataset.id), { method: 'PATCH', body: JSON.stringify({ status: b.dataset.offerAction }) }); await renderSeller(); toast('បានធ្វើបច្ចុប្បន្នភាពសំណើតម្លៃ។'); } catch (err) { toast(err.message || 'មិនអាចកែស្ថានភាពសំណើបានទេ។', 'error'); } });
  $('sellerOrders')?.addEventListener('click', (e) => {
    const b = e.target.closest('[data-order-status]');
    if (b) { e.stopPropagation(); void setSellerOrderStatus(b.dataset.orderId, b.dataset.orderStatus); return; }
    const row = e.target.closest('[data-sdo-open]'); if (row) openSellerOrder(row.dataset.sdoOpen);
  });
  $('sellerOrders')?.addEventListener('keydown', (e) => { if (e.key === 'Enter') { const row = e.target.closest('[data-sdo-open]'); if (row) openSellerOrder(row.dataset.sdoOpen); } });
  $('sellerOrderDrawer')?.addEventListener('click', (e) => {
    if (e.target.closest('[data-sdo-close]')) { closeSellerOrder(); return; }
    const b = e.target.closest('[data-order-status]'); if (b) { void setSellerOrderStatus(b.dataset.orderId, b.dataset.orderStatus); return; }
    const copy = e.target.closest('[data-sdo-copy]'); if (copy) { navigator.clipboard?.writeText(copy.dataset.sdoCopy).then(() => toast('បានចម្លង')).catch(() => {}); return; }
    if (e.target.closest('[data-sdo-print]')) printSellerOrder();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && state.sellerOpenOrderId) closeSellerOrder(); });
  ['sellerOrderSearch', 'sellerOrderPeriod', 'sellerOrderPay'].forEach(id => $(id)?.addEventListener(id === 'sellerOrderSearch' ? 'input' : 'change', () => renderSellerOrders()));
  document.querySelectorAll('[data-order-filter]').forEach(b => b.addEventListener('click', () => { state.sellerOrderFilter = b.dataset.orderFilter; document.querySelectorAll('[data-order-filter]').forEach(x => x.classList.toggle('is-active', x === b)); renderSellerOrders(); }));
  $('sellerOrdersExport')?.addEventListener('click', exportSellerOrdersCsv);
  [['sellerShopCover', 'sellerShopCoverPreview'], ['sellerShopLogo', 'sellerShopLogoPreview']].forEach(([inputId, previewId]) => $(inputId)?.addEventListener('change', event => {
    const file = event.target.files?.[0];
    if (!file || !/^image\/(jpeg|png|webp)$/.test(file.type)) return;
    const preview = $(previewId); if (!preview) return;
    const img = document.createElement('img'); img.alt = ''; img.src = URL.createObjectURL(file);
    preview.replaceChildren(img);
    void saveSellerShopProfile({}, inputId === 'sellerShopLogo' ? { logo: file } : { cover: file }).finally(() => { event.target.value = ''; });
  }));
  $('maintenanceAdminLogin')?.addEventListener('click', (event) => { event.preventDefault(); openAuth(); });
  const saveBuyerSafetyTips = async (tips, message) => {
    const button = $('saveBuyerSafetyTips');
    if (button) button.disabled = true;
    try {
      const res = await api('/api/admin/buyer-safety-tips', { method: 'PUT', body: JSON.stringify({ tips }) });
      state.siteBranding = { ...state.siteBranding, buyerSafetyTips: res.data?.tips || [], buyerSafetyTipsCustom: Boolean(res.data?.custom) };
      if ($('buyerSafetyTipsInput')) $('buyerSafetyTipsInput').value = buyerSafetyTips().join('\n');
      if (state.currentProduct && document.querySelector('#view-product.active')) renderProductDetail();
      toast(message);
    } catch (error) { toast(error.message || 'មិនអាចរក្សាទុកការណែនាំសុវត្ថិភាពបានទេ។', 'error'); }
    finally { if (button) button.disabled = false; }
  };
  $('saveBuyerSafetyTips')?.addEventListener('click', () => {
    const tips = String($('buyerSafetyTipsInput')?.value || '').split('\n').map(line => line.trim()).filter(Boolean);
    if (!tips.length) { toast('សូមសរសេរយ៉ាងហោចណាស់ ១ បន្ទាត់។', 'error'); return; }
    if (tips.length > 8) { toast('អាចដាក់បានអតិបរមា ៨ បន្ទាត់។', 'error'); return; }
    void saveBuyerSafetyTips(tips, 'បានរក្សាទុកការណែនាំសុវត្ថិភាព។');
  });
  $('resetBuyerSafetyTips')?.addEventListener('click', () => void saveBuyerSafetyTips([], 'បានប្រើអត្ថបទដើមវិញ។'));
  $('saveMaintenanceSettings')?.addEventListener('click', async () => { try { const payload = { maintenanceMode: Boolean($('maintenanceToggle')?.checked), maintenanceMessage: $('maintenanceMessageInput')?.value || '' }; const res = await api('/api/admin/settings', { method: 'PATCH', body: JSON.stringify(payload) }); state.maintenanceMode = payload.maintenanceMode; state.maintenanceMessage = payload.maintenanceMessage; applyMaintenanceUI(); if ($('maintenanceStatusHint')) $('maintenanceStatusHint').textContent = state.maintenanceMode ? 'ស្ថានភាពបច្ចុប្បន្ន៖ការថែទាំ' : 'ស្ថានភាពបច្ចុប្បន្ន៖ កំពុងដំណើរការ'; toast(res.message || 'បានរក្សាទុកការកំណត់ការថែទាំ។'); } catch (err) { toast(err.message || 'មិនអាចរក្សាទុកការកំណត់ការថែទាំបានទេ។', 'error'); } });
  $('saveBrandingBtn')?.addEventListener('click', async () => { const form = new FormData(); form.append('siteTitle', $('brandTitleInput')?.value || ''); form.append('siteSubtitle', $('brandSubtitleInput')?.value || ''); form.append('heroBadge', $('heroBadgeInput')?.value || ''); form.append('heroTitle', $('heroTitleInput')?.value || ''); form.append('heroSubtitle', $('heroSubtitleInput')?.value || ''); form.append('clearHeroImages', String(Boolean($('clearHeroImages')?.checked))); const logo = $('brandingLogoUpload')?.files?.[0], favicon = $('brandingFaviconUpload')?.files?.[0]; if (logo) form.append('logo', logo); if (favicon) form.append('favicon', favicon); Array.from($('brandingHeroUpload')?.files || []).slice(0, 3).forEach((f) => form.append('heroImages', f)); try { const res = await api('/api/admin/branding', { method: 'PATCH', body: form }); applySiteBranding(res.data || {}); if ($('brandingStatus')) $('brandingStatus').textContent = 'បានរក្សាទុក Brand និងបដាជោគជ័យ'; toast('បានរក្សាទុក Brand ជោគជ័យ!'); } catch (err) { toast(err.message || 'មិនអាចរក្សាទុក Brand បានទេ។', 'error'); } });
  $('telegramDiagnosticsBtn')?.addEventListener('click', async () => {
    const target = $('telegramDiagnosticsResult');
    const button = $('telegramDiagnosticsBtn');
    if (button) { button.disabled = true; button.textContent = 'កំពុងពិនិត្យ…'; }
    if (target) target.innerHTML = '<div class="admin-telegram-diagnostics-loading">កំពុងពិនិត្យការភ្ជាប់ Telegram…</div>';
    try {
      const res = await api('/api/admin/telegram/diagnostics');
      if (target) target.innerHTML = renderTelegramDiagnostics(res.data ?? res);
    } catch (err) {
      if (target) target.innerHTML = '<div class="admin-telegram-diagnostics-row is-error"><span class="admin-telegram-diagnostics-label">ស្ថានភាពពិនិត្យ</span><strong>' + esc(err.message || 'មិនអាចពិនិត្យស្ថានភាព Telegram បានទេ។') + '</strong></div>';
    } finally {
      if (button) { button.disabled = false; button.textContent = 'ពិនិត្យស្ថានភាព'; }
    }
  });
  
  $('adminGalleryProductSearchRun')?.addEventListener('click', () => void searchAdminGalleryProducts());
  $('adminGalleryProductSearch')?.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); void searchAdminGalleryProducts(); } });
  $('adminGalleryCandidatesRefresh')?.addEventListener('click', () => void renderAdminGalleryCandidates());
  $('adminGalleryProductResults')?.addEventListener('click', async event => {
    const button = event.target.closest('[data-gallery-search-product]');
    if (!button) return;
    button.disabled = true;
    const original = button.textContent;
    button.textContent = 'កំពុងស្វែងរក...';
    try {
      const result = await api('/api/admin/products/' + encodeURIComponent(button.dataset.gallerySearchProduct) + '/gallery-search', { method: 'POST', body: JSON.stringify({}) });
      toast(result.message || ('រកឃើញរូប ' + Number(result.found || 0) + '។'));
      await renderAdminGalleryCandidates();
    } catch (error) {
      toast(error.message || 'មិនអាចស្វែងរករូបបានទេ។', 'error');
    } finally {
      button.disabled = false;
      button.textContent = original;
    }
  });
  $('adminGalleryCandidates')?.addEventListener('click', async event => {
    const approve = event.target.closest('[data-gallery-approve]');
    const reject = event.target.closest('[data-gallery-reject]');
    const button = approve || reject;
    if (!button) return;
    button.disabled = true;
    try {
      if (approve) {
        await api('/api/admin/product-gallery-candidates/' + encodeURIComponent(approve.dataset.galleryApprove) + '/approve', { method: 'POST', body: JSON.stringify({}) });
        toast('បានអនុម័ត និងបង្ហោះរូបទៅ Telegram រួចរាល់។');
      } else {
        await api('/api/admin/product-gallery-candidates/' + encodeURIComponent(reject.dataset.galleryReject), { method: 'PATCH', body: JSON.stringify({ status: 'rejected' }) });
        toast('បានបដិសេធរូបភាព។');
      }
      await renderAdminGalleryCandidates();
      await renderAdminSupplierProducts();
    } catch (error) {
      button.disabled = false;
      toast(error.message || 'មិនអាចរក្សាទុកការសម្រេចបានទេ។', 'error');
    }
  });
  $('adminSupplierRefresh')?.addEventListener('click',()=>{void renderAdminSupplierProducts();});
  $('adminSupplierSearch')?.addEventListener('input',()=>{adminAuroraPages[adminAuroraTab]=1;void renderAdminSupplierProducts();});
  $('adminSupplierProductsPanel')?.addEventListener('click', async event => {
    const tab=event.target.closest('[data-aurora-tab]');
    if(tab){adminAuroraTab=tab.dataset.auroraTab;void renderAdminSupplierProducts();return;}
    const page=event.target.closest('[data-aurora-page]');
    if(page&&!page.disabled){adminAuroraPages[adminAuroraTab]=Number(page.dataset.auroraPage)||1;void renderAdminSupplierProducts();return;}
    const publish=event.target.closest('[data-aurora-publish-selected]');
    if(publish){
      const ids=Array.from(document.querySelectorAll('[data-aurora-product-select]:checked')).map(input=>input.dataset.auroraProductSelect);
      if(!ids.length)return toast('សូមជ្រើសរើសផលិតផលយ៉ាងតិច ១ មុខ។','error');
      const confirmed=await appDialog({mode:'confirm',title:'ផុសផលិតផលជាក្រុម',message:'តើអ្នកចង់ផុសផលិតផល '+ids.length+' មុខដែលបានជ្រើសរើសមែនទេ?',confirmLabel:'ផុសផលិតផល'});
      if(!confirmed)return;
      publish.disabled=true;
      let succeeded=0;const failed=[];
      for(const id of ids){
        try{await api('/api/products/'+encodeURIComponent(id),{method:'PATCH',body:JSON.stringify({status:'active'})});succeeded++;}
        catch(error){failed.push(error.message||id);}
      }
      toast('ផុសបាន '+succeeded+'/'+ids.length+' ផលិតផល'+(failed.length?' · មាន '+failed.length+' មុខមិនទាន់ផុស':''));
      await renderAdminSupplierProducts();return;
    }
  });
  $('adminSupplierProductsList')?.addEventListener('change',event=>{
    if(event.target.matches('[data-aurora-select-page]')){
      document.querySelectorAll('[data-aurora-product-select]').forEach(input=>input.checked=event.target.checked);
    }
  });
  $('adminSupplierCreateForm')?.addEventListener('submit',async event=>{
    event.preventDefault();const form=event.currentTarget,data=Object.fromEntries(new FormData(form).entries());
    try{const created=await api('/api/products',{method:'POST',body:JSON.stringify({title:data.title,category:data.category,description:data.description||'',price:Math.round((Number(data.supplier_price||0)+5)*100)/100,stock:Number(data.stock||0),stock_quantity:stockQuantityPayload(data.stock_quantity),location:'ភ្នំពេញ',condition:'ថ្មី'})});const id=created.data?.id;if(!id)throw new Error('មិនទទួលបានលេខសម្គាល់ទំនិញ');
      await api('/api/admin/supplier-products/'+encodeURIComponent(id)+'/source',{method:'PUT',body:JSON.stringify({supplier_name:data.supplier_name||'',supplier_url:data.supplier_url||'',supplier_price:Number(data.supplier_price||0),supplier_product_code:data.supplier_product_code||''})});
      form.reset();toast('បានបង្កើតផលិតផលអ្នកផ្គត់ផ្គង់ជោគជ័យ។');await renderAdminSupplierProducts();
    }catch(error){toast(error.message||'មិនអាចបង្កើតផលិតផលបានទេ។','error');}
  });
  $('adminSupplierProductsList')?.addEventListener('click',async event=>{
    if(event.target.closest('[data-aurora-product-select],[data-aurora-select-page],[data-aurora-publish-selected],[data-aurora-page]')){event.stopPropagation();return;}
    const deleteButton=event.target.closest('[data-admin-aurora-delete]');
    if(deleteButton){
      event.preventDefault();event.stopPropagation();
      const productId=deleteButton.dataset.adminAuroraDelete;
      const product=(state.adminSupplierProducts||[]).find(item=>String(item.id)===String(productId));
      if(!product)return;
      const confirmed = await appDialog({ mode:'confirm', title:'លុបផលិតផល AURORA', message:'តើអ្នកប្រាកដថាចង់លុបផលិតផល "'+(product.title||'')+'"?', confirmLabel:'លុបផលិតផល', danger:true });
      if(!confirmed)return;
      deleteButton.disabled=true;
      try{
        const result=await api('/api/products/'+encodeURIComponent(productId),{method:'DELETE'});
        closeAdminAuroraProductEditor();
        toast(result.archived?'ផលិតផលមានប្រវត្តិបញ្ជាទិញ ដូច្នេះបានលាក់ជំនួសការលុប។':'បានលុបផលិតផលរួចរាល់។');
        await renderAdminSupplierProducts();
      }catch(error){deleteButton.disabled=false;toast(error.message||'មិនអាចលុបផលិតផលបានទេ។','error');}
      return;
    }
    const row=event.target.closest('[data-admin-aurora-edit]');
    if(row)openAdminAuroraProductEditor(row.dataset.adminAuroraEdit);
  });
  $('adminSupplierProductsList')?.addEventListener('keydown',event=>{
    if(event.key!=='Enter'&&event.key!==' ')return;
    const row=event.target.closest('.admin-aurora-row');if(!row)return;
    event.preventDefault();openAdminAuroraProductEditor(row.dataset.adminAuroraEdit);
  });
  $('adminApplications')?.addEventListener('click', async (e) => { const b = e.target.closest('[data-admin-review]'); if (!b) return; try { await api('/api/admin/vendors/' + encodeURIComponent(b.dataset.id), { method: 'PATCH', body: JSON.stringify({ status: b.dataset.adminReview }) }); await renderAdmin(); toast('បានធ្វើបច្ចុប្បន្នភាពពាក្យស្នើសុំ។'); } catch (err) { toast(err.message || 'មិនអាចពិនិត្យពាក្យស្នើសុំបានទេ។', 'error'); } });

  // Open chat images in an in-page lightbox; never navigate to a new tab.
  $('sellerChatMessages')?.addEventListener('click', (e) => {
    const productCard = e.target.closest('.seller-chat-product-card[data-chat-product-id]');
    if (productCard) { e.preventDefault(); void openProduct(productCard.dataset.chatProductId); return; }
    const image = e.target.closest('.seller-chat-image');
    if (!image) return;
    e.preventDefault();
    document.querySelector('.seller-chat-image-preview')?.remove();
    const overlay = document.createElement('div');
    overlay.className = 'seller-chat-image-preview';
    overlay.setAttribute('role', 'dialog');
    overlay.setAttribute('aria-modal', 'true');
    overlay.setAttribute('aria-label', 'មើលរូបភាព');
    const close = document.createElement('button');
    close.type = 'button';
    close.className = 'seller-chat-image-preview-close';
    close.setAttribute('aria-label', 'បិទ');
    close.textContent = '×';
    const fullImage = document.createElement('img');
    fullImage.src = image.currentSrc || image.src;
    fullImage.alt = image.alt || 'រូបភាពក្នុងសារ';
    overlay.append(close, fullImage);
    overlay.addEventListener('click', (event) => {
      if (event.target === overlay || event.target === close) {
        overlay.remove();
        syncBodyScrollLock();
      }
    });
    document.body.appendChild(overlay);
    syncBodyScrollLock();
  });
  $('sellerChatMessages')?.addEventListener('keydown', (e) => {
    const productCard = e.target.closest('.seller-chat-product-card[data-chat-product-id]');
    if (productCard && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); void openProduct(productCard.dataset.chatProductId); return; }
    const image = e.target.closest('.seller-chat-image');
    if (image && (e.key === 'Enter' || e.key === ' ')) {
      e.preventDefault();
      image.click();
    }
  });
  $('sellerChatChooseImage')?.addEventListener('click', () => $('sellerChatImageInput')?.click());
  $('sellerChatImageInput')?.addEventListener('change', async () => { const file = $('sellerChatImageInput').files?.[0]; if (!file || !state.chatConversationId) return; const form = new FormData(); form.append('image', file); try { await api('/api/seller-chat/conversations/' + encodeURIComponent(state.chatConversationId) + '/image', { method: 'POST', body: form }); $('sellerChatImageInput').value = ''; await loadSellerChatConversation(true); await loadUnifiedSellerChatInbox(); } catch (err) { toast(err.message || 'មិនអាចផ្ញើរូបភាពបានទេ។', 'error'); } });
  $('sellerChatMute')?.addEventListener('click', () => {
    state.chatMuted = !state.chatMuted;
    const b = $('sellerChatMute');
    const label = state.chatMuted ? 'បើកសំឡេង' : 'បិទសំឡេង';
    b.setAttribute('aria-pressed', String(state.chatMuted)); b.setAttribute('aria-label', label); b.title = label;
    b.innerHTML = state.chatMuted
      ? '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="m16 9 5 6m0-6-5 6"/></svg>'
      : '<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M11 5 6 9H3v6h3l5 4z"/><path d="M15.5 8.5a5 5 0 0 1 0 7"/><path d="M19 5a10 10 0 0 1 0 14"/></svg>';
  });

}

function updateSiteOnlineCount(count) {
  const target = $('siteOnlineCount');
  if (!target) return;
  const value = Number(count);
  target.textContent = Number.isFinite(value) && value >= 0
    ? new Intl.NumberFormat('en').format(Math.floor(value))
    : '—';
}

async function sendSitePresence(leave = false) {
  if (!state.sitePresenceVisitorId) return;
  // Signed-in users: lets chat partners see a green "online" dot while this site is open.
  if (state.session?.access_token) {
    fetch('/api/user/presence', { method: 'POST', headers: { 'Content-Type': 'application/json', Authorization: 'Bearer ' + state.session.access_token }, body: JSON.stringify({ leave }), keepalive: leave }).catch(() => {});
  }
  // While the chat panel is open, refresh the inbox so online dots stay current.
  if (!leave && !document.hidden && $('sellerChatModal')?.classList.contains('open') && Date.now() - (state.chatInboxRefreshedAt || 0) > 20_000) {
    state.chatInboxRefreshedAt = Date.now();
    void loadUnifiedSellerChatInbox();
  }
  try {
    const response = await fetch('/api/site/presence', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ visitor_id: state.sitePresenceVisitorId, leave }),
      cache: 'no-store',
      keepalive: leave
    });
    if (!response.ok) throw new Error(`Presence request failed (${response.status})`);
    const result = await response.json();
    if (!leave) updateSiteOnlineCount(result?.data?.count);
  } catch (error) {
    if (leave) return;
    try {
      const response = await fetch('/api/site/online', { cache: 'no-store' });
      if (!response.ok) return;
      const result = await response.json();
      updateSiteOnlineCount(result?.data?.count);
    } catch (readError) {
      console.warn('Could not refresh website online count:', readError.message);
    }
  }
}

function startSitePresence() {
  if (state.sitePresenceStarted) return;
  state.sitePresenceStarted = true;
  try {
    state.sitePresenceVisitorId = crypto.randomUUID();
  } catch {
    state.sitePresenceVisitorId = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2);
  }
  void sendSitePresence();
  state.sitePresenceTimer = window.setInterval(() => void sendSitePresence(), 25_000);
  window.addEventListener('pagehide', () => {
    if (state.sitePresenceTimer) window.clearInterval(state.sitePresenceTimer);
    void sendSitePresence(true);
  }, { once: true });
}

function initCategoryStripMouseDrag() {
  const strip = $('categoryStrip');
  if (!strip || strip.dataset.mouseDragReady === 'true') return;
  strip.dataset.mouseDragReady = 'true';
  let startX = 0;
  let startScrollLeft = 0;
  let dragging = false;
  let moved = false;
  let suppressClickUntil = 0;

  strip.addEventListener('pointerdown', event => {
    if (event.pointerType !== 'mouse' || event.button !== 0) return;
    dragging = true;
    moved = false;
    startX = event.clientX;
    startScrollLeft = strip.scrollLeft;
    strip.classList.add('is-mouse-dragging');
    strip.setPointerCapture?.(event.pointerId);
  });
  strip.addEventListener('pointermove', event => {
    if (!dragging) return;
    const delta = event.clientX - startX;
    if (Math.abs(delta) > 5) moved = true;
    if (moved) {
      event.preventDefault();
      strip.scrollLeft = startScrollLeft - delta;
    }
  });
  const finishDrag = () => {
    if (!dragging) return;
    dragging = false;
    strip.classList.remove('is-mouse-dragging');
    if (moved) suppressClickUntil = Date.now() + 350;
  };
  strip.addEventListener('pointerup', finishDrag);
  strip.addEventListener('pointercancel', finishDrag);
  strip.addEventListener('click', event => {
    if (Date.now() < suppressClickUntil) {
      event.preventDefault();
      event.stopImmediatePropagation();
    }
  }, true);
}

async function boot() {
  renderMarketplaceTaxonomyNavigation();
  initCategoryStripMouseDrag();
  initIcons();
  initHomeTopCarousel();
  void loadHomeJobs();
  void loadHomeProperties();
  void loadHomeHighlights();
  $('homeJobsList')?.addEventListener('click', e => { const row = e.target.closest('[data-home-job]'); if (row) void openMarketplaceListing('job', row.dataset.homeJob, { sourceElement: row }); });
  bindEvents();
  startSitePresence();

  const bootRouteParts = String(window.location.hash || '#home').replace(/^#/, '').split('/').filter(Boolean);
  let initialCategory = '';
  let initialCategorySubroute = 'all';
  try {
    initialCategory = bootRouteParts[0] === 'category' ? decodeURIComponent(bootRouteParts[1] || '') : '';
    initialCategorySubroute = bootRouteParts[0] === 'category' && bootRouteParts[2] ? decodeURIComponent(bootRouteParts[2]) : 'all';
  } catch (routeError) {
    console.warn('Invalid category route encoding:', routeError);
  }
  const initialView = bootRouteParts[0] === 'category' ? 'category' : (document.documentElement.dataset.initialView || 'home');
  const initialProductId = document.documentElement.dataset.initialProductId || '';
  const initialListingType = document.documentElement.dataset.initialListingType || '';
  const initialListingId = document.documentElement.dataset.initialListingId || '';
  const initialStoreId = document.documentElement.dataset.initialStoreId || '';

  // Activate the requested route immediately; data and auth restoration continue in the background.
  void showView(initialView, { optimistic: true, deferLoad: true, preserveScroll: true, fromHistory: true });
  document.documentElement.classList.remove('route-restoring');
  if (window.__7inoneRouteRestoreSafetyTimer) {
    window.clearTimeout(window.__7inoneRouteRestoreSafetyTimer);
    window.__7inoneRouteRestoreSafetyTimer = null;
  }

  try {
    let cfg = {};
    try {
      const configController = new AbortController();
      const configTimeoutId = window.setTimeout(() => configController.abort(), 8000);
      let configResponse;
      try {
        configResponse = await fetch('/api/config', {
          cache: 'no-store',
          signal: configController.signal
        });
      } finally {
        window.clearTimeout(configTimeoutId);
      }
      if (!configResponse.ok) throw new Error(`Config request failed (${configResponse.status})`);
      cfg = await configResponse.json();
      state.maintenanceMode = cfg.maintenanceMode === true;
      state.maintenanceMessage = String(cfg.maintenanceMessage || DEFAULT_MAINTENANCE_MSG);
      state.telegramBotUsername = String(cfg.telegramBotUsername || '').replace(/^@/, '').trim();
      applySiteBranding(cfg);
      renderHomeTaxonomyTiles();
      mountTelegramLoginWidget();
    } catch (configError) {
      console.error('Could not load marketplace config:', configError);
      toast('មិនអាចទាញការកំណត់ប្រព័ន្ធបានទេ៖ ' + configError.message, 'warning');
    }

    if (cfg.supabaseUrl && cfg.supabaseAnonKey && window.supabase?.createClient) {
      state.supabase = window.supabase.createClient(cfg.supabaseUrl, cfg.supabaseAnonKey);
      state.supabase.auth.onAuthStateChange((event, session) => {
        const revision = ++state.authRevision;
        const sessionSnapshot = session || null;
        state.session = sessionSnapshot;
        const isGoogleOAuthSignIn = event === 'SIGNED_IN' && (() => {
          try {
            const pending = sessionStorage.getItem('7inone.googleOAuthPending') === '1';
            if (pending) sessionStorage.removeItem('7inone.googleOAuthPending');
            return pending;
          } catch {
            return false;
          }
        })();

        if (!sessionSnapshot) {
          state.me = null;
          syncHeader();
          return;
        }

        // Supabase invokes this for initial restore, account switches and token refresh.
        // Defer API work until the callback returns; discard stale account responses.
        Promise.resolve().then(async () => {
          if (revision !== state.authRevision) return;
          try {
            await loadIdentity(sessionSnapshot, revision);
          } catch (error) {
            if (revision === state.authRevision) {
              console.warn('Auth state changed but profile could not be loaded:', error.message);
            }
          }
          if (revision !== state.authRevision) return;
          syncHeader();
          void syncVendorPresence();
          if (isGoogleOAuthSignIn) {
            closeModal('authModal');
            toast('បានចូលគណនីតាម Google ជោគជ័យ!');
            void Promise.all([loadSaved(), loadOrders(), loadUnifiedSellerChatInbox()])
              .catch(error => console.warn('Could not load Google account data:', error.message));
          }
        });
      });
    } else {
      console.warn('Supabase public configuration is missing; account login is unavailable.');
    }

    await refreshSession();
    state.routeAccessReady = true;

    // Always load the public storefront even if session restoration or profile lookup fails.
    const tasks = bootRouteParts[0] === 'category'
      ? (openCategoryPage(initialCategory || '__missing__', initialCategorySubroute, { fromHistory: true, preserveScroll: true }), [loadJobs()])
      : [loadProducts(), loadJobs()];
    if (!initialCategory && initialView === 'product' && initialListingType && initialListingId) {
      tasks.push(openMarketplaceListing(initialListingType, initialListingId, { preserveScroll: true }));
    } else if (!initialCategory && initialView === 'product' && initialProductId) {
      tasks.push(openProduct(initialProductId, { preserveScroll: true }));
    } else if (!initialCategory && initialView === 'store' && initialStoreId) {
      tasks.push(openStorefront(initialStoreId, { preserveScroll: true }));
    } else if (!initialCategory) {
      tasks.push(showView(initialView, { preserveScroll: true }));
    }

    if (state.session) {
      tasks.push(Promise.all([loadSaved(), loadOrders(), loadUnifiedSellerChatInbox()]).catch((error) => {
        console.warn('Could not restore some account data:', error.message);
      }));
    }

    await Promise.allSettled(tasks);
    
    document.documentElement.classList.remove('route-restoring');
  } catch (err) {
    console.error('Boot error:', err);
    document.documentElement.classList.remove('route-restoring');
    applyMaintenanceUI();
    toast('មិនអាចភ្ជាប់ប្រព័ន្ធបានទេ៖ ' + err.message, 'error');
    // Last-resort public product load: do not leave the homepage empty after a session error.
    void loadProducts();
  }
}

void boot();
initCart();
initProductImageSaveContextMenu();

// Modern dropdown for sort and filter selects. The native <select> stays (hidden) as the source of
// truth, so existing "change" handlers keep working. PC: a small list under the button.
// Phone: a bottom sheet with large rows.
// Every single-choice select on the site, except the two that already have their own picker
// (header category, language). Add data-native-select to keep a browser select.
const MODERN_SELECT_TARGETS = 'select:not([multiple]):not(#searchCategory):not(#siteLanguageSelect):not([data-native-select])';
let modernSelectOpen = null;
function modernSelectLabel(select) { return select.selectedOptions[0]?.textContent?.trim() || select.options[0]?.textContent?.trim() || ''; }
function syncModernSelect(select) {
  const trigger = select?._modernTrigger;
  if (!trigger) return;
  trigger.querySelector('.modern-select-value').textContent = modernSelectLabel(select);
  trigger.disabled = select.disabled;
  // Mirror the select's own classes (field, hidden, sizes…) so it looks and hides the same way.
  const keep = ['is-invalid'].filter(name => trigger.classList.contains(name) && !(select.value || !select.required));
  trigger.className = ['modern-select-trigger', ...[...select.classList].filter(name => name !== 'modern-select-native'), ...keep, !select.value ? 'is-placeholder' : ''].filter(Boolean).join(' ');
  trigger.hidden = select.hidden;
  trigger.style.display = select.style.display === 'none' ? 'none' : '';
}
function closeModernSelect({ focus = false } = {}) {
  if (!modernSelectOpen) return;
  const { select, menu, backdrop } = modernSelectOpen;
  modernSelectOpen = null;
  menu.remove(); backdrop?.remove();
  document.documentElement.classList.remove('modern-select-sheet-open');
  select._modernTrigger?.setAttribute('aria-expanded', 'false');
  if (focus) select._modernTrigger?.focus();
}
// Keep the PC list attached to its button (also while the page or a modal scrolls).
function positionModernMenu(trigger, menu) {
  const rect = trigger.getBoundingClientRect();
  if (rect.bottom < 0 || rect.top > window.innerHeight) { closeModernSelect(); return; }
  const width = Math.max(rect.width, 200);
  menu.style.minWidth = width + 'px';
  menu.style.left = Math.max(8, rect.left + width > window.innerWidth - 8 ? rect.right - width : rect.left) + 'px';
  const below = window.innerHeight - rect.bottom;
  if (below < Math.min(menu.offsetHeight, 300) + 12 && rect.top > below) { menu.style.top = ''; menu.style.bottom = (window.innerHeight - rect.top + 6) + 'px'; }
  else { menu.style.bottom = ''; menu.style.top = (rect.bottom + 6) + 'px'; }
}
function openModernSelect(select) {
  closeModernSelect();
  const trigger = select._modernTrigger;
  const sheet = window.matchMedia('(max-width: 640px)').matches;
  const title = select.getAttribute('aria-label') || select.closest('label')?.querySelector('.label')?.textContent?.replace('*', '').trim() || '';
  const menu = document.createElement('div');
  menu.className = 'modern-select-menu' + (sheet ? ' is-sheet' : '');
  menu.setAttribute('role', 'listbox');
  if (title) menu.setAttribute('aria-label', title);
  menu.innerHTML = (sheet ? '<div class="modern-select-sheet-head"><span class="modern-select-handle" aria-hidden="true"></span>' + (title ? '<b>' + esc(title) + '</b>' : '') + '</div>' : '') +
    '<div class="modern-select-options">' + [...select.options].map((option, index) =>
      '<button type="button" class="modern-select-option' + (option.selected && option.value ? ' is-selected' : '') + (!option.value ? ' is-placeholder' : '') + '" role="option" aria-selected="' + option.selected + '" data-index="' + index + '"' + (option.disabled ? ' disabled' : '') + '><span>' + esc(option.textContent.trim()) + '</span>' + ic('check', 16) + '</button>'
    ).join('') + '</div>';
  let backdrop = null;
  if (sheet) {
    backdrop = document.createElement('div');
    backdrop.className = 'modern-select-backdrop';
    backdrop.addEventListener('click', () => closeModernSelect());
    document.body.append(backdrop);
    document.documentElement.classList.add('modern-select-sheet-open');
  }
  document.body.append(menu);
  if (!sheet) positionModernMenu(trigger, menu);
  trigger.setAttribute('aria-expanded', 'true');
  modernSelectOpen = { select, menu, backdrop };
  const current = menu.querySelector('.modern-select-option.is-selected') || menu.querySelector('.modern-select-option:not([disabled])');
  current?.scrollIntoView({ block: 'nearest' });
  current?.focus({ preventScroll: true });
  menu.addEventListener('click', event => {
    const option = event.target.closest('.modern-select-option');
    if (!option || option.disabled) return;
    const index = Number(option.dataset.index);
    closeModernSelect({ focus: !sheet });
    if (select.selectedIndex !== index) {
      select.selectedIndex = index;
      syncModernSelect(select);
      select.dispatchEvent(new Event('change', { bubbles: true }));
    }
  });
  menu.addEventListener('keydown', event => {
    const items = [...menu.querySelectorAll('.modern-select-option:not([disabled])')];
    const at = items.indexOf(document.activeElement);
    if (event.key === 'Escape') { event.preventDefault(); event.stopPropagation(); closeModernSelect({ focus: true }); }
    else if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); items[Math.max(0, Math.min(items.length - 1, at + (event.key === 'ArrowDown' ? 1 : -1)))]?.focus(); }
    else if (event.key === 'Tab') closeModernSelect();
  });
}
function upgradeSelect(select) {
  if (!select || select._modernTrigger || select.multiple) return;
  const trigger = document.createElement('button');
  trigger.type = 'button';
  trigger.className = 'modern-select-trigger';
  trigger.setAttribute('aria-haspopup', 'listbox');
  trigger.setAttribute('aria-expanded', 'false');
  if (select.getAttribute('aria-label')) trigger.setAttribute('aria-label', select.getAttribute('aria-label'));
  trigger.innerHTML = '<span class="modern-select-value"></span>' + ic('chevronDown', 16);
  select._modernTrigger = trigger;
  select.classList.add('modern-select-native');
  select.tabIndex = -1;
  select.setAttribute('aria-hidden', 'true');
  select.after(trigger);
  // Code sets .value / .selectedIndex directly in places; keep the button text in step.
  ['value', 'selectedIndex'].forEach(prop => {
    const base = Object.getOwnPropertyDescriptor(HTMLSelectElement.prototype, prop);
    Object.defineProperty(select, prop, { configurable: true, get() { return base.get.call(this); }, set(v) { base.set.call(this, v); syncModernSelect(this); } });
  });
  select.addEventListener('change', () => syncModernSelect(select));
  // A label click or code calling select.focus() lands on the button instead.
  select.addEventListener('focus', () => trigger.focus());
  // The hidden select cannot show the browser's "please select" bubble, so mark the button and say so.
  select.addEventListener('invalid', event => {
    event.preventDefault();
    trigger.classList.add('is-invalid');
    // When a text field above is also empty, the browser points at that one first; just mark this button.
    if (select.form && select.form.querySelector(':invalid') !== select) return;
    if (document.documentElement.dataset.selectInvalidShown) return;
    document.documentElement.dataset.selectInvalidShown = '1';
    setTimeout(() => delete document.documentElement.dataset.selectInvalidShown, 600);
    trigger.scrollIntoView({ block: 'center', behavior: 'smooth' });
    trigger.focus({ preventScroll: true });
    const label = select.closest('label')?.querySelector('.label')?.textContent?.replace('*', '').trim() || select.getAttribute('aria-label') || '';
    toast(label ? 'សូមជ្រើសរើស ' + label : 'សូមជ្រើសរើសជម្រើសមួយ', 'error');
  });
  select.form?.addEventListener('reset', () => setTimeout(() => syncModernSelect(select), 0));
  new MutationObserver(() => syncModernSelect(select)).observe(select, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ['disabled', 'class', 'hidden', 'style', 'required'] });
  trigger.addEventListener('click', () => (modernSelectOpen?.select === select ? closeModernSelect() : openModernSelect(select)));
  trigger.addEventListener('keydown', event => { if (event.key === 'ArrowDown' || event.key === 'ArrowUp') { event.preventDefault(); openModernSelect(select); } });
  syncModernSelect(select);
}
function upgradeSelectsIn(root) {
  if (!root?.querySelectorAll) return;
  if (root.matches?.(MODERN_SELECT_TARGETS)) upgradeSelect(root);
  root.querySelectorAll(MODERN_SELECT_TARGETS).forEach(upgradeSelect);
}
upgradeSelectsIn(document);
new MutationObserver(records => records.forEach(record => record.addedNodes.forEach(node => { if (node.nodeType === 1) upgradeSelectsIn(node); })))
  .observe(document.documentElement, { childList: true, subtree: true });
document.addEventListener('pointerdown', event => {
  if (modernSelectOpen && !event.target.closest('.modern-select-menu, .modern-select-trigger, .modern-select-backdrop')) closeModernSelect();
}, true);
window.addEventListener('resize', () => closeModernSelect());
document.addEventListener('scroll', event => { if (modernSelectOpen && !modernSelectOpen.menu.classList.contains('is-sheet') && !modernSelectOpen.menu.contains(event.target)) positionModernMenu(modernSelectOpen.select._modernTrigger, modernSelectOpen.menu); }, true);
