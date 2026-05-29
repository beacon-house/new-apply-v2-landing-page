import { Users, BarChart3, Award, Sliders } from 'lucide-react'

export default function AdmissionsSystemSection() {
  const pillars = [
    {
      icon: Users,
      title: 'Senior Judgement',
      description: 'Founders and Former Admissions Officers stay involved in the decisions that shape direction, evidence, positioning and university strategy.',
    },
    {
      icon: BarChart3,
      title: 'Admissions Intelligence',
      description: 'Data from 620+ Ivy League admits and hundreds of top university outcomes informs what works, what does not, and what selective universities reward.',
    },
    {
      icon: Award,
      title: 'Domain Mentorship and Capstone Depth',
      description: 'Students build academic and real-world depth with top-university mentors, research pathways and capstone resources curated around their direction.',
    },
    {
      icon: Sliders,
      title: 'Built Around the Child',
      description: "The system adapts to the child's context, calendar and working style, not the other way around.",
    },
  ]

  return (
    <section id="system" className="relative bg-white py-16 md:py-24 overflow-hidden">
      {/* Top accent line */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-32 h-1 bg-gold rounded-full" />

      <div className="section-container">
        <div className="content-wrapper">
          <div className="max-w-text mb-12 md:mb-16 reveal">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-4">
              Most counselling models delegate decisions downwards. We move them upwards.
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              The decisions made through Grades 9 to 12 either build optionality or quietly narrow it. That is why it matters who is involved in the key calls.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8">
            {pillars.map((pillar, index) => (
              <div
                key={pillar.title}
                className={`group bg-surface-card rounded-xl p-8 border border-customGray/30 hover:border-gold/30 hover:shadow-luxury transition-all duration-300 reveal reveal-delay-${index + 1}`}
              >
                <div className="flex items-start gap-5">
                  <div className="w-14 h-14 rounded-xl bg-navy flex items-center justify-center shrink-0 group-hover:bg-gold transition-colors duration-300">
                    <pillar.icon className="w-7 h-7 text-white group-hover:text-navy transition-colors duration-300" />
                  </div>
                  <div>
                    <h3 className="font-serif text-xl md:text-2xl font-semibold text-navy mb-2">
                      {pillar.title}
                    </h3>
                    <p className="text-charcoal/80 leading-relaxed">
                      {pillar.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
