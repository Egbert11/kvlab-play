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

export function GameIllustration({ id }: { id: GameIllustrationId }) {
  if (id === 'dino-truck') {
    return <DinoTruckIllustration />;
  }
  if (id === 'metro-driver') {
    return <MetroDriverIllustration />;
  }
  return <FlipBooIllustration />;
}
