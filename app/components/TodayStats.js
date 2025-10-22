export default function TodayStats() {
  const items = [
    { label: 'Kilometer', value: '2.03' },
    { label: 'minutes', value: '15' },
    { label: 'Calories', value: '75' },
  ]

  return (
    <section className="bg-white rounded-2xl mt-4 w-[340px] mx-auto p-4 card-shadow">
      <header className="mb-2">
        <h3 className="text-base font-semibold">Today</h3>
      </header>

      <nav className="grid grid-cols-3 gap-2 text-center">
        {items.map(it => (
          <figure key={it.label} className="flex flex-col items-center">
            <figcaption className="text-xs text-gray-500">{it.label}</figcaption>
            <p className="text-sm font-semibold">{it.value}</p>
          </figure>
        ))}
      </nav>
    </section>
  )
}
