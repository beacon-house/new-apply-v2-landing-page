import { HelpCircle, Compass, Target, ShieldCheck, Search } from 'lucide-react'

export default function FamilyQuestionsSection() {
  const questions = [
    {
      icon: Compass,
      question: 'I do not understand this space well enough.',
      description: 'International admissions can feel opaque. Subjects, activities, testing, research, portfolios, geographies and timelines all interact in ways that are hard to judge from the outside.',
    },
    {
      icon: Target,
      question: "My child's direction is not clear yet.",
      description: 'The child may be capable and curious, but the academic direction, university path or second axis has not yet become clear enough to build around.',
    },
    {
      icon: ShieldCheck,
      question: 'My child has strong academics and is aiming high.',
      description: 'The grades are strong, the ambition is real, and the family wants to understand what it will take to compete seriously for selective universities.',
    },
    {
      icon: Search,
      question: 'My child is strong, but is it enough.',
      description: 'The profile may have effort, achievements and activity, but still not give selective universities a sharp enough reason to remember the student.',
    },
  ]

  return (
    <section id="questions" className="relative bg-sage py-16 md:py-24 overflow-hidden">
      <div className="section-container">
        <div className="content-wrapper">
          <div className="max-w-text mb-4 reveal">
            <div className="flex items-center gap-2 mb-4">
              <HelpCircle className="w-5 h-5 text-gold" />
              <span className="text-gold font-semibold text-sm uppercase tracking-wider">Four Common Starting Points</span>
            </div>
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-navy leading-tight mb-4">
              Families usually come to us with one of four questions.
            </h2>
            <p className="text-lg text-text-muted leading-relaxed">
              Most parents don't need more information. They are looking for judgement on what matters for their child.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-12">
            {questions.map((item, index) => (
              <div
                key={item.question}
                className={`bg-white rounded-xl p-8 shadow-sm hover:shadow-luxury transition-all duration-300 hover:-translate-y-1 reveal reveal-delay-${index + 1}`}
              >
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 rounded-full bg-navy/5 flex items-center justify-center shrink-0">
                    <item.icon className="w-6 h-6 text-navy" />
                  </div>
                  <div>
                    <h3 className="font-serif text-lg md:text-xl font-semibold text-navy mb-2">
                      "{item.question}"
                    </h3>
                    <p className="text-charcoal/70 leading-relaxed text-sm md:text-base">
                      {item.description}
                    </p>
                  </div>
                </div>
              </div>
            ))}
          </div>

          <div className="reveal bg-navy rounded-2xl p-8 md:p-10 text-center">
            <p className="text-white/90 text-lg md:text-xl leading-relaxed mb-2">
              If one of these questions feels familiar, the next step is not more generic information.
            </p>
            <p className="text-white font-serif text-xl md:text-2xl">
              It is a clear review of where your child stands.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
