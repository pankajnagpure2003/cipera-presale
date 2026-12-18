import { useMemo, useState } from 'react'
import { Check, ChevronRight, Layers3, Wallet } from 'lucide-react'
import { CiperaCoinIcon } from './HeroSection'
import { UsdcIcon, UsdtIcon } from './PresaleCard'

const PRICE = 0.10

function MetaMaskIcon({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      {/* Ears & top head */}
      <polygon points="27.2,3.6 17.8,10.6 19.6,6.4" fill="#E17726" stroke="#E17726" strokeWidth="0.4" strokeLinejoin="round" />
      <polygon points="4.8,3.6 14.1,10.7 12.4,6.4" fill="#E27625" stroke="#E27625" strokeWidth="0.4" strokeLinejoin="round" />
      {/* Cheeks */}
      <polygon points="23.8,21.4 21.3,25.2 26.7,26.7 28.2,21.5" fill="#E27625" stroke="#E27625" strokeWidth="0.4" strokeLinejoin="round" />
      <polygon points="3.8,21.5 5.3,26.7 10.7,25.2 8.2,21.4" fill="#E27625" stroke="#E27625" strokeWidth="0.4" strokeLinejoin="round" />
      {/* Face facets */}
      <polygon points="10.4,14.5 8.9,16.8 14.2,17.1 14,11.3" fill="#E27625" />
      <polygon points="21.6,14.5 17.9,11.2 17.8,17.1 23.1,16.8" fill="#E27625" />
      <polygon points="10.7,25.2 13.9,23.6 11.1,21.5" fill="#E27625" />
      <polygon points="18.1,23.6 21.3,25.2 20.9,21.5" fill="#E27625" />
      {/* Lower snout shading */}
      <polygon points="21.3,25.2 18.1,23.6 18.4,25.7 18.3,26.6" fill="#D5BFB2" />
      <polygon points="10.7,25.2 13.7,26.6 13.6,25.7 13.9,23.6" fill="#D5BFB2" />
      {/* Nose */}
      <polygon points="13.8,19.7 11.1,18.9 13,18" fill="#233447" />
      <polygon points="18.2,19.7 19,18 20.9,18.9" fill="#233447" />
      {/* Jaw & muzzle */}
      <polygon points="10.7,25.2 11.2,21.4 8.2,21.5" fill="#CC6228" />
      <polygon points="20.8,21.4 21.3,25.2 23.8,21.5" fill="#CC6228" />
      <polygon points="23.1,16.8 17.8,17.1 18.2,19.7 19,18 20.9,18.9" fill="#CC6228" />
      <polygon points="11.1,18.9 13,18 13.8,19.7 14.2,17.1 8.9,16.8" fill="#CC6228" />
      {/* Side brow */}
      <polygon points="8.9,16.8 11.1,21.5 11.1,18.9" fill="#E27525" />
      <polygon points="20.9,18.9 20.9,21.5 23.1,16.8" fill="#E27525" />
      {/* Forehead & bridge */}
      <polygon points="14.2,17.1 13.8,19.7 14.4,23.1 14.5,18.5" fill="#F5841F" />
      <polygon points="17.8,17.1 17.5,18.5 17.6,23.1 18.2,19.7" fill="#F5841F" />
      <polygon points="18.2,19.7 17.6,23.1 18.1,23.6 20.9,21.5 20.9,18.9" fill="#F5841F" />
      <polygon points="11.1,18.9 11.1,21.5 13.9,23.6 14.4,23.1 13.8,19.7" fill="#F5841F" />
      {/* Snout highlight & dark nose tip */}
      <polygon points="18.3,26.6 18.4,25.7 18.1,25.4 13.9,25.4 13.6,25.7 13.7,26.6 10.7,25.2 11.8,26.1 13.9,27.5 18.1,27.5 20.2,26.1 21.3,25.2" fill="#C0AC9D" />
      <polygon points="18.1,23.6 17.6,23.1 14.4,23.1 13.9,23.6 13.6,25.7 13.9,25.4 18.1,25.4 18.4,25.7" fill="#161616" />
      {/* Outer dark fur */}
      <polygon points="27.6,11.1 28.4,7.2 27.2,3.6 18.1,10.3 21.6,13.3 26.5,14.8 27.6,13.5 27.1,13.1 27.9,12.4 27.3,11.9 28.1,11.4" fill="#763E1A" />
      <polygon points="3.6,7.2 4.4,11.1 3.9,11.4 4.7,11.9 4.1,12.4 4.9,13.1 4.4,13.5 5.5,14.8 10.4,13.3 13.9,10.3 4.8,3.6" fill="#763E1A" />
      {/* Inner brow accents */}
      <polygon points="26.5,14.8 21.6,13.3 23.1,16.8 20.9,21.5 23.8,21.4 28.2,21.5" fill="#F5841F" />
      <polygon points="10.4,13.3 5.5,14.8 3.8,21.5 8.2,21.4 11.1,21.5 8.9,16.8" fill="#F5841F" />
      <polygon points="17.8,17.1 18.1,10.3 19.6,6.4 12.4,6.4 13.9,10.3 14.2,17.1 14.4,18.6 14.4,23.1 17.6,23.1 17.6,18.6" fill="#F5841F" />
    </svg>
  )
}

function TrustWalletIcon({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <defs>
        <linearGradient id="trust-shield-grad" x1="0%" y1="0%" x2="100%" y2="100%">
          <stop offset="0%" stopColor="#0500FF" />
          <stop offset="100%" stopColor="#3B82F6" />
        </linearGradient>
      </defs>
      {/* Left half of Trust Wallet shield */}
      <path
        d="M16 4.2L6.2 7.5v8.2c0 6.5 4.2 10.5 9.8 12.5V4.2Z"
        fill="#0500FF"
      />
      {/* Right half (lighter blue gradient) */}
      <path
        d="M16 4.2l9.8 3.3v8.2c0 6.5-4.2 10.5-9.8 12.5V4.2Z"
        fill="url(#trust-shield-grad)"
      />
      {/* Inner crisp shield cutout */}
      <path
        d="M16 7.5l-6.6 2.2v5.8c0 4.5 2.8 7.5 6.6 9.1 3.8-1.6 6.6-4.6 6.6-9.1V9.7L16 7.5Z"
        fill="#E8F1FF"
      />
      <path
        d="M16 7.5v17.1c3.8-1.6 6.6-4.6 6.6-9.1V9.7L16 7.5Z"
        fill="#BFDBFE"
      />
    </svg>
  )
}

function WalletConnectIcon({ className = 'h-7 w-7' }) {
  return (
    <svg viewBox="0 0 32 32" className={className} aria-hidden="true">
      <path
        fill="#FFFFFF"
        d="M9.6 12.7c3.5-3.4 9.3-3.4 12.8 0l.4.4c.2.2.2.5 0 .7l-1.5 1.4c-.1.1-.3.1-.4 0l-.6-.6c-2.5-2.4-6.4-2.4-8.9 0l-.6.6c-.1.1-.3.1-.4 0L8.9 13.8c-.2-.2-.2-.5 0-.7l.7-.4Zm15.8 2.9 1.3 1.3c.2.2.2.5 0 .7l-5.8 5.7c-.2.2-.5.2-.7 0l-4.1-4c-.1-.1-.2-.1-.2 0l-4.1 4c-.2.2-.5.2-.7 0l-5.8-5.7c-.2-.2-.2-.5 0-.7l1.3-1.3c.2-.2.5-.2.7 0l4.1 4c.1.1.2.1.2 0l4.1-4c.2-.2.5-.2.7 0l4.1 4c.1.1.2.1.2 0l4.1-4c.2-.2.5-.2.7 0Z"
      />
    </svg>
  )
}

function WalletArtwork({ active }) {
  return (
    <div className="relative mx-auto flex h-36 w-full max-w-[215px] items-end justify-center pb-2" aria-hidden="true">
      {/* Light beam from center Trust Wallet icon down into wallet */}
      <div className="pointer-events-none absolute top-9 h-10 w-0.5 bg-[linear-gradient(180deg,rgba(125,211,252,0.9),rgba(56,189,248,0))]" />

      {/* Floating Web3 wallet squircles matching reference */}
      <div className="absolute left-3 top-2 grid h-11 w-11 -rotate-12 place-items-center rounded-xl bg-[linear-gradient(160deg,#ffffff_0%,#eef2ff_100%)] shadow-[0_10px_24px_rgba(0,0,0,0.45)] transition duration-300 group-hover:-translate-y-1">
        <MetaMaskIcon className="h-7 w-7" />
      </div>

      <div className="absolute top-0 grid h-12 w-12 place-items-center rounded-xl bg-[linear-gradient(180deg,#ffffff_0%,#dbeafe_100%)] shadow-[0_12px_26px_rgba(37,99,235,0.4)] transition duration-300 group-hover:-translate-y-1.5">
        <TrustWalletIcon className="h-8 w-8" />
      </div>

      <div className="absolute right-3 top-2 grid h-11 w-11 rotate-12 place-items-center rounded-xl bg-[linear-gradient(145deg,#3b99fc_0%,#1d6ff2_100%)] shadow-[0_10px_24px_rgba(29,111,242,0.5)] transition duration-300 group-hover:-translate-y-1">
        <WalletConnectIcon className="h-7 w-7" />
      </div>

      {/* Glowing orbital ring */}
      <div
        className={`pointer-events-none absolute bottom-1 h-14 w-40 rounded-full border border-[#38bdf8]/50 transition duration-300 ${
          active ? 'scale-105 border-[#7dd3fc] shadow-[0_0_24px_rgba(56,189,248,0.45)]' : ''
        }`}
      />

      {/* 3D Blue Wallet */}
      <div className="relative flex h-20 w-28 items-center justify-center rounded-2xl border border-[#7dd3fc]/50 bg-[linear-gradient(135deg,#3b82f6_0%,#1d5bd8_55%,#113596_100%)] shadow-[0_14px_30px_rgba(37,99,235,0.45)] transition duration-300 group-hover:scale-105">
        <CiperaCoinIcon className="h-8 w-8 shadow-md" />
        <div className="absolute -right-2 flex h-7 w-7 items-center justify-center rounded-lg border border-[#93c5fd]/50 bg-[#2563eb] shadow-md">
          <span className="h-2 w-2 rounded-full bg-[#bae6fd]" />
        </div>
      </div>
    </div>
  )
}

function StepConnector() {
  return (
    <div className="hidden items-center justify-center lg:flex" aria-hidden="true">
      <span className="grid h-8 w-8 place-items-center rounded-full border border-[#587fff]/45 bg-[#081536] text-[#60a5fa] shadow-[0_0_16px_rgba(56,189,248,0.28)]">
        <ChevronRight size={16} />
      </span>
    </div>
  )
}

export default function HowToParticipate({ onConnect }) {
  const [activeStep, setActiveStep] = useState(0)
  const [selectedToken, setSelectedToken] = useState('USDT')
  const [sliderAmount, setSliderAmount] = useState(100)

  const estimatedCip = useMemo(() => {
    return Math.floor(sliderAmount / PRICE).toLocaleString('en-US')
  }, [sliderAmount])

  return (
    <section
      id="participate"
      data-scroll-reveal
      aria-labelledby="how-to-participate-title"
      className="stats-cosmic-bg relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Subtle cosmic grid & bottom wave */}
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-20 w-full sm:h-28">
          <defs>
            <linearGradient id="htp-wave-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.2" />
              <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#60a5fa" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M0,48 C280,96 580,22 920,76 C1180,114 1340,58 1440,42"
            fill="none"
            stroke="url(#htp-wave-line)"
            strokeWidth="2.8"
          />
          <path
            d="M0,72 C320,26 640,104 980,50 C1210,18 1350,62 1440,58"
            fill="none"
            stroke="#38bdf8"
            strokeWidth="1.5"
            opacity="0.45"
            strokeDasharray="2 6"
          />
        </svg>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl">
        {/* Top Centered Section Header */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#587fff]/40 bg-[#081538]/85 px-4 py-1 shadow-[0_0_18px_rgba(37,99,235,0.25)]">
            <Layers3 size={14} className="text-[#38bdf8]" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-100">
              How to Participate
            </span>
          </div>

          <h2
            id="how-to-participate-title"
            className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            How to{' '}
            <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2563eb] bg-clip-text text-transparent">
              Participate
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-[#cbd5e1]/90 sm:text-base">
            Get started with the CIPERA presale in 4 simple steps.
          </p>
        </div>

        {/* 4 Interactive Step Cards with Desktop Arrow Connectors */}
        <div className="mt-10 grid items-stretch gap-4 sm:grid-cols-2 lg:grid-cols-[1fr_auto_1fr_auto_1fr_auto_1fr] lg:gap-3">
          {/* STEP 1: Connect Wallet */}
          <div data-scroll-reveal style={{ '--reveal-delay': '0ms' }} className="flex">
            <div
              onClick={() => setActiveStep(0)}
              className={`stats-card-glass group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1.5 ${
                activeStep === 0
                  ? 'border-[#38bdf8]/80 shadow-[0_0_34px_rgba(56,189,248,0.28)]'
                  : 'hover:border-[#587fff]/60'
              }`}
            >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Step 1
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                  <span className="h-1.5 w-1.5 rounded-full bg-emerald-400" />
                  First
                </span>
              </div>

              <div className="mt-4">
                <WalletArtwork active={activeStep === 0} />
              </div>
            </div>

            <div className="mt-3">
              <h3 className="text-lg font-extrabold text-white">Connect Wallet</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#94a3b8] sm:text-sm">
                Link your Web3 wallet (MetaMask, Trust Wallet, WalletConnect, etc.).
              </p>
            </div>
            </div>
          </div>

          <StepConnector />

          {/* STEP 2: Choose Payment (Interactive Token Switcher) */}
          <div data-scroll-reveal style={{ '--reveal-delay': '90ms' }} className="flex">
            <div
              onClick={() => setActiveStep(1)}
              className={`stats-card-glass group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1.5 ${
                activeStep === 1
                  ? 'border-[#38bdf8]/80 shadow-[0_0_34px_rgba(56,189,248,0.28)]'
                  : 'hover:border-[#587fff]/60'
              }`}
            >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Step 2
                </span>
              </div>

              {/* Dual 3D Pedestal Tokens */}
              <div className="mt-4 grid h-36 grid-cols-2 items-center gap-2.5 pt-2">
                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation()
                    setSelectedToken('USDT')
                    setActiveStep(1)
                  }}
                  className="group/tok flex flex-col items-center focus:outline-none"
                >
                  <div className="relative flex flex-col items-center">
                    <UsdtIcon
                      className={`h-12 w-12 transition duration-300 ${
                        selectedToken === 'USDT'
                          ? 'scale-110 drop-shadow-[0_0_18px_rgba(38,161,123,0.7)]'
                          : 'opacity-80 group-hover/tok:opacity-100'
                      }`}
                    />
                    <div
                      className={`mt-1.5 h-3 w-14 rounded-full border transition ${
                        selectedToken === 'USDT'
                          ? 'border-emerald-400/70 bg-emerald-500/25 shadow-[0_0_16px_rgba(16,185,129,0.5)]'
                          : 'border-white/15 bg-white/5'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2.5 rounded-full border px-2 py-0.5 text-[10px] font-bold transition ${
                      selectedToken === 'USDT'
                        ? 'border-emerald-400/60 bg-emerald-500/20 text-emerald-300'
                        : 'border-white/15 bg-[#081229] text-[#94a3b8]'
                    }`}
                  >
                    USDT (BEP-20)
                  </span>
                </button>

                <button
                  type="button"
                  onClick={e => {
                    e.stopPropagation()
                    setSelectedToken('USDC')
                    setActiveStep(1)
                  }}
                  className="group/tok flex flex-col items-center focus:outline-none"
                >
                  <div className="relative flex flex-col items-center">
                    <UsdcIcon
                      className={`h-12 w-12 transition duration-300 ${
                        selectedToken === 'USDC'
                          ? 'scale-110 drop-shadow-[0_0_18px_rgba(39,117,202,0.75)]'
                          : 'opacity-80 group-hover/tok:opacity-100'
                      }`}
                    />
                    <div
                      className={`mt-1.5 h-3 w-14 rounded-full border transition ${
                        selectedToken === 'USDC'
                          ? 'border-[#38bdf8]/70 bg-[#2563eb]/30 shadow-[0_0_16px_rgba(56,189,248,0.55)]'
                          : 'border-white/15 bg-white/5'
                      }`}
                    />
                  </div>
                  <span
                    className={`mt-2.5 rounded-full border px-2 py-0.5 text-[10px] font-bold transition ${
                      selectedToken === 'USDC'
                        ? 'border-[#38bdf8]/60 bg-[#1d4ed8]/30 text-[#93c5fd]'
                        : 'border-white/15 bg-[#081229] text-[#94a3b8]'
                    }`}
                  >
                    USDC (Base)
                  </span>
                </button>
              </div>
            </div>

            <div className="mt-3">
              <h3 className="text-lg font-extrabold text-white">Choose Payment</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#94a3b8] sm:text-sm">
                Select USDT (BEP-20) or USDC (Base) as your payment token.
              </p>
            </div>
            </div>
          </div>

          <StepConnector />

          {/* STEP 3: Enter Amount (Interactive Live Slider) */}
          <div data-scroll-reveal style={{ '--reveal-delay': '180ms' }} className="flex">
            <div
              onClick={() => setActiveStep(2)}
              className={`stats-card-glass group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1.5 ${
                activeStep === 2
                  ? 'border-[#38bdf8]/80 shadow-[0_0_34px_rgba(56,189,248,0.28)]'
                  : 'hover:border-[#587fff]/60'
              }`}
            >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Step 3
                </span>
              </div>

              {/* Interactive Mini Slider Calculator */}
              <div
                onClick={e => e.stopPropagation()}
                className="mt-4 flex h-36 flex-col justify-between rounded-xl border border-[#587fff]/30 bg-[#060d20]/90 p-3 text-left"
              >
                <div>
                  <p className="text-[10px] font-medium text-[#94a3b8]">Amount</p>
                  <div className="mt-0.5 flex items-baseline justify-between gap-2">
                    <span className="text-lg font-black text-white">{sliderAmount.toLocaleString('en-US')}</span>
                    <span className="text-xs font-bold text-[#93c5fd]">{selectedToken}</span>
                  </div>
                </div>

                <input
                  type="range"
                  min={100}
                  max={2500}
                  step={50}
                  value={sliderAmount}
                  onChange={e => {
                    setSliderAmount(Number(e.target.value))
                    setActiveStep(2)
                  }}
                  aria-label="Simulate purchase amount"
                  className="h-1.5 w-full cursor-pointer appearance-none rounded-full bg-[#132145] accent-[#38bdf8]"
                />

                <div className="rounded-lg border border-white/10 bg-[#0b1633] px-2.5 py-1.5">
                  <p className="text-[9px] font-medium text-[#94a3b8]">You will receive</p>
                  <div className="mt-0.5 flex items-center gap-1.5">
                    <CiperaCoinIcon className="h-4 w-4" />
                    <span className="text-xs font-extrabold text-white">{estimatedCip} CIP</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="mt-3">
              <h3 className="text-lg font-extrabold text-white">Enter Amount</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#94a3b8] sm:text-sm">
                Enter the amount you want to invest and see your CIP tokens instantly.
              </p>
            </div>
            </div>
          </div>

          <StepConnector />

          {/* STEP 4: Confirm Purchase */}
          <div data-scroll-reveal style={{ '--reveal-delay': '270ms' }} className="flex">
            <div
              onClick={() => setActiveStep(3)}
              className={`stats-card-glass group flex w-full cursor-pointer flex-col justify-between rounded-2xl p-5 text-center transition duration-300 hover:-translate-y-1.5 ${
                activeStep === 3
                  ? 'border-[#38bdf8]/80 shadow-[0_0_34px_rgba(56,189,248,0.28)]'
                  : 'hover:border-[#587fff]/60'
              }`}
            >
            <div>
              <div className="flex items-center justify-between gap-2">
                <span className="rounded-full bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] px-3 py-1 text-[10px] font-extrabold uppercase tracking-wider text-white">
                  Step 4
                </span>
                <span className="inline-flex items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-950/60 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                  <Check size={11} />
                  Complete
                </span>
              </div>

              {/* Receipt & Stacked CIP Coins Artwork */}
              <div className="relative mx-auto mt-4 flex h-36 max-w-[210px] items-center justify-center" aria-hidden="true">
                <div className="relative -translate-x-3 rounded-xl border border-[#587fff]/35 bg-[linear-gradient(180deg,rgba(15,36,84,0.92),rgba(7,17,42,0.96))] px-4 py-3.5 shadow-[0_12px_28px_rgba(0,0,0,0.5)] transition duration-300 group-hover:scale-105">
                  <div className="mx-auto grid h-9 w-9 place-items-center rounded-full bg-emerald-500 text-white shadow-[0_0_18px_rgba(16,185,129,0.75)]">
                    <Check size={18} strokeWidth={3} />
                  </div>
                  <p className="mt-2 whitespace-nowrap text-[11px] font-bold text-white">Purchase Successful</p>
                  <div className="mx-auto mt-1.5 h-1.5 w-16 rounded-full bg-white/20" />
                </div>

                {/* Stacked CIP Coins */}
                <div className="absolute bottom-2 right-2 flex flex-col items-center">
                  <CiperaCoinIcon className="h-9 w-9 translate-y-2 shadow-lg transition duration-300 group-hover:-translate-y-0.5" />
                  <CiperaCoinIcon className="h-9 w-9 shadow-lg" />
                </div>
              </div>
            </div>

            <div className="mt-3">
              <h3 className="text-lg font-extrabold text-white">Confirm Purchase</h3>
              <p className="mt-1.5 text-xs leading-5 text-[#94a3b8] sm:text-sm">
                Review the details and confirm the transaction in your wallet.
              </p>
            </div>
            </div>
          </div>
        </div>

        {/* Bottom CTA Bar */}
        <div className="mt-10 flex justify-center">
          <div className="inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl border border-[#587fff]/35 bg-[#07112b]/90 px-5 py-3 shadow-[0_0_30px_rgba(37,99,235,0.22)] backdrop-blur-md">
            <p className="text-sm font-bold text-white sm:text-base">
              Ready to Buy <span className="text-[#38bdf8]">CIP Tokens?</span>
            </p>
            <button
              type="button"
              onClick={onConnect}
              className="inline-flex items-center gap-2 rounded-xl bg-gradient-to-r from-[#135ad8] via-[#2176f7] to-[#1d6ff2] px-4 py-2 text-xs font-extrabold text-white shadow-[0_6px_20px_rgba(33,118,247,0.45)] transition hover:-translate-y-0.5 hover:shadow-[0_10px_26px_rgba(56,189,248,0.45)] sm:text-sm"
            >
              <Wallet size={15} />
              <span>Connect Wallet</span>
              <ChevronRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}
