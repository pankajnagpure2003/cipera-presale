import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BarChart3, Calculator, ChevronDown, Layers3, ShieldCheck, ShoppingCart, Users } from 'lucide-react'
import { CiperaCoinIcon } from './HeroSection'
import { UsdcIcon, UsdtIcon } from './PresaleCard'

const PHASE_OPTIONS = [
  { id: 'Phase 1', price: 0.10 },
  { id: 'Phase 2', price: 0.15 },
  { id: 'Phase 3', price: 0.20 },
  { id: 'Phase 4', price: 0.25 },
  { id: 'Phase 5', price: 0.30 }
]

const TOKEN_OPTIONS = [
  { id: 'USDT', symbol: 'USDT', network: 'BEP-20', Icon: UsdtIcon },
  { id: 'USDC', symbol: 'USDC', network: 'Base', Icon: UsdcIcon }
]

// Initial remaining seconds matching 02d 23h 03m 32s countdown display
const INITIAL_COUNTDOWN_SECONDS = (2 * 86400) + (23 * 3600) + (3 * 60) + 32

function TotalRaisedCoinsIcon({ className = 'h-20 w-24 sm:h-24 sm:w-28' }) {
  return (
    <svg viewBox="0 0 140 120" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id="tr-halo-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#1d6ff2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#020817" stopOpacity="0" />
        </radialGradient>
        <linearGradient id="tr-coin-side" x1="0%" y1="0%" x2="100%" y2="0%">
          <stop offset="0%" stopColor="#0f3c9c" />
          <stop offset="45%" stopColor="#2563eb" />
          <stop offset="75%" stopColor="#60a5fa" />
          <stop offset="100%" stopColor="#0b2d7a" />
        </linearGradient>
        <radialGradient id="tr-coin-top" cx="38%" cy="35%" r="70%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="45%" stopColor="#2172f3" />
          <stop offset="100%" stopColor="#1049c2" />
        </radialGradient>
        <filter id="tr-coin-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.5" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glowing neon halo base */}
      <ellipse cx="72" cy="96" rx="56" ry="18" fill="url(#tr-halo-pool)" />
      <ellipse
        cx="72"
        cy="95"
        rx="50"
        ry="15"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2"
        opacity="0.75"
        filter="url(#tr-coin-glow)"
      />
      <ellipse cx="72" cy="95" rx="38" ry="10.5" fill="none" stroke="#93c5fd" strokeWidth="1.2" opacity="0.55" />

      {/* Back-right tall stack of 4 coins */}
      {[72, 60, 48, 36].map((y, idx) => (
        <g key={y}>
          <path
            d={`M 60 ${y} L 60 ${y + 11} A 28 11 0 0 0 116 ${y + 11} L 116 ${y} Z`}
            fill="url(#tr-coin-side)"
          />
          <ellipse
            cx="88"
            cy={y}
            rx="28"
            ry="11"
            fill="url(#tr-coin-top)"
            stroke="#93c5fd"
            strokeWidth={idx === 3 ? '1.6' : '1.1'}
          />
        </g>
      ))}

      {/* Inner bevel & CIPERA emblem on top of tall stack */}
      <ellipse cx="88" cy="36" rx="22" ry="8.2" fill="none" stroke="rgba(224,242,254,0.45)" strokeWidth="1" />
      <g transform="translate(88 36) scale(0.32 0.14) rotate(20) translate(-50 -50)">
        <path
          d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="8"
          strokeLinejoin="round"
        />
      </g>

      {/* Front-left short stack of 2 coins */}
      {[78, 66].map((y, idx) => (
        <g key={y}>
          <path
            d={`M 26 ${y} L 26 ${y + 11} A 26 10 0 0 0 78 ${y + 11} L 78 ${y} Z`}
            fill="url(#tr-coin-side)"
          />
          <ellipse
            cx="52"
            cy={y}
            rx="26"
            ry="10"
            fill="url(#tr-coin-top)"
            stroke="#93c5fd"
            strokeWidth={idx === 1 ? '1.6' : '1.1'}
          />
        </g>
      ))}

      {/* Inner bevel & CIPERA emblem on top of short stack */}
      <ellipse cx="52" cy="66" rx="20" ry="7.4" fill="none" stroke="rgba(224,242,254,0.45)" strokeWidth="1" />
      <g transform="translate(52 66) scale(0.30 0.13) rotate(20) translate(-50 -50)">
        <path
          d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="8"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

function ParticipantsGroupIcon({ className = 'h-24 w-28 sm:h-28 sm:w-32' }) {
  return (
    <svg viewBox="0 0 150 120" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <radialGradient id="pg-halo-pool" cx="50%" cy="50%" r="50%">
          <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
          <stop offset="65%" stopColor="#1d6ff2" stopOpacity="0.18" />
          <stop offset="100%" stopColor="#020817" stopOpacity="0" />
        </radialGradient>
        <radialGradient id="pg-head-front" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#93c5fd" />
          <stop offset="45%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#0f3ca8" />
        </radialGradient>
        <radialGradient id="pg-head-side" cx="38%" cy="32%" r="70%">
          <stop offset="0%" stopColor="#7dd3fc" />
          <stop offset="50%" stopColor="#1d6ff2" />
          <stop offset="100%" stopColor="#0c3491" />
        </radialGradient>
        <linearGradient id="pg-body-front" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="45%" stopColor="#1d6ff2" />
          <stop offset="100%" stopColor="#0e3ca8" />
        </linearGradient>
        <linearGradient id="pg-body-side" x1="20%" y1="0%" x2="80%" y2="100%">
          <stop offset="0%" stopColor="#38bdf8" />
          <stop offset="55%" stopColor="#185bd4" />
          <stop offset="100%" stopColor="#0b2d82" />
        </linearGradient>
        <filter id="pg-glow" x="-25%" y="-25%" width="150%" height="150%">
          <feGaussianBlur stdDeviation="2.4" result="blur" />
          <feMerge>
            <feMergeNode in="blur" />
            <feMergeNode in="SourceGraphic" />
          </feMerge>
        </filter>
      </defs>

      {/* Glowing neon halo base */}
      <ellipse cx="75" cy="95" rx="60" ry="18" fill="url(#pg-halo-pool)" />
      <ellipse
        cx="75"
        cy="94"
        rx="54"
        ry="15"
        fill="none"
        stroke="#38bdf8"
        strokeWidth="2"
        opacity="0.78"
        filter="url(#pg-glow)"
      />
      <ellipse cx="75" cy="94" rx="40" ry="10.5" fill="none" stroke="#93c5fd" strokeWidth="1.2" opacity="0.5" />

      {/* Left back person */}
      <g>
        <circle cx="38" cy="46" r="10.5" fill="url(#pg-head-side)" stroke="#93c5fd" strokeWidth="0.9" />
        <path
          d="M 19 81 C 19 67, 27 60, 38 60 C 49 60, 57 67, 57 81 C 57 84, 49 86, 38 86 C 27 86, 19 84, 19 81 Z"
          fill="url(#pg-body-side)"
          stroke="#7dd3fc"
          strokeWidth="0.9"
        />
      </g>

      {/* Right back person */}
      <g>
        <circle cx="112" cy="46" r="10.5" fill="url(#pg-head-side)" stroke="#93c5fd" strokeWidth="0.9" />
        <path
          d="M 93 81 C 93 67, 101 60, 112 60 C 123 60, 131 67, 131 81 C 131 84, 123 86, 112 86 C 101 86, 93 84, 93 81 Z"
          fill="url(#pg-body-side)"
          stroke="#7dd3fc"
          strokeWidth="0.9"
        />
      </g>

      {/* Center front focal person */}
      <g>
        <circle cx="75" cy="34" r="14" fill="url(#pg-head-front)" stroke="#bae6fd" strokeWidth="1.2" />
        <path
          d="M 48 86 C 48 66, 59 54, 75 54 C 91 54, 102 66, 102 86 C 102 90, 90 92, 75 92 C 60 92, 48 90, 48 86 Z"
          fill="url(#pg-body-front)"
          stroke="#93c5fd"
          strokeWidth="1.3"
        />
      </g>
    </svg>
  )
}

function splitDuration(totalSeconds) {
  const safe = Math.max(0, totalSeconds)
  const days = Math.floor(safe / 86400)
  const hours = Math.floor((safe % 86400) / 3600)
  const minutes = Math.floor((safe % 3600) / 60)
  const seconds = safe % 60
  return [
    { value: String(days).padStart(2, '0'), label: 'DAYS' },
    { value: String(hours).padStart(2, '0'), label: 'HOURS' },
    { value: String(minutes).padStart(2, '0'), label: 'MINUTES' },
    { value: String(seconds).padStart(2, '0'), label: 'SECONDS' }
  ]
}

export default function PresaleProgress() {
  const [payAmount, setPayAmount] = useState('100')
  const [currency, setCurrency] = useState('USDT')
  const [selectedPhaseId, setSelectedPhaseId] = useState('Phase 1')
  const [remainingSeconds, setRemainingSeconds] = useState(INITIAL_COUNTDOWN_SECONDS)

  useEffect(() => {
    const timer = window.setInterval(() => {
      setRemainingSeconds(prev => (prev > 0 ? prev - 1 : 0))
    }, 1000)
    return () => window.clearInterval(timer)
  }, [])

  const activePhase = PHASE_OPTIONS.find(p => p.id === selectedPhaseId) || PHASE_OPTIONS[0]
  const countdown = useMemo(() => splitDuration(remainingSeconds), [remainingSeconds])

  const receiveTokens = useMemo(() => {
    const numeric = Number(payAmount)
    if (!Number.isFinite(numeric) || numeric <= 0) return '0'
    return Math.floor(numeric / activePhase.price).toLocaleString('en-US')
  }, [payAmount, activePhase.price])

  const scrollToBuy = () => {
    const buyEl = document.getElementById('buy')
    if (buyEl) {
      buyEl.scrollIntoView({ behavior: 'smooth', block: 'center' })
    }
  }

  return (
    <section
      id="live-stats"
      aria-labelledby="presale-progress-title"
      data-scroll-reveal
      className="stats-cosmic-bg relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Subtle cosmic grid & edge planet glow */}
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-75" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 -top-24 hidden h-64 w-64 rounded-full border-2 border-[#7dd3fc]/60 bg-[#071a46]/40 shadow-[0_0_70px_rgba(56,189,248,0.45)] sm:block"
        aria-hidden="true"
      />

      {/* Bottom glowing blue wave line */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-20 w-full sm:h-28">
          <defs>
            <linearGradient id="stats-wave-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.2" />
              <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#60a5fa" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M0,44 C320,96 640,18 980,72 C1210,108 1340,54 1440,38"
            fill="none"
            stroke="url(#stats-wave-line)"
            strokeWidth="2.8"
          />
          <path
            d="M0,66 C340,18 680,102 1020,48 C1230,18 1350,62 1440,56"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            opacity="0.45"
            strokeDasharray="2 6"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Centered Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#587fff]/40 bg-[#081538]/85 px-3.5 py-1 shadow-[0_0_18px_rgba(37,99,235,0.25)]">
            <CiperaCoinIcon className="h-4 w-4" />
            <span className="text-[11px] font-extrabold tracking-wider text-blue-100">CIPERA PRESALE</span>
          </div>

          <h2
            id="presale-progress-title"
            className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            Live Presale{' '}
            <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2563eb] bg-clip-text text-transparent">
              Stats
            </span>
          </h2>

          <p className="mt-3 text-sm leading-6 text-[#cbd5e1]/90 sm:text-base">
            Track real-time progress of the CIPERA token presale and secure your allocation before the next price increase.
          </p>
        </div>

        {/* Main Bento Grid: 2x2 Stats Cards on Left + Calculate Purchase Card on Right */}
        <div className="mt-10 grid items-stretch gap-4 lg:grid-cols-12 lg:gap-5">
          {/* Left 2x2 Bento Grid */}
          <div className="grid gap-4 sm:grid-cols-2 lg:col-span-7">
            {/* Total Raised Card */}
            <div className="stats-card-glass flex flex-col justify-between rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="min-w-0">
                  <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
                    <Layers3 size={18} className="shrink-0 text-[#38bdf8]" />
                    <span>Total Raised</span>
                  </div>
                  <p className="mt-4 text-3xl font-black tracking-tight text-white sm:text-[2rem]">$0.00</p>
                </div>

                <TotalRaisedCoinsIcon className="h-20 w-24 sm:h-24 sm:w-28" />
              </div>

              <div className="mt-5">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#cbd5e1]">Sale Progress</span>
                  <span className="text-white">0%</span>
                </div>
                <div
                  className="relative mt-2 h-3 overflow-hidden rounded-full border border-[#587fff]/30 bg-[#131d38]"
                  role="progressbar"
                  aria-label="Sale progress"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="0"
                >
                  <div
                    className="live-progress-beam pointer-events-none absolute inset-y-0 left-0 w-2/5 rounded-full shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                    aria-hidden="true"
                  />
                  <div
                    className="relative z-10 h-full rounded-full bg-gradient-to-r from-[#1d6ff2] to-[#38bdf8]"
                    style={{ width: '0%' }}
                  />
                </div>
              </div>
            </div>

            {/* Current Price Card with Price Curve Graph */}
            <div className="stats-card-glass flex flex-col justify-between rounded-2xl p-5">
              <div className="flex items-center justify-between gap-2">
                <div className="flex items-center gap-2 text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
                  <BarChart3 size={18} className="text-[#38bdf8]" />
                  <span>Current Price</span>
                </div>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/45 bg-emerald-950/65 px-2.5 py-0.5 text-[11px] font-bold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Live
                </span>
              </div>

              {/* Ascending Neon Price Curve SVG */}
              <div className="my-2 overflow-hidden" aria-hidden="true">
                <svg viewBox="0 0 280 76" className="h-16 w-full">
                  <defs>
                    <linearGradient id="price-area-grad" x1="0%" y1="0%" x2="0%" y2="100%">
                      <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.45" />
                      <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0" />
                    </linearGradient>
                    <filter id="price-line-glow" x="-10%" y="-30%" width="120%" height="160%">
                      <feGaussianBlur stdDeviation="2.5" result="blur" />
                      <feMerge>
                        <feMergeNode in="blur" />
                        <feMergeNode in="SourceGraphic" />
                      </feMerge>
                    </filter>
                  </defs>
                  <path
                    d="M4,62 C44,58 76,56 108,34 C138,14 166,42 198,28 C226,16 244,10 276,10 L276,74 L4,74 Z"
                    fill="url(#price-area-grad)"
                  />
                  <path
                    d="M4,62 C44,58 76,56 108,34 C138,14 166,42 198,28 C226,16 244,10 276,10"
                    fill="none"
                    stroke="#60a5fa"
                    strokeWidth="2.5"
                    filter="url(#price-line-glow)"
                  />
                </svg>
              </div>

              <div>
                <p className="text-3xl font-black tracking-tight text-white">$0.1000</p>
                <p className="mt-0.5 text-xs font-medium text-[#94a3b8]">Per CIP Token</p>
              </div>
            </div>

            {/* Current Phase + Live Countdown Card */}
            <div className="stats-card-glass flex flex-col justify-between rounded-2xl p-5">
              <div>
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
                  <Layers3 size={18} className="text-[#38bdf8]" />
                  <span>Current Phase</span>
                </div>
                <p className="mt-3 text-3xl font-black tracking-tight text-white">Phase 1</p>
              </div>

              <div className="mt-5 grid grid-cols-4 gap-2">
                {countdown.map(({ value, label }) => (
                  <div key={label} className="text-center">
                    <div className="rounded-xl border border-[#587fff]/35 bg-[#050b1d] py-2 text-base font-extrabold text-white shadow-inner sm:text-lg">
                      {value}
                    </div>
                    <p className="mt-1.5 text-[9px] font-bold tracking-wider text-[#94a3b8] sm:text-[10px]">
                      {label}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Total Participants Card */}
            <div className="stats-card-glass relative flex flex-col justify-between overflow-hidden rounded-2xl p-5">
              <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
                <Users size={18} className="text-[#38bdf8]" />
                <span>Total Participants</span>
              </div>

              <div className="mt-4 flex items-end justify-between gap-2">
                <div className="min-w-0">
                  <p className="text-3xl font-black tracking-tight text-white sm:text-4xl">0</p>
                  <p className="mt-2 inline-flex items-center gap-1.5 text-xs font-medium text-[#cbd5e1]">
                    <ShieldCheck size={14} className="shrink-0 text-[#38bdf8]" />
                    <span>Verified Presale Wallets</span>
                  </p>
                </div>
                <ParticipantsGroupIcon className="h-20 w-24 sm:h-24 sm:w-28" />
              </div>
            </div>
          </div>

          {/* Right Tall Card: Calculate Purchase */}
          <div className="stats-card-glass flex flex-col justify-between rounded-2xl p-5 sm:p-6 lg:col-span-5">
            <div>
              <div className="flex items-center gap-2.5">
                <span className="grid h-8 w-8 place-items-center rounded-lg bg-[#102454] text-[#38bdf8]">
                  <Calculator size={17} />
                </span>
                <h3 className="text-lg font-extrabold tracking-tight text-white sm:text-xl">
                  Calculate Purchase
                </h3>
              </div>

              {/* You Pay + Currency Buttons */}
              <div className="mt-5 grid grid-cols-1 gap-2.5 min-[420px]:grid-cols-[1.05fr_0.95fr]">
                <div>
                  <label htmlFor="calc-pay-input" className="mb-1.5 block text-[11px] font-medium text-[#cbd5e1]">
                    You Pay (USDT or USDC)
                  </label>
                  <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#091228] px-3 py-2.5 focus-within:border-[#38bdf8]">
                    <span className="text-sm font-bold text-[#94a3b8]">$</span>
                    <input
                      id="calc-pay-input"
                      inputMode="decimal"
                      value={payAmount}
                      onChange={e => setPayAmount(e.target.value)}
                      placeholder="100"
                      className="min-w-0 flex-1 bg-transparent text-sm font-extrabold text-white placeholder:text-white/40 outline-none sm:text-base"
                    />
                  </div>
                </div>

                <div className="grid grid-cols-2 gap-2 self-end">
                  {TOKEN_OPTIONS.map(({ id, symbol, network, Icon }) => {
                    const active = currency === id
                    return (
                      <button
                        key={id}
                        type="button"
                        onClick={() => setCurrency(id)}
                        className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2 text-left transition ${
                          active
                            ? 'border-[#38bdf8] bg-[#0e295c] text-white shadow-[0_0_18px_rgba(56,189,248,0.28)]'
                            : 'border-white/15 bg-[#070e20] text-[#94a3b8] hover:border-[#587fff]/50 hover:text-white'
                        }`}
                      >
                        <Icon className="h-5 w-5" />
                        <span className="min-w-0">
                          <span className="block text-[11px] font-extrabold leading-tight text-white">{symbol}</span>
                          <span className="block text-[9px] font-semibold text-[#94a3b8]">{network}</span>
                        </span>
                      </button>
                    )
                  })}
                </div>
              </div>

              {/* Presale Phase Dropdown + Current Price */}
              <div className="mt-4 grid grid-cols-2 gap-2.5">
                <div>
                  <label htmlFor="calc-phase-select" className="mb-1.5 block text-[11px] font-medium text-[#cbd5e1]">
                    Presale Phase
                  </label>
                  <div className="relative">
                    <select
                      id="calc-phase-select"
                      value={selectedPhaseId}
                      onChange={e => setSelectedPhaseId(e.target.value)}
                      className="w-full appearance-none rounded-xl border border-white/15 bg-[#091228] px-3 py-2.5 pr-8 text-xs font-bold text-white outline-none focus:border-[#38bdf8] sm:text-sm"
                    >
                      {PHASE_OPTIONS.map(phase => (
                        <option key={phase.id} value={phase.id} className="bg-[#060d20] text-white">
                          {phase.id}
                        </option>
                      ))}
                    </select>
                    <ChevronDown
                      size={15}
                      className="pointer-events-none absolute right-2.5 top-1/2 -translate-y-1/2 text-[#94a3b8]"
                    />
                  </div>
                </div>

                <div>
                  <p className="mb-1.5 text-[11px] font-medium text-[#cbd5e1]">Current Price</p>
                  <div className="rounded-xl border border-white/15 bg-[#091228] px-3 py-2.5 text-xs font-extrabold text-white sm:text-sm">
                    ${activePhase.price.toFixed(4)}
                  </div>
                </div>
              </div>

              {/* You Will Receive */}
              <div className="mt-4">
                <p className="mb-1.5 text-[11px] font-medium text-[#cbd5e1]">You Will Receive</p>
                <div className="flex items-center gap-3 rounded-xl border border-[#587fff]/30 bg-[#091228] px-3.5 py-3">
                  <CiperaCoinIcon className="h-7 w-7" />
                  <p className="min-w-0 flex-1 truncate text-lg font-black text-white sm:text-xl">
                    {receiveTokens} <span className="text-base font-extrabold text-[#cbd5e1]">CIP</span>
                  </p>
                </div>
              </div>

              {/* Min Buy / Max Buy / Listing Price */}
              <div className="mt-4 grid grid-cols-3 gap-2 text-center">
                <div>
                  <p className="text-[11px] font-medium text-[#94a3b8]">Min Buy</p>
                  <p className="mt-0.5 text-xs font-extrabold text-white sm:text-sm">$100</p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#94a3b8]">Max Buy</p>
                  <p className="mt-0.5 text-xs font-extrabold text-white sm:text-sm">$100,000</p>
                </div>
                <div>
                  <p className="text-[11px] font-medium text-[#94a3b8]">Next Phase</p>
                  <p className="mt-0.5 text-xs font-extrabold text-white sm:text-sm">$0.1500</p>
                </div>
              </div>
            </div>

            {/* Buy CIP Tokens CTA */}
            <button
              type="button"
              onClick={scrollToBuy}
              className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#135ad8] via-[#2176f7] to-[#1d6ff2] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_8px_26px_rgba(33,118,247,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(56,189,248,0.45)] sm:text-base"
            >
              <ShoppingCart size={17} />
              <span>Buy CIP Tokens</span>
              <ArrowRight size={16} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
