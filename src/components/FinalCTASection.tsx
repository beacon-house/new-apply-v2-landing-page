import { ArrowRight, CheckCircle } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useFormStore } from '@/store/formStore'
import { fireCTAClickEvent } from '@/lib/metaPixelEvents'

export default function FinalCTASection() {
  const navigate = useNavigate()
  const { addTriggeredEvents } = useFormStore()

  const handleCTAClick = () => {
    const ctaEvents = fireCTAClickEvent('final_cta')
    addTriggeredEvents(ctaEvents)
    navigate('/application-form')
  }

  return (
    <section id="cta" className="relative bg-navy py-16 md:py-24 overflow-hidden">
      {/* Background geometric accent */}
      <div className="absolute top-0 right-0 w-96 h-96 opacity-10">
        <svg viewBox="0 0 400 400" xmlns="http://www.w3.org/2000/svg">
          <circle cx="200" cy="200" r="180" fill="none" stroke="#F59E0B" strokeWidth="1" />
          <circle cx="200" cy="200" r="120" fill="none" stroke="#F59E0B" strokeWidth="0.5" />
          <circle cx="200" cy="200" r="60" fill="none" stroke="#F59E0B" strokeWidth="0.5" />
        </svg>
      </div>
      <div className="absolute bottom-0 left-0 w-64 h-64 opacity-10">
        <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
          <polygon points="100,10 190,60 190,140 100,190 10,140 10,60" fill="none" stroke="#F59E0B" strokeWidth="1" />
        </svg>
      </div>

      <div className="relative section-container">
        <div className="content-wrapper">
          <div className="max-w-3xl mx-auto text-center reveal">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-6">
              Understand where your child stands before the application year arrives.
            </h2>

            <p className="text-lg md:text-xl text-white/70 leading-relaxed mb-8">
              If your child is in IB or IGCSE Classes 8 to 11 and aiming internationally, this is the right time to assess whether the current path is compounding in the right direction.
            </p>

            <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-10">
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <CheckCircle className="w-4 h-4 text-gold" />
                <span>IB & IGCSE focused</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <CheckCircle className="w-4 h-4 text-gold" />
                <span>Grades 8 to 11</span>
              </div>
              <div className="flex items-center gap-2 text-white/60 text-sm">
                <CheckCircle className="w-4 h-4 text-gold" />
                <span>International aiming</span>
              </div>
            </div>

            <button
              onClick={handleCTAClick}
              className="btn-primary text-xl h-16 px-12 animate-glow-pulse inline-flex"
            >
              Request a Strategic Review
              <ArrowRight className="w-6 h-6 ml-2" />
            </button>

            <p className="text-white/40 text-sm mt-6">
              Understand what is already working, what may be narrowing, and what should be built, reduced or prioritised next.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
