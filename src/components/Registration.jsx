const targets = [
  { icon: '🏃', label: 'Coureurs route' },
  { icon: '🏔️', label: 'Trailers' },
  { icon: '⚡', label: 'Hybrides Hyrox / Cross training' },
  { icon: '🧠', label: "Amateurs d'endurance mentale" },
]

const qualities = [
  { icon: '♟️', label: 'La stratégie' },
  { icon: '⏱️', label: "La gestion d'effort" },
  { icon: '🔥', label: 'Le dépassement' },
]

export default function Registration() {
  return (
    <section id="inscriptions" className="relative bg-[#111] py-24 lg:py-36 overflow-hidden noise">
      <div className="absolute inset-0 bg-gradient-to-br from-[#D4A017]/5 via-transparent to-transparent pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-6 lg:px-10">

        {/* Pour Qui */}
        <div className="reveal mb-20 lg:mb-28">
          <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
            — Pour Qui —
          </p>
          <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl uppercase leading-none text-white mb-10">
            À QUI S'ADRESSE<br />
            <span className="text-[#D4A017]">BACK YARD SPRINT ?</span>
          </h2>

          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20">
            <div>
              <p className="font-['Montserrat'] font-bold text-white text-xl tracking-wide mb-6 uppercase">
                Tu cours déjà :
              </p>
              <div className="space-y-3">
                {targets.map((t) => (
                  <div key={t.label} className="flex items-center gap-4 py-3 border-b border-white/10">
                    <span className="text-2xl">{t.icon}</span>
                    <span className="font-['Montserrat'] font-medium text-lg text-white">{t.label}</span>
                  </div>
                ))}
              </div>
            </div>
            <div>
              <p className="font-['Montserrat'] font-bold text-white text-xl tracking-wide mb-6 uppercase">
                Tu aimes :
              </p>
              <div className="space-y-3 mb-10">
                {qualities.map((q) => (
                  <div key={q.label} className="flex items-center gap-4 py-3 border-b border-white/10">
                    <span className="text-2xl">{q.icon}</span>
                    <span className="font-['Montserrat'] font-medium text-lg text-white">{q.label}</span>
                  </div>
                ))}
              </div>
              <div className="bg-white/5 border border-white/10 p-6">
                <p className="text-white/60 text-sm leading-relaxed">
                  Back Yard Sprint est fait pour toi. Pas besoin d'être un ultra-runner.
                  Il faut juste être prêt à <strong className="text-white">repartir à chaque heure.</strong>
                </p>
              </div>
            </div>
          </div>
        </div>

        {/* L'Événement CTA */}
        <div className="reveal">
          <div className="border border-[#D4A017]/30 bg-[#D4A017]/5 p-10 lg:p-16 text-center">
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
              — L'Événement —
            </p>
            <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-8xl xl:text-9xl uppercase leading-none text-white mb-4">
              BACK YARD<br />
              <span className="text-[#D4A017]">SPRINT PARIS</span>
            </h2>

            <div className="flex flex-wrap items-center justify-center gap-6 my-8 text-white/60">
              <span className="font-['Montserrat'] font-medium text-xl">📍 Paris</span>
              <span className="text-[#D4A017]">·</span>
              <span className="font-['Montserrat'] font-medium text-xl">📅 19 Juillet 2026</span>
            </div>

            {/* Spots remaining */}
            <div className="inline-flex items-center gap-3 mb-10 border border-[#D4A017]/40 bg-[#D4A017]/10 px-6 py-3">
              <span className="block w-2 h-2 rounded-full bg-[#D4A017] animate-pulse" />
              <span className="font-['Montserrat'] font-bold text-sm tracking-[0.2em] text-[#D4A017] uppercase">
                Places limitées
              </span>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
              <a
                href="https://inscription.backyardsprint.fr"
                className="font-['Montserrat'] font-bold text-lg tracking-[0.2em] uppercase bg-[#D4A017] text-black px-14 py-5 hover:bg-[#b8880f] transition-colors"
              >
                JE RÉSERVE MON DOSSARD
              </a>
            </div>

            <p className="text-white/25 text-xs mt-6 tracking-wide">
              UNTIL THE LAST ONE RUNS
            </p>
          </div>
        </div>

      </div>
    </section>
  )
}
