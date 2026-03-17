import './index.css'
import { useEffect } from 'react'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import StatsBar from './components/StatsBar'
import About from './components/About'
import Categories from './components/Categories'
import Parcours from './components/Parcours'
import Registration from './components/Registration'
import Sponsors from './components/Sponsors'
import Gallery from './components/Gallery'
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
      <Sponsors />
      <Gallery />
      <FAQ />
      <Footer />
    </div>
  )
}

export default App
