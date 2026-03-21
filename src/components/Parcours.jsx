const schedule = [
  { time: '8h00',  label: 'Ouverture du village', desc: 'Accueil des coureurs, installation, remise des dossards.' },
  { time: '9h00',  label: 'Briefing coureurs',     desc: 'Présentation du parcours, règles, questions.' },
  { time: '10h00', label: 'Départ boucle 1',       desc: 'Top départ de la première heure.', start: true },
  { time: '11h00', label: 'Boucle 2',              desc: '' },
  { time: '12h00', label: 'Boucle 3',              desc: '' },
  { time: '13h00', label: 'Boucle 4',              desc: '' },
  { time: '14h00', label: 'Boucle 5',              desc: '' },
  { time: '15h00', label: 'Boucle 6',              desc: '' },
  { time: '16h00', label: 'Boucle 7',              desc: '' },
  { time: '17h00', label: 'Boucle 8',              desc: '' },
  { time: '18h00', label: 'Boucle 9',              desc: '' },
  { time: '19h00', label: 'Boucle 10',             desc: '' },
  { time: '20h00', label: '11ème boucle',          desc: 'Dernière boucle de gestion avant le sprint.' },
  { time: '21h00', label: 'SPRINT FINAL',          desc: 'Tous les coureurs encore en course partent ensemble. Le premier qui franchit la ligne gagne.', final: true },
]

const theYard = [
  { icon: '🍌', label: 'Alimentation', desc: 'Ravitaillement complet entre chaque boucle' },
  { icon: '💧', label: 'Hydratation',  desc: 'Points eau permanents dans The Yard' },
  { icon: '🧘', label: 'Récupération', desc: 'Zone repos, stretching, soins' },
  { icon: '🧠', label: 'Stratégie',    desc: 'Ajuste ton allure heure après heure' },
  { icon: '🤝', label: 'Communauté',   desc: 'Échanges entre coureurs entre chaque départ' },
]

export default function Parcours() {
  return (
    <section id="parcours" className="bg-[#0d0d0d] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* The Yard */}
        <div className="reveal mb-20">
          <div className="grid lg:grid-cols-2 gap-12 lg:gap-20 items-center mb-12">
            <div>
              <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
                — L'Expérience —
              </p>
              <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl uppercase leading-none text-white mb-6">
                THE<br /><span className="text-[#D4A017]">YARD</span>
              </h2>
              <p className="text-white/60 text-base lg:text-lg leading-relaxed">
                Le centre de la course. Tous les coureurs reviennent ici avant chaque départ.
                L'ambiance monte heure après heure. Chaque départ devient un rituel.<br />
                <strong className="text-white">La question reste toujours la même : est-ce que tu repars ?</strong>
              </p>
            </div>
            <div className="relative h-64 lg:h-80 overflow-hidden">
              <img
                src="/images/gallery/image3.jpeg"
                alt="Coureurs dans le parcours"
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            </div>
          </div>

          <div className="grid grid-cols-2 lg:grid-cols-5 gap-px bg-white/5">
            {theYard.map((item) => (
              <div key={item.label} className="bg-[#0d0d0d] p-6 hover:bg-[#151515] transition-colors group">
                <p className="text-3xl mb-3">{item.icon}</p>
                <p className="font-['Montserrat'] font-bold text-lg text-white mb-1">{item.label}</p>
                <p className="text-white/40 text-xs leading-relaxed">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Programme */}
        <div className="reveal">
          <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
            — Programme —
          </p>
          <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl uppercase leading-none text-white mb-12">
            LE JOUR DE<br />
            <span className="text-[#D4A017]">LA COURSE</span>
          </h2>

          {/* Timeline */}
          <div className="relative">
            {/* Vertical line */}
            <div className="absolute left-[72px] lg:left-[88px] top-0 bottom-0 w-px bg-white/10" />

            <div className="space-y-0">
              {schedule.map((item, i) => (
                <div
                  key={i}
                  className={`relative flex items-start gap-6 lg:gap-8 py-4 lg:py-5 px-2 ${
                    item.final
                      ? 'bg-[#D4A017]/10 border border-[#D4A017]/30 rounded-sm my-2'
                      : item.start
                      ? 'bg-white/5 rounded-sm'
                      : 'hover:bg-white/5'
                  } transition-colors`}
                >
                  {/* Time */}
                  <div className="flex-shrink-0 w-16 lg:w-20 text-right pr-4">
                    <span className={`font-['Bebas_Neue'] font-black text-base lg:text-lg leading-none ${
                      item.final ? 'text-[#D4A017]' : item.start ? 'text-white' : 'text-white/40'
                    }`}>
                      {item.time}
                    </span>
                  </div>

                  {/* Dot */}
                  <div className={`flex-shrink-0 w-3 h-3 rounded-full mt-1 ring-2 ${
                    item.final
                      ? 'bg-[#D4A017] ring-[#D4A017]/40'
                      : item.start
                      ? 'bg-white ring-white/30'
                      : 'bg-white/20 ring-transparent'
                  }`} />

                  {/* Label */}
                  <div className="flex-1">
                    <p className={`font-['Montserrat'] font-bold leading-none ${
                      item.final
                        ? 'text-[#D4A017] text-xl lg:text-2xl tracking-wide'
                        : item.start
                        ? 'text-white text-lg'
                        : !item.desc
                        ? 'text-white/30 text-base'
                        : 'text-white text-base'
                    }`}>
                      {item.label}
                    </p>
                    {item.desc && (
                      <p className="text-white/40 text-sm mt-1 leading-snug">{item.desc}</p>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

      </div>
    </section>
  )
}
