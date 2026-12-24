// Olive Court, in the coordinates of the 1672 × 941 photograph and drawing.
// The light follows the same centre lines that we draw for each system.
const pool = [
  [1057, 737], [1171, 740], [1510, 741], [1120, 763], [1446, 797],
  [1446, 810], [1282, 826], [899, 775], [559, 791], [578, 818],
  [898, 802], [1057, 824], [1057, 737],
];
const air = [
  [1057, 737], [1057, 513], [1170, 500], [1450, 533],
  [1398, 548], [1170, 517], [1074, 529], [1074, 259],
  [1168, 217], [1449, 293], [1484, 282], [1177, 196],
];
const lighting = [
  [1177, 196], [1004, 145], [730, 315], [860, 326], [1004, 257],
  [1057, 264], [1057, 513], [1170, 500], [1406, 528], [1406, 730], [1171, 740],
];

const line = (points) => 'M' + points.map(([x, y]) => x + ' ' + y).join('L');
export const circuits = [
  {
    color: '#ffbe78',
    routes: [
      line(lighting),
      'M1057 737V513L1004 508L948 509',
      'M1057 737L836 725L798 733L668 738L647 725',
      'M1057 264L1168 217L1449 293',
      'M1170 500L1259 530L1306 533',
      'M1171 740L1142 722V665',
      'M1406 730L1368 721V664',
    ],
  },
  {
    color: '#9fe6fa',
    routes: [
      line(air),
      'M1170 517L1126 559L1107 562',
      'M1168 217L1168 251L1339 297',
      'M1170 500L1129 473L1004 498',
    ],
  },
  {
    color: '#59e5db',
    routes: [
      line(pool),
      'M1057 824L1282 852L1481 832V787L1568 782',
      'M685 812L703 844',
      'M898 802L889 835',
      'M1282 852L1294 878',
    ],
  },
];

const roof = [
  [730, 314], [730, 282], [1004, 97], [1571, 279], [1571, 304],
  [1559, 302], [1559, 499], [1577, 502], [1577, 526], [1129, 473],
  [948, 509], [948, 477], [1130, 439], [1057, 454], [1057, 737],
];
const footing = [
  [1057, 737], [1057, 759], [1004, 761], [1004, 801], [951, 795],
  [951, 757], [729, 734], [729, 716], [767, 718],
];
const balcony = [
  [730, 536], [1004, 482], [1056, 528], [1171, 510], [1129, 473],
  [948, 509], [948, 477], [1004, 465], [1004, 424],
];
const canopy = [
  [1004, 190], [754, 338], [730, 314], [730, 282], [1004, 97], [1571, 279],
];
const returnPier = [
  [1571, 279], [1571, 304], [1531, 293], [1531, 496], [1577, 502],
  [1577, 526], [1531, 527], [1531, 725], [1171, 741], [1057, 737],
];
const reflection = [
  [1171, 740], [1170, 500], [1129, 473], [948, 509], [948, 477],
  [1130, 439], [1168, 444], [1168, 217], [1177, 196],
  [1004, 145], [730, 315], [860, 326], [1004, 257],
  [1057, 264], [1057, 737], [1057, 810],
];

// Travel at constant speed within a run, even over the short corner returns.
// The end of one run is the beginning of the next. Slow down for the last LED.
function run(start, end, points) {
  let distance = 0;
  const stops = points.map(([x, y], i) => {
    if (i) distance += Math.hypot(x - points[i - 1][0], y - points[i - 1][1]);
    return [distance, x, y];
  });
  return stops.slice(0, -1).map(([d, x, y]) => [start + (end - start) * d / distance, x, y]);
}

export const waypoints = [
  ...run(0.065, 0.225, roof),
  // Match the head of the light to the two rising column edges.
  ...run(0.225, 0.256, footing),
  [0.256, 767, 718],
  [0.262, 767, 634],
  [0.268, 767, 536],
  ...run(0.273, 0.315, balcony),
  [0.315, 1004, 424],
  [0.322, 1004, 301],
  ...run(0.329, 0.365, canopy),
  ...run(0.365, 0.405, returnPier),
  ...run(0.405, 0.537, pool),
  ...run(0.537, 0.669, air),
  ...run(0.669, 0.812, lighting),
  ...run(0.812, 0.937, reflection.slice(0, -2)),
  ...run(0.937, 0.99, reflection.slice(-3)),
  [0.99, ...reflection.at(-1)],
  [1, ...reflection.at(-1)],
];
