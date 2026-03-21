import './index.css'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import About from './components/About'
import Categories from './components/Categories'
import Parcours from './components/Parcours'
import Registration from './components/Registration'
import FAQ from './components/FAQ'
import Footer from './components/Footer'

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll('.reveal, .reveal-left, .reveal-right')
    const observer = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && e.target.classList.add('visible')),
      { threshold: 0.1, rootMargin: '0px 0px -60px 0px' }
    )
    els.forEach((el) => observer.observe(el))
    return () => observer.disconnect()
  }, [])
}

function App() {
  useReveal()

  return (
    <div className="min-h-screen bg-[#0d0d0d] text-white">
      <Navbar />
      <Hero />
      <StatsBar />
      <About />
      <Categories />
      <Parcours />
      <Registration />
      <div className="relative h-[50vh] lg:h-[65vh] overflow-hidden">
        <img
          src="/images/gallery/image1.jpeg"
          alt="Zone de ravitaillement"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-black/50" />
        <div className="absolute inset-0 flex flex-col items-center justify-center text-center px-6">
          <p className="font-['Oswald'] font-semibold text-xs tracking-[0.35em] text-[#D4A017] uppercase mb-4">— Entre chaque boucle —</p>
          <h2 className="font-['Bebas_Neue'] font-black text-5xl lg:text-7xl uppercase leading-none text-white">
            RÉCUPÈRE.<br />
            <span className="text-[#D4A017]">RECOMMENCE.</span>
          </h2>
        </div>
      </div>
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
