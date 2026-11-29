/**
 * Flat illustration for the welcome screen: a person, a phone showing the safe-to-spend donut, a card, coins and sparkles.
 * Colours come from the app's own tokens so it matches the rest of the screens. Decorative only.
 */
const SPARKLE = "M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z";

export function FinanceIllustration() {
  return (
    <svg className="finance-art" viewBox="-6 0 340 300" role="img" aria-label="" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fa-card" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#00a862" />
          <stop offset="1" stopColor="#004628" />
        </linearGradient>
        <linearGradient id="fa-blob" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#e8f6ec" />
          <stop offset="1" stopColor="#d6f0de" />
        </linearGradient>
      </defs>

      {/* soft background shape */}
      <path d="M34 170C22 104 84 40 168 46c82 6 130 62 122 132-6 62-58 104-130 102C88 278 46 238 34 170Z" fill="url(#fa-blob)" />

      {/* floating bar-chart card */}
      <g className="fa-float fa-d1">
        <rect x="40" y="70" width="70" height="54" rx="11" fill="#fff" />
        <rect x="52" y="98" width="9" height="16" rx="3" fill="#91fa9b" />
        <rect x="67" y="90" width="9" height="24" rx="3" fill="#00a862" />
        <rect x="82" y="80" width="9" height="34" rx="3" fill="#007841" />
        <path d="M52 92l15-9 13 6 17-14" fill="none" stroke="#cf8300" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" />
      </g>

      {/* coin stack */}
      <g>
        <ellipse cx="82" cy="262" rx="28" ry="8" fill="#b97400" />
        <rect x="54" y="250" width="56" height="12" fill="#cf8300" />
        <ellipse cx="82" cy="250" rx="28" ry="8" fill="#f6b73c" />
        <rect x="54" y="238" width="56" height="12" fill="#cf8300" />
        <ellipse cx="82" cy="238" rx="28" ry="8" fill="#f9c85c" />
        <text x="82" y="241.5" textAnchor="middle" fontSize="11" fontWeight="700" fill="#885600">€</text>
      </g>

      {/* the person */}
      <g>
        <rect x="95" y="196" width="14" height="52" rx="6" fill="#1f2a44" />
        <rect x="113" y="196" width="14" height="52" rx="6" fill="#1f2a44" />
        <ellipse cx="102" cy="250" rx="13" ry="5" fill="#0e1830" />
        <ellipse cx="121" cy="250" rx="13" ry="5" fill="#0e1830" />
        {/* arm hanging */}
        <rect x="80" y="140" width="13" height="46" rx="6.5" fill="#007841" />
        {/* torso */}
        <rect x="88" y="130" width="46" height="74" rx="16" fill="#007841" />
        <rect x="88" y="168" width="46" height="9" fill="#91fa9b" />
        {/* arm pointing at the phone */}
        <path d="M126 146 L156 126" stroke="#007841" strokeWidth="13" strokeLinecap="round" />
        <circle cx="158" cy="124" r="7" fill="#f2c6a0" />
        {/* neck and head */}
        <rect x="104" y="116" width="12" height="16" rx="5" fill="#e5b088" />
        <circle cx="110" cy="104" r="19" fill="#f2c6a0" />
        <path d="M91 104c-2-20 20-30 36-20 6 4 5 12 2 16-8-10-22-12-38 4Z" fill="#3b2a24" />
        <circle cx="116" cy="106" r="1.8" fill="#3b2a24" />
        <path d="M112 113c3 3 8 3 11 0" fill="none" stroke="#a5522f" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* the phone */}
      <g>
        <rect x="160" y="52" width="106" height="200" rx="18" fill="#fff" stroke="#004628" strokeWidth="4" />
        <rect x="199" y="58" width="28" height="6" rx="3" fill="#004628" />
        <text x="213" y="88" textAnchor="middle" fontSize="9" fontWeight="600" fill="#666">Safe to spend</text>
        <text x="213" y="108" textAnchor="middle" fontSize="18" fontWeight="800" fill="#004628">€2,659</text>
        <g transform="translate(213 154) rotate(-90)">
          <circle r="24" fill="none" stroke="#e6e6e6" strokeWidth="11" />
          <circle r="24" fill="none" stroke="#007841" strokeWidth="11" strokeDasharray="92 151" />
          <circle r="24" fill="none" stroke="#cf8300" strokeWidth="11" strokeDasharray="17 151" strokeDashoffset="-93" />
          <circle r="24" fill="none" stroke="#00a1c5" strokeWidth="11" strokeDasharray="41 151" strokeDashoffset="-111" />
        </g>
        <rect x="178" y="196" width="70" height="8" rx="4" fill="#e6e6e6" />
        <rect x="178" y="196" width="46" height="8" rx="4" fill="#007841" />
        <rect x="186" y="214" width="54" height="22" rx="11" fill="#91fa9b" />
        <text x="213" y="229" textAnchor="middle" fontSize="9" fontWeight="700" fill="#004628">Ask Sipi</text>
      </g>

      {/* bank card in front */}
      <g transform="rotate(10 277 249)">
        <rect x="238" y="224" width="78" height="50" rx="9" fill="url(#fa-card)" />
        <rect x="238" y="235" width="78" height="9" fill="#003018" opacity=".55" />
        <rect x="247" y="252" width="15" height="11" rx="3" fill="#f9c85c" />
        <rect x="291" y="259" width="17" height="5" rx="2.5" fill="#91fa9b" />
      </g>

      {/* floating coins */}
      <g className="fa-float fa-d2">
        <circle cx="276" cy="82" r="14" fill="#f6b73c" stroke="#b97400" strokeWidth="2" />
        <text x="276" y="87" textAnchor="middle" fontSize="14" fontWeight="800" fill="#885600">€</text>
      </g>
      <g className="fa-float fa-d3">
        <circle cx="128" cy="62" r="9" fill="#f9c85c" stroke="#b97400" strokeWidth="1.6" />
        <text x="128" y="66" textAnchor="middle" fontSize="10" fontWeight="800" fill="#885600">€</text>
      </g>

      {/* sparkles */}
      <path className="fa-twinkle fa-d1" transform="translate(150 28) scale(.9)" d={SPARKLE} fill="#00a1c5" />
      <path className="fa-twinkle fa-d2" transform="translate(40 40) scale(.6)" d={SPARKLE} fill="#007841" />
      <path className="fa-twinkle fa-d3" transform="translate(292 130) scale(.8)" d={SPARKLE} fill="#cf8300" />
      <path className="fa-twinkle fa-d2" transform="translate(22 196) scale(.7)" d={SPARKLE} fill="#00a1c5" />
      <path className="fa-twinkle fa-d1" transform="translate(300 220) scale(.5)" d={SPARKLE} fill="#007841" />
    </svg>
  );
}
