import { FaMusic, FaPenNib, FaGuitar, FaFileAlt, FaLightbulb, FaLightbulb as FaIdea, FaSlidersH, FaStar, FaVideo, FaCompactDisc } from 'react-icons/fa'
import { useRef, useEffect, useMemo } from 'react'
import { useLanguage } from '../contexts/LanguageContext'

const Services = () => {
  const { t } = useLanguage()
  const scrollContainerRef = useRef<HTMLDivElement>(null)

  // Centrar en la tarjeta del medio al cargar (solo en mobile)
  useEffect(() => {
    const scrollToMiddle = () => {
      if (scrollContainerRef.current && window.innerWidth < 1024) {
        const container = scrollContainerRef.current
        const cardWidth = container.scrollWidth / 3
        container.scrollLeft = cardWidth
      }
    }

    scrollToMiddle()
    window.addEventListener('resize', scrollToMiddle)
    
    return () => window.removeEventListener('resize', scrollToMiddle)
  }, [])

  const packages = useMemo(() => {
    const messageTemplate = t('whatsapp.message.package.template')
    const starterTitle = t('services.package.starter.title')
    const proTitle = t('services.package.pro.title')
    const fullTitle = t('services.package.full.title')

    return [
      {
        title: starterTitle,
        subtitle: t('services.package.starter.subtitle'),
        price: "$100 USD",
        period: "",
        description: t('services.package.starter.description'),
        icon: FaMusic,
        features: [
          t('services.package.feature.arrangement'),
          t('services.package.feature.vocal'),
          t('services.package.feature.mix'),
          t('services.package.feature.revisions1'),
          t('services.package.feature.delivery')
        ],
        idealFor: t('services.package.starter.ideal'),
        popular: false,
        whatsappMessage: `${messageTemplate} ${starterTitle}`
      },
      {
        title: proTitle,
        subtitle: t('services.package.pro.subtitle'),
        price: "$200 USD", 
        period: "",
        description: t('services.package.pro.description'),
        icon: FaStar,
        features: [
          t('services.package.feature.production'),
          t('services.package.feature.remote'),
          t('services.package.feature.vocal.advanced'),
          t('services.package.feature.master'),
          t('services.package.feature.revisions2'),
          t('services.package.feature.stems'),
          t('services.package.feature.publishing')
        ],
        idealFor: t('services.package.pro.ideal'),
        popular: true,
        whatsappMessage: `${messageTemplate} ${proTitle}`
      },
      {
        title: fullTitle,
        subtitle: t('services.package.full.subtitle'),
        price: "$350 USD",
        period: "", 
        description: t('services.package.full.description'),
        icon: FaLightbulb,
        features: [
          t('services.package.feature.premium'),
          t('services.package.feature.branding'),
          t('services.package.feature.comping'),
          t('services.package.feature.hiend'),
          t('services.package.feature.revisions4'),
          t('services.package.feature.instrumental'),
          t('services.package.feature.launch')
        ],
        idealFor: t('services.package.full.ideal'),
        popular: false,
        whatsappMessage: `${messageTemplate} ${fullTitle}`
      }
    ]
  }, [t])
  
  const phoneNumber = "34628532871"
  
  const getWhatsAppUrl = (message: string) => {
    const encodedMessage = encodeURIComponent(message)
    return `https://wa.me/${phoneNumber}?text=${encodedMessage}`
  }

  const additionalServices = useMemo(() => [
    {
      title: t('services.additional.composition'),
      description: t('services.additional.composition.desc'),
      icon: FaPenNib
    },
    {
      title: t('services.additional.instrumentation'), 
      description: t('services.additional.instrumentation.desc'),
      icon: FaGuitar
    },
    {
      title: t('services.additional.promotion'),
      description: t('services.additional.promotion.desc'),
      icon: FaFileAlt
    },
    {
      title: t('services.additional.consulting'),
      description: t('services.additional.consulting.desc'),
      icon: FaLightbulb
    }
  ], [t])

  // Generar iconos musicales cayendo
  const musicIcons = [
    '/assets/guitar1.png',
    '/assets/mic1.png',
    '/assets/piano1.png',
    '/assets/trumpet1.png',
    '/assets/violin1.png',
    '/assets/drums1.png'
  ]

  const fallingIcons = Array.from({ length: 40 }, (_, i) => {
    const selectedIcon = musicIcons[Math.floor(Math.random() * musicIcons.length)]
    
    // Tamaño especial para el violín
    let size = Math.random() * 40 + 30 // 30px a 70px por defecto
    if (selectedIcon === '/assets/violin1.png') {
      size = Math.random() * 50 + 60 // 60px a 110px para el violín
    }
    
    return {
      id: i,
      icon: selectedIcon,
      left: Math.random() * 95, // Limitado a 95% para evitar overflow
      size: size,
      duration: Math.random() * 20 + 30, // 30s a 50s (mucho más lento)
      delay: Math.random() * 15,
      opacity: Math.random() * 0.15 + 0.05 // 0.05 a 0.2
    }
  })

  return (
    <section id="servicios" className="relative py-20 bg-gradient-to-b from-gray-900 via-black to-gray-900 overflow-x-hidden overflow-y-visible">
      {/* Gradient fade from black at top */}
      <div className="absolute top-0 left-0 right-0 h-16 bg-gradient-to-b from-black to-transparent pointer-events-none z-10"></div>
      
      {/* Background Elements */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl"></div>
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-blue-500/10 rounded-full blur-3xl"></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-purple-500/5 rounded-full blur-3xl"></div>
      </div>

      {/* Falling Music Icons */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {fallingIcons.map((item) => (
          <img
            key={item.id}
            src={item.icon}
            alt="music icon"
            width={Math.round(item.size)}
            height={Math.round(item.size)}
            className="absolute animate-fall"
            style={{
              left: `${item.left}%`,
              width: `${item.size}px`,
              height: `${item.size}px`,
              opacity: item.opacity,
              animationDuration: `${item.duration}s`,
              animationDelay: `${item.delay}s`,
              top: '-100px'
            }}
          />
        ))}
      </div>
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t('services.title')}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('services.subtitle')} 
          </p>
        </div>
      </div>

      {/* Main Packages */}
        {/* Mobile: Horizontal Slider */}
        <div 
          ref={scrollContainerRef}
          className="lg:hidden flex gap-4 overflow-x-auto snap-x snap-mandatory scrollbar-hide mb-16 pt-6 mt-6"
          style={{
            scrollbarWidth: 'none',
            msOverflowStyle: 'none',
            WebkitOverflowScrolling: 'touch',
            overflowY: 'visible'
          }}
        >
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border flex-shrink-0 w-[80vw] snap-center transition-all duration-300 animate__animated animate__fadeInUp flex flex-col max-h-[85vh] overflow-hidden ${
                index === 0 ? 'ml-[10vw]' : ''
              } ${
                index === packages.length - 1 ? 'mr-[10vw]' : ''
              } ${
                pkg.popular 
                  ? 'border-purple-500 ring-2 ring-purple-500/20 p-4 pt-6' 
                  : 'border-gray-700 p-4'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {pkg.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-semibold inline-block">
                    {t('services.popular')}
                  </span>
                </div>
              )}
              
              <div className="text-center mb-3">
                <div className="text-3xl mb-2 text-purple-400">
                  <pkg.icon className="mx-auto" />
                </div>
                <h3 className="text-lg font-bold text-white mb-1">{pkg.title}</h3>
                <p className="text-purple-400 font-semibold mb-2 text-sm">{pkg.subtitle}</p>
                <div className="text-2xl font-bold text-purple-400 mb-1">{pkg.price}</div>
                <p className="text-gray-400 text-xs">{pkg.period}</p>
              </div>
              
              <p className="text-gray-300 mb-3 text-center text-xs">{pkg.description}</p>
              
              <ul className="space-y-1.5 mb-3 flex-grow">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-xs text-gray-300 flex items-start">
                    <svg className="w-3 h-3 text-green-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-xs text-purple-300 italic mb-3 text-center">{pkg.idealFor}</p>
              
              <a 
                href={getWhatsAppUrl(pkg.whatsappMessage)} 
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full block text-center py-2 px-4 rounded-lg font-semibold text-sm transition-all mt-auto ${
                  pkg.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white' 
                    : 'border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black'
                }`}
              >
                {t('services.request.quote')}
              </a>
            </div>
          ))}
      </div>

      {/* Scroll Indicator for Mobile */}
      <div className="lg:hidden text-center mb-8">
        <p className="text-gray-400 text-sm">← Desliza para ver todos los paquetes →</p>
      </div>

      <div className="relative max-w-7xl mx-auto px-6">
        {/* Desktop: Grid Layout */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6 mb-16">
          {packages.map((pkg, index) => (
            <div 
              key={index}
              className={`relative bg-gradient-to-br from-gray-800 to-gray-900 rounded-2xl border transition-all duration-300 hover:transform hover:scale-105 hover:-translate-y-1 hover:shadow-2xl hover:shadow-purple-500/20 animate__animated animate__fadeInUp flex flex-col max-h-[85vh] overflow-hidden ${
                pkg.popular 
                  ? 'border-purple-500 ring-2 ring-purple-500/20 p-5 pt-7 lg:scale-[1.04]' 
                  : 'border-gray-700 hover:border-purple-500 p-5'
              }`}
              style={{ animationDelay: `${index * 0.2}s` }}
            >
              {pkg.popular && (
                <div className="absolute -top-2 left-1/2 transform -translate-x-1/2 z-10">
                  <span className="bg-gradient-to-r from-purple-600 to-blue-600 text-white px-4 py-2 rounded-full text-xs font-semibold inline-block">
                    {t('services.popular')}
                  </span>
                </div>
              )}
              
              <div className="text-center mb-4">
                <div className="text-3xl mb-3 text-purple-400">
                  <pkg.icon className="mx-auto" />
                </div>
                <h3 className="text-xl font-bold text-white mb-1">{pkg.title}</h3>
                <p className="text-purple-400 font-semibold mb-3 text-sm">{pkg.subtitle}</p>
                <div className="text-3xl font-bold text-purple-400 mb-1">{pkg.price}</div>
                <p className="text-gray-400 text-sm">{pkg.period}</p>
              </div>
              
              <p className="text-gray-300 mb-4 text-center text-sm">{pkg.description}</p>
              
              <ul className="space-y-2 mb-4 flex-grow">
                {pkg.features.map((feature, featureIndex) => (
                  <li key={featureIndex} className="text-xs text-gray-300 flex items-start">
                    <svg className="w-3 h-3 text-green-400 mr-2 flex-shrink-0 mt-0.5" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                    </svg>
                    <span>{feature}</span>
                  </li>
                ))}
              </ul>
              
              <p className="text-xs text-purple-300 italic mb-4 text-center">{pkg.idealFor}</p>
              
              <a 
                href={getWhatsAppUrl(pkg.whatsappMessage)} 
                target="_blank"
                rel="noopener noreferrer"
                className={`w-full block text-center py-2.5 px-4 rounded-lg font-semibold text-sm transition-all mt-auto ${
                  pkg.popular 
                    ? 'bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 text-white' 
                    : 'border-2 border-purple-400 text-purple-400 hover:bg-purple-400 hover:text-black'
                }`}
              >
                {t('services.request.quote')}
              </a>
            </div>
          ))}
        </div>

        {/* Additional Services */}
        <div className="mb-12">
          <h3 className="text-3xl font-bold text-center mb-8 text-white">
            {t('services.additional.title')}
          </h3>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6">
            {additionalServices.map((service, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-800 to-gray-900 p-4 lg:p-6 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105 animate__animated animate__fadeInUp"
                style={{ animationDelay: `${(index + 3) * 0.15}s` }}
              >
                <div className="text-2xl lg:text-3xl mb-3 lg:mb-4 text-purple-400">
                  <service.icon className="mx-auto" />
                </div>
                <h4 className="text-base lg:text-xl font-bold mb-2 lg:mb-3 text-white text-center">{service.title}</h4>
                <p className="text-gray-400 text-xs lg:text-sm text-center">{service.description}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Process Description */}
        <div className="bg-gradient-to-r from-purple-900/40 to-blue-900/40 backdrop-blur-md p-8 rounded-2xl border border-purple-500/20">
          <h3 className="text-2xl font-bold text-white mb-6 text-center">{t('services.process.title')}</h3>
          
          {/* Mobile: Layout vertical con primera centrada */}
          <div className="md:hidden space-y-6">
            {/* Primera tarjeta centrada */}
            <div className="text-center mx-auto max-w-sm">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaIdea className="text-2xl text-white" />
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{t('services.process.preproduction.title')}</h4>
              <p className="text-gray-300 text-sm">
                {t('services.process.preproduction.desc')}
              </p>
            </div>
            
            {/* Segunda y tercera en grid 2 columnas */}
            <div className="grid grid-cols-2 gap-4">
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaSlidersH className="text-xl text-white" />
                </div>
                <h4 className="text-base font-bold text-white mb-2">{t('services.process.production.title')}</h4>
                <p className="text-gray-300 text-xs">
                  {t('services.process.production.desc')}
                </p>
              </div>
              <div className="text-center">
                <div className="w-12 h-12 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-3">
                  <FaStar className="text-xl text-white" />
                </div>
                <h4 className="text-base font-bold text-white mb-2">{t('services.process.postproduction.title')}</h4>
                <p className="text-gray-300 text-xs">
                  {t('services.process.postproduction.desc')}
                </p>
              </div>
            </div>
          </div>
          
          {/* Desktop: Layout horizontal 3 columnas */}
          <div className="hidden md:grid md:grid-cols-3 gap-8">
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaIdea className="text-2xl text-white" />
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{t('services.process.preproduction.title')}</h4>
              <p className="text-gray-300 text-sm">
                {t('services.process.preproduction.desc')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaSlidersH className="text-2xl text-white" />
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{t('services.process.production.title')}</h4>
              <p className="text-gray-300 text-sm">
                {t('services.process.production.desc')}
              </p>
            </div>
            <div className="text-center">
              <div className="w-16 h-16 bg-gradient-to-r from-purple-600 to-blue-600 rounded-full flex items-center justify-center mx-auto mb-4">
                <FaStar className="text-2xl text-white" />
              </div>
              <h4 className="text-lg font-bold text-white mb-3">{t('services.process.postproduction.title')}</h4>
              <p className="text-gray-300 text-sm">
                {t('services.process.postproduction.desc')}
              </p>
            </div>
          </div>
        </div>

        {/* Novedades Section */}
        <div className="mt-24 hidden md:block">
          <h3 className="text-3xl md:text-4xl font-bold text-center mb-8 text-white">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t('services.news.title')}
            </span>
          </h3>
          <p className="text-lg text-gray-300 max-w-3xl mx-auto text-center mb-12">
            {t('services.news.subtitle')}
          </p>

          <div className="grid md:grid-cols-2 gap-8">
            {useMemo(() => [
              {
                title: t('services.news.visual.title'),
                description: t('services.news.visual.desc'),
                icon: FaVideo,
                status: t('services.news.status.soon'),
                statusColor: "bg-gradient-to-r from-blue-600 to-cyan-600"
              },
              {
                title: t('services.news.ep.title'),
                description: t('services.news.ep.desc'),
                icon: FaCompactDisc,
                status: t('services.news.status.available'),
                statusColor: "bg-gradient-to-r from-green-600 to-emerald-600"
              },
              {
                title: t('services.news.tricks.title'),
                description: t('services.news.tricks.desc'),
                icon: FaMusic,
                status: t('services.news.status.new'),
                statusColor: "bg-gradient-to-r from-purple-600 to-pink-600",
                link: "https://www.youtube.com/live/ER7LsaOGZps"
              },
              {
                title: t('services.news.expanded.title'),
                description: t('services.news.expanded.desc'),
                icon: FaPenNib,
                status: t('services.news.status.available'),
                statusColor: "bg-gradient-to-r from-green-600 to-emerald-600"
              }
            ], [t]).map((novedad, index) => (
              <div 
                key={index}
                className="bg-gradient-to-br from-gray-800/80 to-gray-900/80 backdrop-blur-sm rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105 p-6 animate__animated animate__fadeInUp"
                style={{ animationDelay: `${index * 0.2}s` }}
              >
                <div className="flex items-start space-x-4">
                  <div className="text-4xl text-purple-400">
                    <novedad.icon />
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-3">
                      <h3 className="text-xl font-bold text-white">{novedad.title}</h3>
                      <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${novedad.statusColor}`}>
                        {novedad.status.toUpperCase()}
                      </span>
                    </div>
                    <p className="text-gray-300 mb-4">{novedad.description}</p>
                    {novedad.link && (
                      <a 
                        href={novedad.link}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
                      >
                        <svg className="w-4 h-4 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                        </svg>
                        {t('services.news.watch.youtube')}
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Gradient fade to black at bottom */}
      <div className="absolute bottom-0 left-0 right-0 h-16 bg-gradient-to-b from-transparent to-black pointer-events-none z-10"></div>
    </section>
  )
}

export default Services
