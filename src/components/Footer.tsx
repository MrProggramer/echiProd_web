import { FaWhatsapp, FaInstagram, FaYoutube, FaTiktok } from 'react-icons/fa'
import { useLanguage } from '../contexts/LanguageContext'
import { useMemo } from 'react'

const Footer = () => {
  const { t } = useLanguage()
  const currentYear = new Date().getFullYear()
  
  const socialLinks = [
    { name: "WhatsApp", url: "https://wa.me/34628532871", icon: FaWhatsapp },
    { name: "Instagram", url: "https://www.instagram.com/echiprod/", icon: FaInstagram },
    { name: "TikTok", url: "https://www.tiktok.com/@echifaurt", icon: FaTiktok },
    { name: "YouTube", url: "https://www.youtube.com/c/ECHIFAURT", icon: FaYoutube }
  ]
  
  const quickLinks = useMemo(() => [
    { name: t('footer.quick.services'), href: "#servicios" },
    { name: t('footer.quick.works'), href: "#portfolio" },
    { name: t('footer.quick.bio'), href: "#about" },
    { name: t('footer.quick.contact'), href: "#contacto" }
  ], [t])

  return (
    <footer className="bg-gray-900 border-t border-gray-800">
      <div className="max-w-7xl mx-auto px-6 py-12">
        {/* Desktop Layout */}
        <div className="hidden md:flex md:flex-col md:items-center md:gap-8">
          {/* Social Links Centered */}
          <div className="flex justify-center space-x-6">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-14 h-14 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                title={social.name}
              >
                <social.icon className="text-xl" />
              </a>
            ))}
          </div>
          
          {/* Quick Links Centered as Pills */}
          <div className="flex justify-center space-x-6">
            {quickLinks.map((link, index) => (
              <a
                key={index}
                href={link.href}
                className="text-gray-300 hover:text-purple-400 transition-colors font-medium"
              >
                {link.name}
              </a>
            ))}
          </div>
        </div>

        {/* Mobile Layout */}
        <div className="md:hidden flex justify-center">
          <div className="flex justify-center space-x-4">
            {socialLinks.map((social, index) => (
              <a
                key={index}
                href={social.url}
                target="_blank"
                rel="noopener noreferrer"
                className="w-12 h-12 bg-gray-800 hover:bg-gradient-to-r hover:from-purple-600 hover:to-blue-600 rounded-full flex items-center justify-center transition-all transform hover:scale-110"
                title={social.name}
              >
                <social.icon className="text-lg" />
              </a>
            ))}
          </div>
        </div>
        
        {/* Bottom Section */}
        <div className="border-t border-gray-800 mt-12 pt-8">
          <div className="flex flex-col md:flex-row justify-center md:justify-between items-center gap-4">
            <div className="text-gray-400 text-sm text-center md:text-left">
              © {currentYear} {t('footer.copyright')}
            </div>
            
            <div className="flex space-x-6 text-sm">
              <span className="text-gray-400 cursor-default">
                {t('footer.privacy')}
              </span>
              <span className="text-gray-400 cursor-default">
                {t('footer.terms')}
              </span>
            </div>
          </div>
        </div>
        
        {/* Back to Top Button */}
        <div className="text-center mt-8">
          <a
            href="#"
            className="inline-flex items-center text-purple-400 hover:text-purple-300 transition-colors"
          >
            <svg className="w-5 h-5 mr-2" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 10l7-7m0 0l7 7m-7-7v18" />
            </svg>
            {t('footer.back.top')}
          </a>
        </div>
      </div>
    </footer>
  )
}

export default Footer
