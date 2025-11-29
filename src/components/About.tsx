import React from 'react'
import { FaGraduationCap } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'

// Función para resaltar palabras clave en violeta
const highlightKeywords = (text: string) => {
  // Palabras clave a resaltar (ordenadas por longitud descendente para evitar conflictos)
  const keywords = [
    'Licenciado en Música',
    'Universidad Nacional de La Plata',
    'Tecnicatura en Sonido y Grabación',
    'Instituto de Profesorado de Arte Adolfo Ábalos',
    'Conservatorio Luis Gianneo',
    'Think Audio',
    'UNLP',
    'Music Graduate',
    'National University of La Plata',
    'Technical Degree in Sound and Recording'
  ]
  
  let parts: (string | React.ReactElement)[] = [text]
  
  keywords.forEach((keyword, keywordIndex) => {
    const newParts: (string | React.ReactElement)[] = []
    const escapedKeyword = keyword.replace(/[.*+?^${}()|[\]\\]/g, '\\$&')
    const regex = new RegExp(`(${escapedKeyword})`, 'gi')
    
    parts.forEach((part, partIndex) => {
      if (typeof part === 'string') {
        const matches = part.split(regex)
        matches.forEach((match, matchIndex) => {
          if (match && match.toLowerCase() === keyword.toLowerCase()) {
            newParts.push(
              <span key={`kw-${keywordIndex}-part-${partIndex}-match-${matchIndex}`} className="text-purple-400 font-semibold">
                {match}
              </span>
            )
          } else if (match) {
            newParts.push(match)
          }
        })
      } else {
        newParts.push(part)
      }
    })
    parts = newParts
  })
  
  return <>{parts}</>
}

const About = () => {
  const { t } = useLanguage()
  
  return (
    <section id="about" className="relative py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t('about.title')}
            </span>
          </h2>
        </div>

        {/* Image and Bio - 50/50 */}
        <div className="grid lg:grid-cols-2 gap-12 items-start mb-16">
          {/* Left Column - Image */}
          <div className="animate__animated animate__fadeInLeft">
            <div className="relative">
              <div className="w-full h-[500px] bg-gradient-to-br from-purple-600 to-blue-600 rounded-2xl overflow-hidden">
                <img 
                  src="/assets/eze-portada.jpg" 
                  alt="Ezequiel Faurt en el estudio"
                  width="600"
                  height="500"
                  className="w-full h-full object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/80 to-transparent"></div>
                <div className="absolute bottom-6 left-6 text-white">
                  <h3 className="text-3xl font-bold">Ezequiel Faurt</h3>
                  <p className="text-purple-300 text-lg">{t('about.role')}</p>
                </div>
              </div>
              
              {/* Floating Elements */}
              <div className="absolute -top-4 -right-4 w-8 h-8 bg-purple-500 rounded-full animate-pulse"></div>
              <div className="absolute -bottom-4 -left-4 w-6 h-6 bg-blue-500 rounded-full animate-pulse delay-1000"></div>
            </div>
          </div>
          
          {/* Right Column - Text Content */}
          <div className="space-y-6 text-gray-300 text-lg animate__animated animate__fadeInRight flex items-center">
            <div className="space-y-6">
              <p>{t('about.bio.1')}</p>
              <p>{highlightKeywords(t('about.bio.2'))}</p>
              <p>{t('about.bio.3')}</p>
            </div>
          </div>
        </div>

        {/* Education - Full Width */}
        <div className="bg-gradient-to-br from-gray-800 to-gray-900 p-8 md:p-10 rounded-2xl border border-gray-700 animate__animated animate__fadeInUp">
          <h4 className="text-2xl md:text-3xl font-bold text-white mb-8 md:mb-10 flex items-center justify-center">
            <FaGraduationCap className="mr-3 text-purple-400" />
            {t('about.education.title')}
          </h4>
          <div className="grid grid-cols-2 lg:grid-cols-4 gap-6 md:gap-10 text-gray-300">
            <div className="text-center space-y-2">
              <span className="text-purple-400 font-semibold text-base md:text-lg block">Think Audio</span>
              <p className="text-sm md:text-base">{t('about.education.think')}</p>
            </div>
            <div className="text-center space-y-2">
              <span className="text-purple-400 font-semibold text-base md:text-lg block">IPA Adolfo Ávalos</span>
              <p className="text-sm md:text-base">{t('about.education.ipa')}</p>
            </div>
            <div className="text-center space-y-2">
              <span className="text-purple-400 font-semibold text-base md:text-lg block">Conservatorio Luis Gianneo</span>
              <p className="text-sm md:text-base">{t('about.education.conservatory')}</p>
            </div>
            <div className="text-center space-y-2">
              <span className="text-purple-400 font-semibold text-base md:text-lg block">UNLP</span>
              <p className="text-sm md:text-base">{t('about.education.unlp.degree')}</p>
              <p className="text-sm md:text-base">{t('about.education.unlp.tech')}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default About
