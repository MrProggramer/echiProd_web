import { useState } from 'react'
import { FaWhatsapp, FaInstagram, FaYoutube, FaLightbulb, FaVideo, FaTiktok, FaPlay } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'
import emailjs from '@emailjs/browser'
import { trackSocialMediaClick } from '../utils/mixpanel'

const Contact = () => {
  const { t } = useLanguage()
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    project: '',
    budget: '',
    message: ''
  })
  
  const [isSubmitting, setIsSubmitting] = useState(false)
  const [isPlaylistActive, setIsPlaylistActive] = useState(false)
  
  // EmailJS Configuration
  const EMAILJS_SERVICE_ID = 'service_c6i22wm'
  const EMAILJS_TEMPLATE_ID = 'template_ebh2j76'
  const EMAILJS_PUBLIC_KEY = 'ybHc9OAkHEDn1BXDj'
  
  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    })
  }
  
  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setIsSubmitting(true)
    
    try {
      // Enviar email usando EmailJS
      await emailjs.send(
        EMAILJS_SERVICE_ID,
        EMAILJS_TEMPLATE_ID,
        {
          title: `Nueva consulta de ${formData.name}`,
          name: formData.name, // Para From Name en el template
          from_name: formData.name,
          from_email: formData.email,
          email: formData.email, // Para Reply To en el template
          to_email: 'Faurtproducciones@gmail.com', // Email destino
          project_type: formData.project || 'No especificado',
          budget: formData.budget || 'No especificado',
          message: formData.message,
          reply_to: formData.email // Para que puedas responder directamente
        },
        EMAILJS_PUBLIC_KEY
      )
      
      setIsSubmitting(false)
      alert(t('contact.form.success'))
      setFormData({
        name: '',
        email: '',
        project: '',
        budget: '',
        message: ''
      })
    } catch (error) {
      console.error('Error sending email:', error)
      setIsSubmitting(false)
      alert(t('contact.form.error'))
    }
  }
  
  const contactInfo = [
    {
      icon: FaWhatsapp,
      title: "WhatsApp",
      value: "+34 628 53 28 71",
      link: "https://wa.me/34628532871"
    },
    {
      icon: FaInstagram,
      title: "Instagram",
      value: "@echiprod",
      link: "https://www.instagram.com/echiprod/"
    },
    {
      icon: FaTiktok,
      title: "TikTok",
      value: "@echifaurt",
      link: "https://www.tiktok.com/@echifaurt"
    },
    {
      icon: FaYoutube,
      title: "YouTube",
      value: "ECHIFAURT",
      link: "https://www.youtube.com/c/ECHIFAURT"
    }
  ]

  // Generar partículas animadas
  const particles = Array.from({ length: 40 }, (_, i) => ({
    id: i,
    size: Math.random() * 4 + 2,
    left: Math.random() * 100,
    top: Math.random() * 100,
    duration: Math.random() * 20 + 15,
    delay: Math.random() * 5,
    opacity: Math.random() * 0.5 + 0.1
  }))

  return (
    <section id="contacto" className="relative py-20 bg-gradient-to-t from-black via-gray-900 to-black overflow-hidden">
      {/* Background Overlay */}
      <div className="absolute inset-0 bg-black/30"></div>
      
      {/* Animated Background Orbs */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl animate-pulse"></div>
        <div className="absolute bottom-20 right-20 w-80 h-80 bg-blue-500/10 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '1s' }}></div>
        <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-[500px] h-[500px] bg-pink-500/5 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '2s' }}></div>
      </div>
      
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
      
      <div className="relative max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              {t('contact.title')}
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            {t('contact.subtitle')}
          </p>
        </div>
        
        <div className="grid lg:grid-cols-2 gap-16">
          {/* Contact Form */}
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700 animate__animated animate__fadeInLeft">
            <h3 className="text-2xl font-bold mb-6 text-white">{t('contact.form.title')}</h3>
            
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">{t('contact.form.name')} *</label>
                  <input
                    type="text"
                    name="name"
                    value={formData.name}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder={t('contact.form.name.placeholder')}
                  />
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">{t('contact.form.email')} *</label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    required
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:outline-none transition-colors"
                    placeholder={t('contact.form.email.placeholder')}
                  />
                </div>
              </div>
              
              <div className="grid md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">{t('contact.form.project')}</label>
                  <select
                    name="project"
                    value={formData.project}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:outline-none transition-colors"
                  >
                    <option value="">{t('contact.form.project.select')}</option>
                    <option value="starter">{t('contact.form.project.starter')}</option>
                    <option value="pro">{t('contact.form.project.pro')}</option>
                    <option value="full">{t('contact.form.project.full')}</option>
                    <option value="composicion">{t('contact.form.project.composition')}</option>
                    <option value="instrumentacion">{t('contact.form.project.instrumentation')}</option>
                    <option value="registro">{t('contact.form.project.registration')}</option>
                    <option value="ep-disco">{t('contact.form.project.ep')}</option>
                    <option value="otro">{t('contact.form.project.other')}</option>
                  </select>
                </div>
                
                <div>
                  <label className="block text-gray-300 mb-2 font-medium">{t('contact.form.budget')}</label>
                  <select
                    name="budget"
                    value={formData.budget}
                    onChange={handleChange}
                    className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:outline-none transition-colors"
                  >
                    <option value="">{t('contact.form.budget.select')}</option>
                    <option value="50-100">{t('contact.form.budget.50-100')}</option>
                    <option value="100-200">{t('contact.form.budget.100-200')}</option>
                    <option value="200-350">{t('contact.form.budget.200-350')}</option>
                    <option value="350-500">{t('contact.form.budget.350-500')}</option>
                    <option value="500+">{t('contact.form.budget.500+')}</option>
                    <option value="discutir">{t('contact.form.budget.discuss')}</option>
                  </select>
                </div>
              </div>
              
              <div>
                <label className="block text-gray-300 mb-2 font-medium">{t('contact.form.message')} *</label>
                <textarea
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows={5}
                  className="w-full px-4 py-3 bg-gray-800 border border-gray-600 rounded-lg text-white focus:border-purple-500 focus:outline-none transition-colors resize-none"
                  placeholder={t('contact.form.message.placeholder')}
                />
              </div>
              
              <button
                type="submit"
                disabled={isSubmitting}
                className="w-full bg-gradient-to-r from-purple-600 to-blue-600 hover:from-purple-700 hover:to-blue-700 disabled:opacity-50 disabled:cursor-not-allowed text-white px-8 py-4 rounded-lg font-semibold transition-all transform hover:scale-105"
              >
                {isSubmitting ? t('contact.form.submitting') : t('contact.form.submit')}
              </button>
            </form>
          </div>
          
          {/* Contact Info */}
          <div className="space-y-8 animate__animated animate__fadeInRight">
            <div>
              <h3 className="text-2xl font-bold mb-6 text-white">{t('contact.info.title')}</h3>
              <p className="text-gray-300 mb-8">
                {t('contact.info.description')}
              </p>
            </div>
            
            <div className="space-y-6">
              {contactInfo.map((info, index) => (
                <a
                  key={index}
                  href={info.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => {
                    // Track social media click
                    trackSocialMediaClick(info.title, info.link)
                  }}
                  className="flex items-center p-4 bg-gradient-to-br from-gray-900 to-gray-800 rounded-xl border border-gray-700 hover:border-purple-500 transition-all group"
                >
                  <div className="text-2xl mr-4 text-purple-400">
                    <info.icon />
                  </div>
                  <div>
                    <div className="text-white font-semibold group-hover:text-purple-400 transition-colors">
                      {info.title}
                    </div>
                    <div className="text-gray-400 text-sm">{info.value}</div>
                  </div>
                </a>
              ))}
            </div>
            
            {/* Additional Info */}
            <div className="bg-gradient-to-br from-purple-900/20 to-blue-900/20 p-6 rounded-xl border border-purple-500/20">
              <h4 className="text-lg font-bold text-white mb-3 flex items-center">
                <FaLightbulb className="mr-2 text-purple-400" />
                {t('contact.tip.title')}
              </h4>
              <p className="text-gray-300 text-sm">
                {t('contact.tip.text')}
              </p>
            </div>

          </div>
        </div>

        {/* Video Section - Full Width (Hidden on mobile) */}
        <div className="hidden md:block mt-16">
          <div className="bg-gradient-to-br from-gray-900 to-gray-800 p-8 rounded-2xl border border-gray-700">
            <div className="flex items-center space-x-2 mb-6">
              <FaVideo className="text-purple-400 text-2xl" />
              <h4 className="text-2xl font-bold text-white">{t('contact.video.title')}</h4>
            </div>
            <div className="bg-gray-800 rounded-xl overflow-hidden shadow-2xl relative" style={{ height: '400px' }}>
              {isPlaylistActive ? (
                <iframe
                  src="https://www.youtube-nocookie.com/embed/videoseries?list=PLgjb0gaCnMgmWg3YaT7wSxHRStRHVbRIi&rel=0&modestbranding=1"
                  title={t('contact.video.title')}
                  className="w-full h-full"
                  loading="lazy"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  allowFullScreen
                ></iframe>
              ) : (
                <button
                  type="button"
                  onClick={() => setIsPlaylistActive(true)}
                  className="absolute inset-0 flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-gray-900 via-gray-800 to-gray-900 text-white transition-transform hover:scale-[1.01] focus:outline-none focus-visible:ring-2 focus-visible:ring-purple-400"
                >
                  <span className="flex items-center justify-center w-16 h-16 rounded-full bg-purple-500/30 border border-purple-400/60 text-purple-200">
                    <FaPlay className="text-2xl ml-1" />
                  </span>
                  <span className="text-lg font-semibold">{t('contact.video.cta')}</span>
                  <span className="text-sm text-gray-300 max-w-sm text-center px-8">
                    {t('contact.video.helper')}
                  </span>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

export default Contact
