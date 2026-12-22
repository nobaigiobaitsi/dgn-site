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

// Track lengths are accumulated once. Each frame only advances the tip and stroke offsets.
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
  const d = 'M' + arc.map((v) => v.x + ' ' + v.y).join('L');

  const strokes = [
    [17, 0.1, '#ff9348', 0.93],
    [8, 0.27, '#ff9b48', 0.97],
    [3.3, 1, '#ffae65', 1],
    [1.3, 1, '#fff9ce', 1.04],
  ].map(([w, alpha, color, scale]) => {
    const path = make(g, 'path', { d, stroke: color, opacity: alpha, 'stroke-width': w * weight });
    return { path, scale };
  });
  const tailSegments = Array.from({ length: 14 }, (_, i) => {
    const strength = 1 - i / 14;
    return make(g, 'path', {
      d,
      stroke: '#ffb160',
      opacity: strength * 0.93,
      'stroke-width': 3.3 * weight * strength,
      'stroke-linecap': 'butt',
    });
  });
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
        const start = Math.max(0, len - (tail * 0.72) / scale);
        path.setAttribute('stroke-dasharray', len - start + ' ' + (total + 1));
        path.setAttribute('stroke-dashoffset', -start);
      }
      const piece = (tail * 0.28) / tailSegments.length;
      tailSegments.forEach((path, i) => {
        const end = len - tail * 0.72 - piece * i;
        const start = Math.max(0, end - piece);
        path.setAttribute('stroke-dasharray', Math.max(0, end - start) + ' ' + (total + 1));
        path.setAttribute('stroke-dashoffset', -start);
      });
      return { x: mix(a.x, b.x, k), y: mix(a.y, b.y, k) };
    },
  };
}
export function glint(parent, withCross) {
  const g = make(parent, 'g');
  make(g, 'circle', { r: 44, fill: 'url(#bp-flare)' });
  make(g, 'circle', { r: 6, fill: '#fffbe5' });
  if (withCross)
    make(g, 'path', { d: 'M-24 0H-10M24 0H10M0 -24V-10M0 24V10', stroke: '#ffdf9a', 'stroke-width': 1.7 });
  return g;
}
