export default function RunningCard() {
  return (
    <article className="bg-[#0f1724] text-white rounded-2xl py-4 px-6 mt-[-46px] mx-auto w-[340px] card-shadow flex items-center gap-4">
      <figure className="w-12 h-12 rounded-xl bg-white/10 grid place-items-center">
        {/* icono zapatilla SVG */}
        <svg width="28" height="28" viewBox="0 0 24 24" fill="none" aria-hidden>
          <path d="M3 13c0-1 1-2 2-2h12l1 2H5c-1 0-2 0-2-0z" stroke="#fff" strokeWidth="0.8" strokeLinecap="round"/>
          <path d="M16 6s1 0 2 1 1 2 1 2" stroke="#fff" strokeWidth="1.2" strokeLinecap="round"/>
        </svg>
      </figure>

      <header className="flex-1">
        <h2 className="text-base font-semibold">Running</h2>
        <p className="text-xs text-white/60 mt-1">3000 meters per day</p>
        <div className="w-full h-2 bg-white/10 rounded-full mt-3 overflow-hidden">
          <div className="h-full rounded-full bg-[#ffb01a]" style={{ width: '48%' }}></div>
        </div>
      </header>
    </article>
  )
}
