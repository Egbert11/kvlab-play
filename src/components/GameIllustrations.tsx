import type { GameIllustrationId } from '../data/games';

export function DinoTruckIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="恐龙与工程车插画"
    >
      <defs>
        <linearGradient id="dinoSceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fef3c7" />
          <stop offset="65%" stopColor="#ffedd5" />
          <stop offset="100%" stopColor="#dcfce7" />
        </linearGradient>
        <linearGradient id="truckBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fde047" />
          <stop offset="100%" stopColor="#f59e0b" />
        </linearGradient>
        <linearGradient id="dinoGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
      </defs>

      {/* Rounded illustration canvas */}
      <rect width="360" height="210" rx="26" fill="url(#dinoSceneSky)" />

      {/* Fluffy background clouds */}
      <g fill="#ffffff" opacity="0.85">
        <circle cx="58" cy="44" r="14" />
        <circle cx="76" cy="40" r="18" />
        <circle cx="94" cy="45" r="13" />
        <circle cx="268" cy="36" r="11" />
        <circle cx="283" cy="33" r="14" />
        <circle cx="297" cy="37" r="10" />
      </g>

      {/* Rolling grass ground */}
      <path d="M 0 162 Q 95 144 190 160 T 360 154 L 360 210 L 0 210 Z" fill="#86efac" />
      <path d="M 0 176 Q 130 164 250 176 T 360 170 L 360 210 L 0 210 Z" fill="#4ade80" />

      {/* Floating match-3 mini tiles */}
      <g transform="translate(154 22) rotate(-8)">
        <rect width="38" height="38" rx="10" fill="#ffffff" stroke="#fb923c" strokeWidth="3" />
        <polygon points="19,8 22,15 30,15 24,20 26,28 19,23 12,28 14,20 8,15 16,15" fill="#fbbf24" />
      </g>
      <g transform="translate(200 18) rotate(7)">
        <rect width="36" height="36" rx="10" fill="#ffffff" stroke="#34d399" strokeWidth="3" />
        <circle cx="18" cy="18" r="8" fill="#4ade80" />
        <circle cx="15" cy="16" r="2" fill="#14532d" />
        <circle cx="21" cy="16" r="2" fill="#14532d" />
      </g>

      {/* Cute Smiling Dinosaur on the left */}
      <g transform="translate(36 52)">
        {/* Back spikes */}
        <path d="M 32 24 L 22 14 L 36 16 Z" fill="#fb923c" />
        <path d="M 24 42 L 12 36 L 26 32 Z" fill="#fb923c" />
        <path d="M 20 62 L 7 60 L 20 52 Z" fill="#fb923c" />
        {/* Tail */}
        <path d="M 24 88 Q 2 92 4 72 Q 16 76 30 74 Z" fill="url(#dinoGreen)" />
        {/* Body */}
        <ellipse cx="52" cy="84" rx="30" ry="26" fill="url(#dinoGreen)" />
        {/* Belly */}
        <ellipse cx="60" cy="88" rx="17" ry="18" fill="#bbf7d0" />
        {/* Legs */}
        <rect x="34" y="98" width="14" height="18" rx="7" fill="#15803d" />
        <rect x="56" y="98" width="14" height="18" rx="7" fill="#15803d" />
        {/* Head */}
        <circle cx="58" cy="40" r="26" fill="url(#dinoGreen)" />
        <ellipse cx="76" cy="44" rx="16" ry="13" fill="#4ade80" />
        {/* Eye & Blush */}
        <circle cx="64" cy="34" r="4.5" fill="#ffffff" />
        <circle cx="65" cy="34" r="2.6" fill="#1e293b" />
        <circle cx="66" cy="33" r="1" fill="#ffffff" />
        <circle cx="56" cy="44" r="4" fill="#fda4af" opacity="0.75" />
        {/* Happy smile */}
        <path d="M 68 48 Q 76 54 84 47" fill="none" stroke="#14532d" strokeWidth="2.8" strokeLinecap="round" />
        {/* Cute waving tiny arm */}
        <path d="M 74 72 Q 92 64 90 54" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
      </g>

      {/* Cute Yellow Excavator / Dump Truck on the right */}
      <g transform="translate(172 68)">
        {/* Excavator arm */}
        <path
          d="M 118 46 L 146 16 L 158 34"
          fill="none"
          stroke="#f97316"
          strokeWidth="10"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
        {/* Scoop bucket */}
        <path d="M 146 34 Q 168 32 164 54 L 142 50 Z" fill="#64748b" />
        <circle cx="146" cy="17" r="5" fill="#fbbf24" stroke="#ea580c" strokeWidth="2" />

        {/* Truck body & cab */}
        <rect x="18" y="34" width="66" height="44" rx="12" fill="url(#truckBody)" stroke="#ea580c" strokeWidth="2.5" />
        <rect x="74" y="20" width="48" height="58" rx="12" fill="url(#truckBody)" stroke="#ea580c" strokeWidth="2.5" />
        {/* Cab window */}
        <rect x="84" y="29" width="28" height="22" rx="7" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="2" />
        {/* Friendly eyes on window */}
        <circle cx="94" cy="40" r="2.6" fill="#1e293b" />
        <circle cx="104" cy="40" r="2.6" fill="#1e293b" />
        <path d="M 95 45 Q 99 48 103 45" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

        {/* Dirt/blocks in cargo bed */}
        <circle cx="38" cy="34" r="10" fill="#fb923c" />
        <circle cx="54" cy="31" r="11" fill="#fbbf24" />
        <circle cx="67" cy="35" r="8" fill="#f97316" />

        {/* Chassis stripe */}
        <rect x="14" y="72" width="114" height="12" rx="6" fill="#475569" />

        {/* Big chunky wheels */}
        <g>
          <circle cx="40" cy="88" r="17" fill="#1e293b" />
          <circle cx="40" cy="88" r="8" fill="#cbd5e1" />
          <circle cx="40" cy="88" r="3" fill="#64748b" />
          <circle cx="100" cy="88" r="17" fill="#1e293b" />
          <circle cx="100" cy="88" r="8" fill="#cbd5e1" />
          <circle cx="100" cy="88" r="3" fill="#64748b" />
        </g>
      </g>
    </svg>
  );
}

export function FlipBooIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="Flip-Boo 英语绘本插画"
    >
      <defs>
        <linearGradient id="booSceneSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#e0f2fe" />
          <stop offset="55%" stopColor="#ede9fe" />
          <stop offset="100%" stopColor="#fce7f3" />
        </linearGradient>
        <linearGradient id="bookCover" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      <rect width="360" height="210" rx="26" fill="url(#booSceneSky)" />

      {/* Decorative sparkles & musical notes */}
      <g fill="#fbbf24">
        <polygon points="44,36 47,43 54,44 48,49 50,56 44,52 38,56 40,49 34,44 41,43" />
        <polygon points="316,42 318,47 324,48 319,52 321,57 316,54 311,57 313,52 308,48 314,47" />
      </g>
      <circle cx="72" cy="162" r="5" fill="#f472b6" opacity="0.6" />
      <circle cx="294" cy="166" r="6" fill="#34d399" opacity="0.6" />

      {/* Floating ABC letter cards */}
      <g transform="translate(36 62) rotate(-11)">
        <rect width="46" height="52" rx="12" fill="#ffffff" stroke="#fb7185" strokeWidth="3.5" />
        <text x="23" y="36" textAnchor="middle" fontSize="28" fontWeight="900" fill="#f43f5e">
          A
        </text>
      </g>

      <g transform="translate(274 56) rotate(10)">
        <rect width="46" height="52" rx="12" fill="#ffffff" stroke="#38bdf8" strokeWidth="3.5" />
        <text x="23" y="36" textAnchor="middle" fontSize="28" fontWeight="900" fill="#0284c7">
          B
        </text>
      </g>

      <g transform="translate(262 120) rotate(-6)">
        <rect width="42" height="46" rx="11" fill="#ffffff" stroke="#34d399" strokeWidth="3.5" />
        <text x="21" y="32" textAnchor="middle" fontSize="24" fontWeight="900" fill="#059669">
          C
        </text>
      </g>

      {/* Cute Bear Mascot peeking above open book */}
      <g transform="translate(122 24)">
        {/* Ears */}
        <circle cx="32" cy="24" r="14" fill="#d97706" />
        <circle cx="32" cy="24" r="8" fill="#fde68a" />
        <circle cx="84" cy="24" r="14" fill="#d97706" />
        <circle cx="84" cy="24" r="8" fill="#fde68a" />
        {/* Head */}
        <circle cx="58" cy="48" r="34" fill="#f59e0b" />
        {/* Snout */}
        <ellipse cx="58" cy="56" rx="15" ry="11" fill="#fef3c7" />
        <ellipse cx="58" cy="52" rx="5" ry="3.5" fill="#451a03" />
        {/* Eyes & Rosy Cheeks */}
        <circle cx="44" cy="42" r="4" fill="#1e293b" />
        <circle cx="45" cy="40.5" r="1.4" fill="#ffffff" />
        <circle cx="72" cy="42" r="4" fill="#1e293b" />
        <circle cx="73" cy="40.5" r="1.4" fill="#ffffff" />
        <circle cx="36" cy="52" r="4.5" fill="#fb7185" opacity="0.65" />
        <circle cx="80" cy="52" r="4.5" fill="#fb7185" opacity="0.65" />
        <path d="M 52 59 Q 58 65 64 59" fill="none" stroke="#451a03" strokeWidth="2.5" strokeLinecap="round" />

        {/* Speech bubble "Hi!" */}
        <g transform="translate(92 -4)">
          <rect width="48" height="28" rx="14" fill="#ffffff" stroke="#fbbf24" strokeWidth="2.5" />
          <text x="24" y="19" textAnchor="middle" fontSize="14" fontWeight="900" fill="#ea580c">
            Hi!
          </text>
        </g>
      </g>

      {/* Open Magic Storybook */}
      <g transform="translate(94 98)">
        {/* Book spine & outer cover */}
        <rect x="0" y="14" width="172" height="76" rx="14" fill="url(#bookCover)" />
        {/* Left page */}
        <path d="M 10 12 Q 48 2 84 14 L 84 82 Q 48 72 10 80 Z" fill="#ffffff" stroke="#bae6fd" strokeWidth="2" />
        {/* Right page */}
        <path d="M 162 12 Q 124 2 88 14 L 88 82 Q 124 72 162 80 Z" fill="#fffbeb" stroke="#fde68a" strokeWidth="2" />
        {/* Center spine */}
        <line x1="86" y1="14" x2="86" y2="83" stroke="#94a3b8" strokeWidth="2" />
        {/* Cute Apple & Star drawn on pages */}
        <circle cx="47" cy="42" r="13" fill="#fb7185" />
        <path d="M 47 29 Q 51 22 56 24" fill="none" stroke="#16a34a" strokeWidth="3" strokeLinecap="round" />
        <rect x="33" y="61" width="28" height="6" rx="3" fill="#cbd5e1" />

        <polygon
          points="126,28 130,38 140,39 132,46 135,56 126,50 117,56 120,46 112,39 122,38"
          fill="#fbbf24"
        />
        <rect x="110" y="61" width="32" height="6" rx="3" fill="#fde68a" />

        {/* Bear paws holding book */}
        <ellipse cx="32" cy="14" rx="11" ry="8" fill="#f59e0b" />
        <ellipse cx="140" cy="14" rx="11" ry="8" fill="#f59e0b" />
      </g>
    </svg>
  );
}

export function MetroDriverIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="开地铁啦！广州深圳小小司机插画"
    >
      <defs>
        <linearGradient id="metroSceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#d1fae5" />
          <stop offset="55%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="metroBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#10b981" />
          <stop offset="55%" stopColor="#14b8a6" />
          <stop offset="100%" stopColor="#0d9488" />
        </linearGradient>
        <linearGradient id="metroRoof" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ffffff" />
          <stop offset="100%" stopColor="#e2e8f0" />
        </linearGradient>
      </defs>

      {/* Rounded canvas */}
      <rect width="360" height="210" rx="26" fill="url(#metroSceneSky)" />

      {/* City skyline silhouettes */}
      <g fill="#a7f3d0" opacity="0.75">
        <rect x="26" y="76" width="24" height="72" rx="4" />
        <rect x="54" y="56" width="28" height="92" rx="4" />
        <rect x="86" y="88" width="20" height="60" rx="4" />
        {/* Canton Tower inspired silhouette */}
        <path d="M 278 148 L 288 32 L 294 32 L 304 148 Z" fill="#99f6e4" />
        <ellipse cx="291" cy="68" rx="11" ry="4" fill="#5eead4" />
        <rect x="310" y="64" width="26" height="84" rx="4" />
      </g>

      {/* Fluffy clouds */}
      <g fill="#ffffff" opacity="0.88">
        <circle cx="62" cy="38" r="11" />
        <circle cx="77" cy="35" r="14" />
        <circle cx="93" cy="39" r="10" />
        <circle cx="222" cy="34" r="10" />
        <circle cx="236" cy="31" r="13" />
        <circle cx="250" cy="35" r="9" />
      </g>

      {/* Floating collectible stars */}
      <polygon
        points="146,24 149,32 158,33 151,38 153,47 146,42 139,47 141,38 134,33 143,32"
        fill="#fbbf24"
        stroke="#f59e0b"
        strokeWidth="1.5"
      />
      <polygon
        points="184,36 186,42 192,43 187,47 189,53 184,49 179,53 181,47 176,43 182,42"
        fill="#fde047"
        stroke="#f59e0b"
        strokeWidth="1.2"
      />

      {/* Station sign */}
      <g transform="translate(24 98)">
        <rect x="14" y="28" width="6" height="36" rx="3" fill="#64748b" />
        <rect width="38" height="28" rx="8" fill="#ffffff" stroke="#10b981" strokeWidth="2.5" />
        <text x="19" y="19" textAnchor="middle" fontSize="13" fontWeight="900" fill="#047857">
          1号
        </text>
      </g>

      {/* Elevated metro track / viaduct */}
      <path d="M 0 156 L 360 156 L 360 210 L 0 210 Z" fill="#cbd5e1" />
      <rect x="0" y="150" width="360" height="10" fill="#94a3b8" />
      <rect x="0" y="168" width="360" height="42" fill="#86efac" />
      {/* Sleepers */}
      <g fill="#64748b">
        <rect x="18" y="152" width="14" height="5" rx="2" />
        <rect x="58" y="152" width="14" height="5" rx="2" />
        <rect x="98" y="152" width="14" height="5" rx="2" />
        <rect x="138" y="152" width="14" height="5" rx="2" />
        <rect x="178" y="152" width="14" height="5" rx="2" />
        <rect x="218" y="152" width="14" height="5" rx="2" />
        <rect x="258" y="152" width="14" height="5" rx="2" />
        <rect x="298" y="152" width="14" height="5" rx="2" />
        <rect x="338" y="152" width="14" height="5" rx="2" />
      </g>

      {/* Cute Metro Train */}
      <g transform="translate(56 76)">
        {/* Rear carriage */}
        <rect x="0" y="14" width="96" height="56" rx="14" fill="url(#metroRoof)" stroke="#0d9488" strokeWidth="2.5" />
        <rect x="2" y="42" width="92" height="14" fill="url(#metroBody)" />
        <rect x="12" y="22" width="22" height="16" rx="5" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="42" y="22" width="22" height="16" rx="5" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="72" y="22" width="16" height="38" rx="4" fill="#e2e8f0" stroke="#94a3b8" strokeWidth="1.5" />

        {/* Coupling */}
        <rect x="93" y="46" width="12" height="14" rx="3" fill="#475569" />

        {/* Front streamlined locomotive */}
        <path
          d="M 102 14 L 204 14 Q 246 14 254 52 Q 256 70 236 70 L 102 70 Z"
          fill="url(#metroRoof)"
          stroke="#0d9488"
          strokeWidth="2.5"
        />
        {/* Signature yellow-emerald metro stripe */}
        <path d="M 104 44 L 249 44 Q 253 54 248 58 L 104 58 Z" fill="url(#metroBody)" />
        <rect x="104" y="40" width="141" height="4.5" rx="2" fill="#facc15" />

        {/* Passenger windows */}
        <rect x="112" y="21" width="24" height="16" rx="5" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.5" />
        <rect x="142" y="21" width="24" height="16" rx="5" fill="#bae6fd" stroke="#38bdf8" strokeWidth="1.5" />

        {/* Front windshield with cute smiling face */}
        <path
          d="M 176 20 L 214 20 Q 236 20 242 40 L 176 40 Z"
          fill="#e0f2fe"
          stroke="#0284c7"
          strokeWidth="2"
        />
        <circle cx="198" cy="29" r="3" fill="#1e293b" />
        <circle cx="216" cy="29" r="3" fill="#1e293b" />
        <circle cx="199" cy="28" r="1" fill="#ffffff" />
        <circle cx="217" cy="28" r="1" fill="#ffffff" />
        <path d="M 203 34 Q 207 38 212 34" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />

        {/* Glowing headlight */}
        <circle cx="244" cy="54" r="5" fill="#fde047" stroke="#f59e0b" strokeWidth="1.8" />

        {/* Bogies / wheels */}
        <g fill="#334155">
          <circle cx="22" cy="72" r="7.5" />
          <circle cx="48" cy="72" r="7.5" />
          <circle cx="128" cy="72" r="7.5" />
          <circle cx="156" cy="72" r="7.5" />
          <circle cx="214" cy="72" r="7.5" />
        </g>
        <g fill="#cbd5e1">
          <circle cx="22" cy="72" r="3" />
          <circle cx="48" cy="72" r="3" />
          <circle cx="128" cy="72" r="3" />
          <circle cx="156" cy="72" r="3" />
          <circle cx="214" cy="72" r="3" />
        </g>
      </g>
    </svg>
  );
}

export function BlockPuzzleIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="积木拼图插画"
    >
      <defs>
        <linearGradient id="puzzleSceneSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ede9fe" />
          <stop offset="55%" stopColor="#f5f3ff" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
      </defs>

      <rect width="360" height="210" rx="26" fill="url(#puzzleSceneSky)" />

      {/* Warm wooden play mat */}
      <path d="M 0 162 Q 180 148 360 162 L 360 210 L 0 210 Z" fill="#fde68a" />
      <path d="M 0 176 Q 180 166 360 176 L 360 210 L 0 210 Z" fill="#fcd34d" />

      {/* Sparkles */}
      <polygon
        points="48,36 51,43 58,44 52,49 54,56 48,52 42,56 44,49 38,44 45,43"
        fill="#fbbf24"
      />
      <polygon
        points="314,44 316,49 322,50 317,54 319,60 314,56 309,60 311,54 306,50 312,49"
        fill="#a78bfa"
      />

      {/* Wooden Rocket Puzzle on the left */}
      <g transform="translate(64 34)">
        {/* Nose cone triangle */}
        <polygon points="48,4 78,44 18,44" fill="#fb7185" stroke="#e11d48" strokeWidth="2.5" strokeLinejoin="round" />
        {/* Rocket body */}
        <rect x="20" y="46" width="56" height="58" rx="8" fill="#38bdf8" stroke="#0284c7" strokeWidth="2.5" />
        {/* Porthole circle */}
        <circle cx="48" cy="74" r="15" fill="#fef08a" stroke="#eab308" strokeWidth="2.5" />
        <circle cx="44" cy="70" r="3" fill="#ffffff" opacity="0.85" />
        {/* Side fins */}
        <polygon points="18,74 4,104 18,104" fill="#fb923c" stroke="#ea580c" strokeWidth="2" strokeLinejoin="round" />
        <polygon points="78,74 92,104 78,104" fill="#fb923c" stroke="#ea580c" strokeWidth="2" strokeLinejoin="round" />
        {/* Exhaust flame */}
        <path d="M 34 106 Q 48 134 62 106 Z" fill="#facc15" />
      </g>

      {/* Stacked Castle / Train Blocks on the right */}
      <g transform="translate(192 52)">
        {/* Dashed target slot hint */}
        <rect
          x="52"
          y="-10"
          width="42"
          height="42"
          rx="10"
          fill="#ffffff"
          fillOpacity="0.65"
          stroke="#8b5cf6"
          strokeWidth="2.5"
          strokeDasharray="6 4"
        />
        <text x="73" y="17" textAnchor="middle" fontSize="18" fontWeight="900" fill="#7c3aed">
          ?
        </text>

        {/* Bottom green rectangle block */}
        <rect x="6" y="74" width="110" height="36" rx="10" fill="#4ade80" stroke="#16a34a" strokeWidth="2.5" />
        <circle cx="28" cy="92" r="5" fill="#bbf7d0" />
        <circle cx="61" cy="92" r="5" fill="#bbf7d0" />
        <circle cx="94" cy="92" r="5" fill="#bbf7d0" />

        {/* Middle purple square block */}
        <rect x="12" y="34" width="44" height="38" rx="9" fill="#a78bfa" stroke="#7c3aed" strokeWidth="2.5" />
        {/* Floating matching orange diamond block */}
        <g transform="translate(76 28) rotate(12)">
          <rect x="0" y="0" width="38" height="38" rx="9" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
          <circle cx="19" cy="19" r="7" fill="#fef3c7" />
        </g>

        {/* Top red triangle roof */}
        <polygon points="34,4 58,32 10,32" fill="#f472b6" stroke="#db2777" strokeWidth="2.5" strokeLinejoin="round" />
      </g>
    </svg>
  );
}

export function RainbowDrawIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="彩色画板插画"
    >
      <defs>
        <linearGradient id="drawSceneSky" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#ffe4e6" />
          <stop offset="55%" stopColor="#fff1f2" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
        <linearGradient id="rainbowStroke" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="25%" stopColor="#fbbf24" />
          <stop offset="50%" stopColor="#4ade80" />
          <stop offset="75%" stopColor="#38bdf8" />
          <stop offset="100%" stopColor="#a855f7" />
        </linearGradient>
      </defs>

      <rect width="360" height="210" rx="26" fill="url(#drawSceneSky)" />

      {/* Sketchpad canvas board */}
      <g transform="translate(38 22)">
        <rect x="6" y="8" width="246" height="158" rx="18" fill="#fda4af" opacity="0.4" />
        <rect x="0" y="0" width="246" height="158" rx="18" fill="#fffdf7" stroke="#fb7185" strokeWidth="3.5" />
        {/* Rainbow brush stroke */}
        <path
          d="M 24 108 Q 76 34 134 86 T 218 54"
          fill="none"
          stroke="url(#rainbowStroke)"
          strokeWidth="14"
          strokeLinecap="round"
        />
        {/* Cute doodle sun & heart */}
        <circle cx="52" cy="46" r="14" fill="#fde047" stroke="#f59e0b" strokeWidth="2.5" />
        <polygon
          points="178,108 182,118 192,119 184,126 186,136 178,130 170,136 172,126 164,119 174,118"
          fill="#fb7185"
        />
        <circle cx="96" cy="124" r="10" fill="#38bdf8" opacity="0.85" />
      </g>

      {/* Painter's palette & brush on the right */}
      <g transform="translate(228 84)">
        <ellipse cx="54" cy="54" rx="50" ry="38" fill="#fef3c7" stroke="#f59e0b" strokeWidth="3" />
        <circle cx="30" cy="46" r="9" fill="#fb7185" />
        <circle cx="48" cy="30" r="9" fill="#fbbf24" />
        <circle cx="72" cy="34" r="9" fill="#4ade80" />
        <circle cx="82" cy="56" r="9" fill="#38bdf8" />
        <circle cx="64" cy="74" r="9" fill="#a855f7" />
        <circle cx="34" cy="68" r="7" fill="#fffdf7" stroke="#f59e0b" strokeWidth="2" />
      </g>

      {/* Tilted Magic Paintbrush */}
      <g transform="translate(274 16) rotate(24)">
        <rect x="10" y="26" width="14" height="74" rx="7" fill="#f43f5e" stroke="#be123c" strokeWidth="2" />
        <rect x="9" y="18" width="16" height="12" rx="3" fill="#e2e8f0" stroke="#64748b" strokeWidth="1.5" />
        <path d="M 8 18 Q 17 -6 26 18 Z" fill="#fbbf24" stroke="#d97706" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function MusicTapIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="音乐敲敲乐插画"
    >
      <defs>
        <linearGradient id="musicSceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#cffafe" />
          <stop offset="60%" stopColor="#e0f2fe" />
          <stop offset="100%" stopColor="#fef9c3" />
        </linearGradient>
      </defs>

      <rect width="360" height="210" rx="26" fill="url(#musicSceneSky)" />

      {/* Floating musical notes & stars */}
      <g fill="#0284c7">
        <circle cx="64" cy="48" r="7" />
        <rect x="69" y="22" width="4" height="26" rx="2" />
        <path d="M 69 22 L 86 18 L 86 26 L 69 30 Z" />
      </g>
      <g fill="#f43f5e">
        <circle cx="282" cy="44" r="7" />
        <rect x="287" y="18" width="4" height="26" rx="2" />
        <circle cx="304" cy="40" r="7" />
        <rect x="309" y="14" width="4" height="26" rx="2" />
        <path d="M 287 18 L 313 13 L 313 21 L 287 26 Z" />
      </g>
      <polygon
        points="178,18 181,26 190,27 183,32 185,41 178,36 171,41 173,32 166,27 175,26"
        fill="#fbbf24"
      />

      {/* Wooden Xylophone Base Rails */}
      <rect x="34" y="132" width="292" height="12" rx="6" fill="#d97706" />
      <rect x="46" y="76" width="268" height="10" rx="5" fill="#b45309" opacity="0.65" />

      {/* Rainbow Xylophone Bars */}
      <g strokeWidth="2.5">
        <rect x="40" y="60" width="32" height="114" rx="12" fill="#fb7185" stroke="#e11d48" />
        <rect x="78" y="66" width="32" height="104" rx="12" fill="#fb923c" stroke="#ea580c" />
        <rect x="116" y="72" width="32" height="94" rx="12" fill="#facc15" stroke="#ca8a04" />
        <rect x="154" y="78" width="32" height="84" rx="12" fill="#4ade80" stroke="#16a34a" />
        <rect x="192" y="84" width="32" height="74" rx="12" fill="#38bdf8" stroke="#0284c7" />
        <rect x="230" y="90" width="32" height="64" rx="12" fill="#818cf8" stroke="#4f46e5" />
        <rect x="268" y="96" width="32" height="54" rx="12" fill="#e879f9" stroke="#c026d3" />
      </g>

      {/* Cute white rivet dots on xylophone bars */}
      <g fill="#ffffff" opacity="0.85">
        <circle cx="56" cy="74" r="3.5" />
        <circle cx="94" cy="80" r="3.5" />
        <circle cx="132" cy="86" r="3.5" />
        <circle cx="170" cy="92" r="3.5" />
        <circle cx="208" cy="98" r="3.5" />
        <circle cx="246" cy="104" r="3.5" />
        <circle cx="284" cy="110" r="3.5" />
      </g>

      {/* Wooden Drum & Mallet accent at bottom right */}
      <g transform="translate(274 128)">
        <ellipse cx="30" cy="36" rx="28" ry="18" fill="#fbbf24" stroke="#d97706" strokeWidth="2.5" />
        <ellipse cx="30" cy="24" rx="28" ry="11" fill="#fffbeb" stroke="#f59e0b" strokeWidth="2.5" />
      </g>
      <g transform="translate(120 124) rotate(-25)">
        <rect x="0" y="12" width="66" height="8" rx="4" fill="#fde68a" stroke="#d97706" strokeWidth="2" />
        <circle cx="68" cy="16" r="11" fill="#f43f5e" stroke="#be123c" strokeWidth="2" />
      </g>
    </svg>
  );
}

export function PokerNumberIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="扑克牌数感乐园插画"
    >
      <defs>
        <linearGradient id="pokerSceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#ecfccb" />
          <stop offset="60%" stopColor="#fef9c3" />
          <stop offset="100%" stopColor="#d9f99d" />
        </linearGradient>
        <linearGradient id="pokerFelt" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#4ade80" />
          <stop offset="100%" stopColor="#16a34a" />
        </linearGradient>
        <linearGradient id="pokerDinoGreen" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0%" stopColor="#86efac" />
          <stop offset="100%" stopColor="#22c55e" />
        </linearGradient>
      </defs>

      <rect width="360" height="210" rx="26" fill="url(#pokerSceneSky)" />

      {/* Soft clouds */}
      <g fill="#ffffff" opacity="0.85">
        <circle cx="70" cy="34" r="10" />
        <circle cx="84" cy="30" r="13" />
        <circle cx="99" cy="35" r="9" />
        <circle cx="252" cy="26" r="9" />
        <circle cx="265" cy="23" r="12" />
        <circle cx="278" cy="27" r="8" />
      </g>

      {/* Green felt card table */}
      <path d="M 0 150 Q 180 128 360 150 L 360 210 L 0 210 Z" fill="url(#pokerFelt)" />
      <path
        d="M 14 164 Q 180 146 346 164"
        fill="none"
        stroke="#bbf7d0"
        strokeWidth="2.5"
        strokeDasharray="7 6"
        strokeLinecap="round"
      />

      {/* Fanned playing cards */}
      <g transform="translate(180 168)">
        {/* Left card: 7 of hearts */}
        <g transform="rotate(-19)">
          <rect x="-32" y="-104" width="64" height="90" rx="10" fill="#ffffff" stroke="#fb7185" strokeWidth="3" />
          <text x="-24" y="-84" fontSize="17" fontWeight="900" fill="#e11d48">
            7
          </text>
          <path
            d="M 0 -42 C -20 -62 -14 -80 0 -68 C 14 -80 20 -62 0 -42 Z"
            fill="#fb7185"
            stroke="#e11d48"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Right card: 10 of diamonds */}
        <g transform="rotate(19)">
          <rect x="-32" y="-104" width="64" height="90" rx="10" fill="#ffffff" stroke="#f59e0b" strokeWidth="3" />
          <text x="-26" y="-84" fontSize="16" fontWeight="900" fill="#d97706">
            10
          </text>
          <polygon
            points="0,-80 14,-58 0,-36 -14,-58"
            fill="#fbbf24"
            stroke="#d97706"
            strokeWidth="2"
            strokeLinejoin="round"
          />
        </g>

        {/* Center card: smiling Ace of spades */}
        <g>
          <rect x="-34" y="-112" width="68" height="96" rx="11" fill="#ffffff" stroke="#4ade80" strokeWidth="3.5" />
          <text x="-26" y="-92" fontSize="18" fontWeight="900" fill="#15803d">
            A
          </text>
          <path
            d="M 0 -90 C -22 -72 -20 -56 -8 -56 C -4 -56 -1 -58 0 -61 C 1 -58 4 -56 8 -56 C 20 -56 22 -72 0 -90 Z"
            fill="#22c55e"
            stroke="#15803d"
            strokeWidth="2"
            strokeLinejoin="round"
          />
          <path d="M -4 -58 L -7 -44 L 7 -44 L 4 -58 Z" fill="#22c55e" stroke="#15803d" strokeWidth="2" strokeLinejoin="round" />
          {/* Cute face */}
          <circle cx="-9" cy="-34" r="3" fill="#1e293b" />
          <circle cx="9" cy="-34" r="3" fill="#1e293b" />
          <circle cx="-8" cy="-35" r="1" fill="#ffffff" />
          <circle cx="10" cy="-35" r="1" fill="#ffffff" />
          <circle cx="-17" cy="-28" r="3.5" fill="#fda4af" opacity="0.8" />
          <circle cx="17" cy="-28" r="3.5" fill="#fda4af" opacity="0.8" />
          <path d="M -5 -29 Q 0 -23 5 -29" fill="none" stroke="#1e293b" strokeWidth="2.2" strokeLinecap="round" />
        </g>
      </g>

      {/* Cute little dinosaur on the left */}
      <g transform="translate(18 96) scale(0.74)">
        <path d="M 32 24 L 22 14 L 36 16 Z" fill="#fb923c" />
        <path d="M 24 42 L 12 36 L 26 32 Z" fill="#fb923c" />
        <path d="M 20 62 L 7 60 L 20 52 Z" fill="#fb923c" />
        <path d="M 24 88 Q 2 92 4 72 Q 16 76 30 74 Z" fill="url(#pokerDinoGreen)" />
        <ellipse cx="52" cy="84" rx="30" ry="26" fill="url(#pokerDinoGreen)" />
        <ellipse cx="60" cy="88" rx="17" ry="18" fill="#dcfce7" />
        <rect x="34" y="98" width="14" height="18" rx="7" fill="#15803d" />
        <rect x="56" y="98" width="14" height="18" rx="7" fill="#15803d" />
        <circle cx="58" cy="40" r="26" fill="url(#pokerDinoGreen)" />
        <ellipse cx="76" cy="44" rx="16" ry="13" fill="#86efac" />
        <circle cx="64" cy="34" r="4.5" fill="#ffffff" />
        <circle cx="65" cy="34" r="2.6" fill="#1e293b" />
        <circle cx="66" cy="33" r="1" fill="#ffffff" />
        <circle cx="56" cy="44" r="4" fill="#fda4af" opacity="0.75" />
        <path d="M 68 48 Q 76 54 84 47" fill="none" stroke="#14532d" strokeWidth="2.8" strokeLinecap="round" />
        {/* Little arm holding a tiny card */}
        <path d="M 74 72 Q 92 66 92 52" fill="none" stroke="#22c55e" strokeWidth="7" strokeLinecap="round" />
        <g transform="translate(86 18) rotate(10)">
          <rect width="26" height="36" rx="6" fill="#ffffff" stroke="#f43f5e" strokeWidth="2.5" />
          <text x="13" y="25" textAnchor="middle" fontSize="18" fontWeight="900" fill="#e11d48">
            5
          </text>
        </g>
      </g>

      {/* Number stars on the right */}
      <g transform="translate(268 52) rotate(8)">
        <polygon
          points="26,2 33,18 50,19 37,30 41,47 26,38 11,47 15,30 2,19 19,18"
          fill="#fde047"
          stroke="#f59e0b"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <text x="26" y="34" textAnchor="middle" fontSize="20" fontWeight="900" fill="#b45309">
          3
        </text>
      </g>
      <g transform="translate(300 108) rotate(-10)">
        <polygon
          points="22,2 28,15 42,16 31,26 34,40 22,32 10,40 13,26 2,16 16,15"
          fill="#7dd3fc"
          stroke="#0284c7"
          strokeWidth="2.5"
          strokeLinejoin="round"
        />
        <text x="22" y="30" textAnchor="middle" fontSize="17" fontWeight="900" fill="#075985">
          7
        </text>
      </g>
      <text x="270" y="128" fontSize="26" fontWeight="900" fill="#f97316">
        +
      </text>
      <polygon
        points="326,44 328,50 334,51 329,55 331,61 326,57 321,61 323,55 318,51 324,50"
        fill="#fbbf24"
      />
    </svg>
  );
}

export function TinyStationIllustration() {
  return (
    <svg
      viewBox="0 0 360 210"
      className="h-full w-full select-none"
      role="img"
      aria-label="小小站长城市地铁公交探索插画"
    >
      <defs>
        <linearGradient id="stationSceneSky" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e0e7ff" />
          <stop offset="55%" stopColor="#eff6ff" />
          <stop offset="100%" stopColor="#fef3c7" />
        </linearGradient>
        <linearGradient id="busRedBody" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#fb7185" />
          <stop offset="100%" stopColor="#e11d48" />
        </linearGradient>
        <linearGradient id="trainBlueBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#6366f1" />
          <stop offset="100%" stopColor="#0284c7" />
        </linearGradient>
      </defs>

      <rect width="360" height="210" rx="26" fill="url(#stationSceneSky)" />

      {/* Overhead LED Route Map Signboard */}
      <g transform="translate(36 16)">
        <rect x="34" y="-6" width="6" height="14" rx="2" fill="#64748b" />
        <rect x="248" y="-6" width="6" height="14" rx="2" fill="#64748b" />
        <rect width="288" height="36" rx="12" fill="#1e293b" stroke="#6366f1" strokeWidth="2.5" />
        {/* Colorful transit route line & station stops */}
        <line x1="26" y1="18" x2="196" y2="18" stroke="#38bdf8" strokeWidth="4" strokeLinecap="round" />
        <circle cx="34" cy="18" r="5.5" fill="#ffffff" stroke="#f43f5e" strokeWidth="2.5" />
        <circle cx="86" cy="18" r="5.5" fill="#ffffff" stroke="#fbbf24" strokeWidth="2.5" />
        <circle cx="138" cy="18" r="6.5" fill="#fde047" stroke="#22c55e" strokeWidth="2.5" />
        <circle cx="188" cy="18" r="5.5" fill="#ffffff" stroke="#a855f7" strokeWidth="2.5" />
        {/* Next station pill */}
        <rect x="212" y="7" width="62" height="22" rx="8" fill="#4f46e5" />
        <text x="243" y="22" textAnchor="middle" fontSize="12" fontWeight="900" fill="#fef08a">
          下一站
        </text>
      </g>

      {/* Road & station platform */}
      <rect x="0" y="154" width="360" height="56" fill="#cbd5e1" />
      <rect x="0" y="150" width="360" height="8" fill="#facc15" />
      <line
        x1="16"
        y1="184"
        x2="344"
        y2="184"
        stroke="#ffffff"
        strokeWidth="3"
        strokeDasharray="14 10"
        strokeLinecap="round"
      />

      {/* Cute Double-Decker City Bus on the left */}
      <g transform="translate(22 68)">
        <rect x="0" y="6" width="122" height="78" rx="14" fill="url(#busRedBody)" stroke="#be123c" strokeWidth="2.5" />
        {/* Yellow middle stripe */}
        <rect x="2" y="44" width="118" height="7" fill="#fde047" />
        {/* Upper deck windows */}
        <rect x="12" y="14" width="24" height="18" rx="5" fill="#e0f2fe" stroke="#fda4af" strokeWidth="1.5" />
        <rect x="42" y="14" width="24" height="18" rx="5" fill="#e0f2fe" stroke="#fda4af" strokeWidth="1.5" />
        <rect x="72" y="14" width="38" height="20" rx="6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.8" />
        {/* Lower deck door & front smiling windshield */}
        <rect x="14" y="54" width="22" height="28" rx="4" fill="#ffe4e6" stroke="#be123c" strokeWidth="1.5" />
        <rect x="44" y="55" width="24" height="16" rx="5" fill="#e0f2fe" />
        <rect x="76" y="54" width="34" height="18" rx="6" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.8" />
        {/* Cute bus face */}
        <circle cx="88" cy="62" r="2.6" fill="#1e293b" />
        <circle cx="100" cy="62" r="2.6" fill="#1e293b" />
        <path d="M 90 67 Q 94 70 98 67" fill="none" stroke="#1e293b" strokeWidth="1.8" strokeLinecap="round" />
        {/* Headlight & Wheels */}
        <circle cx="116" cy="74" r="4" fill="#fde047" />
        <circle cx="30" cy="86" r="12" fill="#1e293b" />
        <circle cx="30" cy="86" r="5.5" fill="#cbd5e1" />
        <circle cx="92" cy="86" r="12" fill="#1e293b" />
        <circle cx="92" cy="86" r="5.5" fill="#cbd5e1" />
      </g>

      {/* Center Chinese Character Flashcard Badge ("站") */}
      <g transform="translate(152 62) rotate(-5)">
        <rect width="54" height="58" rx="14" fill="#ffffff" stroke="#6366f1" strokeWidth="3.5" />
        <text x="27" y="40" textAnchor="middle" fontSize="30" fontWeight="900" fill="#4338ca">
          站
        </text>
      </g>

      {/* Cute Metro Train with Platform Screen Door frame on the right */}
      <g transform="translate(212 76)">
        <path
          d="M 10 12 L 118 12 Q 130 12 130 26 L 130 76 L 4 76 Q -2 54 10 12 Z"
          fill="#ffffff"
          stroke="#4f46e5"
          strokeWidth="2.5"
        />
        <rect x="6" y="46" width="122" height="14" fill="url(#trainBlueBody)" />
        <rect x="6" y="42" width="122" height="4" fill="#fbbf24" />
        {/* Front cab window with smiling face */}
        <path d="M 14 20 L 54 20 L 54 40 L 10 40 Z" fill="#e0f2fe" stroke="#0284c7" strokeWidth="2" />
        <circle cx="26" cy="29" r="2.8" fill="#1e293b" />
        <circle cx="40" cy="29" r="2.8" fill="#1e293b" />
        <path d="M 29 34 Q 33 38 37 34" fill="none" stroke="#1e293b" strokeWidth="2" strokeLinecap="round" />
        {/* Sliding doors */}
        <rect x="64" y="20" width="24" height="50" rx="4" fill="#dbeafe" stroke="#6366f1" strokeWidth="1.8" />
        <line x1="76" y1="20" x2="76" y2="70" stroke="#6366f1" strokeWidth="1.5" />
        <rect x="96" y="20" width="24" height="18" rx="4" fill="#e0f2fe" stroke="#38bdf8" strokeWidth="1.5" />
        {/* Wheels */}
        <circle cx="32" cy="78" r="8" fill="#334155" />
        <circle cx="32" cy="78" r="3.5" fill="#cbd5e1" />
        <circle cx="102" cy="78" r="8" fill="#334155" />
        <circle cx="102" cy="78" r="3.5" fill="#cbd5e1" />
      </g>
    </svg>
  );
}

export function GameIllustration({ id }: { id: GameIllustrationId }) {
  if (id === 'tiny-station') {
    return <TinyStationIllustration />;
  }
  if (id === 'poker-number') {
    return <PokerNumberIllustration />;
  }
  if (id === 'dino-truck') {
    return <DinoTruckIllustration />;
  }
  if (id === 'metro-driver') {
    return <MetroDriverIllustration />;
  }
  if (id === 'block-puzzle') {
    return <BlockPuzzleIllustration />;
  }
  if (id === 'rainbow-draw') {
    return <RainbowDrawIllustration />;
  }
  if (id === 'music-tap') {
    return <MusicTapIllustration />;
  }
  return <FlipBooIllustration />;
}
