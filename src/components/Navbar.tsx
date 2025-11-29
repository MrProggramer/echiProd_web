import { useState, useEffect, useRef } from 'react'
import { useLanguage } from '../contexts/LanguageContext'
import { trackLanguageChange } from '../utils/mixpanel'

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false)
  const [isClosing, setIsClosing] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)
  const { language, setLanguage, t } = useLanguage()

  const smoothScrollTo = (elementId: string) => {
    const element = document.getElementById(elementId)
    if (element) {
      element.scrollIntoView({
        behavior: 'smooth',
        block: 'start',
        inline: 'nearest'
      })
    }
    // Cerrar el menú móvil si está abierto
    handleCloseMenu()
  }

  const handleCloseMenu = () => {
    setIsClosing(true)
    setTimeout(() => {
      setIsMenuOpen(false)
      setIsClosing(false)
    }, 150) // Duración de la animación
  }

  const handleToggleMenu = () => {
    if (isMenuOpen) {
      handleCloseMenu()
    } else {
      setIsMenuOpen(true)
    }
  }

  // Cerrar el menú al hacer clic fuera
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        handleCloseMenu()
      }
    }

    if (isMenuOpen) {
      document.addEventListener('mousedown', handleClickOutside)
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside)
    }
  }, [isMenuOpen])

  const handleLanguageChange = (lang: 'es' | 'en') => {
    setLanguage(lang)
    // Track language change event
    if (lang === 'en') {
      trackLanguageChange(lang)
    }
  }

    return (
      <nav ref={menuRef} className="fixed top-0 left-0 right-0 z-[200] px-6 py-4 bg-gradient-to-b from-black/95 to-black/80 backdrop-blur-lg border-b border-purple-500/20 md:absolute md:bg-none md:backdrop-blur-none md:border-b-0">
      <div className="max-w-7xl mx-auto flex justify-between items-center">
        <div className="text-2xl font-bold bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
          ECHI-PROD
        </div>
        
        {/* Mobile Language Selector - Solo visible cuando el menú está abierto */}
        {isMenuOpen && (
          <div className="md:hidden flex items-center space-x-2 animate__animated animate__fadeInDown">
            <button
              onClick={() => handleLanguageChange('es')}
              className={`px-4 py-2 rounded-lg transition-all duration-200 font-semibold text-sm ${
                language === 'es'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-black/50 backdrop-blur-sm border border-gray-700/50 text-gray-400 hover:text-white hover:border-gray-600'
              }`}
              aria-label="Cambiar a Español"
            >
              ES
            </button>
            <button
              onClick={() => handleLanguageChange('en')}
              className={`px-4 py-2 rounded-lg transition-all duration-200 font-semibold text-sm ${
                language === 'en'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-black/50 backdrop-blur-sm border border-gray-700/50 text-gray-400 hover:text-white hover:border-gray-600'
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
          </div>
        )}
        
        {/* Desktop Menu */}
        <div className="hidden md:flex space-x-8 items-center">
          <button 
            onClick={() => smoothScrollTo('servicios')}
            aria-label={`Ir a la sección ${t('nav.services')}`}
            className="relative group px-2 py-1 hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
            <span className="relative z-10">{t('nav.services')}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('portfolio')}
            aria-label={`Ir a la sección ${t('nav.works')}`}
            className="relative group px-2 py-1 hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
            <span className="relative z-10">{t('nav.works')}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('about')}
            aria-label={`Ir a la sección ${t('nav.bio')}`}
            className="relative group px-2 py-1 hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
            <span className="relative z-10">{t('nav.bio')}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
          </button>
          <button 
            onClick={() => smoothScrollTo('contacto')}
            aria-label={`Ir a la sección ${t('nav.contact')}`}
            className="relative group px-2 py-1 hover:text-purple-400 transition-all duration-300 hover:scale-110"
          >
            <span className="relative z-10">{t('nav.contact')}</span>
            <span className="absolute inset-0 bg-gradient-to-r from-purple-500/0 via-purple-500/20 to-purple-500/0 rounded-lg opacity-0 group-hover:opacity-100 blur-sm transition-opacity duration-300"></span>
            <span className="absolute bottom-0 left-0 w-0 h-0.5 bg-gradient-to-r from-purple-400 to-blue-400 group-hover:w-full transition-all duration-300"></span>
          </button>
          
          {/* Language Selector */}
          <div className="flex items-center space-x-2">
            <button
              onClick={() => handleLanguageChange('es')}
              className={`px-4 py-2 rounded-lg transition-all duration-200 font-semibold text-sm ${
                language === 'es'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
              aria-label="Cambiar a Español"
            >
              ES
            </button>
            <button
              onClick={() => handleLanguageChange('en')}
              className={`px-4 py-2 rounded-lg transition-all duration-200 font-semibold text-sm ${
                language === 'en'
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white shadow-lg shadow-purple-500/50'
                  : 'bg-gray-800/50 text-gray-400 hover:text-white hover:bg-gray-700/50'
              }`}
              aria-label="Switch to English"
            >
              EN
            </button>
          </div>
        </div>
        
        {/* Mobile Menu Button */}
        <button 
          className="md:hidden text-white"
          onClick={handleToggleMenu}
          aria-label={isMenuOpen ? t('nav.menu.close') : t('nav.menu.open')}
          aria-expanded={isMenuOpen}
        >
          <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>
      </div>
      
      {/* Mobile Menu */}
      {isMenuOpen && (
        <div className={`md:hidden absolute top-full left-0 right-0 bg-black/90 backdrop-blur-2xl border-b-2 border-purple-500/50 shadow-2xl ${
          isClosing ? 'animate-menuSlideUp' : 'animate-menuSlideDown'
        }`}>
          {/* Decorative top line */}
          <div className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
          
          <div className="px-6 py-8 space-y-3">
            <button 
              onClick={() => smoothScrollTo('servicios')}
              aria-label={`Ir a la sección ${t('nav.services')}`}
              className="group relative block w-full text-left px-5 py-4 rounded-xl bg-black backdrop-blur-xl hover:bg-gradient-to-r hover:from-purple-600/50 hover:to-blue-600/50 text-white hover:text-purple-300 transition-all duration-300 text-lg font-semibold border border-gray-700/70 hover:border-purple-500/80 shadow-lg hover:shadow-purple-500/25 transform hover:scale-[1.02] hover:-translate-y-0.5"
            >
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                {t('nav.services')}
                <svg className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            
            <button 
              onClick={() => smoothScrollTo('portfolio')}
              aria-label={`Ir a la sección ${t('nav.works')}`}
              className="group relative block w-full text-left px-5 py-4 rounded-xl bg-black backdrop-blur-xl hover:bg-gradient-to-r hover:from-purple-600/50 hover:to-blue-600/50 text-white hover:text-purple-300 transition-all duration-300 text-lg font-semibold border border-gray-700/70 hover:border-purple-500/80 shadow-lg hover:shadow-purple-500/25 transform hover:scale-[1.02] hover:-translate-y-0.5"
            >
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                {t('nav.works')}
                <svg className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            
            <button 
              onClick={() => smoothScrollTo('about')}
              aria-label={`Ir a la sección ${t('nav.bio')}`}
              className="group relative block w-full text-left px-5 py-4 rounded-xl bg-black backdrop-blur-xl hover:bg-gradient-to-r hover:from-purple-600/50 hover:to-blue-600/50 text-white hover:text-purple-300 transition-all duration-300 text-lg font-semibold border border-gray-700/70 hover:border-purple-500/80 shadow-lg hover:shadow-purple-500/25 transform hover:scale-[1.02] hover:-translate-y-0.5"
            >
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                {t('nav.bio')}
                <svg className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
            
            <button 
              onClick={() => smoothScrollTo('contacto')}
              aria-label={`Ir a la sección ${t('nav.contact')}`}
              className="group relative block w-full text-left px-5 py-4 rounded-xl bg-black backdrop-blur-xl hover:bg-gradient-to-r hover:from-purple-600/50 hover:to-blue-600/50 text-white hover:text-purple-300 transition-all duration-300 text-lg font-semibold border border-gray-700/70 hover:border-purple-500/80 shadow-lg hover:shadow-purple-500/25 transform hover:scale-[1.02] hover:-translate-y-0.5"
            >
              <span className="flex items-center">
                <span className="w-2 h-2 bg-purple-400 rounded-full mr-3 group-hover:animate-pulse"></span>
                {t('nav.contact')}
                <svg className="w-5 h-5 ml-auto opacity-0 group-hover:opacity-100 transition-opacity" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 7l5 5m0 0l-5 5m5-5H6" />
                </svg>
              </span>
            </button>
          </div>
          
          {/* Decorative bottom line */}
          <div className="h-1 bg-gradient-to-r from-transparent via-purple-500 to-transparent"></div>
        </div>
      )}
    </nav>
  )
}

export default Navbar

