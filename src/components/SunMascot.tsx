interface SunMascotProps {
  isGiggling: boolean;
  tapCount: number;
  onTap: () => void;
}

export function SunMascot({ isGiggling, tapCount, onTap }: SunMascotProps) {
  return (
    <div className="relative inline-flex items-center justify-center">
      <button
        type="button"
        onClick={onTap}
        aria-label="点一点开心小太阳"
        className={`group relative flex h-20 w-20 cursor-pointer items-center justify-center rounded-full focus:outline-none focus-visible:ring-4 focus-visible:ring-amber-400 sm:h-24 sm:w-24 ${
          isGiggling ? 'animate-giggle-pop' : 'transition-transform duration-200 hover:scale-105 active:scale-95'
        }`}
      >
        {/* Rotating outer sun rays */}
        <svg
          viewBox="0 0 120 120"
          className="animate-sun-spin absolute inset-0 h-full w-full"
          aria-hidden="true"
        >
          {Array.from({ length: 12 }).map((_, idx) => {
            const angle = idx * 30;
            return (
              <rect
                key={angle}
                x="56"
                y="4"
                width="8"
                height="16"
                rx="4"
                fill="#fbbf24"
                transform={`rotate(${angle} 60 60)`}
              />
            );
          })}
        </svg>

        {/* Sun face */}
        <svg viewBox="0 0 100 100" className="relative h-16 w-16 drop-shadow-md sm:h-20 sm:w-20" aria-hidden="true">
          <defs>
            <radialGradient id="sunCore" cx="40%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#fef08a" />
              <stop offset="60%" stopColor="#fde047" />
              <stop offset="100%" stopColor="#f59e0b" />
            </radialGradient>
          </defs>
          <circle cx="50" cy="50" r="36" fill="url(#sunCore)" stroke="#f59e0b" strokeWidth="2.5" />

          {/* Cheeks */}
          <circle
            cx="32"
            cy="55"
            r={isGiggling ? 6 : 4.5}
            fill="#fb7185"
            opacity={isGiggling ? 0.85 : 0.55}
          />
          <circle
            cx="68"
            cy="55"
            r={isGiggling ? 6 : 4.5}
            fill="#fb7185"
            opacity={isGiggling ? 0.85 : 0.55}
          />

          {/* Eyes: normal vs laughing ^ ^ */}
          {isGiggling ? (
            <>
              <path
                d="M 33 46 Q 38 39 43 46"
                fill="none"
                stroke="#451a03"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path
                d="M 57 46 Q 62 39 67 46"
                fill="none"
                stroke="#451a03"
                strokeWidth="3.2"
                strokeLinecap="round"
              />
              <path d="M 39 58 Q 50 71 61 58 Z" fill="#fb7185" stroke="#451a03" strokeWidth="2.6" />
            </>
          ) : (
            <>
              <circle cx="38" cy="45" r="3.8" fill="#451a03" />
              <circle cx="39.2" cy="43.6" r="1.3" fill="#ffffff" />
              <circle cx="62" cy="45" r="3.8" fill="#451a03" />
              <circle cx="63.2" cy="43.6" r="1.3" fill="#ffffff" />
              <path
                d="M 41 58 Q 50 66 59 58"
                fill="none"
                stroke="#451a03"
                strokeWidth="3"
                strokeLinecap="round"
              />
            </>
          )}
        </svg>
      </button>

      {/* Floating giggle bubble & sparkles */}
      {isGiggling && (
        <div
          key={tapCount}
          className="animate-sparkle-rise pointer-events-none absolute -top-3 -right-5 rounded-full bg-white/95 px-2.5 py-0.5 text-xs font-extrabold text-amber-600 shadow-sm ring-2 ring-amber-200"
          role="status"
          aria-live="polite"
        >
          嘻嘻 ✨
        </div>
      )}
    </div>
  );
}
