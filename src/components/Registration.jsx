const tiers = [
  {
    name: 'EARLY BIRD',
    price: '35€',
    until: 'Jusqu\'au 1er juin',
    features: ['Accès à la course', 'Dossard personnalisé', 'Ravitaillements inclus', 'T-shirt finisher'],
    cta: 'Je m\'inscris',
    highlight: false,
    available: true,
  },
  {
    name: 'STANDARD',
    price: '55€',
    until: 'Jusqu\'au 1er sept.',
    features: ['Accès à la course', 'Dossard personnalisé', 'Ravitaillements inclus', 'T-shirt finisher', 'Drop bag autorisé'],
    cta: 'Je m\'inscris',
    highlight: true,
    available: true,
  },
  {
    name: 'LAST MINUTE',
    price: '75€',
    until: 'Jusqu\'au 5 oct.',
    features: ['Accès à la course', 'Dossard personnalisé', 'Ravitaillements inclus', 'T-shirt finisher', 'Drop bag autorisé', 'Parking réservé'],
    cta: 'Je m\'inscris',
    highlight: false,
    available: false,
  },
]

export default function Registration() {
  return (
    <section id="inscriptions" className="relative bg-[#111] py-24 lg:py-36 overflow-hidden noise">
      {/* Background accent */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4A017]/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">
        {/* Headline */}
        <div className="reveal text-center mb-16 lg:mb-20">
          <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
            — Inscriptions —
          </p>
          <h2 className="font-['Barlow_Condensed'] font-black text-6xl lg:text-8xl xl:text-9xl uppercase leading-none text-white mb-4">
            PRÊT·E ?
          </h2>
          <p className="text-white/50 text-lg max-w-md mx-auto">
            Les places partent vite. La dernière édition a affiché complet en 3 semaines.
          </p>

          {/* Spots remaining */}
          <div className="inline-flex items-center gap-3 mt-8 border border-[#D4A017]/30 bg-[#D4A017]/5 px-6 py-3">
            <span className="block w-2 h-2 rounded-full bg-[#D4A017] animate-pulse" />
            <span className="font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] text-[#D4A017] uppercase">
              47 places restantes sur 350
            </span>
          </div>
        </div>

        {/* Pricing tiers */}
        <div className="grid lg:grid-cols-3 gap-px bg-white/5 mb-12">
          {tiers.map((tier, i) => (
            <div
              key={tier.name}
              className={`reveal relative flex flex-col p-8 lg:p-10 ${
                tier.highlight ? 'bg-[#D4A017]' : 'bg-[#111]'
              }`}
              style={{ transitionDelay: `${i * 0.1}s` }}
            >
              {tier.highlight && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                  <span className="font-['Barlow_Condensed'] font-bold text-[10px] tracking-[0.3em] bg-black text-white px-4 py-1 uppercase">
                    POPULAIRE
                  </span>
                </div>
              )}

              <p className={`font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.3em] uppercase mb-4 ${
                tier.highlight ? 'text-black/60' : 'text-[#D4A017]'
              }`}>
                {tier.name}
              </p>
              <p className={`font-['Barlow_Condensed'] font-black text-6xl lg:text-7xl leading-none mb-1 ${
                tier.highlight ? 'text-black' : 'text-white'
              }`}>
                {tier.price}
              </p>
              <p className={`font-['Barlow_Condensed'] text-sm mb-8 ${
                tier.highlight ? 'text-black/60' : 'text-white/40'
              }`}>
                {tier.until}
              </p>

              <ul className="space-y-3 mb-10 flex-1">
                {tier.features.map((f) => (
                  <li key={f} className={`flex items-center gap-3 text-sm ${
                    tier.highlight ? 'text-black/80' : 'text-white/60'
                  }`}>
                    <svg width="14" height="10" viewBox="0 0 14 10" fill="none">
                      <path d="M1 5l4 4L13 1" stroke={tier.highlight ? '#000' : '#D4A017'} strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                    {f}
                  </li>
                ))}
              </ul>

              <a
                href={tier.available ? 'https://inscription.backyard.fr' : undefined}
                className={`font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] uppercase px-8 py-4 text-center transition-all ${
                  tier.available
                    ? tier.highlight
                      ? 'bg-black text-white hover:bg-[#1a1a1a]'
                      : 'bg-[#D4A017] text-black hover:bg-[#b8880f]'
                    : 'bg-white/10 text-white/30 cursor-not-allowed'
                }`}
              >
                {tier.available ? tier.cta : 'Bientôt disponible'}
              </a>
            </div>
          ))}
        </div>

        {/* Note */}
        <p className="reveal text-center text-white/30 text-xs tracking-wide">
          * Tarifs valables pour le 25K. Des tarifs spécifiques s'appliquent pour le 10K et le 50K.{' '}
          <a href="#faq" className="text-[#D4A017] hover:underline">Voir la FAQ</a>
        </p>
      </div>
    </section>
  )
}
