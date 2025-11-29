import { useLanguage } from '../contexts/LanguageContext'

const Hero = () => {
  const { t } = useLanguage()
  
  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId)
    if (element) {
      element.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  // Generar partículas animadas
  const particles = Array.from({ length: 50 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.1
  }))

  return (
    <section className="relative min-h-screen bg-gradient-to-br from-purple-900 via-black to-blue-900 overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/50"></div>
      
      {/* Animated Background Orbs */}
      <div className="absolute top-20 left-10 w-72 h-72 bg-purple-500/20 rounded-full blur-3xl animate-pulse"></div>
      <div className="absolute bottom-20 right-10 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
      <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-purple-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      
      {/* Floating Particles */}
      <div className="absolute inset-0 overflow-hidden">
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute rounded-full bg-gradient-to-br from-purple-400/30 to-blue-400/30 animate-float"
            style={{
              width: `${particle.size}px`,
              height: `${particle.size}px`,
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              opacity: particle.opacity,
              animationDuration: `${particle.duration}s`,
              animationDelay: `${particle.delay}s`
            }}
          />
        ))}
      </div>
      
      {/* Hero Content */}
      <div className="relative z-10 flex items-center justify-center min-h-screen px-6 pt-20 md:pt-0">
        <div className="max-w-5xl mx-auto text-center">
          {/* Profile Image */}
          <div className="mb-8 flex justify-center animate__animated animate__fadeInUp">
            <div className="relative">
              <img 
                src="/assets/eze2.png" 
                alt="Ezequiel Faurt" 
                width="224"
                height="224"
                className="w-48 h-48 md:w-56 md:h-56 rounded-full mx-auto border-4 border-purple-400/50 shadow-2xl object-cover"
                style={{ objectPosition: 'center 20%' }}
              />
              {/* Glow effect */}
              <div className="absolute inset-0 rounded-full bg-gradient-to-r from-purple-400/20 to-blue-400/20 blur-xl scale-110"></div>
            </div>
          </div>
          
          <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 animate__animated animate__fadeInUp animate__delay-1s">
            <span className="bg-gradient-to-r from-purple-400 via-pink-400 to-blue-400 bg-clip-text text-transparent">
              EZEQUIEL
            </span>
            <br />
            <span className="text-white">FAURT</span>
          </h1>
          
          <p className="text-lg md:text-xl lg:text-2xl text-gray-300 mb-4 max-w-3xl mx-auto animate__animated animate__fadeInUp animate__delay-2s">
            {t('hero.subtitle')}
          </p>
          
          <p className="text-base md:text-lg lg:text-xl text-purple-300 mb-8 max-w-4xl mx-auto font-semibold leading-relaxed animate__animated animate__fadeInUp animate__delay-3s">
            "{t('hero.quote')}"
          </p>
          
          <div className="flex flex-col sm:flex-row gap-4 justify-center animate__animated animate__fadeInUp animate__delay-4s">
            <a 
              href="#portfolio" 
              className="bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white px-8 py-4 rounded-full font-semibold transition-all transform hover:scale-105"
            >
              {t('hero.cta.works')}
            </a>
            <a 
              href="#contacto" 
              className="border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black px-8 py-4 rounded-full font-semibold transition-all"
            >
              {t('hero.cta.work-together')}
            </a>
          </div>
        </div>
      </div>
      
      {/* Scroll Indicator - Hidden on Mobile */}
      <button 
        onClick={() => smoothScrollTo('about')}
        className="hidden md:flex absolute bottom-4 left-1/2 transform -translate-x-1/2 z-50 gentle-float hover:opacity-100 transition-opacity duration-300 cursor-pointer items-center justify-center w-8 h-8 rounded-full hover:bg-white/10"
        title={t('hero.scroll.down')}
        aria-label={t('hero.scroll.label')}
      >
        <svg className="w-5 h-5 text-white/70 hover:text-white transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
        </svg>
      </button>
    </section>
  )
}

export default Hero
