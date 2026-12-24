export const clamp = (n, lo = 0, hi = 1) => Math.min(hi, Math.max(lo, n));
export const part = (a, b, n) => clamp((n - a) / (b - a));
export const ease = (a, b, n) => {
  const u = part(a, b, n);
  return u * u * (3 - 2 * u);
};
export const mix = (a, b, n) => a + (b - a) * n;
export function put(element, attrs) {
  for (const key in attrs) element.setAttribute(key, attrs[key]);
  return element;
}
export function make(parent, type, attrs = {}) {
  const node = put(document.createElementNS('http://www.w3.org/2000/svg', type), attrs);
  parent.append(node);
  return node;
}
export const opacity = (el, n) => (el.style.opacity = clamp(n).toFixed(3));

// Track lengths are accumulated once for both the sheet and its continuation into Projects.
export function makeTrack(root, pts, weight = 1) {
  const g = make(root, 'g', { fill: 'none', 'stroke-linejoin': 'round', 'stroke-linecap': 'round' });
  const arc = pts.map(([time, x, y], i) => ({
    time,
    x,
    y,
    len: i ? Math.hypot(x - pts[i - 1][1], y - pts[i - 1][2]) : 0,
  }));
  for (let i = 1; i < arc.length; i++) arc[i].len += arc[i - 1].len;
  const total = arc[arc.length - 1].len;
  // Paint only the visible stretch of the trail. Dashing the whole
  // multi-storey route on every copy invalidated its full bounding box.
  const strokes = [
    [17, 0.1, '#ff9348', 0.93],
    [8, 0.27, '#ff9b48', 0.97],
    [3.3, 1, '#ffae65', 1],
    [1.3, 1, '#fff9ce', 1.04],
  ].map(([w, alpha, color, scale]) => {
    const path = make(g, 'path', {
      d: 'M' + arc[0].x + ' ' + arc[0].y,
      stroke: color,
      opacity: alpha,
      'stroke-width': w * weight,
    });
    return { path, scale };
  });
  const tailSegments = Array.from({ length: 8 }, (_, i) => {
    const strength = 1 - i / 8;
    return make(g, 'path', {
      stroke: '#ffb160',
      opacity: strength * 0.93,
      'stroke-width': 3.3 * weight * strength,
      'stroke-linecap': 'butt',
    });
  });
  function point(index, distance) {
    const a = arc[index - 1], b = arc[index];
    const k = part(a.len, b.len, distance);
    return mix(a.x, b.x, k).toFixed(2) + ' ' + mix(a.y, b.y, k).toFixed(2);
  }
  function section(index, from, to) {
    if (to <= 0) return '';
    while (index > 1 && arc[index - 1].len >= to) index--;
    let d = 'L' + point(index, to);
    while (index > 1 && arc[index - 1].len > from) {
      const corner = arc[--index];
      d = 'L' + corner.x + ' ' + corner.y + d;
    }
    return 'M' + point(index, Math.max(0, from)) + d;
  }
  return {
    g,
    total,
    render(t, tail) {
      let end = 1;
      while (end < arc.length - 1 && t > arc[end].time) end++;
      const a = arc[end - 1],
        b = arc[end],
        k = part(a.time, b.time, t),
        len = mix(a.len, b.len, k);
      for (const { path, scale } of strokes) {
        path.setAttribute('d', section(end, len - (tail * 0.72) / scale, len));
      }
      const piece = (tail * 0.28) / tailSegments.length;
      tailSegments.forEach((path, i) => {
        const to = len - tail * 0.72 - piece * i;
        path.setAttribute('d', section(end, to - piece, to));
      });
      return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) };
    },
  };
}
// Rasterize the small, fixed gradients once. Moving the light, dimming the
// caption or switching on another lamp can then reuse the same pixels.
export function prepareTextures(drawing, copy) {
  const spot = drawing.querySelector('#bp-flare');
  if (spot.hasAttribute('href')) return;
  const tile = document.createElement('canvas');
  const ctx = tile.getContext('2d', { willReadFrequently: true });
  if (!ctx) return;

  tile.width = tile.height = 128;
  const glow = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  glow.addColorStop(0, '#fffadf');
  glow.addColorStop(0.13, '#ffdc98d9');
  glow.addColorStop(0.38, '#ff9d4652');
  glow.addColorStop(1, '#fb8b1e00');
  ctx.fillStyle = glow;
  ctx.fillRect(0, 0, 128, 128);
  spot.setAttribute('href', tile.toDataURL());

  tile.width = tile.height = 192;
  const shade = ctx.createRadialGradient(96, 96, 0, 96, 96, 96 * Math.SQRT2);
  shade.addColorStop(0.12, '#061421ed');
  shade.addColorStop(0.75, '#06142100');
  ctx.fillStyle = shade;
  ctx.fillRect(0, 0, 192, 192);
  copy.style.setProperty('--vignette', 'url("' + tile.toDataURL() + '")');

  tile.width = 124;
  tile.height = 170;
  const beam = ctx.createLinearGradient(0, 0, 0, 170);
  beam.addColorStop(0, '#ffdb9c87');
  beam.addColorStop(1, '#ff983100');
  ctx.fillStyle = beam;
  ctx.beginPath();
  ctx.moveTo(56, 0);
  ctx.lineTo(0, 170);
  ctx.lineTo(124, 170);
  ctx.lineTo(68, 0);
  ctx.fill();
  drawing.querySelector('#bp-led').setAttribute('href', tile.toDataURL());
}

export function flare(parent, x, y, radius) {
  return make(parent, 'use', {
    href: '#bp-flare',
    transform: `translate(${x - radius} ${y - radius}) scale(${radius / 64})`,
  });
}

export function glint(parent, withCross) {
  const g = make(parent, 'g');
  flare(g, 0, 0, 44);
  make(g, 'circle', { r: 6, fill: '#fffbe5' });
  if (withCross)
    make(g, 'path', { d: 'M-24 0H-10M24 0H10M0 -24V-10M0 24V10', stroke: '#ffdf9a', 'stroke-width': 1.7 });
  return g;
}
