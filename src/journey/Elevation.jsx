import { memo } from 'react';
import { media } from '../services/media.js';

// All masks, paths and images share the same 1672 × 941 coordinates.
// The animation owns the children it adds to the initially empty SVG groups.
export const Elevation = memo(function Elevation() {
  return (
    <div id="artboard" aria-hidden="true">
      <svg
        id="elevation"
        viewBox="0 0 1672 941"
        preserveAspectRatio="none"
        xmlns="http://www.w3.org/2000/svg"
      >
        <defs>
          <image id="bp-paper" href={media('images/draft.svg')} width="1672" height="941" />
          <image id="bp-built" href={media('images/residence.jpg')} width="1672" height="941" />
          <radialGradient id="bp-flare">
            <stop stopColor="#fffadf" />
            <stop offset=".13" stopColor="#ffdc98" stopOpacity=".85" />
            <stop offset=".38" stopColor="#ff9d46" stopOpacity=".32" />
            <stop offset="1" stopColor="#fb8b1e" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="bp-led" x1="0" x2="0" y1="0" y2="1">
            <stop stopColor="#ffdb9c" stopOpacity=".53" />
            <stop offset="1" stopColor="#ff9831" stopOpacity="0" />
          </linearGradient>
          <clipPath id="bp-window">
            <path d="M1063 263L1168 217L1449 293V484L1130 439L1063 453Z" />
            <path d="M1062 513L1170 500L1449 533V728L1171 740L1062 735Z" />
            <path d="M202 484L530 503L440 548L414 555V712L202 754Z" />
          </clipPath>
          <clipPath id="bp-bottom">
            <path d="M0 465L28 465L554 500L499 530V720L620 743L901 738L1004 737H1057L1171 740L1449 728L1672 745V941H0Z" />
            <path d="M1057 513L1170 500L1449 533L1543 525V736L1449 728L1171 740L1057 737Z" />
          </clipPath>
          <clipPath id="bp-stone">
            <path d="M730 282L1004 97L1571 279V304L1484 282L1449 293L1168 217L1057 264L1004 257L860 326L730 314Z" />
            <path d="M860 326L1004 257L1063 263V736L1004 737L836 726L754 718V585L820 539L913 524L954 444L934 371Z" />
            <path d="M948 477L1130 439L1577 502V526L1543 525L1449 533L1170 500L1057 513L1004 508L948 509Z" />
            <path d="M39 396L554 443V500L28 465Z" />
          </clipPath>
          <clipPath id="bp-wood">
            <path d="M1063 263L1168 217L1449 293L1484 282L1559 302V499L1130 439L1063 453Z" />
          </clipPath>
          <clipPath id="bp-ripple">
            <path d="M260 805L899 775L1282 826L1447 810V798L1188 771L1515 752L1672 759V941H525Z" />
          </clipPath>
          <pattern id="bp-grid" width="33" height="33" patternUnits="userSpaceOnUse">
            <path d="M33 0H0V33" fill="none" stroke="#bfdfff" strokeOpacity=".14" strokeWidth="1.4" />
          </pattern>
          <clipPath id="bp-rise">
            <rect width="1672" height="941" />
          </clipPath>
          <clipPath id="bp-frame">
            <rect width="1672" height="941" />
          </clipPath>
          <clipPath id="bp-fins">
            <rect x="1063" height="941" />
          </clipPath>
          <clipPath id="bp-garden">
            <rect height="941" />
          </clipPath>
        </defs>
        <rect width="1672" height="941" fill="#152b40" />
        <rect width="1672" height="941" fill="url(#bp-grid)" />
        <use href="#bp-paper" className="bp-plan" />
        <g className="bp-surfaces">
          <g clipPath="url(#bp-bottom)">
            <use clipPath="url(#bp-rise)" href="#bp-built" />
          </g>
          <g clipPath="url(#bp-stone)">
            <use clipPath="url(#bp-frame)" href="#bp-built" />
          </g>
          <g clipPath="url(#bp-wood)">
            <use clipPath="url(#bp-fins)" href="#bp-built" />
          </g>
          <use clipPath="url(#bp-garden)" href="#bp-built" />
        </g>
        <use className="bp-finish" href="#bp-built" opacity="0" />
        <g className="bp-evening" fill="#071729" opacity="0">
          <rect width="1672" height="941" opacity=".32" />
          <rect width="1672" height="941" clipPath="url(#bp-window)" opacity=".72" />
          <rect width="1672" height="941" clipPath="url(#bp-ripple)" opacity=".48" />
        </g>
        <g className="bp-glints"></g>
        <g className="bp-construction" strokeWidth="1.5" fill="none" stroke="#cfedff" opacity=".8"></g>
        <g className="bp-electric">
          <use href="#bp-built" opacity=".69" clipPath="url(#bp-window)" />
          <g className="bp-lights"></g>
        </g>
        <g className="bp-vents"></g>
        <g className="bp-water">
          <use href="#bp-built" opacity=".72" clipPath="url(#bp-ripple)" />
        </g>
        <g className="bp-circuits"></g>
        <g id="guides" fill="none" stroke="#ffe0ad" strokeWidth="1.25">
          <path />
          <path />
        </g>
        <g id="skyline"></g>
      </svg>
    </div>
  );
});
