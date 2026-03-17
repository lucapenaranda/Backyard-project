import { useState } from 'react'

const faqs = [
  {
    q: 'Quelles sont les conditions d\'inscription ?',
    a: 'Pour participer au 10K, vous devez avoir minimum 16 ans. Le 25K est ouvert à partir de 18 ans. Le 50K nécessite une qualification trail (certificat médical + attestation de course > 30 km). Toutes les inscriptions nécessitent un certificat médical de non-contre-indication à la pratique du trail en compétition.',
  },
  {
    q: 'Quel équipement est obligatoire ?',
    a: 'Pour le 25K et 50K : sac trail ou ceinture avec 500ml d\'eau minimum, couverture de survie, sifflet, téléphone chargé. Pour le 50K en plus : veste imperméable, lampe frontale avec piles de rechange, bandages. Une liste détaillée sera envoyée avec le dossard.',
  },
  {
    q: 'Comment récupérer mon dossard ?',
    a: 'Le retrait des dossards se fait la veille de la course (vendredi 10 octobre, 16h–20h) et le matin de la course (samedi, à partir de 5h30). Vous devez présenter une pièce d\'identité, votre certificat médical et votre confirmation d\'inscription. Les retraits anticipés sont vivement conseillés.',
  },
  {
    q: 'Y a-t-il un service de navette ou de parking ?',
    a: 'Un parking gratuit est disponible à 500m du départ. Des navettes sont organisées depuis la gare de Rambouillet (10 minutes) pour les horaires de départ principaux. Les détails logistiques complets seront communiqués 2 semaines avant la course.',
  },
  {
    q: 'Peut-on se faire rembourser si on ne peut plus participer ?',
    a: 'Les inscriptions sont remboursables à 70% jusqu\'à 30 jours avant la course. Entre 30 et 15 jours avant : remboursement de 40%. En dessous de 15 jours : aucun remboursement, mais transfert de dossard possible. Contactez-nous à contact@backyard.fr.',
  },
  {
    q: 'Y a-t-il un ravitaillement végétalien ou sans gluten ?',
    a: 'Tous les postes de ravitaillement proposent des options végétaliennes. Des alternatives sans gluten sont disponibles sur demande anticipée lors de l\'inscription. Merci de signaler vos allergies ou régimes particuliers au moment de l\'inscription.',
  },
  {
    q: 'Comment fonctionne le chronométrage ?',
    a: 'Le chronométrage est électronique avec puce RFID intégrée au dossard. Les temps intermédiaires sont enregistrés aux checkpoints et publiés en temps réel sur l\'application officielle Backyard. Les résultats complets sont disponibles dans les 2 heures suivant la course.',
  },
  {
    q: 'La course est-elle annulée en cas de mauvais temps ?',
    a: 'Backyard se déroule quelles que soient les conditions météo, sauf danger exceptionnel (orage violent, conditions de sécurité insuffisantes). En cas d\'annulation partielle, un remboursement ou report sera proposé. La course se veut authentique — la boue et la pluie font partie de l\'aventure !',
  },
]

function AccordionItem({ faq, isOpen, onToggle }) {
  return (
    <div className="border-b border-white/10">
      <button
        className="w-full flex items-start justify-between gap-6 py-6 text-left group"
        onClick={onToggle}
      >
        <span className="font-['Barlow_Condensed'] font-bold text-lg lg:text-xl text-white group-hover:text-[#D4A017] transition-colors leading-snug">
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
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">
              — FAQ —
            </p>
            <h2 className="font-['Barlow_Condensed'] font-black text-5xl lg:text-6xl uppercase leading-none text-white mb-8">
              TU AS DES<br />
              <span className="text-[#D4A017]">QUESTIONS ?</span>
            </h2>
            <p className="text-white/50 text-base leading-relaxed mb-8">
              On a les réponses. Si tu ne trouves pas ce que tu cherches, n'hésite pas à nous écrire directement.
            </p>
            <a
              href="mailto:contact@backyard.fr"
              className="inline-flex items-center gap-3 font-['Barlow_Condensed'] font-bold text-sm tracking-[0.2em] text-[#D4A017] uppercase hover:gap-5 transition-all"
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
