/*
  Double diamond — reusable component

  The diagram is drawn here, once. Each page only writes its own text.
  To use it on a page:

  1. In <head>:
       <link rel="stylesheet" href="components/double-diamond.css">
       <script src="components/double-diamond.js" defer></script>

  2. Where it should appear:
       <figure class="double-diamond">
         <div class="double-diamond__diagram" data-double-diamond></div>
         <div class="double-diamond__panel double-diamond__panel--ideate">
           <div class="double-diamond__text">
             <p>Text under the first diamond…</p>
           </div>
         </div>
         <div class="double-diamond__panel double-diamond__panel--implement">
           <div class="double-diamond__text">
             <p>Text under the second diamond…</p>
           </div>
         </div>
       </figure>

  Change the drawing here and every page that uses it updates.
*/

(function () {
  var INK = '#5c6584';      // arrows and dotted lines
  var NAVY = '#1b2440';     // labels
  var BLUE = '#4f80c0';     // diamond outlines
  var LAVENDER = '#f1ecfb'; // boxes and arrow bubbles

  // A small arrow: centre (x, y), pointing 'right' | 'left' | 'up' | 'down'.
  function arrow(x, y, dir, len) {
    len = len || 18;
    var h = len / 2, k = 6;
    var d = {
      right: 'M' + (x - h) + ' ' + y + 'H' + (x + h) + 'M' + (x + h - k) + ' ' + (y - k) + 'L' + (x + h) + ' ' + y + 'L' + (x + h - k) + ' ' + (y + k),
      left:  'M' + (x + h) + ' ' + y + 'H' + (x - h) + 'M' + (x - h + k) + ' ' + (y - k) + 'L' + (x - h) + ' ' + y + 'L' + (x - h + k) + ' ' + (y + k),
      down:  'M' + x + ' ' + (y - h) + 'V' + (y + h) + 'M' + (x - k) + ' ' + (y + h - k) + 'L' + x + ' ' + (y + h) + 'L' + (x + k) + ' ' + (y + h - k),
      up:    'M' + x + ' ' + (y + h) + 'V' + (y - h) + 'M' + (x - k) + ' ' + (y - h + k) + 'L' + x + ' ' + (y - h) + 'L' + (x + k) + ' ' + (y - h + k)
    }[dir];
    return '<path d="' + d + '" fill="none" stroke="' + INK + '" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  // Diamond centred on cx, with a dotted centre line and an arrow bubble.
  function diamond(cx) {
    var cy = 218, s = 148;
    return '' +
      '<polygon points="' + (cx - s) + ',' + cy + ' ' + cx + ',' + (cy - s) + ' ' + (cx + s) + ',' + cy + ' ' + cx + ',' + (cy + s) + '" fill="#fff" stroke="' + BLUE + '" stroke-width="2" stroke-linejoin="round"/>' +
      '<line x1="' + cx + '" y1="' + (cy - s + 12) + '" x2="' + cx + '" y2="' + (cy + s - 12) + '" stroke="' + BLUE + '" stroke-opacity=".6" stroke-width="1" stroke-dasharray="2 3"/>' +
      '<circle cx="' + cx + '" cy="' + cy + '" r="21" fill="' + LAVENDER + '"/>' +
      arrow(cx, cy, 'right', 18);
  }

  // Dotted loop around a label, open at the top with an arrowhead.
  function loop(cx, cy, r) {
    var a = -40 * Math.PI / 180;
    var sx = cx + r * Math.cos(a), sy = cy + r * Math.sin(a);
    return '' +
      '<path d="M' + sx.toFixed(1) + ' ' + sy.toFixed(1) + 'A' + r + ' ' + r + ' 0 1 1 ' + cx + ' ' + (cy - r) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0.5 3.5"/>' +
      '<path d="M' + (cx - 4) + ' ' + (cy - r - 6) + 'L' + (cx + 2) + ' ' + (cy - r) + 'L' + (cx - 4) + ' ' + (cy - r + 6) + '" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round"/>';
  }

  function box(x, y, w, h) {
    return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" rx="24" fill="' + LAVENDER + '" filter="url(#dd-shadow)"/>';
  }

  function label(x, y, text, size, weight) {
    return '<text x="' + x + '" y="' + y + '" text-anchor="middle" dominant-baseline="central" font-family="Poppins, sans-serif" font-size="' + (size || 17) + '" font-weight="' + (weight || 400) + '" fill="' + NAVY + '">' + text + '</text>';
  }

  // Coordinates line up with the panel columns in double-diamond.css:
  // 10% | 39.3% | 1.4% | 39.3% | 10%  →  panels centred at 296.5 and 703.5.
  var SVG = '' +
    '<svg viewBox="0 0 1000 440" xmlns="http://www.w3.org/2000/svg" role="img" ' +
    'aria-label="Double diamond process: a challenge leads into Ideate (Discover, then Define), which can loop back to the challenge, then into Implement (Develop, then Deliver, each iterated), ending in an outcome.">' +
    '<defs><filter id="dd-shadow" x="-30%" y="-30%" width="160%" height="170%">' +
    '<feDropShadow dx="0" dy="10" stdDeviation="12" flood-color="#3c2864" flood-opacity=".08"/></filter></defs>' +

    label(296.5, 42, 'IDEATE', 16) +
    label(703.5, 42, 'IMPLEMENT', 16) +

    box(0, 156, 124, 124) + label(62, 218, 'Challenge', 18) +
    arrow(137, 218, 'right', 16) +

    diamond(296.5) +
    label(222, 218, 'DISCOVER') +
    label(371, 218, 'DEFINE') +

    box(456, 172, 88, 92) + arrow(500, 218, 'right', 20) +

    diamond(703.5) +
    loop(626, 219, 42) + label(626, 219, 'DEVELOP') +
    loop(778, 219, 42) + label(778, 219, 'DELIVER') +

    arrow(864, 218, 'right', 16) +
    box(876, 156, 124, 124) + label(938, 218, 'Outcome', 18) +

    // The loop back from the first diamond to the challenge.
    arrow(500, 283, 'down', 20) +
    '<path d="M500 300 C495 385 420 418 315 421" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0.5 3.5"/>' +
    arrow(290, 421, 'left', 20) +
    '<path d="M265 421 C150 418 88 385 82 300" fill="none" stroke="' + INK + '" stroke-width="1.6" stroke-linecap="round" stroke-dasharray="0.5 3.5"/>' +
    arrow(82, 283, 'up', 20) +
    '</svg>';

  document.querySelectorAll('[data-double-diamond]').forEach(function (el) {
    el.innerHTML = SVG;
  });
})();
