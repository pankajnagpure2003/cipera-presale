import { useState } from 'react'
import { ArrowRight, Wallet, Layers3, CalendarDays, Users, Coins, Menu, X, ChevronDown, ShieldCheck } from 'lucide-react'
import { FloatingHeroCoins, HeroBottomWave } from '../components/HeroSection'
import PresaleCard from '../components/PresaleCard'
import PresaleProgress from '../components/PresaleProgress'
import SectionTitle from '../components/SectionTitle'

const phases = [
  { name: 'Phase 1', price: '$0.10', allocation: '3,000,000 CIP', status: 'Initial phase' },
  { name: 'Phase 2', price: '$0.15', allocation: '5,000,000 CIP', status: 'Upcoming' },
  { name: 'Phase 3', price: '$0.20', allocation: '6,000,000 CIP', status: 'Upcoming' },
  { name: 'Phase 4', price: '$0.25', allocation: '4,000,000 CIP', status: 'Upcoming' },
  { name: 'Phase 5', price: '$0.30', allocation: '2,000,000 CIP', status: 'Final phase' }
]

const steps = [
  ['Connect Wallet', 'Connect a compatible Web3 wallet on BNB Smart Chain.', Wallet],
  ['Choose Payment', 'Select USDT or USDC (BEP-20) for your purchase.', Coins],
  ['Enter Amount', 'Enter the amount you want to spend in the presale.', ArrowRight],
  ['Confirm Purchase', 'Review the details and confirm in your wallet.', ShieldCheck]
]

function CiperaPresalePage() {
  const [connected] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  // Wallet integration intentionally remains a safe placeholder until official
  // wallet connector, chain ID and contract addresses are supplied.
  const connectWallet = () => {
    alert('Wallet connection is not configured yet. Add the official wallet connector and verified contract addresses to enable it.')
  }

  const nav = [['Home', '#home'], ['About', '#about'], ['Presale', '#buy'], ['FAQ', '#faq']]

  return (
    <div className="cipera-dark-theme min-h-screen overflow-x-clip bg-black text-white">
      <header className="sticky top-0 z-50 border-b border-black bg-black">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-2 sm:px-6 lg:px-8">
          <a href="#home" className="flex items-center rounded-xl px-1 py-0.5">
            <img src="/cipera-logo.webp" alt="CIPERA" className="h-10 w-auto max-w-[160px] object-contain sm:h-12 sm:max-w-[210px]" />
          </a>
          <nav className="hidden items-center gap-8 md:flex">
            {nav.map(([label, href]) => <a key={label} href={href} className="text-sm font-semibold text-white transition hover:text-blue-400">{label}</a>)}
          </nav>
          <button onClick={connectWallet} className="hidden items-center gap-2 rounded-xl bg-blue-700 px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-blue-700/20 transition hover:bg-blue-800 md:flex"><Wallet size={17} /> Connect Wallet</button>
          <button className="rounded-lg p-2 text-white md:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
        </div>
        {menuOpen && <div className="border-t border-white/20 bg-black px-5 py-3 md:hidden">{nav.map(([label, href]) => <a key={label} href={href} onClick={() => setMenuOpen(false)} className="block rounded-lg px-3 py-2 text-sm font-semibold text-white hover:bg-white/10">{label}</a>)}<button onClick={() => { setMenuOpen(false); connectWallet() }} className="mt-2 w-full rounded-lg bg-blue-700 px-4 py-3 font-bold text-white">Connect Wallet</button></div>}
      </header>

      <main>
        <section id="home" className="hero-bg relative overflow-hidden px-4 pb-28 pt-14 sm:px-6 sm:pb-40 sm:pt-16 lg:pb-48">
          <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true"><div className="absolute -left-32 top-24 h-72 w-72 rounded-full bg-blue-200/30 blur-3xl" /><div className="absolute -right-20 top-8 h-80 w-80 rounded-full bg-sky-200/40 blur-3xl" /></div>
          <FloatingHeroCoins />
          <div className="relative z-20 mx-auto max-w-5xl text-center">
            <span className="inline-flex rounded-full border border-blue-100 bg-blue-100/80 px-3.5 py-1.5 text-[11px] font-extrabold tracking-wide text-blue-800 sm:px-4 sm:py-2 sm:text-xs">CIPERA TOKEN PRESALE</span>
            <h1 className="mx-auto mt-5 max-w-4xl text-[1.95rem] font-black leading-[1.12] tracking-tight text-slate-950 min-[380px]:text-4xl sm:text-5xl lg:text-6xl">Be Part of the <span className="text-blue-700">CIPERA</span> Ecosystem</h1>
            <p className="mx-auto mt-4 max-w-2xl text-sm leading-6 text-slate-600 sm:text-lg sm:leading-7">Participate in the CIPERA Token Presale and secure your CIP tokens through our structured five-phase presale program.</p>
            <div className="mx-auto mt-4 grid max-w-3xl overflow-hidden rounded-lg border border-blue-100 bg-white shadow-card sm:grid-cols-3">
              <div className="flex items-center gap-2 border-b border-blue-100 p-2.5 text-left sm:border-b-0 sm:border-r">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-700"><Layers3 size={19} /></span>
                <div><p className="text-base font-extrabold text-slate-950">20,000,000</p><p className="text-[11px] font-semibold text-slate-600">Total Presale Tokens</p></div>
              </div>
              <div className="flex items-center gap-2 border-b border-blue-100 p-2.5 text-left sm:border-b-0 sm:border-r">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-700"><CalendarDays size={19} /></span>
                <div><p className="text-base font-extrabold text-slate-950">120 Days</p><p className="text-[11px] font-semibold text-slate-600">Vesting Period</p></div>
              </div>
              <div className="flex items-center gap-2 p-2.5 text-left">
                <span className="grid h-8 w-8 shrink-0 place-items-center rounded-md bg-blue-50 text-blue-700"><Users size={19} /></span>
                <div><p className="text-base font-extrabold text-slate-950">5%</p><p className="text-[11px] font-semibold text-slate-600">Direct Referral Commission</p></div>
              </div>
            </div>
            <div className="mt-7 flex flex-col justify-center gap-3 sm:flex-row">
              <a href="#buy" className="inline-flex items-center justify-center gap-2 rounded-xl bg-blue-700 px-7 py-3 font-bold text-white shadow-lg shadow-blue-700/20 transition hover:-translate-y-0.5 hover:bg-blue-800">Buy CIP Tokens <ArrowRight size={18} /></a>
              <a href="#about" className="rounded-xl border border-blue-300 bg-white px-7 py-3 font-bold text-slate-800 transition hover:bg-blue-50">Learn More</a>
            </div>
          </div>
          <HeroBottomWave />
        </section>

        <div className="relative z-20 -mt-1 px-4 sm:-mt-2 sm:px-6"><PresaleCard onConnect={connectWallet} connected={connected} /></div>
        <PresaleProgress />

        <section className="bg-gradient-to-b from-blue-50 via-blue-100/60 to-white px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <SectionTitle title="How to Participate" description="Get started with the CIPERA presale in a few simple steps." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {steps.map(([title, description, Icon], i) => <div key={title} className="group rounded-2xl border border-blue-200 bg-white p-5 text-center shadow-card transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-blue-50/60 hover:shadow-xl hover:shadow-blue-200/50">
                <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-blue-700 text-white transition duration-300 group-hover:scale-110 group-hover:bg-blue-800"><Icon size={25} /></div>
                <p className="mt-4 text-xs font-bold uppercase tracking-wider text-blue-600">Step {i + 1}</p>
                <h3 className="mt-1 font-extrabold">{title}</h3>
                <p className="mt-2 text-sm leading-6 text-slate-600">{description}</p>
              </div>)}
            </div>
          </div>
        </section>

        <section className="px-4 py-14 sm:px-6">
          <div className="mx-auto max-w-7xl">
            <SectionTitle eyebrow="Presale allocation" title="CIPERA Presale Phases" description="Five progressive pricing phases with a combined presale allocation of 20 million CIP tokens." />
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-5">
              {phases.map((phase, i) => <div key={phase.name} className={`group rounded-2xl border bg-white p-5 shadow-card transition duration-300 hover:-translate-y-2 hover:border-blue-500 hover:bg-blue-50/60 hover:shadow-xl hover:shadow-blue-200/50 ${i === 4 ? 'sm:col-span-2 lg:col-span-1' : ''} ${i === 0 ? 'border-blue-500 ring-2 ring-blue-100' : 'border-blue-200'}`}>
                <span className="inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700">{phase.name}</span>
                <p className="mt-4 text-2xl font-extrabold text-slate-950">{phase.price}<span className="text-sm font-semibold text-slate-500"> / CIP</span></p>
                <p className="mt-3 flex items-center gap-2 text-sm font-semibold text-slate-700"><Coins size={17} className="text-blue-600 transition group-hover:scale-110" /> {phase.allocation}</p>
                <p className="mt-4 border-t border-slate-100 pt-3 text-xs text-slate-500">{phase.status}</p>
              </div>)}
            </div>
            <div className="mx-auto mt-5 max-w-xl rounded-full bg-blue-50 px-5 py-3 text-center text-sm font-semibold text-slate-700">Total Presale Allocation: <span className="ml-1 font-extrabold text-blue-700">20,000,000 CIP</span></div>
          </div>
        </section>

        <section id="about" className="px-4 pb-14 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-4 sm:gap-5 md:grid-cols-2">
            <div className="flex gap-3.5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4 sm:gap-4 sm:p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 sm:h-14 sm:w-14 sm:rounded-2xl"><CalendarDays size={24} /></div>
              <div><h3 className="text-base font-extrabold sm:text-lg">120-Day Token Vesting</h3><p className="mt-1.5 text-sm leading-6 text-slate-600 sm:mt-2">Presale purchases are subject to a 120-day vesting period. The exact token release schedule will be displayed once confirmed by the project.</p></div>
            </div>
            <div className="flex gap-3.5 rounded-2xl border border-blue-100 bg-gradient-to-br from-sky-50 to-white p-4 sm:gap-4 sm:p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 sm:h-14 sm:w-14 sm:rounded-2xl"><Users size={24} /></div>
              <div><h3 className="text-base font-extrabold sm:text-lg">5% Direct Referral Commission</h3><p className="mt-1.5 text-sm leading-6 text-slate-600 sm:mt-2">Share your referral link and earn a 5% commission on eligible direct referral purchases, subject to the final referral terms.</p></div>
            </div>
          </div>
        </section>

        <section id="faq" className="bg-blue-50/60 px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <SectionTitle title="Frequently Asked Questions" description="Quick answers about the CIPERA token presale." />
            <div className="space-y-3">
              {[
                ['What is the initial CIP price?', 'The Phase 1 presale price is $0.10 per CIP token.'],
                ['Which payment currencies are accepted?', 'USDT and USDC on BNB Smart Chain (BEP-20), using the official configured token contracts.'],
                ['What is the vesting period?', 'The stated vesting period is 120 days. The precise release schedule must be confirmed in the final sale terms.'],
                ['How does the referral reward work?', 'Eligible direct referrals are assigned a 5% commission under the project’s published referral rules.']
              ].map(([q, a]) => <details key={q} className="group rounded-xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-slate-800 sm:text-base">{q}<ChevronDown size={18} className="shrink-0 text-blue-600 transition group-open:rotate-180" /></summary><p className="mt-3 pr-2 text-sm leading-6 text-slate-600 sm:pr-6">{a}</p></details>)}
            </div>
          </div>
        </section>
      </main>

      <footer className="bg-black px-4 py-10 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><img src="/cipera-logo.webp" alt="CIPERA" className="h-11 w-auto max-w-[190px] object-contain" /><p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/80">CIPERA presale information, token phase details and participation guidance.</p></div>
          <div><h4 className="font-bold">Quick Links</h4><div className="mt-3 grid grid-cols-2 gap-2 text-sm text-blue-100/80"><a href="#home" className="hover:text-white">Home</a><a href="#about" className="hover:text-white">About</a><a href="#buy" className="hover:text-white">Presale</a><a href="#faq" className="hover:text-white">FAQ</a></div></div>
          <div><h4 className="font-bold">Important Information</h4><p className="mt-3 text-sm leading-6 text-blue-100/80">Presale participation involves risk. Review the official sale terms and risk disclosures before making a transaction.</p></div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-xs text-blue-100/60">© {new Date().getFullYear()} CIPERA. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default CiperaPresalePage
