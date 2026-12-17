export default function PresaleProgress() {
  return (
    <section aria-labelledby="presale-progress-title" className="mx-auto max-w-6xl px-4 py-8 sm:px-6 sm:py-10">
      <div className="rounded-2xl border-2 border-blue-600 bg-slate-50/70 px-4 py-5 shadow-card sm:rounded-3xl sm:px-8 sm:py-6">
        <div className="flex flex-wrap items-end justify-between gap-2">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Live Overview</p>
            <h2 id="presale-progress-title" className="mt-1 text-lg font-extrabold text-slate-900 sm:text-xl">Presale Progress</h2>
          </div>
          <p className="text-xl font-extrabold text-blue-700 sm:text-2xl">0.00%</p>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Presale progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400" style={{ width: '0%' }} />
        </div>

        <div className="mt-5 grid grid-cols-2 gap-2.5 sm:gap-3 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
            <p className="text-xs font-semibold text-slate-500">CIP Sold</p>
            <p className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">0.00 CIP</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
            <p className="text-xs font-semibold text-slate-500">Target</p>
            <p className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">3,000,000 CIP</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
            <p className="text-xs font-semibold text-slate-500">CIP Price</p>
            <p className="mt-1 text-base font-extrabold text-blue-700 sm:text-lg">$0.10</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-3 sm:p-4">
            <p className="text-xs font-semibold text-slate-500">Raised</p>
            <p className="mt-1 text-base font-extrabold text-slate-900 sm:text-lg">0.00 USDT</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between gap-2 rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <span className="text-sm font-semibold text-slate-600">Remaining</span>
          <span className="text-sm font-extrabold text-blue-700">20.00M CIP</span>
        </div>
      </div>
    </section>
  )
}
