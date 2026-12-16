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

export function GameIllustration({ id }: { id: GameIllustrationId }) {
  if (id === 'dino-truck') {
    return <DinoTruckIllustration />;
  }
  return <FlipBooIllustration />;
}
