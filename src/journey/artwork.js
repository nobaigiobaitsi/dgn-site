import { circuits, waypoints } from './paths.js';
import { ease, part, opacity, make, makeTrack, glint } from './svg.js';

export function createArtwork(drawing) {
  const $ = (selector, root = drawing) => root.querySelector(selector);
  const $$ = (selector, root = drawing) => Array.from(root.querySelectorAll(selector));
  // The drawing, photographic masks and electrical runs share the same 1672 by 941 sheet.
  const paper = $('.bp-plan'),
    surfaces = $('.bp-surfaces'),
    finished = $('.bp-finish');
  const night = $('.bp-evening'),
    guides = $('#guides'),
    illuminations = $('.bp-glints');
  const axes = $$('path', guides);
  const masks = ['rise', 'frame', 'fins', 'coast'].map((id) => $('#bp-' + id + ' path'));
  const outlines = [
    'M0 844L337 730L442 728L1672 824M440 720L1672 808',
    'M440 830V680M704 727V599L1458 444M751 587V718M806 577V718M853 569V719M907 558V724M996 539V724M1154 509V729M1241 492V732M1437 473V738',
    'M1563 474L1119 454L558 604L558 474L1119 111L1562 175V460M1119 454V111L1340 -34',
    'M557 582L1105 403L1103 175L560 491M602 567V491L1104 235M698 536V444M774 509V406M808 500V390M853 486V367M885 475V344M1023 426V277',
    'M1018 65H1563M1026 39V101M1356 39V101M1555 39V102M352 887H1440M352 851V928M518 873V895M905 873V895M1245 873V895M1432 873V928M212 700H1596',
  ].map((d) => make($('.bp-construction'), 'path', { d, pathLength: 1, 'stroke-dasharray': 1 }));
  const bulbs = [
    [656, 597, 23],
    [727, 585, 22],
    [790, 565, 22],
    [882, 540, 24],
    [985, 516, 25],
    [1099, 493, 29],
    [1215, 614, 41],
    [1415, 756, 24],
    [1586, 754, 51],
  ].map(([cx, cy, r]) => make(illuminations, 'circle', { cx, cy, r, fill: 'url(#bp-flare)' }));
  function renderSheet(p) {
    opacity(paper, 1 - 0.56 * ease(0.045, 0.109, p) + 0.56 * ease(0.112, 0.195, p));
    outlines.forEach((path, i) => {
      path.style.strokeDashoffset = 1 - ease(0.067 + i * 0.016, 0.15 + i * 0.015, p);
      opacity(path, 0.8 * (1 - ease(0.21, 0.32, p)));
    });
    const floor = ease(0.223, 0.312, p) * 980;
    const frameX = 558 + ease(0.286, 0.39, p) * 1120;
    const timber = 555 + ease(0.342, 0.405, p) * 560;
    const coast = -12 + ease(0.787, 0.912, p) * 1700;
    masks[0].setAttribute('d', 'M0 960H1672V' + (1250 - floor) + 'L0 ' + (948 - floor) + 'Z');
    masks[1].setAttribute('d', 'M558 0H' + frameX + 'V630H558Z');
    masks[2].setAttribute('d', 'M554 0H' + timber + 'V600H554Z');
    masks[3].setAttribute('d', 'M0 0H' + coast + 'V941H0Z');
    opacity(surfaces, 0.93 - 0.86 * ease(0.39, 0.443, p) + 0.93 * ease(0.779, 0.862, p));
    opacity(finished, ease(0.859, 0.929, p));
    opacity(night, 0.84 * ease(0.79, 0.843, p) * (1 - ease(0.844, 0.949, p)));
    bulbs.forEach((lamp, i) => {
      const t = 0.847 + i * 0.009;
      opacity(lamp, ease(t, t + 0.018, p) * (0.96 - 0.65 * ease(t + 0.019, t + 0.048, p)));
    });
  }

  const lamps = $('.bp-lights'),
    ducts = $('.bp-vents'),
    pool = $('.bp-water');
  [
    [653, 597],
    [777, 581],
    [913, 558],
    [1040, 536],
    [1155, 518],
    [1371, 483],
    [607, 484],
    [737, 420],
    [896, 340],
    [1069, 250],
    [1215, 605],
    [671, 716],
    [1589, 757],
  ].forEach(([x, y], i) => {
    const g = make(lamps, 'g', { class: 'bp-spot bp-winks', style: '--lag:' + i * 0.088 + 's' });
    make(g, 'circle', { cx: x, cy: y, r: 47, fill: 'url(#bp-flare)' });
    if (i < 10)
      make(g, 'path', {
        d: 'M' + (x - 3) + ' ' + y + 'l-40 115h86l-40 -115Z',
        fill: 'url(#bp-led)',
        opacity: 0.43,
      });
  });
  [
    [775, 578],
    [966, 534],
    [1101, 506],
    [1430, 496],
    [708, 409],
    [861, 328],
    [1024, 236],
  ].forEach(([x, y], i) => {
    const g = make(ducts, 'g', {
      transform: 'translate(' + x + ' ' + y + ')',
      class: 'bp-winks',
      style: '--lag:' + i * 0.055 + 's',
    });
    make(g, 'path', { d: 'M-40 7L42 -7', stroke: '#c3f6ff', 'stroke-width': 5 });
    for (let n = -1; n <= 1; n++)
      make(g, 'path', {
        d: 'M' + n * 26 + ' 13q-19 21 3 48t-6 44',
        fill: 'none',
        opacity: 0.86,
        stroke: '#99e6ff',
        'stroke-linecap': 'round',
        'stroke-width': 2.6,
        'stroke-dasharray': '7 8',
      });
  });
  [
    [801, 797],
    [1114, 835],
    [464, 777],
    [1388, 873],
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
    const artwork = [lamps.parentElement, ducts, pool][index];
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
      const alpha = ease(a, a + 0.025, p) * (1 - ease(b - 0.035, b, p));
      opacity(group, alpha);
      opacity(artwork, alpha);
      if (!alpha) return;
      const u = part(a, b, p);
      lines.forEach(({ halo, core, dot, dash }, j) => {
        const q = ease(0.03 * j, 0.35 + 0.025 * j, u);
        halo.style.strokeDashoffset = core.style.strokeDashoffset = 1 - q;
        opacity(dot, ease(0.86, 1, q));
        opacity(dash, ease(0.72, 1, q));
        dash.style.strokeDashoffset = -240 * u;
      });
      symbols.forEach((el, j) => opacity(el, ease(0.035 * j, 0.21 + 0.029 * j, u)));
    };
  });
  const stroke = makeTrack($('#skyline'), waypoints),
    tip = glint($('#skyline'), true);
  function trace(p) {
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
    },
    exit(progress) {
      opacity(tip, progress > 0 ? 0 : 1);
      opacity(stroke.g, 1 - ease(0.025, 0.182, progress));
    },
    dispose() {
      // Keep declarative SVG nodes (including the pool's photo mask) intact.
      for (const group of $$('.bp-glints, .bp-construction, .bp-lights, .bp-vents, .bp-circuits, #skyline')) {
        group.replaceChildren();
      }
      $$('.bp-water > .bp-winks').forEach((node) => node.remove());
    },
  };
}
