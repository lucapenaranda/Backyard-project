import { useState } from 'react'

const faqs = [
  {
    q: 'Comment fonctionne exactement la Back Yard Sprint ?',
    a: "Chaque heure, un départ est lancé. Tous les coureurs encore en course doivent boucler leur distance (ADVANCED : 6,75 km / INTERMEDIATE : 4 km) avant la fin de l'heure. S'ils terminent, ils repartent à l'heure suivante. S'ils ne terminent pas à temps, ils sont éliminés. La 12ème heure est un sprint : tous les coureurs partent ensemble et le premier à franchir la ligne gagne.",
  },
  {
    q: 'Quelle distance choisir entre ADVANCED et INTERMEDIATE ?',
    a: "Le format ADVANCED (≈ 6,75 km / heure) est recommandé pour les coureurs expérimentés, trailers ou ultra-runners habitués aux longues distances. Le format INTERMEDIATE (≈ 4 km / heure) est accessible aux coureurs réguliers qui veulent découvrir le concept Backyard. Les deux formats suivent les mêmes règles et partagent le même sprint final.",
  },
  {
    q: 'Que se passe-t-il si je ne termine pas une boucle à temps ?',
    a: "Tu es éliminé. C'est la règle fondamentale du format Backyard. Tu quitterais alors The Yard en tant que spectateur — tu peux tout de même rester encourager les coureurs encore en course. C'est pourquoi la gestion du rythme est cruciale : mieux vaut terminer avec 10 minutes d'avance que de prendre le risque de se faire couper.",
  },
  {
    q: "Qu'est-ce que The Yard ?",
    a: "The Yard est l'espace central de la course. C'est là que tous les coureurs reviennent après chaque boucle, qu'ils se reposent, se ravitaillent, ajustent leur stratégie et échangent entre eux. C'est le cœur de l'événement — entre course et camp de base. L'ambiance y est unique et monte en intensité heure après heure.",
  },
  {
    q: 'Puis-je participer si je ne suis pas un ultra-runner ?',
    a: "Oui, absolument. Le format INTERMEDIATE a été conçu pour les coureurs réguliers qui veulent découvrir le concept. Si tu cours régulièrement et que tu es à l'aise sur 4 km, tu peux participer. La clé, c'est la régularité et la gestion d'effort — pas la vitesse pure.",
  },
  {
    q: 'Quels équipements sont nécessaires ?',
    a: "Pour les deux formats : tenue de course adaptée, chaussures de running (ou trail), eau (ravitaillement disponible dans The Yard). Une liste complète d'équipements sera communiquée à l'inscription. La course se déroulant en milieu urbain à Paris, les exigences d'équipement sont plus légères qu'un trail montagnard.",
  },
  {
    q: 'Comment fonctionne le sprint final ?',
    a: "À 21h00, tous les coureurs encore en course se retrouvent sur la ligne de départ. Le signal est lancé et tout le monde part en même temps. C'est un vrai sprint : le premier à franchir la ligne gagne. Après 11 heures de gestion et d'économie d'énergie, cette dernière heure est un moment explosif et spectaculaire.",
  },
  {
    q: "Comment s'inscrire et quel est le tarif ?",
    a: "Les inscriptions se font en ligne via le bouton d'inscription sur ce site. Les places sont limitées. Le tarif et les détails seront communiqués prochainement. Inscris-toi à la newsletter pour être le premier informé.",
  },
]

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button
        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
        onClick={onToggle}
      >
        <span className="font-['Montserrat'] font-semibold text-lg lg:text-xl text-white group-hover:text-[#D4A017] transition-colors leading-snug">
          {faq.q}
        </span>
        <span
          className={`flex-shrink-0 w-6 h-6 border border-white/30 flex items-center justify-center mt-0.5 transition-all ${
            isOpen ? 'border-[#D4A017] rotate-45' : ''
          }`}
        >
          <svg width="10" height="10" viewBox="0 0 10 10" fill="none">
            <path d="M5 1V9M1 5H9" stroke={isOpen ? '#D4A017' : 'white'} strokeWidth="1.5" strokeLinecap="round"/>
          </svg>
        </span>
      </button>
      <div className={`accordion-content ${isOpen ? 'open' : ''}`}>
        <p className="pb-6 text-white/55 leading-relaxed text-base">
          {faq.a}
        </p>
      </div>
    </div>
  )
}

export default function FAQ() {
  const [openIdx, setOpenIdx] = useState(null)

  return (
    <section id="faq" className="bg-[#111] py-24 lg:py-36">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid lg:grid-cols-[1fr_2fr] gap-16 lg:gap-24">
          {/* Left column */}
          <div className="reveal-left">
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
              — FAQ —
            </p>
            <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-6xl uppercase leading-none text-white mb-8">
              TU AS DES<br />
              <span className="text-[#D4A017]">QUESTIONS ?</span>
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              On a les réponses. Si tu ne trouves pas ce que tu cherches, n'hésite pas à nous écrire.
            </p>
            <a
              href="mailto:contact@backyardsprint.fr"
              className="inline-flex items-center gap-3 font-['Montserrat'] font-bold text-sm tracking-[0.2em] text-[#D4A017] uppercase hover:gap-5 transition-all"
            >
              NOUS CONTACTER
              <svg width="16" height="10" viewBox="0 0 20 12" fill="none">
                <path d="M0 6H18M13 1L19 6L13 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round"/>
              </svg>
            </a>
          </div>

          {/* Accordion */}
          <div className="reveal-right">
            {faqs.map((faq, i) => (
              <AccordionItem
                key={i}
                faq={faq}
                isOpen={openIdx === i}
                onToggle={() => setOpenIdx(openIdx === i ? null : i)}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
