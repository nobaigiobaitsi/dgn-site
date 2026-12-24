import { memo } from 'react';
import { Structure } from './Structure.jsx';
import { layers } from './construction.js';
import { media } from '../services/media.js';

// All masks, paths and images share the same 1672 × 941 coordinates.
// Keep the expensive drawing independent from the changing service and light
// paths. The camera moves their shared parent without resizing any SVG.
function Sheet({ children, ...props }) {
  return (
    <svg viewBox="0 0 1672 941" preserveAspectRatio="none" {...props}>
      {children}
    </svg>
  );
}

export const Elevation = memo(function Elevation() {
  return (
    <div id="artboard" aria-hidden="true">
      <div id="elevation">
        <Sheet className="bp-background">
          <defs>
            <image id="bp-paper" href={media('images/draft.svg')} width="1672" height="941" />
            <image id="bp-built" href={media('images/residence.jpg')} width="1672" height="941" />
            <image id="bp-flare" width="128" height="128" />
            <image id="bp-led" width="62" height="85" />
            {/* Separate the olive's fine leaves from the blue sky during infill. */}
            <filter
              id="bp-leaves" filterUnits="userSpaceOnUse" colorInterpolationFilters="sRGB"
              x="413" y="214" width="656" height="540"
            >
              <feColorMatrix values="1 0 0 0 0  0 1 0 0 0  0 0 1 0 0  5 0 -5 1 0" />
            </filter>
            <clipPath id="bp-context">
              <path d="M0 0H1672V269L1571 279L1004 97L730 282V237L560 247L463 350L0 385Z" />
            </clipPath>
            <clipPath id="bp-terrace">
              <path d="M0 763L202 754L499 720L620 743L901 738L1004 737H1057L1171 740L1449 728L1543 725L1672 745V941H0Z" />
            </clipPath>
            <clipPath id="bp-masonry">
              <path d="M499 530L554 500V443L429 431V229H730V314L860 326L1004 257L1063 263V736L1004 737L901 738L620 743L499 720Z" />
            </clipPath>
            <clipPath id="bp-screens">
              <path d="M0 465H28L554 500L499 530V720L202 754L0 763Z" />
              <path d="M1449 293L1484 282L1559 302V499L1449 484ZM1449 533L1543 525V725L1449 728Z" />
            </clipPath>
            <clipPath id="bp-soffits">
              <path d="M730 282L1004 97L1571 279V304L1484 282L1449 293L1168 217L1057 264L1004 257L860 326L730 314Z" />
              <path d="M948 477L1130 439L1577 502V526L1543 525L1449 533L1170 500L1057 513L1004 508L948 509Z" />
              <path d="M39 396L554 443V500L28 465Z" />
            </clipPath>
            <clipPath id="bp-glazing">
              <path d="M1063 263L1168 217L1449 293V484L1130 439L1063 453Z" />
              <path d="M1062 513L1170 500L1449 533V728L1171 740L1062 735Z" />
            </clipPath>
            <clipPath id="bp-ripple">
              <path d="M260 805L899 775L1282 826L1447 810V798L1188 771L1515 752L1672 759V941H525Z" />
            </clipPath>
            <pattern id="bp-grid" width="60" height="60" patternUnits="userSpaceOnUse" stroke="#abd3fa">
              <path d="M60 0H0V60" fill="none" strokeOpacity=".22" />
              <path d="M0 12H60M0 24H60M0 36H60M0 48H60M12 0V60M24 0V60M36 0V60M48 0V60" strokeWidth=".66" strokeOpacity=".115" />
            </pattern>
            <radialGradient id="bp-skylight" cx=".65" cy=".51" r=".49">
              <stop stopColor="#34546c" />
              <stop offset="1" stopColor="#112638" />
            </radialGradient>
            {/* Feather the advancing edge across the tree and the stone wall. */}
            <linearGradient id="bp-infill" x2="0" y2="1">
              <stop stopColor="white" stopOpacity="0" />
              <stop offset=".13" stopColor="white" />
            </linearGradient>
            <mask id="build-masonry" maskUnits="userSpaceOnUse" x="420" y="220" width="650" height="530">
              <rect x="420" width="650" height="941" y={layers.masonry.from} fill="url(#bp-infill)" />
            </mask>
            {Object.entries(layers).map(([name, layer]) => name !== 'masonry' && (
              <clipPath key={name} id={'build-' + name}>
                <rect width="1672" height="941" {...{ [layer.attr]: layer.from }} />
              </clipPath>
            ))}
          </defs>
          <rect width="1672" height="941" fill="url(#bp-skylight)" />
          <rect width="1672" height="941" fill="url(#bp-grid)" />
          <use href="#bp-paper" clipPath="url(#bp-context)" opacity=".74" />
        </Sheet>
        <img className="bp-plan" alt="" src={media('images/draft.svg')} />
        <Sheet className="bp-skeleton" opacity="0">
          <Structure />
        </Sheet>
        <Sheet className="bp-materials" opacity="0">
          <g className="bp-basin" stroke="#aed5ec" strokeWidth="1.5" opacity="0">
            <path fill="#132f42" d="M226 791L899 763L1282 811L1446 797L1120 763L1510 741L1672 745V941H525Z" />
            <path fill="#25495e" d="M226 791L899 763L1282 811L1446 797V856L1282 876L899 822L337 847Z" />
            <path fill="#1e3e52" d="M1120 763L1510 741L1672 745V792L1476 785L1420 794Z" />
            <path fill="none" d="M252 804L899 775L1282 826L1446 810M899 763V822M1282 811V876M1188 771L1515 752L1672 759M1510 741V783" />
            <path fill="none" strokeWidth=".9" opacity=".55" d="M402 846L588 941M558 836L743 941M710 830L896 941M899 822L1084 941M1120 853L1268 941M1282 876L1393 941M412 882L926 848L1339 907L1672 871M481 916L976 880L1420 941M1542 783L1580 941" />
          </g>
          <g clipPath="url(#bp-masonry)" mask="url(#build-masonry)">
            <use href="#bp-built" filter="url(#bp-leaves)" />
          </g>
          {['terrace', 'screens', 'soffits', 'glazing'].map((name) => (
            <g key={name} clipPath={'url(#bp-' + name + ')'}>
              <use clipPath={'url(#build-' + name + ')'} href="#bp-built" />
            </g>
          ))}
        </Sheet>
        <img className="bp-finish" alt="" src={media('images/residence.jpg')} />
        <Sheet className="bp-overlay">
          <g className="bp-evening" fill="#071729" opacity="0">
            <rect width="1672" height="941" opacity=".32" />
            <rect width="1672" height="941" clipPath="url(#bp-glazing)" opacity=".72" />
            <rect width="1672" height="941" clipPath="url(#bp-ripple)" opacity=".48" />
          </g>
          <g className="bp-glints"></g>
          <g className="bp-construction" strokeWidth="1.5" fill="none" stroke="#cfedff" opacity=".8"></g>
          <g className="bp-lights"></g>
          <g className="bp-vents"></g>
          <g className="bp-water"></g>
          <g className="bp-circuits"></g>
          <g id="guides" fill="none" stroke="#ffe0ad" strokeWidth="1.25">
            <path />
            <path />
          </g>
          <g id="skyline"></g>
        </Sheet>
        <div className="bp-edges">
          <div className="bp-top" />
          <div className="bp-base" />
          <div className="bp-left" />
        </div>
      </div>
    </div>
  );
});
