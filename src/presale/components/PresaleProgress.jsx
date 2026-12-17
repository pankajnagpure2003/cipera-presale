export default function PresaleProgress() {
  return (
    <section aria-labelledby="presale-progress-title" className="mx-auto max-w-6xl px-4 py-10 sm:px-6">
      <div className="rounded-3xl border-2 border-blue-600 bg-slate-50/70 px-5 py-6 shadow-card sm:px-8">
        <div className="flex items-end justify-between gap-4">
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-blue-700">Live Overview</p>
            <h2 id="presale-progress-title" className="mt-1 text-xl font-extrabold text-slate-900">Presale Progress</h2>
          </div>
          <p className="text-2xl font-extrabold text-blue-700">0.00%</p>
        </div>

        <div className="mt-4 h-3 overflow-hidden rounded-full bg-slate-200" role="progressbar" aria-label="Presale progress" aria-valuemin="0" aria-valuemax="100" aria-valuenow="0">
          <div className="h-full rounded-full bg-gradient-to-r from-blue-600 to-sky-400" style={{ width: '0%' }} />
        </div>

        <div className="mt-5 grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">CIP Sold</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">0.00 CIP</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Target</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">20.00M CIP</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">CIP Price</p>
            <p className="mt-1 text-lg font-extrabold text-blue-700">$0.10</p>
          </div>
          <div className="rounded-xl border border-slate-200 bg-white p-4">
            <p className="text-xs font-semibold text-slate-500">Raised</p>
            <p className="mt-1 text-lg font-extrabold text-slate-900">0.00 USDT</p>
          </div>
        </div>

        <div className="mt-3 flex items-center justify-between rounded-xl border border-blue-100 bg-blue-50 px-4 py-3">
          <span className="text-sm font-semibold text-slate-600">Remaining</span>
          <span className="text-sm font-extrabold text-blue-700">20.00M CIP</span>
        </div>
      </div>
    </section>
  )
}
