import { useId } from 'react'

export function CiperaCoinIcon({ className = 'h-20 w-20' }) {
  const id = useId().replace(/:/g, '')
  const rimId = `coin-rim-${id}`
  const faceId = `coin-face-${id}`
  const bevelId = `coin-bevel-${id}`

  return (
    <svg viewBox="0 0 140 140" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#1e40af" />
          <stop offset="50%" stopColor="#3b82f6" />
          <stop offset="100%" stopColor="#0d318a" />
        </linearGradient>
        <radialGradient id={faceId} cx="35%" cy="30%" r="72%">
          <stop offset="0%" stopColor="#5ea3ff" />
          <stop offset="48%" stopColor="#1d6ff2" />
          <stop offset="100%" stopColor="#0e45b5" />
        </radialGradient>
        <linearGradient id={bevelId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#bfdbfe" stopOpacity="0.9" />
          <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.3" />
        </linearGradient>
      </defs>
      <g transform="rotate(-14 70 70)">
        <ellipse cx="64" cy="72" rx="45" ry="50" fill={`url(#${rimId})`} />
        <ellipse cx="72" cy="70" rx="45" ry="50" fill={`url(#${faceId})`} stroke={`url(#${bevelId})`} strokeWidth="2.5" />
        <ellipse cx="72" cy="70" rx="38" ry="43" fill="none" stroke="rgba(255,255,255,0.28)" strokeWidth="1.5" />
        <g transform="translate(72 70) scale(0.84 0.94) rotate(18) translate(-50 -50)">
          <path
            d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z"
            fill="none"
            stroke="#ffffff"
            strokeWidth="6.4"
            strokeLinejoin="round"
          />
        </g>
      </g>
    </svg>
  )
}

export function FloatingHeroCoins() {
  return (
    <>
      {/* Left floating 3D CIPERA coin */}
      <div className="pointer-events-none absolute left-2 top-3 z-10 select-none sm:left-5 sm:top-6 lg:left-[1.5%] lg:top-[28%] xl:left-[6%]" aria-hidden="true">
        <div className="animate-float-slow relative">
          <div className="absolute left-1/2 top-full hidden h-24 w-px -translate-x-1/2 bg-gradient-to-b from-blue-300/60 to-transparent lg:block" />
          <CiperaCoinIcon className="h-11 w-11 opacity-85 drop-shadow-[0_12px_20px_rgba(23,105,232,0.28)] sm:h-14 sm:w-14 lg:h-20 lg:w-20 lg:opacity-100 lg:drop-shadow-[0_18px_28px_rgba(23,105,232,0.34)] xl:h-24 xl:w-24" />
        </div>
      </div>

      {/* Right floating 3D CIPERA coin */}
      <div className="pointer-events-none absolute right-1.5 top-2 z-10 select-none sm:right-4 sm:top-5 lg:right-[0.5%] lg:top-[18%] xl:right-[4%]" aria-hidden="true">
        <div className="animate-float-delayed relative">
          <div className="absolute inset-4 rounded-full bg-blue-400/25 blur-2xl" />
          <svg
            viewBox="0 0 280 280"
            className="relative h-14 w-14 opacity-90 drop-shadow-[0_14px_22px_rgba(20,90,210,0.30)] sm:h-20 sm:w-20 lg:h-40 lg:w-40 lg:opacity-100 lg:drop-shadow-[0_26px_38px_rgba(20,90,210,0.38)] xl:h-52 xl:w-52"
          >
            <defs>
              <linearGradient id="coin-right-edge" x1="0%" y1="0%" x2="0%" y2="100%">
                <stop offset="0%" stopColor="#60a5fa" />
                <stop offset="28%" stopColor="#1e56d9" />
                <stop offset="65%" stopColor="#0e38a8" />
                <stop offset="100%" stopColor="#2563eb" />
              </linearGradient>
              <radialGradient id="coin-right-face" cx="32%" cy="28%" r="75%">
                <stop offset="0%" stopColor="#6ab0ff" />
                <stop offset="40%" stopColor="#2172f3" />
                <stop offset="85%" stopColor="#104bc4" />
                <stop offset="100%" stopColor="#0b3696" />
              </radialGradient>
              <linearGradient id="coin-right-ring" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="50%" stopColor="#93c5fd" stopOpacity="0.55" />
                <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.4" />
              </linearGradient>
              <linearGradient id="orbit-glow" x1="0%" y1="100%" x2="100%" y2="0%">
                <stop offset="0%" stopColor="#ffffff" stopOpacity="0" />
                <stop offset="35%" stopColor="#e0f2fe" stopOpacity="0.95" />
                <stop offset="70%" stopColor="#ffffff" stopOpacity="0.95" />
                <stop offset="100%" stopColor="#93c5fd" stopOpacity="0" />
              </linearGradient>
              <filter id="coin-white-glow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow dx="0" dy="2" stdDeviation="3" floodColor="#ffffff" floodOpacity="0.45" />
              </filter>
            </defs>

            <path
              d="M 28 194 C 52 220, 198 205, 256 120"
              fill="none"
              stroke="url(#orbit-glow)"
              strokeWidth="3.5"
              strokeLinecap="round"
              opacity="0.7"
            />

            <g transform="rotate(8 140 140)">
              <ellipse cx="155" cy="142" rx="74" ry="86" fill="url(#coin-right-edge)" />
              <rect x="132" y="56" width="23" height="172" fill="url(#coin-right-edge)" opacity="0.35" />

              <ellipse
                cx="132"
                cy="140"
                rx="74"
                ry="86"
                fill="url(#coin-right-face)"
                stroke="url(#coin-right-ring)"
                strokeWidth="3.5"
              />
              <ellipse
                cx="132"
                cy="140"
                rx="63"
                ry="74"
                fill="none"
                stroke="rgba(255,255,255,0.28)"
                strokeWidth="2"
              />
              <path
                d="M 76 92 A 68 78 0 0 1 162 66"
                fill="none"
                stroke="rgba(255,255,255,0.55)"
                strokeWidth="3"
                strokeLinecap="round"
              />

              <g
                transform="translate(132 140) scale(1.22 1.38) rotate(22) translate(-50 -50)"
                filter="url(#coin-white-glow)"
              >
                <path
                  d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z"
                  fill="none"
                  stroke="#ffffff"
                  strokeWidth="6.5"
                  strokeLinejoin="round"
                />
              </g>
            </g>

            <path
              d="M 30 182 C 88 224, 212 198, 254 114"
              fill="none"
              stroke="url(#orbit-glow)"
              strokeWidth="4"
              strokeLinecap="round"
            />
            <circle cx="222" cy="158" r="3" fill="#ffffff" opacity="0.9" />
            <circle cx="64" cy="196" r="2.2" fill="#e0f2fe" opacity="0.85" />
          </svg>
        </div>
      </div>
    </>
  )
}

export function HeroBottomWave() {
  return (
    <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 overflow-hidden leading-none" aria-hidden="true">
      <svg
        viewBox="0 0 1440 220"
        preserveAspectRatio="none"
        className="h-24 w-full sm:h-36 lg:h-48"
      >
        <defs>
          <linearGradient id="hero-wave-back" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#93c5fd" stopOpacity="0.65" />
            <stop offset="50%" stopColor="#dbeafe" stopOpacity="0.85" />
            <stop offset="100%" stopColor="#60a5fa" stopOpacity="0.7" />
          </linearGradient>
          <linearGradient id="hero-wave-mid" x1="0%" y1="0%" x2="100%" y2="100%">
            <stop offset="0%" stopColor="#587fff" />
            <stop offset="45%" stopColor="#6f91ff" />
            <stop offset="100%" stopColor="#587fff" />
          </linearGradient>
          <linearGradient id="hero-wave-glow" x1="0%" y1="0%" x2="100%" y2="0%">
            <stop offset="0%" stopColor="#ffffff" stopOpacity="0.8" />
            <stop offset="50%" stopColor="#eff6ff" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#ffffff" stopOpacity="0.8" />
          </linearGradient>
        </defs>

        {/* Back soft blue wave */}
        <path
          d="M0,50 C250,18 455,158 750,154 C1040,150 1220,22 1440,46 L1440,220 L0,220 Z"
          fill="url(#hero-wave-back)"
        />

        {/* Main sweeping blue wave */}
        <path
          d="M0,82 C235,42 430,186 735,178 C1035,170 1218,48 1440,76 L1440,220 L0,220 Z"
          fill="url(#hero-wave-mid)"
        />

        {/* Glowing crest line */}
        <path
          d="M0,82 C235,42 430,186 735,178 C1035,170 1218,48 1440,76"
          fill="none"
          stroke="url(#hero-wave-glow)"
          strokeWidth="3.5"
        />

        {/* Smooth white bottom transition into PresaleCard */}
        <path
          d="M0,184 C300,214 548,188 790,194 C1040,200 1245,214 1440,176 L1440,220 L0,220 Z"
          fill="#000000"
        />
      </svg>
    </div>
  )
}
