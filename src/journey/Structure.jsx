// The perspective is registered to the two wings in residence.jpg. Each
// storey has its own near and far columns so the openings stay transparent.
function Pier({ x, top, base, left = 16, right = 23 }) {
  const h = base - top;
  // Filled strips and tie holes keep the moving cut free of dashed strokes.
  let ties = '';
  for (let y = 25; y < h - 10; y += 50) {
    ties += `M${right * 0.3 - 1} ${y}h2v2h-2ZM${right * 0.7 - 1} ${y}h2v2h-2Z`;
  }
  return (
    <g transform={`translate(${x} ${top})`} stroke="none">
      <path d={`M0 0h-${left}V${h - 3}l${left} 3Z`} fill="url(#rc-shadow)" />
      <path d={`M0 0h${right}V${h - 2}l-${right} 2Z`} fill="url(#rc-face)" />
      <path d={`M0 0h${right}V${h - 2}l-${right} 2Z`} fill="url(#rc-grain)" />
      <path
        fill="#dcecf6"
        d={`M${-left - 0.7} 0h1.4v${h - 3}h-1.4ZM${right - 0.7} 0h1.4v${h - 2}h-1.4ZM-.85 0h1.7v${h}h-1.7Z`}
      />
      <path d={ties} fill="#254058" opacity=".62" />
    </g>
  );
}

function Footing({ x, y, size = 1 }) {
  return (
    <g transform={`translate(${x} ${y}) scale(${size})`}>
      <path fill="url(#rc-shadow)" d="M-60 0L-10 -8L62 -3V21L-10 30L-60 24Z" />
      <path fill="url(#rc-face)" d="M-10 6L62 -3V21L-10 30Z" />
      <path fill="#8ca8ba" d="M-60 0L-6 -9L62 -3L-10 6Z" />
      <path fill="url(#rc-face)" d="M-22 0V-45H23V0L-4 3Z" />
      <path fill="#526f86" d="M-22 0V-45H-4V3Z" />
      <path d="M-15 -44V-69M-6 -44V-70M4 -44V-70M14 -44V-70M-18 -53H18M-18 -62H18" />
    </g>
  );
}

function Slab({ shade, face, joints }) {
  return (
    <>
      <path d={shade} fill="url(#rc-shadow)" />
      <path d={face} fill="url(#rc-edge)" />
      <path d={shade + face} stroke="none" fill="url(#rc-grain)" />
      <path d={joints} stroke="#243f55" strokeWidth="1.1" opacity=".62" />
    </>
  );
}

function SiteLines() {
  return (
    <g strokeWidth="1">
      <path
        strokeDasharray="16 5 2 5" opacity=".43"
        d="M0 737H1672M215 790H1446M436 443H919M584 500H1672M640 314H918M800 97H1672M957 257H1665M1041 439H1672M1540 279H1672M246 516H1644M604 718H1659M558 825H1650M202 363V839M554 384V905M730 218V912M1004 17V922M1057 251V853M1130 379V832M1171 153V863M1446 209V921M1571 84V916M899 741V927M1282 788V926"
      />
      <path
        opacity=".42"
        d="M437 480L1067 55M622 384L1036 114M918 69L1672 311M842 503L1189 425M1043 423L1672 515M890 521L1206 458M469 420L660 452M126 805L1458 736M726 741L1597 849M991 479L1672 551M1387 667L1621 618M0 779L965 684L1672 715M0 710L1672 681M0 898L1171 701L1672 753M620 693L1669 838M0 676L1398 941"
      />
      <path
        opacity=".83"
        d="M1571 279H1652M1576 502H1652M1542 737H1652M1626 266V757M1619 285L1633 273M1619 508L1633 496M1619 743L1633 731M1446 795V914M899 763V921M329 854V917M1282 808V924M307 882H1471M315 911H1466M554 862V900M1571 754V872"
      />
      <g fill="#e1eff8" stroke="none" fontFamily="Arial, Helvetica, sans-serif" fontSize="12" letterSpacing=".7">
        <text transform="translate(1618 389) rotate(-90)" textAnchor="middle">3.400</text>
        <text transform="translate(1618 617) rotate(-90)" textAnchor="middle">3.400</text>
        <text x="1606" y="273">+6.80</text>
        <text x="1609" y="496">+3.40</text>
        <text x="1606" y="731">±0.00</text>
      </g>
    </g>
  );
}

function Foundations() {
  return (
    <>
      <g clipPath="url(#build-footings)">
        <path fill="#2b485f" d="M36 749L510 701L541 716L75 771ZM734 710L1068 680L1548 713L1168 750Z" />
        <path fill="url(#rc-shadow)" d="M756 718L1004 737L1171 740L1543 725V751L1171 772L1004 769L756 741Z" />
        <Footing x={62} y={773} />
        <Footing x={201} y={766} />
        <Footing x={478} y={746} size={0.85} />
        <Footing x={767} y={746} size={0.76} />
        <Footing x={881} y={755} size={0.87} />
        <Footing x={1016} y={769} size={1.09} />
        <Footing x={1171} y={771} />
        <Footing x={1449} y={751} size={0.81} />
        <Footing x={1531} y={747} size={0.69} />
      </g>
      <g clipPath="url(#build-base)">
        <path fill="url(#rc-shadow)" d="M0 747L499 709L539 722V741L0 783ZM729 716L1004 738L1171 741L1563 723V740L1171 764L1004 761L729 734Z" />
        <path fill="url(#rc-edge)" d="M1004 738L1171 741L1563 723V740L1171 764L1004 761Z" />
        <path fill="url(#rc-ground)" d="M0 719L321 684L539 722L0 761ZM729 716L1050 682L1563 723L1171 741L1004 738Z" />
        <path stroke="#496476" d="M25 738L420 703M171 703L335 736M807 708L1150 740M888 699L1330 732M970 690L1464 727M903 730L1237 697M1088 739L1434 713" />
      </g>
    </>
  );
}

function Pavilion() {
  return (
    <>
      <g clipPath="url(#build-groundRear)" opacity=".69">
        <Pier x={321} top={516} base={707} left={13} right={15} />
        <Pier x={424} top={513} base={715} left={12} right={15} />
      </g>
      <g clipPath="url(#build-pavilion)">
        <path fill="#233e56" d="M28 465L554 500L414 555L315 550Z" />
        <path fill="#456279" d="M28 465L315 550L414 555V570L315 567L28 490ZM47 466L93 469L336 546L306 545ZM429 492L464 494L391 551H363Z" />
      </g>
      <g clipPath="url(#build-ground)">
        <Pier x={63} top={470} base={756} />
        <Pier x={201} top={481} base={746} />
        <Pier x={478} top={500} base={722} right={18} />
      </g>
      <g clipPath="url(#build-pavilion)">
        <path fill="url(#rc-shadow)" d="M28 465L554 500V525L28 494Z" />
        <Slab
          shade="M28 465L39 396L48 397L44 466Z"
          face="M39 396L554 443V500L28 465Z"
          joints="M30 460L554 496M190 410V475M385 428V489M36 483L554 517"
        />
      </g>
    </>
  );
}

function GroundStorey() {
  return (
    <>
      <g clipPath="url(#build-groundRear)" opacity=".64">
        <Pier x={946} top={516} base={695} right={15} />
        <Pier x={1106} top={526} base={691} left={10} right={16} />
        <Pier x={1284} top={514} base={705} left={13} right={18} />
        <Pier x={1382} top={516} base={713} left={13} right={15} />
      </g>
      <g clipPath="url(#build-beams)">
        <path fill="#213e54" d="M730 510L1004 448L1556 521L1161 574Z" />
        <path fill="#335168" d="M730 510L1161 556L1556 519V536L1161 578L730 533Z" />
      </g>
      <g clipPath="url(#build-ground)">
        <Pier x={767} top={484} base={718} right={19} />
        <Pier x={881} top={462} base={728} />
        <Pier x={1531} top={522} base={725} left={17} right={16} />
        <Pier x={1449} top={513} base={729} right={19} />
        <Pier x={1171} top={486} base={740} left={19} right={24} />
        <Pier x={1004} top={460} base={738} left={21} right={40} />
      </g>
      <g clipPath="url(#build-beams)">
        <path fill="url(#rc-shadow)" d="M730 492L1004 426V482L730 536ZM1004 450L1548 511V548L1004 493Z" />
        <path fill="#57768d" d="M859 494L881 498L1284 544L1268 548ZM1171 511L1195 514L1096 561L1074 558Z" />
        <path fill="#4a667c" d="M1056 489L1171 474L1547 516V547L1171 510L1056 528Z" />
        <path strokeWidth=".95" d="M750 529L1004 476L1056 485M1057 520L1171 503L1546 541M1171 474V510" />
      </g>
      <g clipPath="url(#build-balcony)">
        <Slab
          shade="M730 491L1004 424V458L730 515Z"
          face="M1004 424L1542 500V525L1004 458Z"
          joints="M730 511L1004 454L1541 521M791 476V502M880 455V484"
        />
        <path fill="#223f56" d="M948 509L1129 473L1577 526L1542 526L1449 533L1170 500L1061 513L1004 508Z" />
        <path strokeWidth=".9" opacity=".8" d="M988 509L1137 481L1532 526M1026 511L1154 490L1480 530M1129 473L1170 500M1058 487L1102 508M1253 488L1271 513M1370 501L1364 522M1461 512L1448 533" />
        <Slab
          shade="M948 477L1130 439V473L948 509Z"
          face="M1130 439L1577 502V526L1129 473Z"
          joints="M948 505L1129 469L1577 522M1282 461V491M1400 477V505M1501 491V516M1034 459V491"
        />
      </g>
    </>
  );
}

function UpperStorey() {
  return (
    <>
      <g clipPath="url(#build-upperRear)" opacity=".64">
        <Pier x={946} top={306} base={490} right={15} />
        <Pier x={1106} top={340} base={511} left={10} right={16} />
        <Pier x={1284} top={304} base={506} left={13} right={18} />
        <Pier x={1382} top={282} base={499} left={13} right={15} />
      </g>
      <g clipPath="url(#build-roofBeams)">
        <path fill="#223e55" d="M730 314L1004 135L1571 304L1160 391Z" />
        <path fill="#375771" d="M730 314L1160 384L1571 304V325L1160 413L730 335Z" />
        <path fill="#526f86" d="M752 306L777 288L1201 366L1160 384ZM894 213L912 200L1409 313L1370 323ZM1171 176L1201 183L933 346L910 341ZM1449 250L1477 262L1182 383L1160 380Z" />
        <path fill="#355269" d="M894 213L1370 323L1409 313V333L1370 347L894 241ZM910 341L1171 176V212L910 365Z" />
      </g>
      <g clipPath="url(#build-upper)">
        <Pier x={767} top={301} base={491} right={19} />
        <Pier x={881} top={223} base={467} />
        <Pier x={1531} top={294} base={508} left={17} right={16} />
        <Pier x={1449} top={279} base={499} right={19} />
        <Pier x={1171} top={201} base={472} left={19} right={24} />
        <Pier x={1004} top={150} base={448} left={21} right={40} />
      </g>
      <g clipPath="url(#build-roofBeams)">
        <path fill="url(#rc-shadow)" d="M754 275L1004 121V190L754 338ZM1004 126L1546 289V331L1004 190Z" />
        <path fill="#4c6982" d="M1035 237L1168 187L1472 273V314L1168 237L1035 292Z" />
        <path strokeWidth="1" opacity=".83" d="M754 330L1004 183L1546 325M1035 285L1168 231L1472 307M1168 187V237" />
      </g>
      <g clipPath="url(#build-roof)">
        <path fill="#314e65" d="M730 314L1004 135L1571 304L1482 282L1448 293L1168 217L1060 263L1004 257L860 326Z" />
        <path d="M902 206L1021 254M828 251L926 292M1153 179L1088 250M1271 214L1227 233M1384 248L1358 269M1034 143L769 316M1073 155L809 321M1113 167L922 295M1145 178L1030 258M1193 193L1143 228M1208 197L1167 217L1449 292" opacity=".66" strokeWidth="1" />
        <Slab
          shade="M730 282L1004 97V135L730 314Z"
          face="M1004 97L1571 279V304L1004 135Z"
          joints="M730 310L1004 131L1571 301M841 207V242M1167 149V183M1369 214V244M1477 249V276"
        />
      </g>
    </>
  );
}

export function Structure() {
  return (
    <g fill="none" stroke="#d3e6f4" strokeWidth="1.45" strokeLinejoin="round" strokeLinecap="round">
      <defs>
        <linearGradient id="rc-face" x2="0" y2="1">
          <stop stopColor="#3f5b73" />
          <stop offset=".32" stopColor="#9eb6c5" />
          <stop offset=".94" stopColor="#d0dce1" />
          <stop offset="1" stopColor="#829aaa" />
        </linearGradient>
        <linearGradient id="rc-shadow" x2="0" y2="1">
          <stop stopColor="#263f55" />
          <stop offset="1" stopColor="#65849a" />
        </linearGradient>
        <linearGradient id="rc-edge" x2="1" y2=".2">
          <stop stopColor="#e0e8e9" />
          <stop offset="1" stopColor="#8ca7ba" />
        </linearGradient>
        <linearGradient id="rc-ground" x2="0" y2="1">
          <stop stopColor="#2b485b" />
          <stop offset="1" stopColor="#a5baca" />
        </linearGradient>
        <pattern id="rc-grain" width="31" height="27" patternUnits="userSpaceOnUse">
          <path stroke="#17334b" opacity=".38" strokeWidth="1.3" d="M3 9h1M19 3h.4M22 18h1M14 23l1 -1M7 16h.8M30 9h.3" />
          <path stroke="#eff9ff" opacity=".7" d="M7 3h.5M14 10h1M2 25h.3M29 22h1" />
        </pattern>
      </defs>
      <SiteLines />
      <Foundations />
      <Pavilion />
      <UpperStorey />
      <GroundStorey />
    </g>
  );
}
