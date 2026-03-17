// [IMAGE_PLACEHOLDER] Replace placeholder divs with actual sponsor logos:
// <img src="/images/sponsors/sponsor-name.svg" alt="Sponsor" className="sponsor-logo h-8 lg:h-10 w-auto" />

const sponsors = [
  { name: 'TRAILPRO', tier: 'gold' },
  { name: 'RUNNTECH', tier: 'gold' },
  { name: 'MONTAGNE & CO', tier: 'silver' },
  { name: 'OUTDOOR GEAR', tier: 'silver' },
  { name: 'PHYSIO SPORT', tier: 'silver' },
  { name: 'FORÊT DE RBT', tier: 'partner' },
]

export default function Sponsors() {
  return (
    <section className="bg-[#0f0f0f] py-16 border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <p className="reveal text-center font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-white/30 uppercase mb-10">
          — Nos partenaires & sponsors —
        </p>
        <div className="reveal flex flex-wrap items-center justify-center gap-10 lg:gap-16">
          {sponsors.map((s) => (
            <div
              key={s.name}
              className="group cursor-pointer"
            >
              {/* [IMAGE_PLACEHOLDER] Replace with actual logo image */}
              <div className="sponsor-logo h-10 flex items-center">
                <span
                  className={`font-['Barlow_Condensed'] font-black tracking-[0.2em] uppercase transition-colors duration-300
                    ${s.tier === 'gold'
                      ? 'text-3xl text-white/25 group-hover:text-white/80'
                      : s.tier === 'silver'
                      ? 'text-2xl text-white/20 group-hover:text-white/60'
                      : 'text-xl text-white/15 group-hover:text-white/50'
                    }`}
                >
                  {s.name}
                </span>
              </div>
            </div>
          ))}
        </div>
        <p className="reveal text-center font-['Barlow_Condensed'] text-xs tracking-[0.2em] text-white/20 uppercase mt-10">
          Vous souhaitez devenir partenaire ?{' '}
          <a href="mailto:contact@backyard.fr" className="text-[#D4A017] hover:underline">
            contact@backyard.fr
          </a>
        </p>
      </div>
    </section>
  )
}
