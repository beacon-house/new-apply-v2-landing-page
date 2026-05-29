import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { Menu, X } from 'lucide-react'
import { useFormStore } from '@/store/formStore'
import { fireCTAClickEvent } from '@/lib/metaPixelEvents'

export default function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false)
  const navigate = useNavigate()
  const { addTriggeredEvents } = useFormStore()

  const handleCTAClick = () => {
    const ctaEvents = fireCTAClickEvent('header')
    addTriggeredEvents(ctaEvents)
    navigate('/application-form')
    setMobileOpen(false)
  }

  const scrollTo = (id: string) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' })
    }
    setMobileOpen(false)
  }

  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-white border-b border-gray-100 shadow-sm">
      <div className="section-container">
        <div className="content-wrapper flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center">
            <img
              src="/bh-ig-logo.png"
              alt="Beacon House | InGenius Prep"
              className="h-8 md:h-10 w-auto"
            />
          </a>

          <nav className="hidden md:flex items-center gap-8">
            <button onClick={() => scrollTo('risks')} className="text-sm font-medium text-charcoal transition-colors hover:text-gold">
              Risks
            </button>
            <button onClick={() => scrollTo('system')} className="text-sm font-medium text-charcoal transition-colors hover:text-gold">
              System
            </button>
            <button onClick={() => scrollTo('results')} className="text-sm font-medium text-charcoal transition-colors hover:text-gold">
              Results
            </button>
            <button onClick={() => scrollTo('questions')} className="text-sm font-medium text-charcoal transition-colors hover:text-gold">
              Questions
            </button>
            <button onClick={handleCTAClick} className="btn-primary text-sm h-10 px-6">
              Request a Strategic Review
            </button>
          </nav>

          <button
            className="md:hidden p-2"
            onClick={() => setMobileOpen(!mobileOpen)}
            aria-label="Toggle menu"
          >
            {mobileOpen ? (
              <X className="w-6 h-6 text-navy" />
            ) : (
              <Menu className="w-6 h-6 text-navy" />
            )}
          </button>
        </div>
      </div>

      {mobileOpen && (
        <div className="md:hidden bg-white border-t border-lightGray shadow-lg">
          <div className="section-container py-4 flex flex-col gap-4">
            <button onClick={() => scrollTo('risks')} className="text-charcoal font-medium py-2 text-left">Risks</button>
            <button onClick={() => scrollTo('system')} className="text-charcoal font-medium py-2 text-left">System</button>
            <button onClick={() => scrollTo('results')} className="text-charcoal font-medium py-2 text-left">Results</button>
            <button onClick={() => scrollTo('questions')} className="text-charcoal font-medium py-2 text-left">Questions</button>
            <button onClick={handleCTAClick} className="btn-primary text-sm w-full">
              Request a Strategic Review
            </button>
          </div>
        </div>
      )}
    </header>
  )
}
