export default function About() {
  return (
    <section className="relative bg-[#0d0d0d] py-24 lg:py-36 overflow-hidden">
      {/* Decorative accent line */}
      <div className="absolute top-0 left-0 w-px h-full bg-white/5 ml-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-center">

          {/* Text column */}
          <div className="reveal-left">
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-6">
              — Le Concept —
            </p>
            <h2 className="font-['Barlow_Condensed'] font-black text-5xl lg:text-7xl xl:text-8xl uppercase leading-[0.9] text-white mb-10">
              NÉ DANS<br />UN JARDIN.<br />
              <span className="text-[#D4A017]">DEVENU</span><br />
              UNE LÉGENDE.
            </h2>
            <div className="space-y-5 text-white/60 text-base lg:text-lg leading-relaxed max-w-lg">
              <p>
                Backyard est né d'une idée simple : et si la meilleure course de trail
                commençait derrière chez soi ? Une forêt dense, des sentiers tracés à la main,
                une communauté qui choisit la sueur sur le bitume.
              </p>
              <p>
                Pas de sponsor geek, pas d'écran géant. Juste la boue, les arbres,
                et cette flamme qui brûle quand tu franchis la ligne après des heures d'effort.
              </p>
              <p>
                La 3ème édition s'annonce plus grande, plus sauvage, et plus inclusive.
                Coureur débutant ou ultra-traileur aguerri, <strong className="text-white">Backyard t'attend.</strong>
              </p>
            </div>

            {/* Pull quote */}
            <div className="mt-10 border-l-2 border-[#D4A017] pl-6">
              <p className="font-['Barlow_Condensed'] font-bold text-xl lg:text-2xl text-white/90 italic leading-snug">
                "La vraie course ne se mesure pas en kilomètres,<br className="hidden lg:block" />
                elle se mesure en cœur."
              </p>
            </div>

            <a
              href="#categories"
              className="inline-flex items-center gap-3 mt-10 font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] text-[#D4A017] uppercase hover:gap-5 transition-all"
            >
              DÉCOUVRIR LES FORMATS
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                <path d="M0 6H18M13 1L19 6L13 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          {/* Image column */}
          <div className="reveal-right relative">
            {/*
              [IMAGE_PLACEHOLDER] Replace with actual about image:
              <img src="/images/about.jpg" alt="Backyard Trail" className="w-full h-full object-cover" />
            */}
            <div className="relative w-full aspect-[4/5] bg-[#1e1e1e] overflow-hidden">
              {/* Placeholder visual */}
              <div className="absolute inset-0 flex flex-col items-center justify-center text-white/10">
                <svg width="64" height="64" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="0.5">
                  <rect x="3" y="3" width="18" height="18" rx="2"/>
                  <circle cx="8.5" cy="8.5" r="1.5"/>
                  <path d="M21 15l-5-5L5 21"/>
                </svg>
                <span className="mt-4 text-xs tracking-widest uppercase font-['Barlow_Condensed']">Photo à remplacer</span>
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-[#0d0d0d]/80 via-transparent to-transparent" />
            </div>
            {/* Floating accent box */}
            <div className="absolute -bottom-6 -left-6 bg-[#D4A017] p-6 hidden lg:block">
              <p className="font-['Barlow_Condensed'] font-black text-5xl text-black leading-none">2023</p>
              <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.2em] text-black/60 uppercase mt-1">Première édition</p>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}
