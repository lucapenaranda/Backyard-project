const categories = [
  {
    code: 'BY10',
    name: 'BACKYARD 10K',
    distance: '10 KM',
    elevation: '500 D+',
    difficulty: 2,
    badge: 'DÉCOUVERTE',
    badgeColor: '#4ade80',
    desc: 'Le format idéal pour les novices du trail. Des sentiers accessibles, une montée finale inoubliable, et la fierté de franchir ta première ligne Backyard.',
    // [IMAGE_PLACEHOLDER] image: '/images/cat-10k.jpg'
    image: null,
  },
  {
    code: 'BY25',
    name: 'BACKYARD 25K',
    distance: '25 KM',
    elevation: '1 200 D+',
    difficulty: 3,
    badge: 'CLASSIQUE',
    badgeColor: '#D4A017',
    desc: 'Le cœur de Backyard. Un parcours technique, des passages en crête, deux ravitaillements, et une arrivée digne des grands trails régionaux.',
    image: null,
  },
  {
    code: 'BY50',
    name: 'BACKYARD 50K',
    distance: '50 KM',
    elevation: '2 400 D+',
    difficulty: 5,
    badge: 'ULTRA',
    badgeColor: '#ef4444',
    desc: 'Pour les ultra-traileurs en quête de dépassement. Nuit de préparation, départ à l\'aube, forêt hostile, et une médaille que peu ont méritée.',
    image: null,
  },
]

function DifficultyDots({ level }) {
  return (
    <div className="flex gap-1.5">
      {[1, 2, 3, 4, 5].map((i) => (
        <span
          key={i}
          className={`block w-2 h-2 rounded-full ${i <= level ? 'bg-[#D4A017]' : 'bg-white/15'}`}
        />
      ))}
    </div>
  )
}

export default function Categories() {
  return (
    <section id="categories" className="bg-[#111111] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-16">
          <div>
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
              — Les Formats —
            </p>
            <h2 className="font-['Barlow_Condensed'] font-black text-5xl lg:text-7xl uppercase leading-none text-white">
              CHOISIS<br />TON DÉFI
            </h2>
          </div>
          <p className="text-white/50 max-w-xs text-sm lg:text-base leading-relaxed">
            Trois distances pour trois profils. Du débutant au confirmé, il y a une course Backyard qui porte ton nom.
          </p>
        </div>

        {/* Cards */}
        <div className="grid lg:grid-cols-3 gap-px bg-white/5">
          {categories.map((cat, i) => (
            <div
              key={cat.code}
              className="reveal relative bg-[#111111] p-8 lg:p-10 flex flex-col group hover:bg-[#1a1a1a] transition-colors"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              {/* Image layer */}
              {/* [IMAGE_PLACEHOLDER] Uncomment once you have images:
              {cat.image && (
                <div className="absolute inset-0 overflow-hidden">
                  <img src={cat.image} alt={cat.name} className="w-full h-full object-cover opacity-20 group-hover:opacity-30 transition-opacity" />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#111] via-[#111]/70 to-[#111]/40" />
                </div>
              )}
              */}

              <div className="relative z-10 flex flex-col h-full">
                {/* Badge */}
                <span
                  className="self-start font-['Barlow_Condensed'] font-bold text-[10px] tracking-[0.3em] uppercase px-3 py-1.5 mb-6"
                  style={{ background: `${cat.badgeColor}20`, color: cat.badgeColor, border: `1px solid ${cat.badgeColor}50` }}
                >
                  {cat.badge}
                </span>

                {/* Distance headline */}
                <p className="font-['Barlow_Condensed'] font-black text-6xl lg:text-8xl text-white leading-none mb-2">
                  {cat.distance.split(' ')[0]}
                  <span className="text-[#D4A017] text-4xl lg:text-5xl ml-1">{cat.distance.split(' ')[1]}</span>
                </p>

                <h3 className="font-['Barlow_Condensed'] font-bold text-lg tracking-[0.15em] uppercase text-white/60 mb-8">
                  {cat.name}
                </h3>

                {/* Stats */}
                <div className="flex gap-8 mb-8 pb-8 border-b border-white/10">
                  <div>
                    <p className="font-['Barlow_Condensed'] font-black text-xl text-white">{cat.elevation}</p>
                    <p className="font-['Barlow_Condensed'] text-xs tracking-[0.2em] text-white/40 uppercase">Dénivelé</p>
                  </div>
                  <div>
                    <DifficultyDots level={cat.difficulty} />
                    <p className="font-['Barlow_Condensed'] text-xs tracking-[0.2em] text-white/40 uppercase mt-2">Difficulté</p>
                  </div>
                </div>

                {/* Description */}
                <p className="text-white/50 text-sm leading-relaxed flex-1 mb-8">
                  {cat.desc}
                </p>

                {/* CTA */}
                <a
                  href="#inscriptions"
                  className="inline-flex items-center gap-2 font-['Barlow_Condensed'] font-bold text-xs tracking-[0.2em] text-[#D4A017] uppercase hover:gap-4 transition-all"
                >
                  EN SAVOIR PLUS
                  <svg width="16" height="10" viewBox="0 0 20 12" fill="none">
                    <path d="M0 6H18M13 1L19 6L13 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
                  </svg>
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
