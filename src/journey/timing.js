import { mix, part } from './svg.js';

// [artwork position, scroll distance in units of the original journey].
// Only the frame gets extra travel. The light crosses the completed slab
// between 0.30 and 0.31 before the upper columns come into view.
const stops = [
  [0, 0],
  [0.225, 0.225],
  [0.3, 0.332],
  [0.31, 0.368],
  [0.37, 0.47],
  [1, 1.1],
];

export const travelScale = stops.at(-1)[1];
export const playDuration = 20500 * travelScale;

function interpolate(value, axis) {
  let i = 1;
  while (i < stops.length - 1 && value > stops[i][axis]) i++;
  const a = stops[i - 1], b = stops[i];
  return mix(a[1 - axis], b[1 - axis], part(a[axis], b[axis], value));
}

// Scrolling and chapter buttons must be exact inverses, including on replay.
export const storyAt = (fraction) => interpolate(fraction * travelScale, 1);
export const travelAt = (p) => interpolate(p, 0) / travelScale;
