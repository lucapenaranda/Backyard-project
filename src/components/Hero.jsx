import { useState, useEffect } from 'react'

// Set the race date here
const RACE_DATE = new Date('2025-10-11T08:00:00')

function useCountdown(target) {
  const [time, setTime] = useState({ days: 0, hours: 0, minutes: 0, seconds: 0 })

  useEffect(() => {
    function calc() {
      const diff = target - Date.now()
      if (diff <= 0) {
        setTime({ days: 0, hours: 0, minutes: 0, seconds: 0 })
        return
      }
      setTime({
        days:    Math.floor(diff / 86400000),
        hours:   Math.floor((diff % 86400000) / 3600000),
        minutes: Math.floor((diff % 3600000) / 60000),
        seconds: Math.floor((diff % 60000) / 1000),
      })
    }
    calc()
    const id = setInterval(calc, 1000)
    return () => clearInterval(id)
  }, [target])

  return time
}

function CountUnit({ value, label }) {
  const padded = String(value).padStart(2, '0')
  return (
    <div className="flex flex-col items-center">
      <span className="font-['Barlow_Condensed'] font-black text-4xl lg:text-6xl text-white leading-none tabular-nums">
        {padded}
      </span>
      <span className="font-['Barlow_Condensed'] font-semibold text-[10px] lg:text-xs tracking-[0.25em] text-white/50 uppercase mt-1">
        {label}
      </span>
    </div>
  )
}

export default function Hero() {
  const time = useCountdown(RACE_DATE)

  return (
    <section
      id="hero"
      className="relative w-full min-h-screen flex flex-col items-center justify-center overflow-hidden"
    >
      {/* Background image */}
      {/* [IMAGE_PLACEHOLDER] Replace the gradient below with your hero image:
          <img src="/images/hero.jpg" alt="" className="absolute inset-0 w-full h-full object-cover" />
      */}
      <div className="absolute inset-0 bg-gradient-to-br from-[#0d0d0d] via-[#1a1508] to-[#0d0d0d]" />

      {/* Dark overlay — adjust opacity once image is in */}
      <div className="absolute inset-0 bg-black/60 z-10" />

      {/* Grain texture */}
      <div
        className="absolute inset-0 z-10 opacity-30"
        style={{
          backgroundImage: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='300' height='300'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.75' numOctaves='4' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='300' height='300' filter='url(%23n)' opacity='0.08'/%3E%3C/svg%3E")`,
        }}
      />

      {/* Content */}
      <div className="relative z-20 flex flex-col items-center text-center px-6 max-w-5xl mx-auto">
        {/* Eyebrow */}
        <p className="animate-fade-in font-['Barlow_Condensed'] font-semibold text-xs lg:text-sm tracking-[0.35em] text-[#D4A017] uppercase mb-6"
           style={{ animationDelay: '0.2s' }}>
          — 3ème Édition —
        </p>

        {/* Main title */}
        <h1
          className="animate-fade-in-up font-['Barlow_Condensed'] font-black text-[18vw] sm:text-[16vw] lg:text-[14vw] xl:text-[12vw] leading-none uppercase tracking-tight text-white"
          style={{ animationDelay: '0.4s' }}
        >
          BACK<br className="hidden sm:block" />
          <span className="text-[#D4A017]">YARD</span>
        </h1>

        {/* Subtitle stats */}
        <div
          className="animate-fade-in flex flex-wrap items-center justify-center gap-4 lg:gap-8 mt-4 mb-10"
          style={{ animationDelay: '0.7s' }}
        >
          {[
            { val: '42 KM', sep: true },
            { val: '2 400 D+', sep: true },
            { val: '11 OCT. 2025', sep: false },
          ].map((item) => (
            <span key={item.val} className="flex items-center gap-4 lg:gap-8">
              <span className="font-['Barlow_Condensed'] font-bold text-base lg:text-xl tracking-[0.2em] text-white/80 uppercase">
                {item.val}
              </span>
              {item.sep && <span className="text-[#D4A017] text-xl">·</span>}
            </span>
          ))}
        </div>

        {/* Countdown */}
        <div
          className="animate-fade-in flex items-start gap-4 lg:gap-8 mb-12"
          style={{ animationDelay: '0.9s' }}
        >
          <CountUnit value={time.days} label="Jours" />
          <span className="pulse-colon font-['Barlow_Condensed'] font-black text-4xl lg:text-6xl text-[#D4A017] leading-none mt-0">:</span>
          <CountUnit value={time.hours} label="Heures" />
          <span className="pulse-colon font-['Barlow_Condensed'] font-black text-4xl lg:text-6xl text-[#D4A017] leading-none mt-0">:</span>
          <CountUnit value={time.minutes} label="Minutes" />
          <span className="pulse-colon font-['Barlow_Condensed'] font-black text-4xl lg:text-6xl text-[#D4A017] leading-none mt-0">:</span>
          <CountUnit value={time.seconds} label="Secondes" />
        </div>

        {/* CTAs */}
        <div
          className="animate-fade-in flex flex-col sm:flex-row gap-4"
          style={{ animationDelay: '1.1s' }}
        >
          <a
            href="#inscriptions"
            className="font-['Barlow_Condensed'] font-bold text-base tracking-[0.2em] uppercase bg-[#D4A017] text-black px-10 py-4 hover:bg-[#b8880f] transition-colors"
          >
            S'INSCRIRE
          </a>
          <a
            href="#parcours"
            className="font-['Barlow_Condensed'] font-bold text-base tracking-[0.2em] uppercase border border-white/40 text-white px-10 py-4 hover:border-white hover:bg-white/5 transition-all"
          >
            VOIR LE PARCOURS
          </a>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2 animate-scroll-bounce">
        <span className="font-['Barlow_Condensed'] font-semibold text-[10px] tracking-[0.3em] text-white/40 uppercase">Scroll</span>
        <svg width="16" height="24" viewBox="0 0 16 24" fill="none" className="text-white/40">
          <rect x="1" y="1" width="14" height="22" rx="7" stroke="currentColor" strokeWidth="1.5"/>
          <rect x="7" y="5" width="2" height="5" rx="1" fill="currentColor" className="animate-scroll-bounce"/>
        </svg>
      </div>
    </section>
  )
}
