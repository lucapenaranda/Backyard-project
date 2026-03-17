// [IMAGE_PLACEHOLDER] Replace placeholder cells with actual gallery images:
// { src: '/images/gallery/photo-1.jpg', alt: 'Départ 2024', span: 'col-span-2 row-span-2' }

const photos = [
  { id: 1, alt: 'Départ course', span: 'col-span-2 row-span-2' },
  { id: 2, alt: 'Coureur en forêt', span: '' },
  { id: 3, alt: 'Vue aérienne parcours', span: '' },
  { id: 4, alt: 'Ravitaillement', span: '' },
  { id: 5, alt: 'Arrivée finisher', span: '' },
  { id: 6, alt: 'Équipe bénévoles', span: '' },
  { id: 7, alt: 'Podium', span: 'col-span-2' },
]

export default function Gallery() {
  return (
    <section id="galerie" className="bg-[#0d0d0d] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
              — Galerie —
            </p>
            <h2 className="font-['Barlow_Condensed'] font-black text-5xl lg:text-7xl uppercase leading-none text-white">
              L'ÉDITION<br />
              <span className="text-[#D4A017]">PRÉCÉDENTE</span>
            </h2>
          </div>
          <a
            href="#galerie"
            className="self-start lg:self-end font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] uppercase border border-white/30 text-white px-8 py-3 hover:border-[#D4A017] hover:text-[#D4A017] transition-colors"
          >
            VOIR TOUTE LA GALERIE →
          </a>
        </div>

        {/* Masonry-style grid */}
        <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-2 auto-rows-[200px] lg:auto-rows-[220px]">
          {photos.map((photo, i) => (
            <div
              key={photo.id}
              className={`relative bg-[#1a1a1a] overflow-hidden group cursor-pointer ${photo.span}`}
            >
              {/*
                [IMAGE_PLACEHOLDER] Replace with actual image once available:
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              */}

              {/* Placeholder grid cell */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center text-white/10">
                  <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                    <rect x="3" y="3" width="18" height="18" rx="2"/>
                    <circle cx="8.5" cy="8.5" r="1.5"/>
                    <path d="M21 15l-5-5L5 21"/>
                  </svg>
                  <p className="mt-2 text-[9px] tracking-widest uppercase font-['Barlow_Condensed']">{photo.alt}</p>
                </div>
              </div>
              {/* Diagonal stripe accent on hover */}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4A017]/0 to-[#D4A017]/0 group-hover:from-[#D4A017]/10 group-hover:to-transparent transition-all duration-500" />
              {/* Caption overlay */}
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.2em] text-white uppercase">{photo.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
