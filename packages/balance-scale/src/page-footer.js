// The bars fixed at the bottom of the page around the game.
//
// @copyright 2026 Oksigenia SL <dev@oksigenia.cc>
// @license   MIT

/**
 * @returns {number} The bars fixed at the bottom of the outermost page that can be read, which stay over the game: the
 *   activity navigation of some Moodle themes (Boost Union keeps «Previous» and «Next» there, 65 px), or none. Measured
 *   as `pageBar` in shared/dom.js does from the top, up the stack of bars at three points across the page.
 */
export function pageFooter() {
  /** @type {Window} */
  let win = window;
  try {
    while (win.parent !== win && win.parent.document) {
      win = win.parent;
    }
  } catch (e) {
    // A frame of another site: the last window that could be read.
  }
  if (win === window) {
    return 0;
  }
  const doc = win.document, height = win.innerHeight;
  let top = height;
  const isBar = (r) => r.width >= win.innerWidth / 2 && r.height < height / 3 && r.bottom >= top - 4;
  for (let k = 0; k < 4; k++) {
    const before = top;
    for (const x of [0.25, 0.5, 0.75]) {
      for (let n = doc.elementFromPoint(win.innerWidth * x, top - 2); n && n !== doc.body && n !== doc.documentElement; n = n.parentElement) {
        const position = win.getComputedStyle(n).position;
        if (position === 'fixed' || position === 'sticky') {
          const r = n.getBoundingClientRect();
          if (isBar(r)) {
            top = Math.min(top, r.top);
          }
          break;
        }
      }
    }
    if (top >= before) {
      break;
    }
  }
  return Math.max(0, Math.round(height - top));
}
