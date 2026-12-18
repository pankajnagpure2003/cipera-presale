import { useEffect, useMemo, useState } from 'react'
import { ArrowRight, BarChart3, Calculator, ChevronDown, Layers3, ShoppingCart, Users } from 'lucide-react'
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
              <div>
                <div className="flex items-center gap-2.5 text-xs font-bold uppercase tracking-wider text-[#cbd5e1]">
                  <Layers3 size={18} className="text-[#38bdf8]" />
                  <span>Total Raised</span>
                </div>
                <p className="mt-4 text-3xl font-black tracking-tight text-white sm:text-[2rem]">$0.00</p>
              </div>

              <div className="mt-6">
                <div className="flex items-center justify-between text-xs font-semibold">
                  <span className="text-[#cbd5e1]">Sale Progress</span>
                  <span className="text-white">0%</span>
                </div>
                <div
                  className="mt-2 h-3 overflow-hidden rounded-full bg-[#131d38]"
                  role="progressbar"
                  aria-label="Sale progress"
                  aria-valuemin="0"
                  aria-valuemax="100"
                  aria-valuenow="0"
                >
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-[#1d6ff2] to-[#38bdf8]"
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

              <div className="mt-6 flex items-end justify-between gap-4">
                <div>
                  <p className="text-3xl font-black tracking-tight text-white sm:text-4xl">0</p>
                  <p className="mt-1 text-xs font-medium text-[#94a3b8]">Verified Presale Wallets</p>
                </div>
                <Users size={64} className="shrink-0 text-[#587fff]/15" aria-hidden="true" />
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
