import { AlertTriangle, Layers, Clock, TrendingDown } from 'lucide-react'

export default function HiddenRisksSection() {
  const risks = [
    {
      icon: Layers,
      title: 'Hidden Risks',
      description: 'Choices that look fine today, but quietly limit which universities remain realistic later. Wrong subject combinations. Activities that do not support the goal.',
    },
    {
      icon: TrendingDown,
      title: 'Wasted Effort',
      description: 'Too many activities. Too little depth. Projects, courses and competitions that do not add up.',
    },
    {
      icon: Clock,
      title: 'Late Realisation',
      description: 'Class 11 urgency. Narrowed university paths. Less time to strengthen what should have been built earlier.',
    },
  ]

  return (
    <section id="risks" className="relative bg-cream py-16 md:py-24 overflow-hidden">
      {/* Subtle geometric accent */}
      <div className="absolute top-0 left-0 w-full h-2 bg-gradient-to-r from-navy via-gold to-navy" />

      <div className="section-container">
        <div className="content-wrapper">
          <div className="max-w-text mb-12 md:mb-16 reveal">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-4">
              Everything can look on track, until the options start narrowing.
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              Strong grades and busy calendars can hide whether the profile is actually compounding toward the right university outcomes.
            </p>
          </div>

          <div className="grid md:grid-cols-3 gap-6 lg:gap-8 mb-12 md:mb-16">
            {risks.map((risk, index) => (
              <div
                key={risk.title}
                className={`relative bg-white rounded-xl p-8 shadow-sm border-l-4 border-red-500 hover:shadow-luxury transition-all duration-300 hover:-translate-y-1 reveal reveal-delay-${index + 1}`}
              >
                <div className="w-12 h-12 rounded-lg bg-red-50 flex items-center justify-center mb-5">
                  <risk.icon className="w-6 h-6 text-red-500" />
                </div>
                <h3 className="font-serif text-xl md:text-2xl font-semibold text-navy mb-3">
                  {risk.title}
                </h3>
                <p className="text-charcoal/80 leading-relaxed">
                  {risk.description}
                </p>
              </div>
            ))}
          </div>

          {/* Cost of Delay Block */}
          <div className="reveal reveal-delay-2 bg-navy rounded-2xl p-8 md:p-12 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 opacity-10">
              <svg viewBox="0 0 200 200" xmlns="http://www.w3.org/2000/svg">
                <polygon points="100,10 190,60 190,140 100,190 10,140 10,60" fill="#F59E0B" />
              </svg>
            </div>
            <div className="relative z-10 max-w-2xl">
              <div className="flex items-center gap-2 mb-4">
                <AlertTriangle className="w-5 h-5 text-gold" />
                <span className="text-gold font-semibold text-sm uppercase tracking-wider">The Cost of Delayed Direction</span>
              </div>
              <p className="text-white text-xl md:text-2xl font-serif leading-relaxed">
                While one family delays direction, another is building the evidence and depth that quietly compound.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
