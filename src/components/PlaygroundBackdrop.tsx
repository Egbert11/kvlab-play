interface PlaygroundBackdropProps {
  cloudHopId: number;
  onCloudTap: (cloudIndex: number) => void;
}

export function PlaygroundBackdrop({ cloudHopId, onCloudTap }: PlaygroundBackdropProps) {
  return (
    <>
      {/* Soft pastel sky, rainbow arc & rolling meadow hills */}
      <div className="pointer-events-none fixed inset-0 overflow-hidden" aria-hidden="true">
        <svg
          viewBox="0 0 1200 420"
          preserveAspectRatio="xMidYMin slice"
          className="mx-auto w-full max-w-6xl opacity-55"
        >
          <path d="M 120 400 A 480 340 0 0 1 1080 400" fill="none" stroke="#fda4af" strokeWidth="22" />
          <path d="M 145 400 A 455 318 0 0 1 1055 400" fill="none" stroke="#fde047" strokeWidth="22" />
          <path d="M 170 400 A 430 296 0 0 1 1030 400" fill="none" stroke="#86efac" strokeWidth="22" />
          <path d="M 195 400 A 405 274 0 0 1 1005 400" fill="none" stroke="#7dd3fc" strokeWidth="22" />
        </svg>

        {/* Bottom rolling meadow hills */}
        <svg
          viewBox="0 0 1440 200"
          preserveAspectRatio="none"
          className="absolute bottom-0 left-0 h-28 w-full sm:h-36"
        >
          <path
            d="M0,95 Q320,25 720,85 T1440,65 L1440,200 L0,200 Z"
            fill="#86efac"
            opacity="0.85"
          />
          <path
            d="M0,128 Q420,82 880,128 T1440,104 L1440,200 L0,200 Z"
            fill="#4ade80"
            opacity="0.9"
          />
          <circle cx="140" cy="148" r="5" fill="#fef08a" />
          <circle cx="340" cy="134" r="4" fill="#fbcfe8" />
          <circle cx="1110" cy="138" r="5" fill="#fef08a" />
          <circle cx="1290" cy="146" r="4.5" fill="#ffffff" />
        </svg>
      </div>

      {/* Interactive fluffy clouds on wider viewports */}
      <button
        type="button"
        onClick={() => onCloudTap(1)}
        aria-label="点一点软绵绵的白云"
        className={`animate-cloud-drift fixed top-20 left-3 z-10 hidden cursor-pointer rounded-full p-1 transition-transform hover:scale-110 active:scale-95 md:block lg:left-10 ${
          cloudHopId === 1 ? 'animate-giggle-pop' : ''
        }`}
      >
        <svg viewBox="0 0 110 56" className="h-12 w-24 drop-shadow-sm" aria-hidden="true">
          <g fill="#ffffff" opacity="0.92">
            <circle cx="28" cy="34" r="16" />
            <circle cx="52" cy="24" r="21" />
            <circle cx="78" cy="33" r="16" />
            <rect x="26" y="30" width="54" height="20" rx="10" />
          </g>
        </svg>
      </button>

      <button
        type="button"
        onClick={() => onCloudTap(2)}
        aria-label="点一点飘飘白云"
        className={`animate-cloud-drift fixed top-24 right-4 z-10 hidden cursor-pointer rounded-full p-1 transition-transform hover:scale-110 active:scale-95 md:block lg:right-12 ${
          cloudHopId === 2 ? 'animate-giggle-pop' : ''
        }`}
        style={{ animationDelay: '1.6s' }}
      >
        <svg viewBox="0 0 110 56" className="h-11 w-22 drop-shadow-sm" aria-hidden="true">
          <g fill="#ffffff" opacity="0.9">
            <circle cx="30" cy="34" r="15" />
            <circle cx="54" cy="25" r="19" />
            <circle cx="78" cy="34" r="15" />
            <rect x="28" y="30" width="52" height="19" rx="9" />
          </g>
        </svg>
      </button>
    </>
  );
}
