import MapRoute from './components/MapRoute'
import RunningCard from './components/RunningCard'
import TodayStats from './components/TodayStats'

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center p-6">
      <article className="max-w-md w-full">
        <section className="relative bg-white rounded-3xl p-4 pt-6 card-shadow mx-auto w-[340px]">
          {/* back button header */}
          <header className="flex items-center gap-3 mb-2">
            <button aria-label="back" className="w-9 h-9 rounded-full bg-white shadow grid place-items-center">
              <svg width="18" height="18" viewBox="0 0 24 24" fill="none">
                <path d="M15 6L9 12l6 6" stroke="#111827" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </button>
          </header>

          {/* mapa */}
          <MapRoute />

          {/* etiqueta amarilla posicionada sobre el mapa */}
          <figure className="absolute left-6 top-[230px]">
            <figcaption className="bg-[#ffb01a] text-black px-3 py-2 rounded-full font-semibold shadow">2.03 Km</figcaption>
          </figure>

          {/* running card (sobresale) */}
          <RunningCard />

          {/* stats */}
          <TodayStats />
        </section>
      </article>
    </main>
  )
}
