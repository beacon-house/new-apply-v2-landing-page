import { ChevronRight } from 'lucide-react'
import { useNavigate } from 'react-router-dom'
import { useFormStore } from '@/store/formStore'
import { fireCTAClickEvent } from '@/lib/metaPixelEvents'

interface StickyCTAProps {
  visible: boolean
}

export default function StickyCTA({ visible }: StickyCTAProps) {
  const navigate = useNavigate()
  const { addTriggeredEvents } = useFormStore()

  const handleClick = () => {
    const ctaEvents = fireCTAClickEvent('sticky_mobile')
    addTriggeredEvents(ctaEvents)
    navigate('/application-form')
  }

  return (
    <div
      className={`fixed bottom-0 left-0 right-0 z-40 transition-transform duration-300 md:hidden ${
        visible ? 'translate-y-0' : 'translate-y-full'
      }`}
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-customGray shadow-[0_-4px_20px_rgba(0,31,63,0.1)] px-4 py-3">
        <button
          onClick={handleClick}
          className="btn-primary w-full text-sm h-12"
        >
          Request a Strategic Review
          <ChevronRight className="w-4 h-4 ml-1" />
        </button>
      </div>
    </div>
  )
}
