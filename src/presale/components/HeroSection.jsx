import { useEffect, useId, useMemo, useState } from 'react'
import { ArrowUpDown, CalendarDays, Layers3, Users, Wallet } from 'lucide-react'
import { UsdcIcon, UsdtIcon } from './PresaleCard'

const PRICE = 0.10
const MAX_AMOUNT = '100000'
const TOTAL_SUPPLY = 20_000_000

const PAYMENT_OPTIONS = [
  { id: 'USDT', label: 'USDT (BEP-20)', Icon: UsdtIcon },
  { id: 'USDC', label: 'USDC (Base)', Icon: UsdcIcon }
]

const HERO_STATS = [
  { value: '20,000,000', label: 'Total Sale', Icon: Layers3 },
  { value: '120 Days', label: 'Token Release', Icon: CalendarDays },
  { value: '5%', label: 'Referral Reward', Icon: Users }
]

export function CiperaCoinIcon({ className = 'h-7 w-7' }) {
  const uid = useId().replace(/:/g, '')
  const gradId = `cipera-mini-${uid}`
  return (
    <svg viewBox="0 0 100 100" className={`shrink-0 ${className}`} aria-hidden="true">
      <defs>
        <linearGradient id={gradId} x1="15%" y1="10%" x2="85%" y2="90%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#2563eb" />
          <stop offset="100%" stopColor="#1d4ed8" />
        </linearGradient>
      </defs>
      <circle cx="50" cy="50" r="46" fill={`url(#${gradId})`} stroke="#93c5fd" strokeWidth="3" />
      <g transform="rotate(20 50 50)">
        <path
          d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z"
          fill="none"
          stroke="#ffffff"
          strokeWidth="6.4"
          strokeLinejoin="round"
        />
      </g>
    </svg>
  )
}

function BgCoin3D({ className = 'h-14 w-14', tilt = -14, edgeOffset = -7, withRings = false }) {
  const uid = useId().replace(/:/g, '')
  const rimId = `bg-rim-${uid}`
  const faceId = `bg-face-${uid}`
  const orbitId = `bg-orbit-${uid}`

  return (
    <svg viewBox="0 0 220 220" className={className} aria-hidden="true">
      <defs>
        <linearGradient id={rimId} x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="50%" stopColor="#1d4ed8" />
          <stop offset="100%" stopColor="#0a2878" />
        </linearGradient>
        <radialGradient id={faceId} cx="35%" cy="30%" r="74%">
          <stop offset="0%" stopColor="#60a5fa" />
          <stop offset="45%" stopColor="#1d6ff2" />
          <stop offset="100%" stopColor="#0d3fa6" />
        </radialGradient>
        {withRings && (
          <linearGradient id={orbitId} x1="0%" y1="50%" x2="100%" y2="50%">
            <stop offset="0%" stopColor="#38bdf8" stopOpacity="0.1" />
            <stop offset="50%" stopColor="#bae6fd" stopOpacity="0.95" />
            <stop offset="100%" stopColor="#38bdf8" stopOpacity="0.1" />
          </linearGradient>
        )}
      </defs>
      {withRings && (
        <>
          <ellipse cx="110" cy="176" rx="84" ry="20" fill="none" stroke={`url(#${orbitId})`} strokeWidth="2.8" />
          <ellipse cx="110" cy="176" rx="56" ry="13" fill="rgba(56, 189, 248, 0.16)" stroke="#7dd3fc" strokeWidth="2" />
        </>
      )}
      <g transform={`rotate(${tilt} 110 104)`}>
        <ellipse cx={110 + edgeOffset} cy="106" rx="58" ry="64" fill={`url(#${rimId})`} />
        <ellipse cx="110" cy="104" rx="58" ry="64" fill={`url(#${faceId})`} stroke="#93c5fd" strokeWidth="3" />
        <ellipse cx="110" cy="104" rx="49" ry="55" fill="none" stroke="rgba(224,242,254,0.35)" strokeWidth="1.6" />
        <g transform="translate(110 104) scale(1.02 1.12) rotate(20) translate(-50 -50)">
          <path d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z" fill="none" stroke="#ffffff" strokeWidth="6.4" strokeLinejoin="round" />
        </g>
      </g>
    </svg>
  )
}

function HeroCosmicBackground() {
  return (
    <>
      {/* Subtle square grid overlay */}
      <div className="hero-grid-overlay pointer-events-none absolute inset-0" aria-hidden="true" />

      {/* Giant faint CIPERA watermark emblem */}
      <svg
        viewBox="0 0 100 100"
        className="pointer-events-none absolute left-[35%] top-[16%] hidden h-64 w-64 opacity-[0.07] lg:block xl:h-72 xl:w-72"
        aria-hidden="true"
      >
        <g transform="rotate(18 50 50)">
          <path
            d="M44.5 16.5 H54.5 V26.8 C60.5 28.2 65.5 31.6 69.2 36.2 L51.5 50 L69.2 63.8 C65.5 68.4 60.5 71.8 54.5 73.2 V83.5 H44.5 V73.2 C33.2 70.9 25 61.3 25 50 C25 38.7 33.2 29.1 44.5 26.8 Z"
            fill="none"
            stroke="#93c5fd"
            strokeWidth="5.2"
            strokeLinejoin="round"
          />
        </g>
      </svg>

      {/* Glowing bottom neon-blue particle waves */}
      <div className="pointer-events-none absolute inset-x-0 top-[205px] z-10 overflow-hidden leading-none sm:top-auto sm:bottom-0" aria-hidden="true">
        <svg viewBox="0 0 1440 240" preserveAspectRatio="none" className="h-32 w-[145%] -translate-x-[15%] sm:h-52 sm:w-full sm:translate-x-0 lg:h-64">
          <defs>
            <linearGradient id="bg-wave-ribbon" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.25" />
              <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.95" />
              <stop offset="60%" stopColor="#93c5fd" stopOpacity="0.9" />
              <stop offset="88%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.2" />
            </linearGradient>
            <linearGradient id="bg-wave-fill" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#08245e" stopOpacity="0.65" />
              <stop offset="50%" stopColor="#0f3c91" stopOpacity="0.45" />
              <stop offset="100%" stopColor="#040d24" stopOpacity="0.8" />
            </linearGradient>
            <filter id="bg-wave-glow" x="-10%" y="-40%" width="120%" height="180%">
              <feGaussianBlur stdDeviation="4" result="blur" />
              <feMerge>
                <feMergeNode in="blur" />
                <feMergeNode in="SourceGraphic" />
              </feMerge>
            </filter>
          </defs>

          <path
            d="M0,100 C240,176 520,42 840,124 C1120,194 1285,98 1440,70 L1440,240 L0,240 Z"
            fill="url(#bg-wave-fill)"
          />
          <path
            d="M0,104 C240,178 520,46 840,126 C1120,194 1285,102 1440,74"
            fill="none"
            stroke="url(#bg-wave-ribbon)"
            strokeWidth="3.2"
            filter="url(#bg-wave-glow)"
          />
          <path
            d="M0,136 C300,72 540,188 900,106 C1140,50 1310,120 1440,100"
            fill="none"
            stroke="url(#bg-wave-ribbon)"
            strokeWidth="2.2"
            opacity="0.72"
            strokeDasharray="3 7"
          />
          <path
            d="M0,156 C310,98 560,200 920,126 C1160,76 1320,138 1440,120"
            fill="none"
            stroke="#60a5fa"
            strokeWidth="1.6"
            opacity="0.55"
            strokeDasharray="2 6"
          />
          <path
            d="M0,224 C360,238 1080,238 1440,224 L1440,240 L0,240 Z"
            fill="#000000"
          />
        </svg>
      </div>


    </>
  )
}

export default function HeroSection({ onConnect, connected }) {
  const [currency, setCurrency] = useState('USDT')
  const [amount, setAmount] = useState('')
  const [remainingSupply, setRemainingSupply] = useState(0)

  useEffect(() => {
    const duration = 1200
    const startTime = performance.now()
    let frameId

    const animate = currentTime => {
      const progress = Math.min((currentTime - startTime) / duration, 1)
      const easedProgress = 1 - Math.pow(1 - progress, 3)
      setRemainingSupply(Math.round(TOTAL_SUPPLY * easedProgress))

      if (progress < 1) {
        frameId = window.requestAnimationFrame(animate)
      }
    }

    frameId = window.requestAnimationFrame(animate)
    return () => window.cancelAnimationFrame(frameId)
  }, [])

  const receiveText = useMemo(() => {
    const value = Number(amount)
    if (!Number.isFinite(value) || value <= 0) return '0.00000'
    const cip = value / PRICE
    return cip.toLocaleString('en-US', {
      minimumFractionDigits: Number.isInteger(cip) ? 2 : 2,
      maximumFractionDigits: 5
    })
  }, [amount])

  const swapCurrency = () => {
    setCurrency(prev => (prev === 'USDT' ? 'USDC' : 'USDT'))
  }

  return (
    <section
      id="home"
      className="hero-cosmic-bg relative overflow-hidden px-4 pb-20 pt-32 sm:px-6 sm:pb-28 sm:pt-36 lg:pb-36 lg:pt-40"
    >
      <HeroCosmicBackground />

      <div className="relative z-20 mx-auto max-w-7xl">
        <div className="grid items-start gap-12 sm:gap-10 lg:grid-cols-[1.08fr_0.92fr] lg:items-center lg:gap-12">
          {/* Left Side: Badge, Display Headline, 3 Stat Cards */}
          <div className="min-w-0 text-center lg:text-left">
            {/* Pill Badge */}
            <div className="mobile-heading-reveal inline-flex items-center gap-2 rounded-full border border-[#38bdf8]/45 bg-[#07183c]/85 px-3.5 py-1 shadow-[0_0_20px_rgba(56,189,248,0.2)] sm:px-4 sm:py-1.5">
              <span className="h-2 w-2 rounded-full bg-[#38bdf8] shadow-[0_0_10px_#38bdf8]" />
              <span className="text-[10px] font-extrabold tracking-widest text-blue-100 sm:text-[11px]">
                CIPERA TOKEN PRESALE
              </span>
            </div>

            <h1 className="mobile-heading-reveal mt-4 font-black uppercase italic leading-[1.05] tracking-tight text-white sm:mt-5">
              <span className="block text-[clamp(1.32rem,6.6vw,2.2rem)] sm:text-5xl lg:text-[3.1rem] xl:text-[3.65rem]">
                <span className="block whitespace-nowrap [text-shadow:0_0_28px_rgba(56,189,248,0.28)]">
                  CIPERA TOKEN
                </span>
                <span className="mt-1.5 flex items-center justify-center gap-2 whitespace-nowrap sm:mt-2 sm:gap-3 lg:justify-start">
                  <span className="[text-shadow:0_0_28px_rgba(56,189,248,0.28)]">PRESALE IS</span>
                  <span className="live-word-badge relative inline-flex items-center rounded-xl border border-[#38bdf8]/80 bg-[#072052]/55 px-2.5 py-0.5 pr-5 shadow-[0_0_24px_rgba(56,189,248,0.38)] backdrop-blur-sm sm:rounded-2xl sm:px-4 sm:pr-7 sm:shadow-[0_0_28px_rgba(56,189,248,0.38)]">
                    <span className="live-text-shimmer pr-0.5 sm:pr-1">LIVE</span>
                    <span
                      className="pointer-events-none absolute right-1.5 top-1.5 flex h-2 w-2 items-center justify-center sm:right-2.5 sm:top-2 sm:h-2.5 sm:w-2.5"
                      aria-hidden="true"
                    >
                      <span className="absolute inline-flex h-[180%] w-[180%] animate-ping rounded-full bg-red-500 opacity-85" />
                      <span className="live-dot-core relative inline-flex h-full w-full rounded-full bg-red-500" />
                    </span>
                  </span>
                </span>
                {/* Bottom glowing cyan accent swoosh */}
                <span
                  className="mx-auto mt-2.5 block h-[2px] w-44 bg-gradient-to-r from-transparent via-[#38bdf8] to-transparent shadow-[0_0_14px_#38bdf8] sm:w-64 lg:mx-0"
                  aria-hidden="true"
                />
              </span>
            </h1>

            {/* 3 Bottom Glassmorphic Stat Cards */}
            <div className="mx-auto mt-10 hidden max-w-xl grid-cols-3 gap-2 sm:grid sm:gap-3 lg:mx-0">
              {HERO_STATS.map(({ value, label, Icon }) => (
                <div
                  key={label}
                  className="flex min-w-0 items-center gap-1 rounded-xl border border-[#587fff]/30 bg-[#070d1e]/85 px-1.5 py-2.5 text-left backdrop-blur-md sm:gap-3 sm:px-3.5 sm:py-3"
                >
                  <span className="grid h-6 w-6 shrink-0 place-items-center rounded-lg bg-[#102048] text-[#38bdf8] sm:h-9 sm:w-9">
                    <Icon size={14} className="sm:h-[18px] sm:w-[18px]" />
                  </span>
                  <div className="min-w-0">
                    <p className="truncate text-[11px] font-extrabold text-white sm:text-base">{value}</p>
                    <p className="truncate text-[9px] font-medium text-[#94a3b8] sm:text-[11px]">{label}</p>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="pointer-events-none absolute left-1/2 top-[120px] z-10 -translate-x-1/2 sm:hidden" aria-hidden="true">
            <div className="animate-float-slow">
              <BgCoin3D
                className="h-24 w-24 drop-shadow-[0_20px_42px_rgba(56,189,248,0.5)]"
                tilt={10}
                edgeOffset={-9}
                withRings
              />
            </div>
          </div>

          {/* Right Side (Bottom on Mobile): Buy CIP Tokens Widget */}
          <div id="buy" className="mx-auto w-full min-w-0 max-w-[490px] scroll-mt-24 lg:ml-auto lg:mr-3 xl:mr-6">
            <div className="hero-buy-card relative rounded-2xl p-4 sm:p-6">
              {/* Top & Bottom subtle blue edge glow lines */}
              <div
                className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent"
                aria-hidden="true"
              />
              <div
                className="pointer-events-none absolute inset-x-10 bottom-0 h-px bg-gradient-to-r from-transparent via-[#38bdf8]/80 to-transparent"
                aria-hidden="true"
              />

              {/* Header: Buy CIP Tokens + Live */}
              <div className="flex items-center justify-between gap-3">
                <h2 className="text-xl font-extrabold tracking-tight text-white sm:text-2xl">
                  Buy CIP Tokens
                </h2>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/45 bg-emerald-950/65 px-3 py-0.5 text-xs font-bold text-emerald-400">
                  <span className="h-2 w-2 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                  Live
                </span>
              </div>

              {/* Split Blue Price Header */}
              <div className="mt-4 grid grid-cols-2 divide-x divide-white/20 overflow-hidden rounded-xl border border-[#587fff]/45 bg-gradient-to-r from-[#1742b8] via-[#1f57db] to-[#1742b8]">
                <div className="px-3 py-2.5 text-center">
                  <p className="text-[11px] font-medium text-blue-100/90 sm:text-xs">Presale Price</p>
                  <p className="mt-0.5 text-base font-extrabold text-white sm:text-lg">$0.1000</p>
                </div>
                <div className="px-3 py-2.5 text-center">
                  <p className="text-[11px] font-medium text-blue-100/90 sm:text-xs">Next Price</p>
                  <p className="mt-0.5 text-base font-extrabold text-white sm:text-lg">$0.1500</p>
                </div>
              </div>

              {/* Big Centered Remaining Supply */}
              <p className="mt-4 text-center text-xl font-black tracking-tight text-white min-[380px]:text-2xl sm:text-[1.65rem]">
                <span className="inline-block min-w-[7.5ch] text-[#60a5fa] tabular-nums">
                  {remainingSupply.toLocaleString('en-US')}
                </span>{' '}
                CIP REMAINING
              </p>

              {/* Sale Progress */}
              <div className="mt-3.5">
                <div className="flex items-center justify-between gap-2 text-xs">
                  <span className="font-medium text-[#cbd5e1]">Sale Progress</span>
                  <span className="font-semibold text-[#cbd5e1]">0 / 20,000,000 CIP</span>
                </div>
                <div className="mt-1.5 flex items-center gap-3">
                  <div
                    className="relative h-2.5 flex-1 overflow-hidden rounded-full border border-[#587fff]/30 bg-[#151d33]"
                    role="progressbar"
                    aria-label="Sale progress"
                    aria-valuemin="0"
                    aria-valuemax="100"
                    aria-valuenow="0"
                  >
                    {/* Live sweeping energy beam along progress track */}
                    <div
                      className="live-progress-beam pointer-events-none absolute inset-y-0 left-0 w-2/5 rounded-full shadow-[0_0_12px_rgba(56,189,248,0.85)]"
                      aria-hidden="true"
                    />
                    <div
                      className="relative z-10 h-full rounded-full bg-gradient-to-r from-[#2563eb] to-[#38bdf8]"
                      style={{ width: '0%' }}
                    />
                  </div>
                  <span className="text-xs font-bold text-white">0%</span>
                </div>
              </div>

              {/* Payment Token Selector: USDT (BEP-20) & USDC (Base) */}
              <div className="mt-4 grid grid-cols-2 gap-2 sm:gap-2.5">
                {PAYMENT_OPTIONS.map(({ id, label, Icon }) => {
                  const active = currency === id
                  return (
                    <button
                      key={id}
                      type="button"
                      onClick={() => setCurrency(id)}
                      className={`flex items-center justify-center gap-1.5 rounded-xl border px-2 py-2.5 text-[11px] font-bold transition min-[390px]:gap-2 min-[390px]:px-2.5 min-[390px]:text-xs sm:text-sm ${active
                        ? 'border-[#7dd3fc]/70 bg-gradient-to-r from-[#1460dc] to-[#1e82f5] text-white shadow-[0_0_22px_rgba(37,99,235,0.45)]'
                        : 'border-white/15 bg-[#080e20] text-[#cbd5e1] hover:border-[#587fff]/50 hover:text-white'
                        }`}
                    >
                      <Icon className="h-4 w-4 min-[390px]:h-5 min-[390px]:w-5" />
                      <span className="whitespace-nowrap">{label}</span>
                    </button>
                  )
                })}
              </div>

              {/* You Pay + Swap + You Will Receive */}
              <div className="mt-4 grid grid-cols-1 items-end gap-2.5 min-[460px]:grid-cols-[1fr_auto_1fr]">
                {/* You Pay */}
                <div className="min-w-0">
                  <label htmlFor="hero-pay-input" className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">
                    You Pay
                  </label>
                  <div className="flex items-center gap-1.5 rounded-xl border border-white/15 bg-[#0b1224] px-2.5 py-2 focus-within:border-[#38bdf8]">
                    <input
                      id="hero-pay-input"
                      inputMode="decimal"
                      placeholder="0.00"
                      value={amount}
                      onChange={e => setAmount(e.target.value)}
                      className="min-w-0 flex-1 bg-transparent text-sm font-bold text-white placeholder:text-white/45 outline-none sm:text-base"
                      aria-label="You pay amount"
                    />
                    <button
                      type="button"
                      onClick={() => setAmount(MAX_AMOUNT)}
                      className="shrink-0 rounded-lg bg-[#1d6ff2] px-2.5 py-1 text-xs font-bold text-white transition hover:bg-[#1558cc]"
                    >
                      Max
                    </button>
                  </div>
                </div>

                {/* Swap Toggle */}
                <div className="flex justify-center">
                  <button
                    type="button"
                    onClick={swapCurrency}
                    title="Switch between USDT (BEP-20) and USDC (Base)"
                    aria-label="Switch payment token"
                    className="grid h-9 w-9 place-items-center rounded-lg border border-white/15 bg-[#0b1224] text-[#93c5fd] transition hover:border-[#38bdf8] hover:text-white"
                  >
                    <ArrowUpDown size={15} />
                  </button>
                </div>

                {/* You Will Receive */}
                <div className="min-w-0">
                  <p className="mb-1.5 block text-xs font-medium text-[#cbd5e1]">You Will Receive</p>
                  <div className="flex items-center gap-2 rounded-xl border border-white/15 bg-[#0b1224] px-2.5 py-2">
                    <CiperaCoinIcon className="h-6 w-6" />
                    <p className="min-w-0 flex-1 truncate text-sm font-extrabold text-white sm:text-base">
                      {receiveText} <span className="text-[#cbd5e1]">CIP</span>
                    </p>
                  </div>
                </div>
              </div>

              {/* Min / Max Limit Line */}
              <p className="mt-3.5 text-center text-[11px] font-medium text-[#cbd5e1]/80">
                Min: 100 USDT/USDC &nbsp;|&nbsp; Max: 100,000 USDT/USDC
              </p>

              {/* Connect Wallet CTA */}
              <button
                type="button"
                onClick={onConnect}
                className="mt-3.5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#135ad8] via-[#2176f7] to-[#1d6ff2] px-5 py-3.5 text-sm font-extrabold text-white shadow-[0_8px_26px_rgba(33,118,247,0.48)] transition hover:-translate-y-0.5 hover:shadow-[0_12px_32px_rgba(56,189,248,0.45)] sm:text-base"
              >
                <Wallet size={17} />
                <span>{connected ? 'Wallet Connected' : 'Connect Wallet'}</span>
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
