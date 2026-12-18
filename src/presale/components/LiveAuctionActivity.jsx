import { useState } from 'react'
import { Check, ChevronLeft, ChevronRight, Copy } from 'lucide-react'
import { CiperaCoinIcon } from './HeroSection'
import { UsdcIcon, UsdtIcon } from './PresaleCard'

const DEMO_TRANSACTIONS = [
  {
    hash: '0x1cb39f4e2a8c19b704e16d7aea03',
    shortHash: '0x1cb3...7aea03',
    currency: 'USDT',
    network: 'BEP-20',
    amount: '$730.00',
    price: '0.100000',
    tokens: '7,300',
    date: 'Dec 18, 2026, 12:59 PM'
  },
  {
    hash: '0xe320b71c89d2f45a091284d1d3',
    shortHash: '0xe320...84d1d3',
    currency: 'USDC',
    network: 'Base',
    amount: '$800.00',
    price: '0.100000',
    tokens: '8,000',
    date: 'Dec 18, 2026, 12:50 PM'
  },
  {
    hash: '0xce4c63a18f7e021b5492d9fada',
    shortHash: '0xce4c...d9fada',
    currency: 'USDT',
    network: 'BEP-20',
    amount: '$250.00',
    price: '0.100000',
    tokens: '2,500',
    date: 'Dec 18, 2026, 12:41 PM'
  },
  {
    hash: '0xfce38a92d1c4b77e0135d2ebed',
    shortHash: '0xfce3...d2ebed',
    currency: 'USDC',
    network: 'Base',
    amount: '$500.00',
    price: '0.100000',
    tokens: '5,000',
    date: 'Dec 18, 2026, 12:33 PM'
  },
  {
    hash: '0xf218d40e7c3a916b84216faac5',
    shortHash: '0xf218...6faac5',
    currency: 'USDT',
    network: 'BEP-20',
    amount: '$1,200.00',
    price: '0.100000',
    tokens: '12,000',
    date: 'Dec 18, 2026, 12:04 PM'
  }
]

function CurrencyBadge({ currency, network }) {
  const Icon = currency === 'USDC' ? UsdcIcon : UsdtIcon
  return (
    <div className="inline-flex items-center gap-2.5">
      <Icon className="h-6 w-6 sm:h-7 sm:w-7" />
      <span className="inline-flex items-center gap-1 rounded-full border border-[#587fff]/30 bg-[#0b1328] px-2.5 py-1 text-[11px] font-bold text-white">
        <span>{currency}</span>
        <span className="text-[#94a3b8]">({network})</span>
      </span>
    </div>
  )
}

export default function LiveAuctionActivity() {
  const [copiedHash, setCopiedHash] = useState(null)

  const handleCopy = hash => {
    if (navigator.clipboard?.writeText) {
      navigator.clipboard.writeText(hash).catch(() => {})
    }
    setCopiedHash(hash)
    window.setTimeout(() => {
      setCopiedHash(prev => (prev === hash ? null : prev))
    }, 1500)
  }

  return (
    <section
      id="activity"
      aria-labelledby="live-auction-title"
      data-scroll-reveal
      className="relative -mt-10 overflow-hidden bg-black px-4 py-10 sm:mt-0 sm:px-6 sm:py-14"
    >
      <div
        className="pointer-events-none absolute -left-24 top-1/2 hidden h-72 w-72 -translate-y-1/2 rounded-full bg-[#2563eb]/20 blur-3xl sm:block"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -right-24 top-1/3 hidden h-72 w-72 rounded-full bg-[#38bdf8]/10 blur-3xl sm:block"
        aria-hidden="true"
      />
      <div className="relative z-10 mx-auto max-w-7xl">
        <div className="stats-card-glass overflow-hidden rounded-2xl p-4 sm:p-6 lg:p-7">
          {/* Header */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div className="flex items-center gap-2.5">
              <span className="relative flex h-2.5 w-2.5 shrink-0" aria-hidden="true">
                <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex h-2.5 w-2.5 rounded-full bg-emerald-400 shadow-[0_0_10px_#34d399]" />
              </span>
              <h2 id="live-auction-title" className="text-lg font-extrabold tracking-tight text-white sm:text-2xl">
                Live Auction Activity
              </h2>
            </div>

            <span className="rounded-full border border-[#587fff]/35 bg-[#0a1736] px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#93c5fd]">
              Demo Feed
            </span>
          </div>

          {/* Desktop / Tablet Table View */}
          <div className="mt-5 hidden overflow-x-auto rounded-xl border border-[#587fff]/25 bg-[#050914]/90 md:block">
            <table className="w-full min-w-[760px] border-collapse text-left">
              <thead>
                <tr className="border-b border-[#587fff]/20 bg-[#0b1328]/90 text-[11px] font-bold uppercase tracking-wider text-[#94a3b8]">
                  <th className="px-4 py-3.5">TRX Hash</th>
                  <th className="px-4 py-3.5">Currency</th>
                  <th className="px-4 py-3.5 text-right">Amount</th>
                  <th className="px-4 py-3.5 text-right">Token Price (USD)</th>
                  <th className="px-4 py-3.5">CIP Token</th>
                  <th className="px-4 py-3.5 text-right">Date</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#587fff]/15 text-sm">
                {DEMO_TRANSACTIONS.map(tx => {
                  const isCopied = copiedHash === tx.hash
                  return (
                    <tr key={tx.hash} className="transition hover:bg-[#0c1733]/75">
                      <td className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-2">
                          <span className="rounded-md border border-[#587fff]/30 bg-[#0a132a] px-2.5 py-1 font-mono text-xs font-semibold text-[#60a5fa]">
                            {tx.shortHash}
                          </span>
                          <button
                            type="button"
                            onClick={() => handleCopy(tx.hash)}
                            aria-label={`Copy transaction hash ${tx.shortHash}`}
                            className="grid h-7 w-7 place-items-center rounded-md border border-white/10 bg-[#0a1224] text-[#94a3b8] transition hover:border-[#587fff]/50 hover:text-white"
                          >
                            {isCopied ? <Check size={13} className="text-emerald-400" /> : <Copy size={13} />}
                          </button>
                        </div>
                      </td>

                      <td className="px-4 py-3.5">
                        <CurrencyBadge currency={tx.currency} network={tx.network} />
                      </td>

                      <td className="px-4 py-3.5 text-right font-extrabold text-white">{tx.amount}</td>

                      <td className="px-4 py-3.5 text-right font-semibold text-[#cbd5e1]">{tx.price}</td>

                      <td className="px-4 py-3.5">
                        <div className="inline-flex items-center gap-2">
                          <CiperaCoinIcon className="h-5 w-5" />
                          <span className="font-extrabold text-[#60a5fa]">{tx.tokens}</span>
                        </div>
                      </td>

                      <td className="px-4 py-3.5 text-right text-xs font-medium text-[#94a3b8]">{tx.date}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>

          {/* Mobile Card View (< md) */}
          <div className="mt-4 space-y-3 md:hidden">
            {DEMO_TRANSACTIONS.map(tx => {
              const isCopied = copiedHash === tx.hash
              return (
                <div
                  key={tx.hash}
                  className="rounded-xl border border-[#587fff]/25 bg-[#060c1c]/95 p-3.5"
                >
                  <div className="flex items-center justify-between gap-2">
                    <CurrencyBadge currency={tx.currency} network={tx.network} />
                    <div className="inline-flex items-center gap-1.5">
                      <CiperaCoinIcon className="h-5 w-5" />
                      <span className="text-sm font-extrabold text-[#60a5fa]">{tx.tokens} CIP</span>
                    </div>
                  </div>

                  <div className="mt-3 grid grid-cols-2 gap-2 border-y border-[#587fff]/15 py-2.5 text-xs">
                    <div>
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8]">Amount</p>
                      <p className="mt-0.5 text-sm font-extrabold text-white">{tx.amount}</p>
                    </div>
                    <div className="text-right">
                      <p className="text-[10px] font-semibold uppercase tracking-wider text-[#94a3b8]">Token Price</p>
                      <p className="mt-0.5 font-semibold text-[#cbd5e1]">${tx.price}</p>
                    </div>
                  </div>

                  <div className="mt-2.5 flex flex-wrap items-center justify-between gap-2">
                    <div className="inline-flex items-center gap-1.5">
                      <span className="rounded-md border border-[#587fff]/30 bg-[#0a132a] px-2 py-0.5 font-mono text-[11px] font-semibold text-[#60a5fa]">
                        {tx.shortHash}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleCopy(tx.hash)}
                        aria-label={`Copy transaction hash ${tx.shortHash}`}
                        className="grid h-6 w-6 place-items-center rounded-md border border-white/10 bg-[#0a1224] text-[#94a3b8] transition hover:text-white"
                      >
                        {isCopied ? <Check size={12} className="text-emerald-400" /> : <Copy size={12} />}
                      </button>
                    </div>
                    <span className="text-[11px] font-medium text-[#94a3b8]">{tx.date}</span>
                  </div>
                </div>
              )
            })}
          </div>

          {/* Table Footer / Pagination */}
          <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-[#94a3b8]">
            <p>Showing 1–{DEMO_TRANSACTIONS.length} of {DEMO_TRANSACTIONS.length} demo transactions</p>

            <div className="flex items-center gap-1.5">
              <button
                type="button"
                disabled
                aria-label="Previous page"
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-[#080f22] text-[#64748b] opacity-60"
              >
                <ChevronLeft size={14} />
              </button>
              <button
                type="button"
                aria-current="page"
                className="grid h-8 w-8 place-items-center rounded-lg border border-[#38bdf8]/60 bg-[#1444b8] text-xs font-extrabold text-white shadow-[0_0_14px_rgba(56,189,248,0.35)]"
              >
                1
              </button>
              <button
                type="button"
                disabled
                aria-label="Next page"
                className="grid h-8 w-8 place-items-center rounded-lg border border-white/10 bg-[#080f22] text-[#64748b] opacity-60"
              >
                <ChevronRight size={14} />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
