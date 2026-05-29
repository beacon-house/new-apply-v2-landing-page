import { TrendingUp, GraduationCap, School, DollarSign } from 'lucide-react'

export default function ResultsSection() {
  const results = [
    {
      icon: TrendingUp,
      number: '620+',
      label: 'Ivy League Outcomes',
      description: 'Ivy League admits across the InGenius Prep ecosystem, showing the method works at the highest selectivity.',
    },
    {
      icon: GraduationCap,
      number: '516',
      label: 'Top University Outcomes',
      description: 'Top 30 admits in 2025, across a broad set of highly selective institutions.',
    },
    {
      icon: School,
      number: '100+',
      label: 'UK Outcomes',
      description: 'Admits to leading UK universities, where course fit, academic direction and evidence matter deeply.',
    },
    {
      icon: DollarSign,
      number: '$4Mn+',
      label: 'Scholarship Outcomes',
      description: 'In scholarships, reflecting how strong positioning can translate into tangible outcomes.',
    },
  ]

  return (
    <section id="results" className="relative bg-navy py-16 md:py-24 overflow-hidden">
      {/* Background pattern */}
      <div className="absolute inset-0 opacity-5">
        <svg width="100%" height="100%" xmlns="http://www.w3.org/2000/svg">
          <defs>
            <pattern id="dots" width="30" height="30" patternUnits="userSpaceOnUse">
              <circle cx="15" cy="15" r="1.5" fill="white" />
            </pattern>
          </defs>
          <rect width="100%" height="100%" fill="url(#dots)" />
        </svg>
      </div>

      <div className="relative section-container">
        <div className="content-wrapper">
          <div className="max-w-text mb-12 md:mb-16 reveal">
            <h2 className="font-serif text-3xl md:text-4xl lg:text-5xl font-semibold text-white leading-tight mb-4">
              The results are not built in the final year. They are built through the system.
            </h2>
            <p className="text-lg text-white/70 leading-relaxed">
              Beacon House brings the InGenius Prep admissions ecosystem into the Indian IB and IGCSE context.
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6 lg:gap-8 mb-10">
            {results.map((result, index) => (
              <div
                key={result.label}
                className={`group bg-white/5 backdrop-blur-sm rounded-xl p-8 border border-white/10 hover:border-gold/30 hover:bg-white/10 transition-all duration-300 reveal reveal-delay-${index + 1}`}
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-lg bg-gold/20 flex items-center justify-center">
                    <result.icon className="w-5 h-5 text-gold" />
                  </div>
                  <span className="text-white/60 text-sm font-medium uppercase tracking-wider">{result.label}</span>
                </div>
                <div className="gold-stat-number text-4xl md:text-5xl mb-3">{result.number}</div>
                <p className="text-white/70 leading-relaxed">{result.description}</p>
              </div>
            ))}
          </div>

          <div className="reveal reveal-delay-2 bg-gold/10 rounded-xl p-6 md:p-8 border border-gold/20">
            <p className="text-white text-lg md:text-xl font-serif leading-relaxed text-center">
              These numbers matter because they show the method works at the level families are aiming for.
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
