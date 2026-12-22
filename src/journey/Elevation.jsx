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
          <image id="bp-paper" href={media('images/draft.jpg')} width="1672" height="941" />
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
            <path d="M602 492L1103 235V402L602 570ZM750 589L1261 490L1326 517L1487 529V735L750 719Z" />
          </clipPath>
          <clipPath id="bp-bottom">
            <path d="M0 844L337 730L440 728L440 720L558 718L560 710L613 708L613 686L643 687L660 682L704 682L704 605L558 604L1119 454L1270 464L1672 440V941H0Z" />
          </clipPath>
          <clipPath id="bp-stone">
            <path
              clipRule="evenodd"
              d="M559 472L1119 112L1476 161L1672 52V150L1563 181V475L1119 454L559 605ZM560 491L1103 174V402L560 582Z"
            />
          </clipPath>
          <clipPath id="bp-wood">
            <path d="M559 491L1104 174V403L559 582Z" />
          </clipPath>
          <clipPath id="bp-ripple">
            <path d="M0 842L333 730L459 728L1672 822V941H0Z" />
          </clipPath>
          <pattern id="bp-grid" width="33" height="33" patternUnits="userSpaceOnUse">
            <path d="M33 0H0V33" fill="none" stroke="#bfdfff" strokeOpacity=".14" strokeWidth="1.4" />
          </pattern>
          <clipPath id="bp-rise">
            <path />
          </clipPath>
          <clipPath id="bp-frame">
            <path />
          </clipPath>
          <clipPath id="bp-fins">
            <path />
          </clipPath>
          <clipPath id="bp-coast">
            <path />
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
          <use clipPath="url(#bp-coast)" href="#bp-built" />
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
