import { useState, useRef, useMemo } from 'react'
import AudioPlayer from './AudioPlayer'
import { useLanguage } from '../contexts/LanguageContext'
import { trackPortfolioFilter, trackProductionClick } from '../utils/mixpanel'

const Portfolio = () => {
  const { t } = useLanguage()
  const [activeCategory, setActiveCategory] = useState('todos')
  const [currentPlayingId, setCurrentPlayingId] = useState<number | null>(null)
  const scrollContainerRef = useRef<HTMLDivElement>(null)
  const [isDragging, setIsDragging] = useState(false)
  const [startX, setStartX] = useState(0)
  const [scrollLeft, setScrollLeft] = useState(0)

  // Generar partículas una sola vez y memorizarlas
  const particles = useMemo(() => 
    Array.from({ length: 50 }, (_, i) => ({
      id: i,
      left: Math.random() * 100,
      top: Math.random() * 100,
      duration: 5 + Math.random() * 10,
      delay: Math.random() * 5
    }))
  , [])

  const handleMouseDown = (e: React.MouseEvent) => {
    if (!scrollContainerRef.current) return
    setIsDragging(true)
    setStartX(e.pageX - scrollContainerRef.current.offsetLeft)
    setScrollLeft(scrollContainerRef.current.scrollLeft)
    scrollContainerRef.current.style.cursor = 'grabbing'
  }

  const handleMouseUp = () => {
    setIsDragging(false)
    if (scrollContainerRef.current) {
      scrollContainerRef.current.style.cursor = 'grab'
    }
  }

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!isDragging || !scrollContainerRef.current) return
    e.preventDefault()
    const x = e.pageX - scrollContainerRef.current.offsetLeft
    const distance = x - startX
    scrollContainerRef.current.scrollLeft = scrollLeft - distance
  }

  const handleMouseLeave = () => {
    if (isDragging) {
      setIsDragging(false)
      if (scrollContainerRef.current) {
        scrollContainerRef.current.style.cursor = 'grab'
      }
    }
  }

  // Eventos táctiles para mobile
  const handleTouchStart = (e: React.TouchEvent) => {
    if (!scrollContainerRef.current) return
    setIsDragging(true)
    setStartX(e.touches[0].pageX - scrollContainerRef.current.offsetLeft)
    setScrollLeft(scrollContainerRef.current.scrollLeft)
  }

  const handleTouchEnd = () => {
    setIsDragging(false)
  }

  const handleTouchMove = (e: React.TouchEvent) => {
    if (!isDragging || !scrollContainerRef.current) return
    const x = e.touches[0].pageX - scrollContainerRef.current.offsetLeft
    const distance = x - startX
    scrollContainerRef.current.scrollLeft = scrollLeft - distance
  }

  const handleCategoryChange = (categoryId: string) => {
    setActiveCategory(categoryId)
    // Reset scroll to the beginning when category changes
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ left: 0, behavior: 'smooth' })
    }
    // Track filter click
    const category = categories.find(cat => cat.id === categoryId)
    if (category) {
      trackPortfolioFilter(categoryId, category.name)
    }
  }
  
  const categories = useMemo(() => [
    { id: 'todos', name: t('portfolio.filter.all') },
    { id: 'producciones', name: t('portfolio.filter.productions') },
    { id: 'mezcla', name: t('portfolio.filter.mix') },
    { id: 'composicion', name: t('portfolio.filter.composition') }
  ], [t])
  
  const projects = useMemo(() => [
    {
      id: 1,
      artist: "German Rubino",
      song: "Algoritmo",
      services: t('portfolio.services.recording'),
      audio: "/assets/German Rubino - Algoritmo.wav",
      category: "mezcla",
      genre: "R&B",
      year: "2021"
    },
    {
      id: 2,
      artist: "German Rubino",
      song: "Como la luna",
      services: t('portfolio.services.recording'),
      audio: "/assets/Como la luna - German Rubino.mp3",
      category: "mezcla",
      genre: "R&B",
      year: "2021"
    },
    {
      id: 4,
      artist: "Elias",
      song: "Buenos Aires",
      services: t('portfolio.services.production'),
      audio: "/assets/Buenos Aires - Elias.mpeg",
      category: "producciones",
      genre: "Urbano",
      year: "2022"
    },
    {
      id: 5,
      artist: "NAOS",
      song: "RUMBO A MARTE",
      services: t('portfolio.services.production.mix'),
      audio: "/assets/NAOS - RUMBO A MARTE.wav",
      category: "producciones",
      genre: "Urbano",
      year: "2022"
    },
    {
      id: 6,
      artist: "NHOJ",
      song: "20 Mil",
      services: t('portfolio.services.composition'),
      audio: "/assets/20 Mil - NHOJ.wav",
      category: "composicion",
      genre: "Balada Crossover",
      year: "2022"
    },
    {
      id: 7,
      artist: "Ezequiel Faurt",
      song: "TRAP beat",
      services: t('portfolio.services.beatmaker'),
      audio: "/assets/TRAP beat.mp3",
      category: "producciones",
      genre: "Trap",
      year: "2023"
    },
    {
      id: 8,
      artist: "NAOS",
      song: "Sin nombrarte",
      services: t('portfolio.services.full'),
      audio: "/assets/Sin nombrarte - NAOS.mp3",
      category: "producciones",
      genre: "Rap",
      year: "2024"
    },
    {
      id: 9,
      artist: "Naos ft. Oltra Jaz",
      song: "Inerte",
      services: t('portfolio.services.mix'),
      audio: "/assets/Inerte - Naos ft. Oltra Jaz.wav",
      category: "mezcla",
      genre: "Urbano",
      year: "2025"
    },
    {
      id: 10,
      artist: "Parry Ace",
      song: "Tortured Soul",
      services: t('portfolio.services.production'),
      audio: "/assets/Tortured Soul - Parry Ace.mp3",
      category: "producciones",
      genre: "Rock Alternativo",
      year: "2025"
    },
    {
      id: 11,
      artist: "Naos",
      song: "Envenenarte",
      services: t('portfolio.services.production'),
      audio: "/assets/Envenenarte - Naos.wav",
      category: "producciones",
      genre: "Trap Rock",
      year: "2025"
    },
    {
      id: 12,
      artist: "ECHI",
      song: "El Lugar",
      services: t('portfolio.services.composition'),
      audio: "/assets/FUNK POP El Lugar - ECHI (Produccion artistica, composicion, voz).mp3",
      category: "composicion",
      genre: "Funk Pop",
      year: "2021"
    },
    {
      id: 13,
      artist: "Ezequiel Faurt",
      song: "Siempre igual",
      services: t('portfolio.services.composition'),
      audio: "/assets/POP ROCK Siempre igual (Grabacion, composicion).wav",
      category: "composicion",
      genre: "Pop Rock",
      year: "2018"
    },
    {
      id: 14,
      artist: "Ezequiel Faurt",
      song: "Jaque Mate",
      services: t('portfolio.services.composition'),
      audio: "/assets/ROCK Jaque Mate (Grabacion, composicion).wav",
      category: "composicion",
      genre: "Rock",
      year: "2017"
    }
  ], [t])
  
  // Ordenar proyectos de más nuevo a más antiguo
  const sortedProjects = [...projects].sort((a, b) => {
    const yearA = parseInt(a.year)
    const yearB = parseInt(b.year)
    if (yearB !== yearA) return yearB - yearA
    return b.id - a.id // Si el año es igual, ordenar por ID descendente
  })

  const filteredProjects = activeCategory === 'todos' 
    ? sortedProjects 
    : sortedProjects.filter(project => project.category === activeCategory)

  return (
    <section id="portfolio" className="relative py-20 bg-gradient-to-br from-black via-gray-900 to-black overflow-hidden">
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-20 right-10 w-72 h-72 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-40 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/3 right-1/3 w-64 h-64 bg-pink-500/5 rounded-full blur-3xl"></div>
        
        {/* Floating Particles */}
        {particles.map((particle) => (
          <div
            key={particle.id}
            className="absolute w-1 h-1 bg-purple-400/30 rounded-full pointer-events-none"
            style={{
              left: `${particle.left}%`,
              top: `${particle.top}%`,
              animation: `float ${particle.duration}s ease-in-out infinite`,
              animationDelay: `${particle.delay}s`,
            }}
          />
        ))}
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t('portfolio.title')}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('portfolio.subtitle')}
          </p>
        </div>
        
        {/* Category Filter */}
        <div className="flex flex-wrap justify-center gap-4 mb-12">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => handleCategoryChange(category.id)}
              aria-label={`${t('portfolio.filter.by')} ${category.name}`}
              aria-pressed={activeCategory === category.id}
              className={`px-6 py-3 rounded-full font-semibold transition-all ${
                activeCategory === category.id
                  ? 'bg-gradient-to-r from-purple-600 to-blue-600 text-white'
                  : 'bg-gray-800 text-gray-300 hover:bg-gray-700'
              }`}
            >
              {category.name}
            </button>
          ))}
        </div>
      </div>
        
      {/* Projects Horizontal Scroll Gallery */}
      <div className="relative max-w-7xl mx-auto">
        <div 
          ref={scrollContainerRef}
          onMouseDown={handleMouseDown}
          onMouseUp={handleMouseUp}
          onMouseMove={handleMouseMove}
          onMouseLeave={handleMouseLeave}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          onTouchMove={handleTouchMove}
          className="flex gap-4 md:gap-10 overflow-x-auto overflow-y-visible pb-6 px-4 md:px-6 scrollbar-hide gallery-mask-fade" 
          style={{ 
            scrollbarWidth: 'none', 
            msOverflowStyle: 'none', 
            WebkitOverflowScrolling: 'touch',
            cursor: 'grab'
          }}
        >
            {filteredProjects.map((project, index) => (
              <div 
                key={`${activeCategory}-${project.id}`}
                className="flex-shrink-0 w-[90vw] sm:w-[420px] md:w-[550px] bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 animate__animated animate__fadeInUp cursor-auto"
                style={{ animationDelay: `${index * 0.1}s` }}
                onClick={() => {
                  // Track production click
                  trackProductionClick(project.category, project.artist, project.song)
                }}
              >
                {/* Project Header */}
                <div className="p-4 md:p-5 border-b border-gray-700">
                  <div className="flex justify-between items-start gap-3 mb-3">
                    <div className="flex-1 min-w-0">
                      <h3 className="text-lg md:text-xl font-bold text-white mb-1">{project.song}</h3>
                      <p className="text-purple-400 font-semibold text-sm md:text-base">{project.artist}</p>
                    </div>
                    <div className="flex flex-col items-end gap-1 flex-shrink-0">
                      <span className="bg-purple-600 text-white px-2 md:px-3 py-1 rounded-full text-xs md:text-sm font-semibold whitespace-nowrap">
                        {project.genre}
                      </span>
                      <p className="text-gray-400 text-xs md:text-sm">{project.year}</p>
                    </div>
                  </div>
                  <p className="text-gray-300 text-xs md:text-sm">
                    <span className="text-purple-400 font-semibold">{t('portfolio.services.label')}</span> {project.services}
                  </p>
                </div>
                
                {/* Audio Player */}
                <div className="p-4 md:p-5 pointer-events-auto">
                  <AudioPlayer 
                    src={project.audio}
                    title={project.song}
                    artist={project.artist}
                    projectId={project.id}
                    currentPlayingId={currentPlayingId}
                    setCurrentPlayingId={setCurrentPlayingId}
                  />
                </div>
              </div>
            ))}
          </div>
          
          {/* Scroll Indicator */}
          <div className="text-center mt-4 px-6">
            <p className="text-gray-400 text-sm">← Desliza para ver más trabajos →</p>
          </div>
        </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Stats Section */}
        {projects.length > 0 && (
          <div className="mt-16 bg-gradient-to-r from-purple-900/20 to-blue-900/20 p-8 rounded-2xl border border-purple-500/20">
            <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center">
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">+50</div>
                <div className="text-gray-300 text-sm md:text-base">{t('portfolio.stats.works')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">+12</div>
                <div className="text-gray-300 text-sm md:text-base">{t('portfolio.stats.artists')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">8</div>
                <div className="text-gray-300 text-sm md:text-base">{t('portfolio.stats.genres')}</div>
              </div>
              <div>
                <div className="text-3xl font-bold text-purple-400 mb-2">100%</div>
                <div className="text-gray-300 text-sm md:text-base">{t('portfolio.stats.satisfaction')}</div>
              </div>
            </div>
          </div>
        )}
      </div>
      
      {/* Gradient fade to black at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-t from-black to-transparent pointer-events-none z-10"></div>
    </section>
  )
}

export default Portfolio
