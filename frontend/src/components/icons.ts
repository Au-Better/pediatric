// The site's one icon style, shared by every page that draws icons from a string: a line of 2
// on a 24-point grid, round ends and corners, in the colour of the words beside it
// (currentColor). An icon that stands on its own sits in a small blush leaf, as .au-dot does.
// Components written in JSX or Astro draw their icons with the same attributes.

/** The attributes every line icon shares. */
export const ICON_LINE =
  'viewBox="0 0 24 24" aria-hidden="true" focusable="false" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"';

/** A line icon from its shapes, with any extra attributes (a class, a size). */
export const lineIcon = (body: string, attrs = "") =>
  `<svg ${ICON_LINE}${attrs ? ` ${attrs}` : ""}>${body}</svg>`;

/** The share mark: an arrow rising out of an open box, as phones draw it. */
export const shareIcon = (attrs = "") =>
  lineIcon(
    '<path d="M12 3.5v11"/><path d="m8 7.5 4-4 4 4"/><path d="M8.5 10.5H7A1.5 1.5 0 0 0 5.5 12v7A1.5 1.5 0 0 0 7 20.5h10a1.5 1.5 0 0 0 1.5-1.5v-7a1.5 1.5 0 0 0-1.5-1.5h-1.5"/>',
    attrs,
  );
