const stats = [
  { value: '12', unit: 'H', label: 'De course' },
  { value: '2', unit: '', label: 'Formats' },
  { value: 'PARIS', unit: '', label: 'Lieu' },
  { value: '19', unit: ' JUIL.', label: '2026' },
  { value: 'SPRINT', unit: '', label: 'Final' },
]

export default function StatsBar() {
  return (
    <section className="bg-[#D4A017] py-6 lg:py-8 overflow-hidden noise" id="edition">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="flex flex-wrap justify-between items-stretch divide-x divide-black/20">
          {stats.map((stat, i) => (
            <div
              key={i}
              className="reveal flex-1 min-w-[150px] flex flex-col items-center justify-center px-4 py-4 lg:py-2 text-center"
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              <span className="font-['Bebas_Neue'] font-black text-4xl lg:text-5xl xl:text-6xl text-black leading-none uppercase">
                {stat.value}
                <span className="text-black/70">{stat.unit}</span>
              </span>
              <span className="font-['Montserrat'] font-medium text-xs tracking-[0.25em] text-black/60 uppercase mt-1">
                {stat.label}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
