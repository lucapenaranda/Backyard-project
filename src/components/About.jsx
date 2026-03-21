export default function About() {
  return (
    <section id="concept" className="relative bg-[#0d0d0d] py-24 lg:py-36 overflow-hidden">
      <div className="absolute top-0 left-0 w-px h-full bg-white/5 ml-10 hidden lg:block" />

      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-2 gap-16 lg:gap-24 items-start">

          {/* Text column */}
          <div className="reveal-left">
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-6">
              — Le Concept —
            </p>
            <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl xl:text-8xl uppercase leading-[0.9] text-white mb-10">
              UNE COURSE<br />
              <span className="text-[#D4A017]">DIFFÉRENTE</span>
            </h2>
            <div className="space-y-5 text-white/60 text-base lg:text-lg leading-relaxed max-w-lg">
              <p>
                La Backyard est un format de course d'endurance devenu culte dans le monde du running.
              </p>
              <p className="font-['Montserrat'] font-bold text-white text-xl tracking-wide">
                Le principe est simple :
              </p>
              <ul className="space-y-3">
                {[
                  'Une boucle',
                  'Un départ toutes les heures',
                  "Chaque coureur doit terminer avant la fin de l'heure pour repartir",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-3">
                    <span className="text-[#D4A017] mt-1 flex-shrink-0">—</span>
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
              <p>
                Si un coureur ne termine pas à temps…{' '}
                <strong className="text-white">il est éliminé.</strong>
              </p>
              <p>
                Traditionnellement, la course continue jusqu'à ce qu'il ne reste qu'un seul coureur capable de repartir.
              </p>
            </div>

            <div className="mt-10 border-l-2 border-[#D4A017] pl-6">
              <p className="font-['Satisfy'] text-xl lg:text-2xl text-white/90 leading-snug">
                "Un concept simple.<br />
                Mais une épreuve mentale redoutable."
              </p>
            </div>
          </div>

          {/* Mechanic column */}
          <div className="reveal-right">
            {/* Finish line image with slogan overlay */}
            <div className="relative mb-10 overflow-hidden h-48 lg:h-56">
              <img
                src="/images/gallery/image2.jpeg"
                alt="Ligne d'arrivée"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-black/50" />
              <div className="absolute inset-0 flex items-end p-8">
                <p className="font-['Bebas_Neue'] font-black text-4xl lg:text-5xl text-[#D4A017] uppercase leading-none">
                  ONE LOOP.<br />EVERY HOUR.
                </p>
              </div>
            </div>

            {/* Visual mechanic */}
            <div className="space-y-0">
              {[
                { step: '01', title: 'TU PARS', desc: 'Le départ retentit. Tu as exactement 1 heure.' },
                { step: '→', title: 'TU TERMINES DANS L\'HEURE', desc: 'Tu boucles avant la sonnerie → tu repars.', ok: true },
                { step: '✕', title: 'TU NE TERMINES PAS', desc: 'Tu dépasses le temps imparti → tu es éliminé.', fail: true },
                { step: '12', title: 'SPRINT FINAL', desc: 'La dernière heure est un sprint. Tous partent ensemble. Le premier à franchir la ligne gagne.', final: true },
              ].map((item) => (
                <div
                  key={item.step}
                  className={`flex items-start gap-6 p-6 border-b border-white/10 ${
                    item.final ? 'bg-[#D4A017]/10 border-[#D4A017]/30' : 'hover:bg-white/5'
                  } transition-colors`}
                >
                  <span className={`font-['Bebas_Neue'] font-black text-3xl leading-none flex-shrink-0 w-8 text-center ${
                    item.ok ? 'text-green-400' : item.fail ? 'text-red-400' : item.final ? 'text-[#D4A017]' : 'text-white/20'
                  }`}>
                    {item.step}
                  </span>
                  <div>
                    <p className={`font-['Montserrat'] font-bold text-lg tracking-wide mb-1 ${
                      item.ok ? 'text-green-400' : item.fail ? 'text-red-400' : item.final ? 'text-[#D4A017]' : 'text-white'
                    }`}>
                      {item.title}
                    </p>
                    <p className="text-white/50 text-sm">{item.desc}</p>
                  </div>
                </div>
              ))}
            </div>

            <a
              href="#formats"
              className="inline-flex items-center gap-3 mt-10 font-['Montserrat'] font-bold text-sm tracking-[0.2em] text-[#D4A017] uppercase hover:gap-5 transition-all"
            >
              VOIR LES FORMATS
              <svg width="20" height="12" viewBox="0 0 20 12" fill="none">
                <path d="M0 6H18M13 1L19 6L13 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

        </div>
      </div>
    </section>
  )
}
