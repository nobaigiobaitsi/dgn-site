import { ease, mix } from './svg.js';

// Positions on the same sheet as the drawing. A rising cut moves the top of
// the mask upwards. A horizontal cut extends its right edge across the span.
const lift = (start, end, bottom, top) => ({ start, end, attr: 'y', from: bottom, to: top });
const span = (start, end, left, right) => ({ start, end, attr: 'width', from: left, to: right });

export const layers = {
  footings: lift(0.211, 0.235, 810, 679),
  base: lift(0.228, 0.25, 784, 670),
  groundRear: lift(0.241, 0.268, 750, 456),
  ground: lift(0.249, 0.28, 768, 416),
  beams: span(0.271, 0.296, 717, 1579),
  pavilion: span(0.274, 0.3, 20, 558),
  balcony: span(0.281, 0.3, 726, 1581),
  upperRear: lift(0.31, 0.327, 534, 182),
  upper: lift(0.305, 0.337, 510, 128),
  roofBeams: span(0.321, 0.343, 730, 1575),
  roof: span(0.335, 0.363, 726, 1576),

  // The pool is closed only after the pressure test. The walls and soffits
  // follow the exposed services, and the windows are fitted last.
  terrace: lift(0.499, 0.55, 944, 686),
  masonry: lift(0.539, 0.632, 750, 105),
  screens: lift(0.563, 0.633, 768, 272),
  soffits: span(0.629, 0.682, 15, 1583),
  glazing: span(0.677, 0.753, 1054, 1460),
};

export function cutAt(layer, p) {
  return mix(layer.from, layer.to, ease(layer.start, layer.end, p));
}

export function prepareConstruction(drawing) {
  const cuts = Object.entries(layers).map(([name, layer]) => {
    const rect = drawing.querySelector('#build-' + name + ' rect');
    let previous;
    return (p) => {
      const n = cutAt(layer, p);
      if (n !== previous) rect.setAttribute(layer.attr, n);
      previous = n;
    };
  });
  return (p) => cuts.forEach((cut) => cut(p));
}
