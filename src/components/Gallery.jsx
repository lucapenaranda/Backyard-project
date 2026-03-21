// [IMAGE_PLACEHOLDER] Replace placeholder cells with actual gallery images:
// Ambiance suggérée : coureurs au départ, boucle marquée au sol, zone recovery, sprint final
// Style : urbain, asphalte, noir / jaune / rouge

const photos = [
  { id: 1, alt: 'Coureurs au départ', span: 'col-span-2 row-span-2' },
  { id: 2, alt: 'The Yard – zone recovery', span: '' },
  { id: 3, alt: 'Boucle marquée au sol', span: '' },
  { id: 4, src: '/images/gallery/image1.jpeg', alt: 'Ravitaillement', span: '' },
  { id: 5, alt: 'Sprint final', span: '' },
  { id: 6, alt: 'Communauté de coureurs', span: '' },
  { id: 7, alt: 'Ligne d\'arrivée', span: 'col-span-2' },
]

export default function Gallery() {
  return (
    <section id="galerie" className="bg-[#0d0d0d] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        {/* Header */}
        <div className="reveal flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
              — L'Ambiance —
            </p>
            <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl uppercase leading-none text-white">
              PLUS QU'UNE<br />
              <span className="text-[#D4A017]">COURSE</span>
            </h2>
          </div>
          <p className="text-white/40 text-sm lg:text-base leading-relaxed max-w-xs">
            Entre chaque boucle : récupération, nutrition, stratégie, communauté.
            L'ambiance monte heure après heure.
          </p>
        </div>

        {/* Photo grid */}
        <div className="reveal grid grid-cols-2 lg:grid-cols-4 gap-2 auto-rows-[200px] lg:auto-rows-[220px]">
          {photos.map((photo) => (
            <div
              key={photo.id}
              className={`relative bg-[#1a1a1a] overflow-hidden group cursor-pointer ${photo.span}`}
            >
              {photo.src ? (
                <img
                  src={photo.src}
                  alt={photo.alt}
                  className="absolute inset-0 w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                />
              ) : (
                <div className="absolute inset-0 flex items-center justify-center">
                  <div className="text-center text-white/10">
                    <svg width="32" height="32" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.8">
                      <rect x="3" y="3" width="18" height="18" rx="2"/>
                      <circle cx="8.5" cy="8.5" r="1.5"/>
                      <path d="M21 15l-5-5L5 21"/>
                    </svg>
                    <p className="mt-2 text-[9px] tracking-widest uppercase font-['Montserrat']">{photo.alt}</p>
                  </div>
                </div>
              )}
              <div className="absolute inset-0 bg-gradient-to-br from-[#D4A017]/0 to-[#D4A017]/0 group-hover:from-[#D4A017]/10 group-hover:to-transparent transition-all duration-500" />
              <div className="absolute bottom-0 left-0 right-0 p-4 translate-y-full group-hover:translate-y-0 transition-transform duration-300 bg-gradient-to-t from-black/80 to-transparent">
                <p className="font-['Montserrat'] font-medium text-xs tracking-[0.2em] text-white uppercase">{photo.alt}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
