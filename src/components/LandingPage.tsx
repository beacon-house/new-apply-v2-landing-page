import { useEffect, useState } from 'react'
import Navbar from './Navbar'
import HeroSection from './HeroSection'
import HiddenRisksSection from './HiddenRisksSection'
import AdmissionsSystemSection from './AdmissionsSystemSection'
import ResultsSection from './ResultsSection'
import FamilyQuestionsSection from './FamilyQuestionsSection'
import FinalCTASection from './FinalCTASection'
import Footer from './Footer'
import StickyCTA from './StickyCTA'

export default function LandingPage() {
  const [showStickyCTA, setShowStickyCTA] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setShowStickyCTA(window.scrollY > 400)
    }

    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('visible')
          }
        })
      },
      { threshold: 0.1, rootMargin: '0px 0px -50px 0px' }
    )

    const revealElements = document.querySelectorAll('.reveal')
    revealElements.forEach((el) => observer.observe(el))

    return () => observer.disconnect()
  }, [])

  return (
    <div className="min-h-screen bg-white">
      <Navbar />
      <main>
        <HeroSection />
        <HiddenRisksSection />
        <AdmissionsSystemSection />
        <ResultsSection />
        <FamilyQuestionsSection />
        <FinalCTASection />
      </main>
      <Footer />
      <StickyCTA visible={showStickyCTA} />
    </div>
  )
}
