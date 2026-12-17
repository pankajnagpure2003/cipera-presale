export default function SectionTitle({ eyebrow, title, description }) {
  return (
    <div className="mx-auto mb-8 max-w-2xl text-center">
      {eyebrow && <p className="mb-2 text-xs font-bold uppercase tracking-[.18em] text-blue-600">{eyebrow}</p>}
      <h2 className="text-2xl font-extrabold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
      {description && <p className="mt-2 text-sm leading-6 text-slate-600 sm:text-base">{description}</p>}
    </div>
  )
}