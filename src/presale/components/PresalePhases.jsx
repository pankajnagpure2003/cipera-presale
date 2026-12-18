import { useState } from 'react'
import { Clock3, Flag, Layers3, Zap } from 'lucide-react'
import { CiperaCoinIcon } from './HeroSection'

const PHASES = [
  {
    name: 'Phase 1',
    price: '$0.10',
    allocation: '3,000,000 CIP',
    soldPercent: 0,
    remaining: '3,000,000 CIP',
    status: 'Initial Phase',
    current: true,
    StatusIcon: null
  },
  {
    name: 'Phase 2',
    price: '$0.15',
    allocation: '5,000,000 CIP',
    soldPercent: 0,
    remaining: '5,000,000 CIP',
    status: 'Upcoming',
    current: false,
    StatusIcon: Clock3
  },
  {
    name: 'Phase 3',
    price: '$0.20',
    allocation: '6,000,000 CIP',
    soldPercent: 0,
    remaining: '6,000,000 CIP',
    status: 'Upcoming',
    current: false,
    StatusIcon: Clock3
  },
  {
    name: 'Phase 4',
    price: '$0.25',
    allocation: '4,000,000 CIP',
    soldPercent: 0,
    remaining: '4,000,000 CIP',
    status: 'Upcoming',
    current: false,
    StatusIcon: Clock3
  },
  {
    name: 'Phase 5',
    price: '$0.30',
    allocation: '2,000,000 CIP',
    soldPercent: 0,
    remaining: '2,000,000 CIP',
    status: 'Final Phase',
    current: false,
    StatusIcon: Flag
  }
]

export default function PresalePhases() {
  const [selectedPhase, setSelectedPhase] = useState('Phase 1')

  return (
    <section
      id="phases"
      data-scroll-reveal
      aria-labelledby="presale-phases-title"
      className="stats-cosmic-bg relative overflow-hidden px-4 py-14 sm:px-6 sm:py-20"
    >
      {/* Subtle cosmic grid & edge planet glow */}
      <div className="hero-grid-overlay pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
      <div
        className="pointer-events-none absolute -left-24 -top-24 h-60 w-60 rounded-full border-2 border-[#7dd3fc]/60 bg-[#071a46]/40 shadow-[0_0_70px_rgba(56,189,248,0.45)]"
        aria-hidden="true"
      />

      {/* Bottom glowing neon-blue wave */}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-0 overflow-hidden leading-none" aria-hidden="true">
        <svg viewBox="0 0 1440 120" preserveAspectRatio="none" className="h-20 w-full sm:h-28">
          <defs>
            <linearGradient id="phases-wave-line" x1="0%" y1="0%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#1d4ed8" stopOpacity="0.2" />
              <stop offset="30%" stopColor="#38bdf8" stopOpacity="0.9" />
              <stop offset="70%" stopColor="#60a5fa" stopOpacity="0.9" />
              <stop offset="100%" stopColor="#1d4ed8" stopOpacity="0.2" />
            </linearGradient>
          </defs>
          <path
            d="M0,48 C280,96 580,22 920,76 C1180,114 1340,58 1440,42"
            fill="none"
            stroke="url(#phases-wave-line)"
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
        {/* Section Heading */}
        <div className="mx-auto max-w-2xl text-center">
          <div className="inline-flex items-center gap-2 rounded-full border border-[#587fff]/40 bg-[#081538]/85 px-4 py-1 shadow-[0_0_18px_rgba(37,99,235,0.25)]">
            <CiperaCoinIcon className="h-4 w-4" />
            <span className="text-[11px] font-extrabold uppercase tracking-wider text-blue-100">
              Presale Allocation
            </span>
          </div>

          <h2
            id="presale-phases-title"
            className="mt-4 text-3xl font-black tracking-tight text-white sm:text-4xl lg:text-[2.75rem]"
          >
            CIPERA{' '}
            <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2563eb] bg-clip-text text-transparent">
              Presale Phases
            </span>
          </h2>

          <p className="mt-2.5 text-sm leading-6 text-[#cbd5e1]/90 sm:text-base">
            Five progressive pricing phases with a combined presale allocation of{' '}
            <span className="font-bold text-[#38bdf8]">20 million</span> CIP tokens.
          </p>
        </div>

        {/* 5 Progressive Phase Cards */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
          {PHASES.map((phase, index) => {
            const isSelected = selectedPhase === phase.name
            const StatusIcon = phase.StatusIcon

            return (
              <div
                key={phase.name}
                data-scroll-reveal
                style={{ '--reveal-delay': `${index * 80}ms` }}
                className={`flex ${index === 4 ? 'sm:col-span-2 lg:col-span-1' : ''}`}
              >
                <div
                  onClick={() => setSelectedPhase(phase.name)}
                  className={`stats-card-glass relative flex w-full cursor-pointer flex-col justify-between rounded-2xl p-5 transition duration-300 hover:-translate-y-1.5 ${
                    isSelected
                      ? 'border-[#38bdf8] shadow-[0_0_32px_rgba(56,189,248,0.3)]'
                      : 'hover:border-[#587fff]/65'
                  }`}
                >
                  {phase.current && (
                    <div
                      className="pointer-events-none absolute inset-x-6 top-0 h-px bg-gradient-to-r from-transparent via-[#7dd3fc] to-transparent"
                      aria-hidden="true"
                    />
                  )}

                  <div className="relative pr-12 sm:pr-14">
                    {/* Top Badge Row */}
                    <div className="flex items-center justify-between gap-2">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-extrabold ${
                          phase.current
                            ? 'bg-gradient-to-r from-[#1d4ed8] to-[#2563eb] text-white shadow-[0_0_14px_rgba(37,99,235,0.45)]'
                            : 'border border-[#587fff]/35 bg-[#0c1a3f] text-blue-100'
                        }`}
                      >
                        {phase.current ? <Zap size={12} className="fill-white" /> : <Layers3 size={12} className="text-[#38bdf8]" />}
                        <span>{phase.name}</span>
                      </span>

                      {phase.current && (
                        <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/45 bg-emerald-950/65 px-2.5 py-0.5 text-[10px] font-bold text-emerald-400">
                          <span className="h-1.5 w-1.5 rounded-full bg-emerald-400 shadow-[0_0_8px_#34d399]" />
                          Current
                        </span>
                      )}
                    </div>

                    {/* Price */}
                    <p className="mt-5 text-3xl font-black tracking-tight text-white">
                      {phase.price}
                      <span className="ml-1 text-sm font-semibold text-[#94a3b8]">/ CIP</span>
                    </p>

                    {/* Allocation */}
                    <p className="mt-3 flex items-center gap-2 text-sm font-bold text-white/95">
                      <Layers3 size={16} className="shrink-0 text-[#38bdf8]" />
                      <span>{phase.allocation}</span>
                    </p>

                    {/* Sold Progress */}
                    <div className="mt-4">
                      <div className="flex items-center justify-between gap-2 text-[11px] font-semibold">
                        <span className="text-[#cbd5e1]">{phase.soldPercent}% Sold</span>
                        <span className="text-[#94a3b8]">{phase.remaining}</span>
                      </div>
                      <div className="mt-1.5 h-2 overflow-hidden rounded-full bg-[#131d38]">
                        <div
                          className="h-full rounded-full bg-gradient-to-r from-[#1d6ff2] to-[#38bdf8]"
                          style={{ width: `${phase.soldPercent}%` }}
                        />
                      </div>

                      <CiperaCoinIcon
                        className="absolute right-0 top-1/2 h-10 w-10 -translate-y-1/2 drop-shadow-[0_8px_18px_rgba(88,127,255,0.45)] sm:h-12 sm:w-12"
                      />
                    </div>
                  </div>

                  {/* Footer Status */}
                  <div className="mt-5 border-t border-[#587fff]/20 pt-3 text-center">
                    <p className="inline-flex items-center justify-center gap-1.5 text-xs font-semibold text-[#cbd5e1]">
                      {StatusIcon && <StatusIcon size={13} className="text-[#60a5fa]" />}
                      <span>{phase.status}</span>
                    </p>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Bottom Total Presale Allocation Pill */}
        <div className="mt-8 flex justify-center">
          <div className="stats-card-glass inline-flex flex-wrap items-center justify-center gap-3 rounded-2xl px-6 py-3.5 sm:gap-5">
            <div className="flex items-center gap-2.5">
              <Layers3 size={20} className="text-[#38bdf8]" />
              <span className="text-sm font-bold text-white sm:text-base">Total Presale Allocation</span>
            </div>
            <span className="hidden h-5 w-px bg-[#587fff]/35 sm:block" aria-hidden="true" />
            <span className="bg-gradient-to-r from-[#60a5fa] via-[#38bdf8] to-[#2563eb] bg-clip-text text-xl font-black tracking-tight text-transparent sm:text-2xl">
              20,000,000 CIP
            </span>
          </div>
        </div>
      </div>
    </section>
  )
}
