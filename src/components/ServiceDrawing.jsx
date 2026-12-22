import { memo } from 'react';

// Project the vectors onto a fixed architectural sheet, preserving the four
// layer groups used by the service selector's CSS transitions.
const paper = '#f8f8f5',
  shade = '#e3e7e6',
  dim = '#c2ccd1';
const points = (vertices) =>
  vertices
    .map(([x, y, z]) => [345 + x - y, 322 + (x + y) * 0.435 - z].map((n) => n.toFixed(2)).join(','))
    .join(' ');
const range = (n) => Array.from({ length: n }, (_, i) => i);

function Line({ path, width = 0.85, dash }) {
  return <polyline points={points(path)} strokeWidth={width} strokeDasharray={dash} />;
}

function Block({ size, colors = [paper, shade, paper] }) {
  const [x, y, z, width, depth, height] = size;
  const u = x + width,
    v = y + depth,
    t = z + height;
  return (
    <g strokeWidth="1.05">
      <polygon
        points={points([
          [x, y, t],
          [u, y, t],
          [u, v, t],
          [x, v, t],
        ])}
        fill={colors[0]}
      />
      <polygon
        points={points([
          [x, v, t],
          [u, v, t],
          [u, v, z],
          [x, v, z],
        ])}
        fill={colors[1]}
      />
      <polygon
        points={points([
          [u, y, t],
          [u, v, t],
          [u, v, z],
          [u, y, z],
        ])}
        fill={colors[2]}
      />
    </g>
  );
}

function Floor({ z, inset }) {
  const x = 196 - inset,
    y = 294 - inset,
    h = 68;
  return (
    <>
      <Block size={[12, 12, z, x - 12, y - 12, h]} colors={['#e1e6e5', '#afbdc4', '#d8e1e3']} />
      {range(Math.ceil((y - 14) / 26)).map((i) => (
        <g key={i}>
          <Line
            path={[
              [x, 14 + i * 26, z],
              [x, 14 + i * 26, z + h],
            ]}
            width={1.35}
          />
          <Line
            path={[
              [x, 17 + i * 26, z],
              [x, 17 + i * 26, z + h],
            ]}
            width={0.6}
          />
        </g>
      ))}
      {range(Math.ceil((x - 15) / 24)).map((i) => (
        <Line
          key={i}
          path={[
            [15 + i * 24, y, z],
            [15 + i * 24, y, z + h],
          ]}
          width={1}
        />
      ))}
      {range(5).map((i) => (
        <Line
          key={i}
          path={[
            [x - 6 - 15 * i, y, z],
            [x - 6 - 15 * i, y, z + h],
          ]}
          width={0.42}
        />
      ))}
      <g className="layer struct">
        {[25, x - 12].flatMap((a) =>
          [24, 134, y - 12].map((b) => (
            <Block key={a + '-' + b} size={[a, b, z, 10, 10, h]} colors={[paper, shade, '#fff']} />
          )),
        )}
        <Block size={[14, y - 18, z, 100, 26, h]} colors={[paper, '#d7dcde', paper]} />
        {range(9).map((i) => (
          <Line
            key={i}
            path={[
              [14, y + 8, z + 5 + 7 * i],
              [114, y + 8, z + 5 + 7 * i],
            ]}
            width={0.36}
          />
        ))}
        {range(12).map((i) => (
          <Block key={i} size={[x, 51 + i * 5.7, z, 8, 2, h]} colors={[paper, dim, paper]} />
        ))}
      </g>
      <Routes z={z + h} />
    </>
  );
}

function Routes({ z }) {
  return (
    <g className="pipes layer">
      {[
        [52, 240],
        [146, 230],
        [148, 132],
        [55, 52],
        [144, 65],
      ].map(([u, v], i) => {
        const y = 156 + i * 4.4;
        return (
          <g key={i}>
            <Line
              path={[
                [104, 152, z],
                [104, y, z],
                [u, y, z],
                [u, v, z],
              ]}
              width={2}
            />
            <Block size={[u - 8, v - 9, z, 16, 18, 4]} />
            {[2, 6, 10, 14].map((j) => (
              <Line
                key={j}
                path={[
                  [u - 6, v - 8 + j, z + 4],
                  [u + 6, v - 8 + j, z + 4],
                ]}
                width={0.65}
              />
            ))}
          </g>
        );
      })}
      <Block size={[83, 122, z, 35, 32, 12]} />
    </g>
  );
}

export const ServiceDrawing = memo(function ServiceDrawing() {
  return (
    <svg viewBox="0 0 600 610" fill="none" stroke="currentColor" strokeLinejoin="round" strokeLinecap="round">
      <g className="layer guides">
        {[0, 202].flatMap((x) =>
          [0, 306].map((y) => (
            <g key={x + '-' + y}>
              <Line
                path={[
                  [x, y, -22],
                  [x, y, 297],
                ]}
                width={0.9}
                dash="5 6"
              />
              <Line
                path={[
                  [x - 8, y, 295],
                  [x + 8, y, 295],
                ]}
              />
              <Line
                path={[
                  [x, y - 8, 295],
                  [x, y + 8, 295],
                ]}
              />
            </g>
          )),
        )}
        {[-5, 132, 260].map((z) => (
          <g key={z}>
            <Line
              path={[
                [202, -29, z],
                [202, 335, z],
              ]}
              width={0.6}
            />
            <Line
              path={[
                [-27, 306, z],
                [232, 306, z],
              ]}
              width={0.6}
            />
            <Line
              path={[
                [221, 0, z],
                [244, 0, z],
              ]}
              width={0.8}
            />
          </g>
        ))}
        <Line
          path={[
            [235, 0, -12],
            [235, 0, 292],
          ]}
          width={0.65}
        />
        <Line
          path={[
            [0, 331, 0],
            [204, 331, 0],
            [226, 309, 0],
            [226, 0, 0],
          ]}
          width={0.65}
        />
        {[0, 50, 100, 150, 200].map((i) => (
          <Line
            key={i}
            path={[
              [i, 327, -5],
              [i, 335, 5],
            ]}
            width={1.1}
          />
        ))}
      </g>
      <g className="layer base">
        <Block size={[-8, -8, -2, 218, 322, 8]} colors={[paper, dim, shade]} />
        <Floor z={6} inset={15} />
      </g>
      <g className="layer upper">
        <Block size={[0, 0, 122, 202, 306, 10]} colors={[paper, dim, shade]} />
        <Floor z={132} inset={10} />
      </g>
      <g className="layer roof">
        <Block size={[0, 0, 248, 202, 306, 12]} />
        <Block size={[6, 6, 260, 190, 294, 3]} colors={['#eaedea', shade, paper]} />
        {range(13).map((i) => (
          <Line
            key={i}
            path={[
              [8, 11 + i * 23, 263],
              [194, 11 + i * 23, 263],
            ]}
            width={0.37}
          />
        ))}
        <Block size={[48, 85, 263, 48, 124, 3]} />
        {range(6).map((i) => (
          <Line
            key={i}
            path={[
              [48, 87 + i * 24, 266],
              [96, 87 + i * 24, 266],
            ]}
            width={0.8}
          />
        ))}
      </g>
    </svg>
  );
});
