import { useEffect, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import { Wallet, CalendarDays, Users, Menu, X, ChevronDown } from 'lucide-react'
import HeroSection from '../components/HeroSection'
import HowToParticipate from '../components/HowToParticipate'
import LiveAuctionActivity from '../components/LiveAuctionActivity'
import PresalePhases from '../components/PresalePhases'
import PresaleProgress from '../components/PresaleProgress'
import SectionTitle from '../components/SectionTitle'

function CiperaPresalePage() {
  const [connected] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')
  const location = useLocation()

  // Wallet integration intentionally remains a safe placeholder until official
  // wallet connector, chain ID and contract addresses are supplied.
  const connectWallet = () => {
    alert('Wallet connection is not configured yet. Add the official wallet connector and verified contract addresses to enable it.')
  }

  const nav = [
    ['Home', 'home'],
    ['Activity', 'activity'],
    ['Live Stats', 'live-stats'],
    ['How to Participate', 'participate'],
    ['Presale Phases', 'phases'],
    ['About', 'about'],
    ['FAQ', 'faq']
  ]
  const liveUpdates = [
    'CIPERA Presale is Live',
    'Phase 1: $0.10 / CIP',
    'USDT & USDC Accepted',
    'BNB Smart Chain',
    '20M CIP Presale Allocation'
  ]

  useEffect(() => {
    const hash = location.hash
    if (!hash) {
      setActiveSection('home')
      return
    }

    const sectionId = hash.slice(1)
    const section = document.getElementById(sectionId)
    setActiveSection(sectionId)

    if (section) {
      requestAnimationFrame(() => section.scrollIntoView({ behavior: 'smooth', block: 'start' }))
    }
  }, [location.hash])

  useEffect(() => {
    const revealElements = document.querySelectorAll('[data-scroll-reveal]')
    const revealObserver = new IntersectionObserver(
      entries => {
        entries.forEach(entry => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible')
            entry.target.dataset.revealed = 'true'
            revealObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.12, rootMargin: '0px 0px -8% 0px' }
    )

    revealElements.forEach(element => revealObserver.observe(element))

    const sectionElements = nav
      .map(([, section]) => document.getElementById(section))
      .filter(Boolean)
    const sectionObserver = new IntersectionObserver(
      entries => {
        const visibleEntry = entries
          .filter(entry => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0]

        if (visibleEntry) setActiveSection(visibleEntry.target.id)
      },
      { rootMargin: '-25% 0px -55% 0px', threshold: [0, 0.1, 0.25] }
    )

    sectionElements.forEach(section => sectionObserver.observe(section))

    return () => {
      revealObserver.disconnect()
      sectionObserver.disconnect()
    }
  }, [])

  return (
    <div className="cipera-dark-theme min-h-screen overflow-x-clip bg-black text-white">
      <header className="fixed inset-x-0 top-0 z-50">
        <div className="live-ticker border-b border-blue-400/30 bg-[#1d4ed8] text-white" aria-label="CIPERA live updates">
          <div className="live-ticker-track">
            {[0, 1].map(group => (
              <div key={group} className="live-ticker-group" aria-hidden={group === 1 ? 'true' : undefined}>
                {liveUpdates.map((update, index) => (
                  <span key={`${group}-${update}`} className="live-ticker-item">
                    <span className="live-ticker-dot" />
                    {update}
                    {index === liveUpdates.length - 1 && <span className="live-ticker-separator" />}
                  </span>
                ))}
              </div>
            ))}
          </div>
        </div>
        <div className="px-3 pt-2.5 sm:px-6 sm:pt-3">
          <div className="mx-auto flex max-w-[1400px] items-center justify-between rounded-2xl border border-[#587fff]/20 bg-[#060913]/10 px-2 py-1 shadow-[0_12px_32px_rgba(0,0,0,0.18)] backdrop-blur-xl sm:px-5 lg:grid lg:grid-cols-[1fr_auto_1fr]">
            <Link to="/#home" className="-ml-1 flex items-center rounded-xl px-1 py-0.5 sm:ml-0">
              <img src="/cipera-logo.webp" alt="CIPERA" className="h-12 w-auto max-w-[180px] object-contain sm:h-12 sm:max-w-[200px] lg:h-14 lg:max-w-[220px]" />
            </Link>
            <nav className="hidden items-center gap-4 lg:flex xl:gap-7">
              {nav.map(([label, section]) => (
                <Link
                  key={label}
                  to={`/#${section}`}
                  aria-current={activeSection === section ? 'page' : undefined}
                  onClick={() => setActiveSection(section)}
                  className={`text-sm font-semibold transition hover:text-[#587fff] ${
                    activeSection === section ? 'text-[#587fff]' : 'text-white/90'
                  }`}
                >
                  {label}
                </Link>
              ))}
            </nav>
            <div className="-mr-1 ml-auto flex items-center gap-2 sm:mr-0 md:justify-self-end">
              <button
                onClick={connectWallet}
                className="flex items-center gap-1 rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#587fff] px-3 py-2 text-xs font-bold text-white shadow-[0_0_20px_rgba(88,127,255,0.35)] transition hover:-translate-y-0.5 hover:shadow-[0_0_26px_rgba(88,127,255,0.5)] sm:gap-2 sm:px-5 sm:py-3 sm:text-base lg:flex"
              >
                <Wallet size={15} className="shrink-0 sm:h-5 sm:w-5" />
                <span>Connect Wallet</span>
              </button>
              <button className="rounded-lg p-2 text-white lg:hidden" onClick={() => setMenuOpen(!menuOpen)} aria-label="Toggle menu">{menuOpen ? <X /> : <Menu />}</button>
            </div>
          </div>
          {menuOpen && (
            <div className="mx-auto mt-2 max-w-[1400px] rounded-2xl border border-[#587fff]/20 bg-[#060913]/20 px-4 py-3 shadow-2xl backdrop-blur-xl lg:hidden">
              {nav.map(([label, section]) => (
                <Link
                  key={label}
                  to={`/#${section}`}
                  onClick={() => {
                    setActiveSection(section)
                    setMenuOpen(false)
                  }}
                  className={`block rounded-lg px-3 py-2 text-sm font-semibold hover:bg-[#587fff]/15 ${
                    activeSection === section ? 'text-[#587fff]' : 'text-white'
                  }`}
                >
                  {label}
                </Link>
              ))}
              <button onClick={() => { setMenuOpen(false); connectWallet() }} className="mt-2 w-full rounded-xl bg-gradient-to-r from-[#1d4ed8] to-[#587fff] px-4 py-3 font-bold text-white">
                Connect Wallet
              </button>
            </div>
          )}
        </div>
      </header>

      <main>
        <HeroSection onConnect={connectWallet} connected={connected} />
        <LiveAuctionActivity />
        <PresaleProgress />
        <HowToParticipate onConnect={connectWallet} />
        <PresalePhases />

        <section id="about" data-scroll-reveal className="px-4 pb-14 sm:px-6">
          <div className="mx-auto grid max-w-7xl gap-4 sm:gap-5 md:grid-cols-2">
            <div data-scroll-reveal="left" className="flex gap-3.5 rounded-2xl border border-blue-100 bg-gradient-to-br from-blue-50 to-white p-4 sm:gap-4 sm:p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 sm:h-14 sm:w-14 sm:rounded-2xl"><CalendarDays size={24} /></div>
              <div><h3 className="text-base font-extrabold sm:text-lg">120-Day Token Vesting</h3><p className="mt-1.5 text-sm leading-6 text-slate-600 sm:mt-2">Presale purchases are subject to a 120-day vesting period. The exact token release schedule will be displayed once confirmed by the project.</p></div>
            </div>
            <div data-scroll-reveal="right" className="flex gap-3.5 rounded-2xl border border-blue-100 bg-gradient-to-br from-sky-50 to-white p-4 sm:gap-4 sm:p-6">
              <div className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-blue-100 text-blue-700 sm:h-14 sm:w-14 sm:rounded-2xl"><Users size={24} /></div>
              <div><h3 className="text-base font-extrabold sm:text-lg">5% Direct Referral Commission</h3><p className="mt-1.5 text-sm leading-6 text-slate-600 sm:mt-2">Share your referral link and earn a 5% commission on eligible direct referral purchases, subject to the final referral terms.</p></div>
            </div>
          </div>
        </section>

        <section id="faq" data-scroll-reveal className="bg-blue-50/60 px-4 py-12 sm:px-6 sm:py-14">
          <div className="mx-auto max-w-3xl">
            <SectionTitle title="Frequently Asked Questions" description="Quick answers about the CIPERA token presale." />
            <div className="space-y-3">
              {[
                ['What is the initial CIP price?', 'The Phase 1 presale price is $0.10 per CIP token.'],
                ['Which payment currencies are accepted?', 'USDT and USDC on BNB Smart Chain, using the official configured token contracts.'],
                ['What is the vesting period?', 'The stated vesting period is 120 days. The precise release schedule must be confirmed in the final sale terms.'],
                ['How does the referral reward work?', 'Eligible direct referrals are assigned a 5% commission under the project’s published referral rules.']
              ].map(([q, a], i) => <details key={q} data-scroll-reveal style={{ '--reveal-delay': `${i * 70}ms` }} className="group rounded-xl border border-blue-100 bg-white p-4 shadow-sm sm:p-5"><summary className="flex cursor-pointer list-none items-center justify-between gap-3 text-sm font-bold text-slate-800 sm:text-base">{q}<ChevronDown size={18} className="shrink-0 text-blue-600 transition group-open:rotate-180" /></summary><p className="mt-3 pr-2 text-sm leading-6 text-slate-600 sm:pr-6">{a}</p></details>)}
            </div>
          </div>
        </section>
      </main>

      <footer data-scroll-reveal className="bg-black px-4 py-10 text-white sm:px-6">
        <div className="mx-auto grid max-w-7xl gap-8 md:grid-cols-[1.4fr_1fr_1fr]">
          <div><img src="/cipera-logo.webp" alt="CIPERA" className="h-11 w-auto max-w-[190px] object-contain" /><p className="mt-4 max-w-sm text-sm leading-6 text-blue-100/80">CIPERA presale information, token phase details and participation guidance.</p></div>
          <div><h4 className="font-bold">Quick Links</h4><div className="mt-3 grid grid-cols-2 gap-2 text-sm text-blue-100/80">{nav.map(([label, section]) => <Link key={label} to={`/#${section}`} className="hover:text-white">{label}</Link>)}</div></div>
          <div><h4 className="font-bold">Important Information</h4><p className="mt-3 text-sm leading-6 text-blue-100/80">Presale participation involves risk. Review the official sale terms and risk disclosures before making a transaction.</p></div>
        </div>
        <div className="mx-auto mt-8 max-w-7xl border-t border-white/10 pt-5 text-xs text-blue-100/60">© {new Date().getFullYear()} CIPERA. All rights reserved.</div>
      </footer>
    </div>
  )
}

export default CiperaPresalePage
