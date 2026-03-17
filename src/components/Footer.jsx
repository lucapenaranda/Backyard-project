const navLinks = [
  { label: 'Édition', href: '#edition' },
  { label: 'Parcours', href: '#parcours' },
  { label: 'Inscriptions', href: '#inscriptions' },
  { label: 'Galerie', href: '#galerie' },
  { label: 'FAQ', href: '#faq' },
]

const socials = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/backyard.trail',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
      </svg>
    ),
  },
  {
    name: 'Strava',
    href: 'https://strava.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M15.387 17.944l-2.089-4.116h-3.065L15.387 24l5.15-10.172h-3.065m-7.008-5.599l2.836 5.598h4.172L10.463 0l-7 13.828h4.172"/>
      </svg>
    ),
  },
  {
    name: 'Facebook',
    href: 'https://facebook.com',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="currentColor">
        <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
      </svg>
    ),
  },
]

export default function Footer() {
  return (
    <footer className="bg-[#0d0d0d] border-t border-white/10 pt-16 pb-8">
      <div className="max-w-7xl mx-auto px-6 lg:px-10">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-12 mb-16">
          {/* Brand */}
          <div className="col-span-2 lg:col-span-1">
            <a href="#hero" className="inline-block mb-4">
              {/* [IMAGE_PLACEHOLDER] Replace with logo: <img src="/images/logo.png" alt="Backyard" className="h-8" /> */}
              <span className="font-['Barlow_Condensed'] font-black text-3xl tracking-widest text-white">
                BACK<span className="text-[#D4A017]">YARD</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-[200px]">
              Trail communautaire. Forêt de Rambouillet. Chaque octobre.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.3em] text-white/40 uppercase mb-6">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-['Barlow_Condensed'] font-semibold text-sm text-white/60 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.3em] text-white/40 uppercase mb-6">
              Contact
            </p>
            <a
              href="mailto:contact@backyard.fr"
              className="font-['Barlow_Condensed'] font-semibold text-sm text-[#D4A017] hover:text-white transition-colors block mb-3"
            >
              contact@backyard.fr
            </a>
            <p className="text-white/40 text-xs leading-relaxed">
              Forêt de Rambouillet<br />
              Yvelines (78), France
            </p>
          </div>

          {/* Social */}
          <div>
            <p className="font-['Barlow_Condensed'] font-semibold text-xs tracking-[0.3em] text-white/40 uppercase mb-6">
              Réseaux
            </p>
            <div className="flex gap-4">
              {socials.map((s) => (
                <a
                  key={s.name}
                  href={s.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={s.name}
                  className="w-10 h-10 border border-white/20 flex items-center justify-center text-white/50 hover:border-[#D4A017] hover:text-[#D4A017] transition-all"
                >
                  {s.icon}
                </a>
              ))}
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="border-t border-white/10 pt-8 flex flex-col sm:flex-row items-center justify-between gap-4">
          <p className="text-white/25 text-xs">
            © {new Date().getFullYear()} Backyard Trail. Tous droits réservés.
          </p>
          <div className="flex gap-6">
            <a href="#" className="text-white/25 text-xs hover:text-white/60 transition-colors">
              Mentions légales
            </a>
            <a href="#" className="text-white/25 text-xs hover:text-white/60 transition-colors">
              Politique de confidentialité
            </a>
          </div>
        </div>
      </div>
    </footer>
  )
}
