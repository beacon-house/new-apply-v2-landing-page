import { ArrowRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useFormStore } from '@/store/formStore'
import { fireCTAClickEvent } from '@/lib/metaPixelEvents'
import CursiveKeyword from './CursiveKeyword'

export default function HeroSection() {
  const navigate = useNavigate()
  const { addTriggeredEvents } = useFormStore()

  const handleCTAClick = () => {
    const ctaEvents = fireCTAClickEvent('hero')
    addTriggeredEvents(ctaEvents)
    navigate('/application-form')
  }

  return (
    <section className="relative min-h-screen bg-navy overflow-hidden">
      {/* Geometric Pattern Background */}
      <div className="absolute inset-0 opacity-10">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="grid" width="60" height="60" patternUnits="userSpaceOnUse">
              <path d="M 60 0 L 0 0 0 60" fill="none" stroke="white" strokeWidth="0.5"/>
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#grid)" />
        </svg>
      </div>

      {/* Floating Geometric Accents */}
      <div className="absolute top-20 right-10 w-64 h-64 md:w-96 md:h-96 opacity-20">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,10 190,60 190,140 100,190 10,140 10,60" fill="none" stroke="#F59E0B" strokeWidth="1" />
          <polygon points="100,30 170,70 170,130 100,170 30,130 30,70" fill="none" stroke="#F59E0B" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="absolute bottom-40 right-1/4 w-32 h-32 opacity-15 animate-float">
        <svg viewBox="0 0 100 100" xmlns="http://www.w3.org/2000/svg">
          <circle cx="50" cy="50" r="45" fill="none" stroke="#FCD34D" strokeWidth="1" />
          <circle cx="50" cy="50" r="30" fill="none" stroke="#FCD34D" strokeWidth="0.5" />
        </svg>
      </div>

      {/* Diagonal accent bar */}
      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-r from-gold/20 to-transparent transform -skew-y-2 origin-bottom-left" />

      <div className="relative section-container pt-28 md:pt-36 pb-20 md:pb-32">
        <div className="content-wrapper">
          <div className="max-w-3xl">
            <h1 className="font-serif text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6 reveal">
              The most selective university outcomes are rarely built in the{' '}
              <CursiveKeyword>application</CursiveKeyword>{' '}
              <CursiveKeyword>year</CursiveKeyword>.
            </h1>

            <p className="text-lg md:text-xl text-white/80 leading-relaxed mb-10 max-w-2xl reveal reveal-delay-1">
              We help students build the direction, evidence and positioning that selective universities reward.
            </p>

            {/* Stats Bar */}
            <div className="flex flex-wrap gap-6 md:gap-10 mb-10 reveal reveal-delay-2">
              <div>
                <div className="gold-stat-number text-3xl md:text-4xl">620+</div>
                <div className="text-white/60 text-sm mt-1">Ivy League admits</div>
              </div>
              <div>
                <div className="gold-stat-number text-3xl md:text-4xl">516</div>
                <div className="text-white/60 text-sm mt-1">Top 30 admits in 2025</div>
              </div>
              <div>
                <div className="gold-stat-number text-3xl md:text-4xl">100+</div>
                <div className="text-white/60 text-sm mt-1">Leading UK universities</div>
              </div>
              <div>
                <div className="gold-stat-number text-3xl md:text-4xl">$4Mn+</div>
                <div className="text-white/60 text-sm mt-1">In scholarships</div>
              </div>
            </div>

            <div className="reveal reveal-delay-3">
              <button onClick={handleCTAClick} className="btn-primary text-lg h-14 px-10 animate-glow-pulse">
                Request a Strategic Review
                <ArrowRight className="w-5 h-5 ml-2" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
