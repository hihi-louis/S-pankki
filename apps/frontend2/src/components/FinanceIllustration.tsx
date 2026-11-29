/**
 * Flat illustration for the welcome screen: a person sitting by a big phone that shows a small version of the app
 * (the safe-to-spend card and the three baskets), with a floating bank card, a € card, a plant and hanging lamps.
 * Colours come from the app's own tokens so it matches the rest of the screens. Decorative only.
 */
const SPARKLE = "M0 -9 L2.4 -2.4 L9 0 L2.4 2.4 L0 9 L-2.4 2.4 L-9 0 L-2.4 -2.4Z";

export function FinanceIllustration() {
  return (
    <svg className="finance-art" viewBox="0 0 320 300" role="img" aria-label="" aria-hidden="true" focusable="false">
      <defs>
        <linearGradient id="fa-hero" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#004628" />
          <stop offset="1" stopColor="#007841" />
        </linearGradient>
        <linearGradient id="fa-blob" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0" stopColor="#eef8f1" />
          <stop offset="1" stopColor="#dcf1e3" />
        </linearGradient>
        <filter id="fa-shadow" x="-20%" y="-20%" width="140%" height="150%">
          <feDropShadow dx="0" dy="3" stdDeviation="4" floodColor="#004628" floodOpacity=".16" />
        </filter>
      </defs>

      {/* soft shape behind everything */}
      <path d="M30 168C20 104 80 44 164 46c84 2 134 58 126 128-6 60-58 104-130 102C84 274 40 232 30 168Z" fill="url(#fa-blob)" />

      {/* hanging lamps */}
      <g className="fa-float fa-d2">
        <line x1="250" y1="0" x2="250" y2="30" stroke="#b9c6be" strokeWidth="1.6" />
        <path d="M238 46a12 12 0 0 1 24 0Z" fill="#e3e9e5" />
        <ellipse cx="250" cy="47" rx="6" ry="2.6" fill="#f9c85c" />
      </g>
      <g className="fa-float fa-d3">
        <line x1="284" y1="0" x2="284" y2="16" stroke="#b9c6be" strokeWidth="1.6" />
        <path d="M274 32a10 10 0 0 1 20 0Z" fill="#e3e9e5" />
        <ellipse cx="284" cy="33" rx="5" ry="2.2" fill="#f9c85c" />
      </g>

      {/* floating € card, top left */}
      <g className="fa-float fa-d1" filter="url(#fa-shadow)">
        <rect x="20" y="66" width="46" height="46" rx="10" fill="#fff" />
        <circle cx="43" cy="89" r="14" fill="#e8f6ec" />
        <text x="43" y="96" textAnchor="middle" fontSize="20" fontWeight="800" fill="#007841">€</text>
      </g>

      {/* floating bank card, right */}
      <g className="fa-float fa-d3" filter="url(#fa-shadow)">
        <rect x="236" y="98" width="68" height="42" rx="8" fill="#f4f7f5" />
        <rect x="236" y="108" width="68" height="8" fill="#dfe6e2" />
        <rect x="244" y="124" width="14" height="10" rx="2.5" fill="#f9c85c" />
        <rect x="272" y="128" width="24" height="4" rx="2" fill="#c9d3ce" />
      </g>

      {/* plant */}
      <g>
        <ellipse cx="262" cy="262" rx="28" ry="5" fill="#004628" opacity=".12" />
        <path d="M262 232c-14-4-24-18-20-38 12 4 20 18 20 38Z" fill="#007841" />
        <path d="M262 232c10-6 20-20 16-40-12 6-18 22-16 40Z" fill="#00a862" />
        <path d="M262 236c-2-16-10-34-22-42 2 18 10 34 22 42Z" fill="#004628" />
        <path d="M262 236c6-16 18-30 32-34-4 18-14 30-32 34Z" fill="#007841" />
        <path d="M248 232h28l-4 28h-20Z" fill="#00a862" />
        <rect x="246" y="228" width="32" height="7" rx="3" fill="#007841" />
      </g>

      {/* chair */}
      <g>
        <rect x="26" y="148" width="9" height="62" rx="4.5" fill="#cdd8d2" />
        <rect x="26" y="204" width="62" height="9" rx="4.5" fill="#cdd8d2" />
        <rect x="32" y="212" width="6" height="42" rx="3" fill="#b9c6be" />
        <rect x="78" y="212" width="6" height="42" rx="3" fill="#b9c6be" />
      </g>
      <ellipse cx="84" cy="260" rx="46" ry="6" fill="#004628" opacity=".12" />

      {/* the person, sitting and looking at the phone */}
      <g>
        {/* legs */}
        <path d="M62 202h56a10 10 0 0 1 10 10v0a10 10 0 0 1-10 10H62Z" fill="#1f2a44" />
        <rect x="112" y="212" width="16" height="42" rx="7" fill="#1f2a44" />
        <path d="M108 254h30a6 6 0 0 1 6 6v2h-36Z" fill="#0e1830" />
        <rect x="68" y="208" width="14" height="46" rx="6" fill="#1f2a44" />
        <path d="M62 254h30a6 6 0 0 1 6 6v2H56v-2a6 6 0 0 1 6-6Z" fill="#0e1830" />
        {/* torso */}
        <path d="M54 152c0-10 8-16 18-16s18 6 18 16l4 54H50Z" fill="#007841" />
        <rect x="50" y="184" width="44" height="9" fill="#91fa9b" />
        {/* arm holding something up to the phone */}
        <path d="M84 156 L108 170" stroke="#007841" strokeWidth="13" strokeLinecap="round" />
        <circle cx="111" cy="172" r="6.5" fill="#f2c6a0" />
        <rect x="106" y="166" width="12" height="8" rx="2" fill="#fff" stroke="#004628" strokeWidth="1.5" />
        {/* head and ponytail */}
        <rect x="66" y="124" width="11" height="14" rx="5" fill="#e5b088" />
        <circle cx="72" cy="114" r="17" fill="#f2c6a0" />
        <path d="M54 112c-2-20 22-28 36-14 4 4 2 10 0 13-8-8-22-10-36 1Z" fill="#3b2a24" />
        <path d="M56 104c-12 4-14 20-6 28 2-10 6-16 10-20Z" fill="#3b2a24" />
        <circle cx="79" cy="116" r="1.8" fill="#3b2a24" />
        <path d="M75 123c3 3 8 3 11 0" fill="none" stroke="#a5522f" strokeWidth="2" strokeLinecap="round" />
      </g>

      {/* the phone, showing a small version of the app */}
      <g filter="url(#fa-shadow)">
        <rect x="124" y="26" width="116" height="226" rx="22" fill="#fff" stroke="#1f2a44" strokeWidth="4" />
      </g>
      <rect x="164" y="32" width="36" height="7" rx="3.5" fill="#1f2a44" />
      {/* header: Sipi and the avatar */}
      <text x="136" y="62" fontSize="12" fontWeight="800" fill="#004628">Sipi</text>
      <circle cx="222" cy="58" r="9" fill="#004628" />
      <text x="222" y="61.2" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">20</text>
      {/* hero card */}
      <rect x="134" y="74" width="96" height="58" rx="11" fill="url(#fa-hero)" />
      <text x="143" y="90" fontSize="6.2" fontWeight="700" letterSpacing=".6" fill="#bfe7cb">THIS WEEK</text>
      <text x="143" y="104" fontSize="9" fontWeight="800" fill="#fff">You can safely</text>
      <text x="143" y="115" fontSize="9" fontWeight="800" fill="#fff">spend €2,659</text>
      <circle cx="214" cy="116" r="9" fill="#fff" opacity=".1" />
      {/* carousel dots */}
      <rect x="162" y="140" width="14" height="4" rx="2" fill="#004628" />
      <circle cx="183" cy="142" r="2" fill="#c9d3ce" />
      <circle cx="191" cy="142" r="2" fill="#c9d3ce" />
      <circle cx="199" cy="142" r="2" fill="#c9d3ce" />
      {/* spending card with the donut */}
      <rect x="134" y="152" width="96" height="62" rx="10" fill="#fff" stroke="#e6e6e6" strokeWidth="1.5" />
      <text x="142" y="166" fontSize="6.4" fontWeight="600" fill="#666">Monthly spending</text>
      <g transform="translate(160 192) rotate(-90)">
        <circle r="13" fill="none" stroke="#e6e6e6" strokeWidth="8" />
        <circle r="13" fill="none" stroke="#007841" strokeWidth="8" strokeDasharray="50 82" />
        <circle r="13" fill="none" stroke="#cf8300" strokeWidth="8" strokeDasharray="9 82" strokeDashoffset="-51" />
        <circle r="13" fill="none" stroke="#00a1c5" strokeWidth="8" strokeDasharray="23 82" strokeDashoffset="-61" />
      </g>
      <circle cx="186" cy="177" r="2.6" fill="#007841" />
      <rect x="192" y="175" width="30" height="4" rx="2" fill="#c9d3ce" />
      <circle cx="186" cy="190" r="2.6" fill="#cf8300" />
      <rect x="192" y="188" width="24" height="4" rx="2" fill="#c9d3ce" />
      <circle cx="186" cy="203" r="2.6" fill="#00a1c5" />
      <rect x="192" y="201" width="28" height="4" rx="2" fill="#c9d3ce" />
      {/* Ask Sipi button */}
      <rect x="152" y="226" width="60" height="20" rx="10" fill="#004628" />
      <text x="182" y="239.2" textAnchor="middle" fontSize="8" fontWeight="700" fill="#fff">✦ Ask Sipi</text>

      {/* sparkles */}
      <path className="fa-twinkle fa-d1" transform="translate(104 20) scale(.9)" d={SPARKLE} fill="#00a1c5" />
      <path className="fa-twinkle fa-d2" transform="translate(18 40) scale(.6)" d={SPARKLE} fill="#007841" />
      <path className="fa-twinkle fa-d3" transform="translate(302 170) scale(.8)" d={SPARKLE} fill="#cf8300" />
      <path className="fa-twinkle fa-d2" transform="translate(14 196) scale(.7)" d={SPARKLE} fill="#00a1c5" />
      <path className="fa-twinkle fa-d1" transform="translate(206 12) scale(.55)" d={SPARKLE} fill="#007841" />
      <path className="fa-twinkle fa-d3" transform="translate(308 70) scale(.5)" d={SPARKLE} fill="#00a1c5" />
    </svg>
  );
}
