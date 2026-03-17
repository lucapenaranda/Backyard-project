const highlights = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7z"/>
        <circle cx="12" cy="9" r="2.5"/>
      </svg>
    ),
    label: '5 Checkpoints',
    desc: 'Balisage complet toutes les 5 km',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M3 12h4l3-8 4 16 3-8h4"/>
      </svg>
    ),
    label: '2 400 D+',
    desc: 'Dénivelé positif cumulé',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M8 6h13M8 12h13M8 18h13M3 6h.01M3 12h.01M3 18h.01"/>
      </svg>
    ),
    label: '3 Ravitaillements',
    desc: 'Nourriture, eau, soins à chaque poste',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M17 8C8 10 5.9 16.17 3.82 19H2v-1c0-1 .3-2.5 1.5-3.5C6 13 8 13 10 10c1-1.5 2-3 7-2z"/>
        <path d="M22 8s-3-2-5-1c-2 1-3 3-3 3s2 0 4 1c1.5.8 2.5 2 3 2"/>
      </svg>
    ),
    label: 'Terrain forestier',
    desc: 'Sentiers mixtes, racines, rochers',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <circle cx="12" cy="12" r="10"/>
        <path d="M12 6v6l4 2"/>
      </svg>
    ),
    label: 'Barrière horaire',
    desc: '10h pour le 50K, 6h pour le 25K',
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round">
        <path d="M4 15s1-1 4-1 5 2 8 2 4-1 4-1V3s-1 1-4 1-5-2-8-2-4 1-4 1z"/>
        <line x1="4" y1="22" x2="4" y2="15"/>
      </svg>
    ),
    label: 'Forêt de Rambouillet',
    desc: 'Yvelines, Île-de-France',
  },
]

export default function Parcours() {
  return (
    <section id="parcours" className="bg-[#0d0d0d] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal mb-12 lg:mb-16">
          <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
            — Le Parcours —
          </p>
          <h2 className="font-['Barlow_Condensed'] font-black text-5xl lg:text-7xl uppercase leading-none text-white">
            LE TERRAIN<br />
            <span className="text-[#D4A017]">T'APPARTIENT</span>
          </h2>
        </div>

        {/* Map */}
        <div className="reveal w-full aspect-[16/7] bg-[#1a1a1a] border border-white/10 relative overflow-hidden mb-16">
          {/*
            [IMAGE_PLACEHOLDER] Replace with your course map:
            <img src="/images/map.jpg" alt="Carte du parcours Backyard" className="w-full h-full object-cover" />

            OR embed Mapbox/Google Maps:
            <iframe
              src="https://www.google.com/maps/embed?..."
              className="w-full h-full border-0"
              allowFullScreen
            />
          */}
          <div className="absolute inset-0 flex flex-col items-center justify-center text-white/20">
            <svg width="48" height="48" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
              <polygon points="1 6 1 22 8 18 16 22 23 18 23 2 16 6 8 2 1 6"/>
              <line x1="8" y1="2" x2="8" y2="18"/>
              <line x1="16" y1="6" x2="16" y2="22"/>
            </svg>
            <p className="mt-4 font-['Barlow_Condensed'] text-sm tracking-[0.3em] uppercase">Carte du parcours à intégrer</p>
            <p className="mt-2 font-['Barlow_Condensed'] text-xs tracking-[0.2em] uppercase text-white/10">
              [IMAGE_PLACEHOLDER] /images/map.jpg ou embed Mapbox
            </p>
          </div>
          {/* Corner badge */}
          <div className="absolute top-4 left-4 bg-[#D4A017] px-4 py-2">
            <span className="font-['Barlow_Condensed'] font-bold text-xs tracking-[0.2em] text-black uppercase">Tracé GPX disponible</span>
          </div>
        </div>

        {/* Highlights grid */}
        <div className="grid grid-cols-2 lg:grid-cols-3 gap-px bg-white/5">
          {highlights.map((h, i) => (
            <div
              key={i}
              className="reveal bg-[#0d0d0d] p-6 lg:p-8 hover:bg-[#151515] transition-colors group"
              style={{ transitionDelay: `${i * 0.08}s` }}
            >
              <div className="text-[#D4A017] mb-4 group-hover:scale-110 transition-transform inline-block">
                {h.icon}
              </div>
              <p className="font-['Barlow_Condensed'] font-bold text-xl text-white mb-1">{h.label}</p>
              <p className="text-white/40 text-sm leading-relaxed">{h.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
