import { prepareConstruction } from './construction.js';
import { circuits, waypoints } from './paths.js';
import { ease, part, opacity, make, makeTrack, glint, flare } from './svg.js';

export function createArtwork(drawing) {
  const $ = (selector, root = drawing) => root.querySelector(selector);
  const $$ = (selector, root = drawing) => Array.from(root.querySelectorAll(selector));
  // The drawing, photographic masks and electrical runs share the same 1672 by 941 sheet.
  const paper = $('.bp-plan'),
    structure = $('.bp-skeleton'),
    materials = $('.bp-materials'),
    basin = $('.bp-basin'),
    finished = $('.bp-finish');
  const night = $('.bp-evening'),
    guides = $('#guides'),
    illuminations = $('.bp-glints');
  const axes = $$('path', guides);
  const build = prepareConstruction(drawing);
  const outlines = [
    'M226 791L899 763L1282 811L1446 797L1120 763L1510 741L1672 745M226 791L525 941',
    'M0 763L499 720L620 743L901 738L1004 737H1057L1171 740L1449 728M1057 737V513L1170 500L1449 533V728M1171 740V500M1406 730V528',
    'M730 314V282L1004 97L1571 279V304L1004 135L730 314M1004 97V135M1004 257V737M1057 264V737',
    'M1063 453V263L1168 217L1449 293V484M1168 217V444M1369 273V473M948 477L1130 439L1577 502V526L1129 473L948 509ZM39 396L554 443V500L28 465',
    'M715 238L1004 46L1591 232M1004 17V97M1571 208V278M1626 266V757M307 882H1471M329 854V917M899 741V927M1282 788V926M1446 795V914',
  ].map((d) => make($('.bp-construction'), 'path', { d, pathLength: 1, 'stroke-dasharray': 1 }));
  const bulbs = [
    [1142, 665, 27],
    [1368, 663, 28],
    [1259, 530, 17],
    [1200, 399, 28],
    [1177, 196, 24],
    [1004, 145, 35],
    [530, 503, 28],
    [1057, 264, 31],
    [647, 725, 35],
    [798, 733, 35],
    [1057, 737, 38],
    [1057, 819, 29],
  ].map(([cx, cy, r]) => flare(illuminations, cx, cy, r));
  let previous = -1;
  function renderSheet(p) {
    if (p <= 0.258 || previous <= 0.258) {
      const study = 1 - 0.56 * ease(0.045, 0.109, p) + 0.56 * ease(0.112, 0.195, p);
      opacity(paper, study * (1 - ease(0.206, 0.25, p)));
      outlines.forEach((path, i) => {
        path.style.strokeDashoffset = 1 - ease(0.067 + i * 0.016, 0.15 + i * 0.015, p);
        opacity(path, 0.8 * (1 - ease(0.211, 0.258, p)));
      });
    }
    build(p);
    opacity(structure, ease(0.208, 0.227, p) * (1 - ease(0.605, 0.734, p)));
    opacity(materials, p > 0.382 && p < 0.921 ? 1 : 0);
    opacity(basin, ease(0.382, 0.434, p) * (1 - ease(0.562, 0.586, p)));
    opacity(finished, ease(0.793, 0.921, p));
    opacity(night, 0.84 * ease(0.59, 0.74, p) * (1 - ease(0.805, 0.949, p)));
    if (p < 0.824 && previous >= 0 && previous < 0.824) return;
    bulbs.forEach((lamp, i) => {
      const t = 0.824 + i * 0.013;
      opacity(lamp, ease(t, t + 0.018, p) * (0.92 - 0.84 * ease(t + 0.019, t + 0.048, p)));
    });
  }

  const lamps = $('.bp-lights'),
    ducts = $('.bp-vents'),
    pool = $('.bp-water');
  [
    [1177, 196, true],
    [1004, 145, true],
    [1057, 264],
    [1057, 513],
    [1259, 530, true],
    [1306, 533, true],
    [1200, 399],
    [1368, 664],
    [1142, 665],
    [647, 725],
    [798, 733],
    [1057, 737],
    [530, 503],
  ].forEach(([x, y, downlight], i) => {
    const g = make(lamps, 'g', { class: 'bp-spot bp-winks', style: '--lag:' + i * 0.088 + 's' });
    flare(g, x, y, 47);
    if (downlight) make(g, 'use', { href: '#bp-led', x: x - 31, y, opacity: 0.43 });
  });
  [
    [1109, 507, -6.5],
    [1234, 508, 6.7],
    [1340, 520, 6.7],
    [1119, 239, -24],
    [1227, 233, 15],
    [1362, 269, 15],
  ].forEach(([x, y, angle], i) => {
    const g = make(ducts, 'g', {
      transform: 'translate(' + x + ' ' + y + ')',
      class: 'bp-winks',
      style: '--lag:' + i * 0.055 + 's',
    });
    make(g, 'path', {
      d: 'M-38 0H38',
      transform: 'rotate(' + angle + ')',
      stroke: '#c3f6ff',
      'stroke-width': 5,
    });
    for (let n = -1; n <= 1; n++)
      make(g, 'path', {
        d: 'M' + n * 25 + ' ' + (13 + n * 25 * Math.tan(angle * Math.PI / 180)) + 'q-15 20 2 44t-5 38',
        fill: 'none',
        opacity: 0.86,
        stroke: '#99e6ff',
        'stroke-linecap': 'round',
        'stroke-width': 2.6,
        'stroke-dasharray': '7 8',
      });
  });
  [
    [703, 844],
    [889, 835],
    [1294, 878],
    [1568, 782],
  ].forEach(([x, y], i) => {
    const g = make(pool, 'g', { class: 'bp-winks', style: '--lag:' + i * 0.1 + 's' });
    [1, 2, 3].forEach((k) =>
      make(g, 'ellipse', {
        cx: x,
        cy: y,
        rx: k * 27,
        ry: k * 6,
        stroke: '#62ebdb',
        'stroke-width': 1.9,
        fill: 'none',
        opacity: 0.88 - 0.18 * k,
      }),
    );
  });
  const networks = circuits.map(({ color, routes }, index) => {
    const group = make($('.bp-circuits'), 'g', {
      fill: 'none',
      'stroke-linejoin': 'round',
      'stroke-linecap': 'round',
    });
    const artwork = [lamps, ducts, pool][index];
    const symbols = $$('.bp-winks', artwork);
    const lines = routes.map((d) => {
      const attrs = { d, stroke: color, pathLength: 1, 'stroke-dasharray': 1 };
      const halo = make(group, 'path', { ...attrs, 'stroke-width': index === 1 ? 22 : 14, opacity: 0.2 });
      const core = make(group, 'path', { ...attrs, 'stroke-width': index === 1 ? 7 : 3.7 });
      const end = core.getPointAtLength(core.getTotalLength());
      const dot = make(group, 'circle', {
        cx: end.x,
        cy: end.y,
        r: 7,
        stroke: color,
        'stroke-width': 3,
        fill: '#142d41',
      });
      const dash = make(group, 'path', {
        d,
        stroke: '#fbfff6',
        'stroke-width': 3,
        'stroke-dasharray': '4 86',
      });
      return { halo, core, dot, dash };
    });
    const [a, b] = [
      [0.665, 0.822],
      [0.533, 0.676],
      [0.39, 0.55],
    ][index];
    return (p) => {
      // Pencil in cable and pipe routes during design. The pressure test,
      // ventilation and lights run only when their systems have been fitted.
      const sketch = index === 1 ? 0 : 0.58 * ease(0.111, 0.16, p) * (1 - ease(0.206, 0.23, p));
      const alpha = ease(a, a + 0.025, p) * (1 - ease(b - 0.035, b, p));
      const outlets = index === 1 ? ease(0.565, 0.618, p) * (1 - ease(0.677, 0.698, p)) : alpha;
      opacity(group, sketch || alpha);
      opacity(artwork, outlets);
      if (!sketch && !alpha && !outlets) return;
      const u = sketch ? part(0.109, 0.203, p) : part(a, b, p);
      lines.forEach(({ halo, core, dot, dash }, j) => {
        const q = ease(0.03 * j, 0.35 + 0.025 * j, u);
        halo.style.strokeDashoffset = core.style.strokeDashoffset = 1 - q;
        opacity(dot, sketch ? 0 : ease(0.86, 1, q));
        opacity(dash, sketch ? 0 : ease(0.72, 1, q));
        dash.style.strokeDashoffset = -240 * u;
      });
      symbols.forEach((el, j) => opacity(el, ease(0.035 * j, 0.21 + 0.029 * j, u)));
    };
  });
  const skyline = $('#skyline');
  const stroke = makeTrack(skyline, waypoints),
    tip = glint(skyline, true);
  function trace(p) {
    if (p < 0.048) {
      opacity(skyline, 0);
      opacity(guides, 0);
      return;
    }
    opacity(skyline, 1);
    const head = stroke.render(p, 520 - 390 * ease(0.949, 1, p));
    opacity(stroke.g, ease(0.06, 0.085, p));
    opacity(tip, ease(0.048, 0.074, p));
    tip.setAttribute('transform', 'translate(' + head.x + ' ' + head.y + ')');
    const guidesFade = 1 - ease(0.33, 0.412, p);
    opacity(guides, 0.42 * ease(0.05, 0.085, p) * guidesFade);
    if (guidesFade) {
      axes[0].setAttribute('d', 'M' + head.x + ' 0V941');
      axes[1].setAttribute('d', 'M0 ' + head.y + 'H1672');
    }
    return head;
  }
  return {
    render(p) {
      renderSheet(p);
      networks.forEach((draw) => draw(p));
      trace(p);
      previous = p;
    },
    exit(progress) {
      opacity(tip, progress > 0 ? 0 : 1);
      opacity(stroke.g, 1 - ease(0.025, 0.182, progress));
    },
    dispose() {
      // React retains the structural drawing and its clip paths on remount.
      for (const group of $$('.bp-glints, .bp-construction, .bp-lights, .bp-vents, .bp-water, .bp-circuits, #skyline')) {
        group.replaceChildren();
      }
    },
  };
}
