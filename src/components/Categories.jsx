const formats = [
  {
    code: 'ADVANCED',
    distance: '6,75',
    unit: 'KM',
    pace: '4.2 miles / heure',
    badge: 'ÉLITE',
    badgeColor: '#ef4444',
    desc: 'Pour les coureurs expérimentés et les trailers. Un rythme soutenu qui exige gestion et endurance sur 12 heures.',
    forWho: 'Trailers · Ultra-runners · Coureurs confirmés',
  },
  {
    code: 'INTERMEDIATE',
    distance: '4',
    unit: 'KM',
    pace: '2.5 miles / heure',
    badge: 'ACCESSIBLE',
    badgeColor: '#D4A017',
    desc: 'Pour les coureurs réguliers qui veulent découvrir le concept Backyard. Le bon format pour vivre l\'expérience complète.',
    forWho: 'Coureurs route · Hybrides · Amateurs d\'endurance',
  },
]

export default function Categories() {
  return (
    <section id="formats" className="bg-[#111111] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">

        {/* Notre Version */}
        <div className="reveal mb-20 lg:mb-28">
          <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
            — Notre Version —
          </p>
          <div className="grid lg:grid-cols-2 gap-10 lg:gap-20 items-end">
            <div>
              <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl uppercase leading-none text-white">
                UNE VERSION<br />
                <span className="text-[#D4A017]">EXPLOSIVE</span>
              </h2>
            </div>
            <div className="space-y-4 text-white/60 text-base lg:text-lg leading-relaxed">
              <p>
                Nous avons créé <strong className="text-white">Back Yard Sprint</strong> — une version plus dynamique et spectaculaire de la Backyard.
              </p>
              <p>
                Pendant <strong className="text-white">11 heures</strong>, les coureurs doivent compléter une boucle par heure.
              </p>
              <p>
                Puis… <strong className="text-[#D4A017]">la 12ème heure devient un sprint final.</strong><br />
                Tous les coureurs encore en course partent ensemble.<br />
                Le premier à franchir la ligne remporte la course.
              </p>
              <p className="font-['Satisfy'] text-white text-lg tracking-wide pt-2">
                THE FINAL HOUR IS A SPRINT.
              </p>
            </div>
          </div>
        </div>

        {/* Formats header */}
        <div className="reveal mb-12">
          <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
            — Les Formats —
          </p>
          <h3 className="font-['Bebas_Neue'] font-black text-4xl lg:text-6xl uppercase leading-none text-white">
            DEUX DISTANCES
          </h3>
          <p className="text-white/40 text-sm mt-3">
            Même principe, même sprint final. Deux rythmes pour deux profils.
          </p>
        </div>

        {/* Format cards */}
        <div className="grid lg:grid-cols-2 gap-px bg-white/5 mb-12">
          {formats.map((fmt, i) => (
            <div
              key={fmt.code}
              className="reveal relative bg-[#111111] p-8 lg:p-12 flex flex-col group hover:bg-[#1a1a1a] transition-colors"
              style={{ transitionDelay: `${i * 0.15}s` }}
            >
              <div className="relative z-10 flex flex-col h-full">
                {/* Badge */}
                <span
                  className="self-start font-['Montserrat'] font-bold text-[10px] tracking-[0.3em] uppercase px-3 py-1.5 mb-6"
                  style={{ background: `${fmt.badgeColor}20`, color: fmt.badgeColor, border: `1px solid ${fmt.badgeColor}50` }}
                >
                  {fmt.badge}
                </span>

                {/* Name */}
                <h4 className="font-['Bebas_Neue'] font-black text-3xl lg:text-4xl tracking-widest text-white uppercase mb-4">
                  {fmt.code}
                </h4>

                {/* Distance */}
                <p className="font-['Bebas_Neue'] font-black leading-none mb-2">
                  <span className="text-7xl lg:text-9xl text-white">{fmt.distance}</span>
                  <span className="text-4xl lg:text-5xl text-[#D4A017] ml-1">{fmt.unit}</span>
                  <span className="text-white/30 text-xl ml-2">/ HEURE</span>
                </p>

                {/* Pace */}
                <p className="font-['Montserrat'] font-medium text-sm tracking-[0.2em] text-white/40 uppercase mb-8">
                  {fmt.pace}
                </p>

                {/* Divider */}
                <div className="border-t border-white/10 pt-8 mb-6">
                  <p className="text-white/50 text-sm leading-relaxed mb-4">{fmt.desc}</p>
                  <p className="font-['Montserrat'] font-medium text-xs tracking-[0.2em] text-[#D4A017] uppercase">{fmt.forWho}</p>
                </div>

                {/* Common rules */}
                <div className="mt-auto space-y-2">
                  {['Une boucle par heure', '12 heures de course', 'Sprint final à la dernière heure'].map((rule) => (
                    <div key={rule} className="flex items-center gap-3 text-xs text-white/40">
                      <svg width="12" height="9" viewBox="0 0 14 10" fill="none">
                        <path d="M1 5l4 4L13 1" stroke="#D4A017" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      {rule}
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* CTA */}
        <div className="reveal text-center">
          <a
            href="#inscriptions"
            className="inline-block font-['Montserrat'] font-bold text-base tracking-[0.2em] uppercase bg-[#D4A017] text-black px-12 py-5 hover:bg-[#b8880f] transition-colors"
          >
            RÉSERVER MON DOSSARD
          </a>
        </div>

      </div>
    </section>
  )
}
