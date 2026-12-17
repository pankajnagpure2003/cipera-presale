import { useMemo, useState } from 'react'
import { Wallet, ArrowDownUp, ShieldCheck, Clock3, Network, Coins } from 'lucide-react'

const PRICE = 0.10
const PAYMENT_TOKENS = [
  { symbol: 'USDT', iconClass: 'bg-[#26a17b]' },
  { symbol: 'USDC', iconClass: 'bg-[#2775ca]' }
]

export default function PresaleCard({ onConnect, connected }) {
  const [currency, setCurrency] = useState('USDT')
  const [amount, setAmount] = useState('100')
  const estimate = useMemo(() => {
    const value = Number(amount)
    return Number.isFinite(value) && value > 0 ? Math.floor(value / PRICE).toLocaleString('en-US') : '0'
  }, [amount])

  return (
    <section id="buy" className="mx-auto mt-6 max-w-5xl overflow-hidden rounded-2xl border-2 border-blue-600 bg-white shadow-soft sm:mt-10 sm:rounded-3xl">
      <div className="flex flex-col gap-5 border-b border-blue-100 bg-gradient-to-r from-[#0c0c0c] via-black to-[#0c0c0c] px-4 py-5 sm:px-8 sm:py-6 md:flex-row md:items-center md:justify-between">
        <div>
          <span className="inline-flex rounded-full bg-blue-700 px-3 py-1 text-xs font-bold uppercase tracking-wider text-white">Presale is live</span>
          <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">Buy CIPERA Tokens</h2>
          <p className="mt-2 max-w-xl text-sm leading-6 text-slate-600 sm:text-base">Connect your wallet, choose your payment currency and calculate your CIP allocation before purchasing.</p>
        </div>
        <div className="grid grid-cols-2 gap-2.5 sm:flex sm:gap-4">
          <div className="min-w-0 rounded-2xl border border-blue-100 bg-white px-3.5 py-3 shadow-sm sm:px-5 sm:py-4"><p className="text-xs font-semibold text-slate-500">Current Phase</p><span className="mt-2 inline-flex rounded-full bg-blue-50 px-3 py-1 text-xs font-bold text-blue-700 sm:text-sm">Phase 1</span></div>
          <div className="min-w-0 rounded-2xl border border-blue-100 bg-white px-3.5 py-3 shadow-sm sm:px-5 sm:py-4"><p className="text-xs font-semibold text-slate-500">Current Price</p><p className="mt-2 whitespace-nowrap text-lg font-extrabold text-blue-700 sm:text-xl">$0.10 <span className="text-xs font-semibold text-slate-600 sm:text-sm">/ CIP</span></p></div>
        </div>
      </div>

      <div className="grid gap-6 p-4 sm:gap-7 sm:p-8 lg:grid-cols-[1.45fr_.55fr]">
        <div className="min-w-0">
          <div className="grid gap-4 sm:grid-cols-2 sm:gap-5">
            <div>
              <label className="mb-2 block text-sm font-bold text-slate-800">Payment Currency</label>
              <div className="grid grid-cols-1 gap-2.5 min-[380px]:grid-cols-2 sm:gap-3">
                {PAYMENT_TOKENS.map(token => (
                  <button key={token.symbol} onClick={() => setCurrency(token.symbol)} className={`rounded-xl border px-3 py-2.5 text-left transition sm:py-3 ${currency === token.symbol ? 'border-blue-600 bg-blue-50 ring-2 ring-blue-100' : 'border-slate-200 hover:border-blue-300'}`}>
                    <span className="flex items-center gap-2">
                      <span className={`grid h-7 w-7 shrink-0 place-items-center rounded-full text-white sm:h-8 sm:w-8 ${token.iconClass}`}>
                        {token.symbol === 'USDT' ? (
                          <span className="relative block h-5 w-5 text-center text-[17px] font-black leading-5">
                            T
                            <span className="absolute left-0 top-[3px] h-[2px] w-5 rounded-full bg-white" />
                          </span>
                        ) : (
                          <span className="grid h-5 w-5 place-items-center rounded-full border-2 border-white text-[13px] font-black leading-none">$</span>
                        )}
                      </span>
                      <span className="min-w-0 flex-1"><span className="block text-sm font-bold text-slate-900 sm:text-base">{token.symbol}</span><span className="block whitespace-nowrap text-[11px] text-slate-500">(BEP-20)</span></span>
                      <span className={`h-4 w-4 shrink-0 rounded-full border-2 ${currency === token.symbol ? 'border-blue-600 bg-blue-600 ring-2 ring-white' : 'border-slate-300'}`} />
                    </span>
                  </button>
                ))}
              </div>
            </div>
            <div>
              <label htmlFor="amount" className="mb-2 block text-sm font-bold text-slate-800">Enter Amount</label>
              <div className="flex rounded-xl border border-[#587fff]/60 bg-[#111] focus-within:border-[#587fff] focus-within:ring-2 focus-within:ring-[#587fff]/30">
                <input id="amount" inputMode="decimal" value={amount} onChange={e => setAmount(e.target.value)} className="min-w-0 flex-1 rounded-l-xl bg-transparent px-3.5 py-3.5 text-base font-bold text-white caret-[#587fff] outline-none placeholder:text-slate-500 sm:px-4 sm:py-4 sm:text-lg" aria-label="Payment amount" />
                <span className="flex items-center px-3.5 text-sm font-bold text-[#587fff] sm:px-4">{currency}</span>
              </div>
            </div>
          </div>

          <div className="my-5 flex items-center gap-3">
            <div className="h-px flex-1 bg-slate-200" />
            <span className="grid h-9 w-9 place-items-center rounded-full border border-blue-100 bg-blue-50 text-blue-700"><ArrowDownUp size={16} /></span>
            <div className="h-px flex-1 bg-slate-200" />
          </div>

          <div className="rounded-2xl bg-gradient-to-r from-blue-700 to-blue-600 p-4 text-white shadow-lg shadow-blue-600/20 sm:p-5">
            <p className="text-sm font-semibold text-blue-100">You will receive</p>
            <div className="mt-2 flex flex-wrap items-end justify-between gap-2 sm:gap-4">
              <p className="min-w-0 break-words text-2xl font-extrabold sm:text-4xl">{estimate} <span className="text-lg sm:text-xl">CIP</span></p>
              <span className="shrink-0 whitespace-nowrap rounded-full bg-white/15 px-3 py-1 text-xs font-bold">1 CIP = $0.10</span>
            </div>
          </div>

          <button onClick={onConnect} className="mt-5 flex w-full items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-blue-600 to-blue-700 px-4 py-3.5 text-base font-bold text-white shadow-lg shadow-blue-600/20 transition hover:-translate-y-0.5 hover:shadow-xl sm:px-5 sm:py-4 sm:text-lg">
            <Wallet size={20} /> {connected ? 'Wallet Connected' : 'Connect Wallet to Buy'}
          </button>
          <p className="mt-3 flex items-center justify-center gap-1.5 text-center text-xs text-slate-500"><ShieldCheck size={14} /> Preview only — connect a verified presale contract before enabling purchases.</p>
        </div>

        <aside className="rounded-2xl border border-slate-200 bg-slate-50 p-5">
          <h3 className="font-extrabold text-slate-900">Presale Details</h3>
          <div className="mt-4 space-y-4">
            <div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700"><Network size={18} /></span><div><p className="text-xs text-slate-500">Network</p><p className="mt-0.5 text-sm font-bold text-slate-800">BNB Smart Chain</p></div></div>
            <div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700"><Clock3 size={18} /></span><div><p className="text-xs text-slate-500">Token Vesting</p><p className="mt-0.5 text-sm font-bold text-slate-800">120 Days</p></div></div>
            <div className="flex items-start gap-3"><span className="grid h-9 w-9 shrink-0 place-items-center rounded-lg bg-blue-100 text-blue-700"><Coins size={18} /></span><div><p className="text-xs text-slate-500">Phase 1 Allocation</p><p className="mt-0.5 text-sm font-bold text-slate-800">3,000,000 CIP</p></div></div>
          </div>
          <div className="mt-5 border-t border-slate-200 pt-4">
            <p className="text-xs leading-5 text-slate-500">Use USDT or USDC on BNB Smart Chain. Keep enough BNB for network fees.</p>
          </div>
        </aside>
      </div>
    </section>
  )
}