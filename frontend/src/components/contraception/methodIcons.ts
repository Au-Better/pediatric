// A small line drawing for each birth control method, in the site's one icon style (a line of 2
// on a 24-point grid, see components/icons.ts). Each is a plain shape, not a picture of a body,
// so the tiles stay calm to look at. The keys are the method ids in data/contraception.ts.

import { lineIcon } from "../icons";

const SHAPES: Record<string, string> = {
  // a thin rod
  implant: `<path d="M4.8 16.1 15.9 5a2.2 2.2 0 0 1 3.1 3.1L7.9 19.2a2.2 2.2 0 0 1-3.1-3.1Z"/>`,
  // a T with a hormone sleeve
  lngIud: `<path d="M4 5.5c2.2 1.6 5 2.4 8 2.4s5.8-.8 8-2.4"/><rect x="10.5" y="8" width="3" height="9" rx="1.5"/><path d="M11 17v4.5M13 17v4.5"/>`,
  // a T wound with copper
  copperIud: `<path d="M4 5.5c2.2 1.6 5 2.4 8 2.4s5.8-.8 8-2.4"/><path d="M12 8v10"/><path d="M10 11h4M10 13.5h4M10 16h4"/><path d="M11 18v3.5M13 18v3.5"/>`,
  // a syringe
  shot: `<rect x="5" y="9.5" width="11" height="5" rx="1"/><path d="M2 9v6M2 12h3M16 12h6M8.5 9.5v2.2M11.5 9.5v2.2"/>`,
  // a pill pack
  combinedPill: `<rect x="3" y="4" width="18" height="16" rx="3"/><circle cx="8" cy="9.5" r="1.5"/><circle cx="12" cy="9.5" r="1.5"/><circle cx="16" cy="9.5" r="1.5"/><circle cx="8" cy="14.5" r="1.5"/><circle cx="12" cy="14.5" r="1.5"/><circle cx="16" cy="14.5" r="1.5"/>`,
  // one pill
  popPill: `<path d="M8.5 7h7a5 5 0 0 1 0 10h-7a5 5 0 0 1 0-10Z"/><path d="M12 7v10"/>`,
  // a patch peeling at one corner
  patch: `<path d="M13.5 20.5H8a4.5 4.5 0 0 1-4.5-4.5V8A4.5 4.5 0 0 1 8 3.5h8A4.5 4.5 0 0 1 20.5 8v5.5Z"/><path d="M13.5 20.5v-4.5a2.5 2.5 0 0 1 2.5-2.5h4.5"/>`,
  // a soft ring
  ring: `<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="5"/>`,
  // a condom wrapper
  condom: `<rect x="3.5" y="3.5" width="17" height="17" rx="2.5"/><circle cx="12" cy="12" r="4.5"/>`,
  // a sleeve with a ring at each end
  internalCondom: `<ellipse cx="12" cy="5.5" rx="6.5" ry="2.5"/><path d="M5.5 5.5V14a6.5 6.5 0 0 0 13 0V5.5"/><ellipse cx="12" cy="15.5" rx="3" ry="1.3"/>`,
  // a shallow dome
  diaphragm: `<ellipse cx="12" cy="16" rx="9" ry="3"/><path d="M3 16c0-5.5 4-9 9-9s9 3.5 9 9"/>`,
  // a round sponge with a loop
  sponge: `<circle cx="12" cy="14" r="7"/><circle cx="12" cy="14" r="2.5"/><path d="M9.5 7.6V6a2.5 2.5 0 0 1 5 0v1.6"/>`,
  // a small cap
  cap: `<path d="M7 18v-6.5a5 5 0 0 1 10 0V18"/><path d="M4 18h16"/>`,
  // a tube of gel
  spermicide: `<path d="M7.5 3h9l-1.5 12h-6Z"/><rect x="9.5" y="15" width="5" height="5" rx="1"/><path d="M7.5 6.5h9"/>`,
  // pulling back
  withdrawal: `<path d="M9 14 4 9l5-5"/><path d="M4 9h10.5a5.5 5.5 0 0 1 0 11H11"/>`,
  // a calendar
  fam: `<rect x="3" y="5" width="18" height="16" rx="2.5"/><path d="M3 10h18M8 3v4M16 3v4"/><path d="m9.5 15.5 1.8 1.8 3.5-3.5"/>`,
  // two tubes, closed
  tubal: `<path d="M3 16c.8-5 3.8-7.3 7.5-6"/><path d="M13.5 10c3.7-1.3 6.7 1 7.5 6"/><path d="M10.5 7.5v4.5M13.5 7.5v4.5"/>`,
  // a tube, closed
  vasectomy: `<path d="M3 12h6.5M14.5 12H21"/><path d="M9.5 8.5v7M14.5 8.5v7"/>`,
};

/** The method's drawing as an svg, or "" for a method with none. */
export const methodIcon = (id: string, attrs = 'width="22" height="22"'): string =>
  SHAPES[id] ? lineIcon(SHAPES[id], attrs) : "";
