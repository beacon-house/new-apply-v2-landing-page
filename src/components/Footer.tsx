export default function Footer() {
  return (
    <footer className="bg-navy-dark border-t border-white/10 py-10">
      <div className="section-container">
        <div className="content-wrapper">
          <div className="flex flex-col md:flex-row items-center justify-between gap-6">
            <div className="flex items-center">
              <img
                src="/bh-ig-logo.png"
                alt="Beacon House | InGenius Prep"
                className="h-8 md:h-10 w-auto brightness-0 invert"
              />
            </div>

            <div className="flex flex-wrap items-center justify-center gap-6 text-sm text-white/50">
              <span>In partnership with InGenius Prep</span>
              <span className="hidden md:inline">|</span>
              <span>150+ Former Admissions Officers</span>
              <span className="hidden md:inline">|</span>
              <span>620+ Ivy League admits</span>
            </div>
          </div>

          <div className="mt-8 pt-6 border-t border-white/10 text-center text-white/30 text-sm">
            <p>Beacon House. All rights reserved.</p>
          </div>
        </div>
      </div>
    </footer>
  )
}
