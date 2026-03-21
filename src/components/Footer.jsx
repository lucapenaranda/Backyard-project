const navLinks = [
  { label: 'Le Concept', href: '#concept' },
  { label: 'Les Formats', href: '#formats' },
  { label: 'Programme', href: '#parcours' },
  { label: 'Inscriptions', href: '#inscriptions' },
  { label: 'FAQ', href: '#faq' },
]

const socials = [
  {
    name: 'Instagram',
    href: 'https://instagram.com/backyardsprint',
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="2" width="20" height="20" rx="5"/>
        <circle cx="12" cy="12" r="4"/>
        <circle cx="17.5" cy="6.5" r="0.5" fill="currentColor" stroke="none"/>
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
              {/* [IMAGE_PLACEHOLDER] Replace with logo: <img src="/images/logo.png" alt="Back Yard Sprint" className="h-8" /> */}
              <span className="font-['Bebas_Neue'] font-black text-2xl lg:text-3xl tracking-widest text-white">
                BACK<span className="text-[#D4A017]">YARD</span>
                <span className="text-white text-lg ml-2">SPRINT</span>
              </span>
            </a>
            <p className="text-white/40 text-sm leading-relaxed max-w-[200px]">
              Back Yard Sprint Series.<br />
              Paris · 19 juillet 2026.
            </p>
            <p className="text-white/20 text-xs mt-4 font-['Satisfy'] tracking-widest">
              RUN THE HOUR.
            </p>
          </div>

          {/* Navigation */}
          <div>
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.3em] text-white/40 uppercase mb-6">
              Navigation
            </p>
            <ul className="space-y-3">
              {navLinks.map((l) => (
                <li key={l.label}>
                  <a
                    href={l.href}
                    className="font-['Montserrat'] font-medium text-sm text-white/60 hover:text-white transition-colors uppercase tracking-wide"
                  >
                    {l.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div>
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.3em] text-white/40 uppercase mb-6">
              Contact
            </p>
            <a
              href="mailto:contact@backyardsprint.fr"
              className="font-['Montserrat'] font-medium text-sm text-[#D4A017] hover:text-white transition-colors block mb-3"
            >
              contact@backyardsprint.fr
            </a>
            <p className="text-white/40 text-xs leading-relaxed">
              Paris, France<br />
              19 juillet 2026
            </p>
          </div>

          {/* Newsletter + Social */}
          <div>
            <p className="font-['Oswald'] font-semibold text-xs tracking-[0.3em] text-white/40 uppercase mb-6">
              Newsletter
            </p>
            <p className="text-white/40 text-xs leading-relaxed mb-4">
              Sois le premier informé des inscriptions et des actualités.
            </p>
            <form className="flex gap-2" onSubmit={(e) => e.preventDefault()}>
              <input
                type="email"
                placeholder="ton@email.fr"
                className="flex-1 bg-white/5 border border-white/20 text-white text-xs px-3 py-2.5 placeholder-white/30 focus:outline-none focus:border-[#D4A017] transition-colors font-['Montserrat']"
              />
              <button
                type="submit"
                className="bg-[#D4A017] text-black font-['Montserrat'] font-bold text-xs px-4 py-2.5 hover:bg-[#b8880f] transition-colors uppercase tracking-wide flex-shrink-0"
              >
                OK
              </button>
            </form>

            <div className="flex gap-4 mt-6">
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
            © {new Date().getFullYear()} Back Yard Sprint Series. Tous droits réservés.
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
