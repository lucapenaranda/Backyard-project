import { useState, useEffect } from 'react'

const navLinks = [
  { label: 'CONCEPT', href: '#concept' },
  { label: 'FORMATS', href: '#formats' },
  { label: 'PROGRAMME', href: '#parcours' },
  { label: 'GALERIE', href: '#galerie' },
  { label: 'FAQ', href: '#faq' },
]

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 60)
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
        scrolled ? 'bg-[#0d0d0d]/95 backdrop-blur-sm border-b border-white/5' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-10 flex items-center justify-between h-16 lg:h-20">
        {/* Logo */}
        <a href="#hero" className="flex items-center gap-3 group">
          {/* [IMAGE_PLACEHOLDER] Replace with actual logo image: <img src="/images/logo.png" alt="Back Yard Sprint" className="h-8" /> */}
          <span
            className="font-['Bebas_Neue'] font-black text-2xl lg:text-3xl tracking-widest uppercase text-white group-hover:text-[#D4A017] transition-colors"
          >
            BACK<span className="text-[#D4A017]">YARD</span>
            <span className="text-white text-lg ml-1">SPRINT</span>
          </span>
        </a>

        {/* Desktop nav */}
        <ul className="hidden lg:flex items-center gap-8">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                className="font-['Montserrat'] font-semibold text-sm tracking-[0.2em] text-white/70 hover:text-white transition-colors uppercase"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>

        {/* CTA */}
        <div className="hidden lg:flex items-center gap-4">
          <a
            href="#inscriptions"
            className="font-['Montserrat'] font-bold text-sm tracking-[0.2em] uppercase bg-[#D4A017] text-black px-6 py-2.5 hover:bg-[#b8880f] transition-colors"
          >
            S'INSCRIRE
          </a>
        </div>

        {/* Mobile burger */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="lg:hidden flex flex-col gap-1.5 p-2"
          aria-label="Menu"
        >
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'rotate-45 translate-y-2' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? 'opacity-0' : ''}`} />
          <span className={`block w-6 h-0.5 bg-white transition-all duration-300 ${menuOpen ? '-rotate-45 -translate-y-2' : ''}`} />
        </button>
      </div>

      {/* Mobile menu */}
      <div
        className={`lg:hidden bg-[#0d0d0d] border-t border-white/10 transition-all duration-300 overflow-hidden ${
          menuOpen ? 'max-h-[400px] opacity-100' : 'max-h-0 opacity-0'
        }`}
      >
        <ul className="flex flex-col px-6 py-4 gap-4">
          {navLinks.map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="font-['Montserrat'] font-semibold text-lg tracking-[0.2em] text-white/80 hover:text-white uppercase block py-1"
              >
                {link.label}
              </a>
            </li>
          ))}
          <li className="pt-2">
            <a
              href="#inscriptions"
              onClick={() => setMenuOpen(false)}
              className="font-['Montserrat'] font-bold text-sm tracking-[0.2em] uppercase bg-[#D4A017] text-black px-6 py-3 block text-center hover:bg-[#b8880f] transition-colors"
            >
              S'INSCRIRE À LA COURSE
            </a>
          </li>
        </ul>
      </div>
    </nav>
  )
}
