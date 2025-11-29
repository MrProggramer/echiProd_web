import { createContext, useContext, useState } from 'react'
import type { ReactNode } from 'react'

export type Language = 'es' | 'en'

interface LanguageContextType {
  language: Language
  setLanguage: (lang: Language) => void
  t: (key: string) => string
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined)

// Traducciones
const translations: Record<Language, Record<string, string>> = {
  es: {
    // Navbar
    'nav.services': 'Servicios',
    'nav.works': 'Trabajos',
    'nav.bio': 'Bio',
    'nav.contact': 'Contacto',
    'nav.menu.open': 'Abrir menú',
    'nav.menu.close': 'Cerrar menú',
    
    // Hero
    'hero.subtitle': 'Productor, compositor y arreglista con 10 años de experiencia',
    'hero.quote': 'PUEDO PRODUCIR MUSICALMENTE TUS IDEAS, OFRECIENDO DIVERSAS ALTERNATIVAS DE SERVICIO DE ACUERDO A TU PRESUPUESTO.',
    'hero.cta.works': 'Ver Trabajos',
    'hero.cta.work-together': 'Trabajar Juntos',
    'hero.scroll.down': 'Conocer más',
    'hero.scroll.label': 'Scroll hacia abajo',
    
    // About
    'about.title': 'SOBRE MÍ',
    'about.role': 'Productor Musical',
    'about.bio.1': 'Soy Ezequiel Faurt, productor, compositor y arreglista musical con 10 años de experiencia. A lo largo de mi carrera he trabajado en proyectos muy diversos, desde comedias musicales hasta producciones para artistas de distintos géneros y estilos.',
    'about.bio.2': 'Soy Licenciado en Música por la Universidad Nacional de La Plata (UNLP), donde también cursé la Tecnicatura en Sonido y Grabación. Previamente me formé en el Conservatorio Luis Gianneo y en el Instituto de Profesorado de Arte Adolfo Ábalos de Mar del Plata. Además, complementé mi desarrollo profesional en Think Audio, especializándome en producción, sonido y grabación.',
    'about.bio.3': 'Actualmente vivo en Europa, donde colaboro con artistas de Estados Unidos, India, Italia y Madagascar, enfocándome en crear producciones que combinan identidad, emoción y una estética sonora contemporánea.',
    'about.education.title': 'Formación Académica',
    'about.education.think': 'Producción Musical',
    'about.education.ipa': 'Canto',
    'about.education.conservatory': 'Piano y Percusión',
    'about.education.unlp.degree': 'Licenciatura en Música',
    'about.education.unlp.tech': 'Tecnicatura en Sonido y Grabación',
    
    // Services
    'services.title': 'SERVICIOS',
    'services.subtitle': 'Paquetes de producción musical adaptados a cada necesidad',
    'services.package.starter.title': 'Starter Track',
    'services.package.starter.subtitle': 'El primer salto al sonido profesional',
    'services.package.starter.description': 'Perfecto para artistas que tienen una idea fuerte pero necesitan una mano experta para darle forma.',
    'services.package.starter.ideal': 'Ideal para: demos profesionales, primeros singles, canciones "desnudas" pero con calidad pulida.',
    'services.package.pro.title': 'Pro Launch',
    'services.package.pro.subtitle': 'Tu canción con esteroides creativos',
    'services.package.pro.description': 'Para quienes buscan un sonido más elaborado, con detalles, capas y creatividad a flor de piel.',
    'services.package.pro.ideal': 'Ideal para: artistas con visión definida, próximos lanzamientos, EPs independientes.',
    'services.package.full.title': 'Full Artist Experience',
    'services.package.full.subtitle': 'Tu identidad sonora en alta definición',
    'services.package.full.description': 'Este paquete convierte una canción en una pieza lista para conquistar playlists.',
    'services.package.full.ideal': 'Ideal para: artistas que desean impacto, concepto y calidad de industria.',
    'services.package.feature.arrangement': 'Arreglo básico (instrumentación principal)',
    'services.package.feature.vocal': 'Edición y afinación vocal estándar',
    'services.package.feature.mix': 'Mezcla completa',
    'services.package.feature.revisions1': '1 ronda de revisiones',
    'services.package.feature.delivery': 'Entrega en WAV + MP3',
    'services.package.feature.production': 'Producción completa (arreglos, beats, armonías, FX)',
    'services.package.feature.remote': 'Grabación remota dirigida (si el artista lo necesita)',
    'services.package.feature.vocal.advanced': 'Edición/afinación vocal avanzada',
    'services.package.feature.master': 'Mezcla + Master',
    'services.package.feature.revisions2': '2 rondas de revisiones',
    'services.package.feature.stems': 'Archivos stems',
    'services.package.feature.publishing': 'Publicación asistida en plataformas (opcional)',
    'services.package.feature.premium': 'Producción premium con detalle minucioso',
    'services.package.feature.branding': 'Arreglos completos + propuesta creativa para branding sonoro',
    'services.package.feature.comping': 'Voces dirigidas y comping profesional',
    'services.package.feature.hiend': 'Mezcla Hi-End + Master para plataformas',
    'services.package.feature.revisions4': '4 rondas de revisiones',
    'services.package.feature.instrumental': 'Stems + versión instrumental',
    'services.package.feature.launch': 'Material de lanzamiento: snippet para redes, portada simple o asesoría visual',
    'services.popular': 'Más Popular',
    'services.additional.title': 'Servicios Adicionales',
    'services.additional.composition': 'Composición',
    'services.additional.composition.desc': 'Creación de melodías, armonías y estructuras musicales originales.',
    'services.additional.instrumentation': 'Instrumentación',
    'services.additional.instrumentation.desc': 'Arreglos y orquestación de instrumentos para enriquecer tu producción.',
    'services.additional.promotion': 'Difusión',
    'services.additional.promotion.desc': 'Te ayudo a difundir tu contenido en línea y llegar a más audiencia.',
    'services.additional.consulting': 'Consultoría',
    'services.additional.consulting.desc': 'Asesoramiento profesional para proyectos específicos y desarrollo artístico.',
    'services.request.quote': 'Solicitar Presupuesto',
    'services.process.title': 'Mi Proceso de Producción',
    'services.process.preproduction.title': 'Preproducción',
    'services.process.preproduction.desc': 'Arreglo musical y elaboración de maqueta basados en tus gustos e intereses. Convertimos tu idea inicial en una estructura musical sólida.',
    'services.process.production.title': 'Producción',
    'services.process.production.desc': 'Mezcla y producción para lograr el sonido deseado de cada instrumento de manera equilibrada y armónica en la totalidad de la canción.',
    'services.process.postproduction.title': 'Postproducción',
    'services.process.postproduction.desc': 'Masterización final mediante ecualización, compresión y optimización para lograr un nivel óptimo del audio en todas las plataformas.',
    'services.news.title': 'NOVEDADES',
    'services.news.subtitle': 'Mantente al día con las últimas actualizaciones, nuevos servicios y proyectos destacados.',
    'services.news.visual.title': 'Incorporación de Equipo Visual',
    'services.news.visual.desc': 'Próximamente incorporaremos servicios de producción visual para complementar tus proyectos musicales.',
    'services.news.ep.title': 'Presupuestos para EP y Disco',
    'services.news.ep.desc': '¡Ahora también ofrecemos presupuestos especiales para proyectos de mayor envergadura como EP y discos completos!',
    'services.news.tricks.title': 'Última Producción: TriCks',
    'services.news.tricks.desc': 'Nueva producción de ECHI disponible en YouTube. Un trabajo que combina elementos electrónicos con melodías orgánicas.',
    'services.news.expanded.title': 'Servicios Ampliados',
    'services.news.expanded.desc': 'Ahora también ofrecemos servicios de Composición, Instrumentación, Difusión y más servicios especializados.',
    'services.news.status.soon': 'próximamente',
    'services.news.status.available': 'disponible',
    'services.news.status.new': 'nuevo',
    'services.news.watch.youtube': 'Ver en YouTube',
    
    // Portfolio
    'portfolio.title': 'TRABAJOS REALIZADOS',
    'portfolio.subtitle': 'Explora mis producciones y colaboraciones',
    'portfolio.filter.all': 'Todos',
    'portfolio.filter.productions': 'Producciones',
    'portfolio.filter.mix': 'Mezcla & Mastering',
    'portfolio.filter.composition': 'Composición',
    'portfolio.services.recording': 'Grabación y Mezcla',
    'portfolio.services.production': 'Producción Completa',
    'portfolio.services.production.mix': 'Producción y Mezcla',
    'portfolio.services.full': 'Producción, Grabación, Mezcla y Mastering',
    'portfolio.services.mix': 'Mezcla y Mastering',
    'portfolio.services.composition': 'Composición Musical, Orquestación y Mezcla',
    'portfolio.services.beatmaker': 'Beatmaker',
    'portfolio.services.label': 'Servicios:',
    'portfolio.filter.by': 'Filtrar por',
    'portfolio.stats.works': 'Trabajos Completados',
    'portfolio.stats.artists': 'Artistas Colaborados',
    'portfolio.stats.genres': 'Géneros Diferentes',
    'portfolio.stats.satisfaction': 'Satisfacción',
    
    // Contact
    'contact.title': '¡CONTACTAME!',
    'contact.subtitle': 'Estoy aquí para ayudarte a hacer realidad tu proyecto musical. Ya sea una producción completa, sesiones en estudio, grabación a domicilio o colaboración en vivo, puedo ofrecerte un presupuesto personalizado que se ajuste a tus necesidades.',
    'contact.form.title': 'Envíame un Mensaje',
    'contact.form.name': 'Nombre',
    'contact.form.name.placeholder': 'Tu nombre completo',
    'contact.form.email': 'Email',
    'contact.form.email.placeholder': 'tu@email.com',
    'contact.form.project': 'Tipo de Proyecto',
    'contact.form.project.select': 'Selecciona una opción',
    'contact.form.project.starter': 'Starter Track ($100 USD)',
    'contact.form.project.pro': 'Pro Launch ($200 USD)',
    'contact.form.project.full': 'Full Artist Experience ($350 USD)',
    'contact.form.project.composition': 'Composición',
    'contact.form.project.instrumentation': 'Instrumentación',
    'contact.form.project.registration': 'Registro de Obra',
    'contact.form.project.ep': 'EP o Disco completo',
    'contact.form.project.other': 'Otro',
    'contact.form.budget': 'Presupuesto Aproximado',
    'contact.form.budget.select': 'Selecciona un rango',
    'contact.form.budget.50-100': '$50 - $100 USD',
    'contact.form.budget.100-200': '$100 - $200 USD',
    'contact.form.budget.200-350': '$200 - $350 USD',
    'contact.form.budget.350-500': '$350 - $500 USD',
    'contact.form.budget.500+': '$500+ USD',
    'contact.form.budget.discuss': 'Prefiero discutirlo',
    'contact.form.message': 'Mensaje',
    'contact.form.message.placeholder': 'Cuéntame sobre tu proyecto, ideas, referencias musicales, o cualquier detalle que consideres importante...',
    'contact.form.submit': 'Enviar Correo',
    'contact.form.submitting': 'Enviando...',
    'contact.form.success': '¡Mensaje enviado! Te contactaré pronto.',
    'contact.form.error': 'Error al enviar el mensaje. Por favor, inténtalo de nuevo.',
    'contact.info.title': 'Información de Contacto',
    'contact.info.description': 'También puedes contactarme directamente a través de cualquiera de estos medios. Respondo generalmente dentro de 24 horas.',
    'contact.tip.title': 'Consejo',
    'contact.tip.text': 'Para obtener mejores resultados, incluye en tu mensaje referencias musicales, el género que buscas, y cualquier idea específica que tengas en mente.',
    'contact.video.title': 'Más Producciones',
    'contact.video.cta': 'Reproducir playlist',
    'contact.video.helper': 'Activa la playlist para ver los videos sin salir del sitio.',
    
    // Footer
    'footer.quick.services': 'Servicios',
    'footer.quick.works': 'Trabajos',
    'footer.quick.bio': 'Bio',
    'footer.quick.contact': 'Contacto',
    'footer.copyright': 'Ezequiel Faurt - ECHI-PROD. Todos los derechos reservados.',
    'footer.privacy': 'Política de Privacidad',
    'footer.terms': 'Términos de Servicio',
    'footer.back.top': 'Volver arriba',
    
    // WhatsApp
    'whatsapp.online': 'En línea ahora',
    'whatsapp.greeting': '¡Hola! ¿En qué podemos ayudarte?',
    'whatsapp.tooltip': '¡Chatea con nosotros!',
    'whatsapp.close.label': 'Cerrar chat de WhatsApp',
    'whatsapp.open.label': 'Abrir chat de WhatsApp',
    'whatsapp.message.packages': '¿Cuáles son los paquetes de producción disponibles?',
    'whatsapp.message.package.template': 'Hola me interesa el paquete',
    'whatsapp.message.delivery': '¿Cuál es el tiempo de entrega para una canción?',
    'whatsapp.message.mixing': '¿Ofrecen servicios de mezcla y mastering?',
    'whatsapp.message.consultation': 'Me gustaría agendar una consulta',
    'whatsapp.send.message': 'Enviar mensaje:',
    
    // Audio Player
    'audio.progress.label': 'Control de progreso de reproducción',
    'audio.play.label': 'Reproducir audio',
    'audio.pause.label': 'Pausar audio',
    'audio.volume.label': 'Control de volumen',
  },
  en: {
    // Navbar
    'nav.services': 'Services',
    'nav.works': 'Works',
    'nav.bio': 'Bio',
    'nav.contact': 'Contact',
    'nav.menu.open': 'Open menu',
    'nav.menu.close': 'Close menu',
    
    // Hero
    'hero.subtitle': 'Music producer, composer and arranger with 10 years of experience',
    'hero.quote': 'I CAN MUSICALLY PRODUCE YOUR IDEAS, OFFERING VARIOUS SERVICE ALTERNATIVES ACCORDING TO YOUR BUDGET.',
    'hero.cta.works': 'View Works',
    'hero.cta.work-together': 'Work Together',
    'hero.scroll.down': 'Learn more',
    'hero.scroll.label': 'Scroll down',
    
    // About
    'about.title': 'ABOUT ME',
    'about.role': 'Music Producer',
    'about.bio.1': 'I am Ezequiel Faurt, a music producer, composer and arranger with 10 years of experience. Throughout my career I have worked on very diverse projects, from musical comedies to productions for artists of different genres and styles.',
    'about.bio.2': 'I am a Music Graduate from the National University of La Plata (UNLP), where I also completed a Technical Degree in Sound and Recording. Previously, I trained at the Luis Gianneo Conservatory and the Adolfo Ábalos Art Teacher Training Institute in Mar del Plata. Additionally, I complemented my professional development at Think Audio, specializing in production, sound and recording.',
    'about.bio.3': 'I currently live in Europe, where I collaborate with artists from the United States, India, Italy and Madagascar, focusing on creating productions that combine identity, emotion and a contemporary sound aesthetic.',
    'about.education.title': 'Academic Training',
    'about.education.think': 'Music Production',
    'about.education.ipa': 'Singing',
    'about.education.conservatory': 'Piano and Percussion',
    'about.education.unlp.degree': 'Bachelor of Music',
    'about.education.unlp.tech': 'Sound and Recording Technical Degree',
    
    // Services
    'services.title': 'SERVICES',
    'services.subtitle': 'Music production packages adapted to every need',
    'services.package.starter.title': 'Starter Track',
    'services.package.starter.subtitle': 'The first leap to professional sound',
    'services.package.starter.description': 'Perfect for artists who have a strong idea but need an expert hand to shape it.',
    'services.package.starter.ideal': 'Ideal for: professional demos, first singles, "naked" songs but with polished quality.',
    'services.package.pro.title': 'Pro Launch',
    'services.package.pro.subtitle': 'Your song with creative steroids',
    'services.package.pro.description': 'For those looking for a more elaborate sound, with details, layers and creativity on the surface.',
    'services.package.pro.ideal': 'Ideal for: artists with a defined vision, upcoming releases, independent EPs.',
    'services.package.full.title': 'Full Artist Experience',
    'services.package.full.subtitle': 'Your sound identity in high definition',
    'services.package.full.description': 'This package turns a song into a piece ready to conquer playlists.',
    'services.package.full.ideal': 'Ideal for: artists who want impact, concept and industry quality.',
    'services.package.feature.arrangement': 'Basic arrangement (main instrumentation)',
    'services.package.feature.vocal': 'Standard vocal editing and tuning',
    'services.package.feature.mix': 'Complete mixing',
    'services.package.feature.revisions1': '1 round of revisions',
    'services.package.feature.delivery': 'Delivery in WAV + MP3',
    'services.package.feature.production': 'Complete production (arrangements, beats, harmonies, FX)',
    'services.package.feature.remote': 'Directed remote recording (if the artist needs it)',
    'services.package.feature.vocal.advanced': 'Advanced vocal editing/tuning',
    'services.package.feature.master': 'Mixing + Master',
    'services.package.feature.revisions2': '2 rounds of revisions',
    'services.package.feature.stems': 'Stem files',
    'services.package.feature.publishing': 'Assisted publishing on platforms (optional)',
    'services.package.feature.premium': 'Premium production with meticulous detail',
    'services.package.feature.branding': 'Complete arrangements + creative proposal for sound branding',
    'services.package.feature.comping': 'Directed vocals and professional comping',
    'services.package.feature.hiend': 'Hi-End Mixing + Master for platforms',
    'services.package.feature.revisions4': '4 rounds of revisions',
    'services.package.feature.instrumental': 'Stems + instrumental version',
    'services.package.feature.launch': 'Launch material: snippet for networks, simple cover or visual advice',
    'services.popular': 'Most Popular',
    'services.additional.title': 'Additional Services',
    'services.additional.composition': 'Composition',
    'services.additional.composition.desc': 'Creation of original melodies, harmonies and musical structures.',
    'services.additional.instrumentation': 'Instrumentation',
    'services.additional.instrumentation.desc': 'Arrangements and orchestration of instruments to enrich your production.',
    'services.additional.promotion': 'Promotion',
    'services.additional.promotion.desc': 'I help you promote your content online and reach more audience.',
    'services.additional.consulting': 'Consulting',
    'services.additional.consulting.desc': 'Professional advice for specific projects and artistic development.',
    'services.request.quote': 'Request Quote',
    'services.process.title': 'My Production Process',
    'services.process.preproduction.title': 'Pre-production',
    'services.process.preproduction.desc': 'Musical arrangement and demo development based on your tastes and interests. We turn your initial idea into a solid musical structure.',
    'services.process.production.title': 'Production',
    'services.process.production.desc': 'Mixing and production to achieve the desired sound of each instrument in a balanced and harmonious way throughout the song.',
    'services.process.postproduction.title': 'Post-production',
    'services.process.postproduction.desc': 'Final mastering through equalization, compression and optimization to achieve optimal audio levels on all platforms.',
    'services.news.title': 'NEWS',
    'services.news.subtitle': 'Stay up to date with the latest updates, new services and featured projects.',
    'services.news.visual.title': 'Visual Equipment Integration',
    'services.news.visual.desc': 'Coming soon we will incorporate visual production services to complement your music projects.',
    'services.news.ep.title': 'EP and Album Quotes',
    'services.news.ep.desc': 'We now also offer special quotes for larger projects such as EPs and full albums!',
    'services.news.tricks.title': 'Latest Production: TriCks',
    'services.news.tricks.desc': 'New ECHI production available on YouTube. A work that combines electronic elements with organic melodies.',
    'services.news.expanded.title': 'Expanded Services',
    'services.news.expanded.desc': 'We now also offer Composition, Instrumentation, Promotion and more specialized services.',
    'services.news.status.soon': 'coming soon',
    'services.news.status.available': 'available',
    'services.news.status.new': 'new',
    'services.news.watch.youtube': 'Watch on YouTube',
    
    // Portfolio
    'portfolio.title': 'COMPLETED WORKS',
    'portfolio.subtitle': 'Explore my productions and collaborations',
    'portfolio.filter.all': 'All',
    'portfolio.filter.productions': 'Productions',
    'portfolio.filter.mix': 'Mixing & Mastering',
    'portfolio.filter.composition': 'Composition',
    'portfolio.services.recording': 'Recording and Mixing',
    'portfolio.services.production': 'Complete Production',
    'portfolio.services.production.mix': 'Production and Mixing',
    'portfolio.services.full': 'Production, Recording, Mixing and Mastering',
    'portfolio.services.mix': 'Mixing and Mastering',
    'portfolio.services.composition': 'Musical Composition, Orchestration and Mixing',
    'portfolio.services.beatmaker': 'Beatmaker',
    'portfolio.services.label': 'Services:',
    'portfolio.filter.by': 'Filter by',
    'portfolio.stats.works': 'Completed Works',
    'portfolio.stats.artists': 'Collaborating Artists',
    'portfolio.stats.genres': 'Different Genres',
    'portfolio.stats.satisfaction': 'Satisfaction',
    
    // Contact
    'contact.title': 'CONTACT ME!',
    'contact.subtitle': 'I am here to help you make your music project a reality. Whether it is a complete production, studio sessions, home recording or live collaboration, I can offer you a personalized budget that fits your needs.',
    'contact.form.title': 'Send me a Message',
    'contact.form.name': 'Name',
    'contact.form.name.placeholder': 'Your full name',
    'contact.form.email': 'Email',
    'contact.form.email.placeholder': 'your@email.com',
    'contact.form.project': 'Project Type',
    'contact.form.project.select': 'Select an option',
    'contact.form.project.starter': 'Starter Track ($100 USD)',
    'contact.form.project.pro': 'Pro Launch ($200 USD)',
    'contact.form.project.full': 'Full Artist Experience ($350 USD)',
    'contact.form.project.composition': 'Composition',
    'contact.form.project.instrumentation': 'Instrumentation',
    'contact.form.project.registration': 'Work Registration',
    'contact.form.project.ep': 'EP or Full Album',
    'contact.form.project.other': 'Other',
    'contact.form.budget': 'Approximate Budget',
    'contact.form.budget.select': 'Select a range',
    'contact.form.budget.50-100': '$50 - $100 USD',
    'contact.form.budget.100-200': '$100 - $200 USD',
    'contact.form.budget.200-350': '$200 - $350 USD',
    'contact.form.budget.350-500': '$350 - $500 USD',
    'contact.form.budget.500+': '$500+ USD',
    'contact.form.budget.discuss': 'I prefer to discuss it',
    'contact.form.message': 'Message',
    'contact.form.message.placeholder': 'Tell me about your project, ideas, musical references, or any detail you consider important...',
    'contact.form.submit': 'Send Email',
    'contact.form.submitting': 'Sending...',
    'contact.form.success': 'Message sent! I will contact you soon.',
    'contact.form.error': 'Error sending message. Please try again.',
    'contact.info.title': 'Contact Information',
    'contact.info.description': 'You can also contact me directly through any of these means. I generally respond within 24 hours.',
    'contact.tip.title': 'Tip',
    'contact.tip.text': 'For better results, include in your message musical references, the genre you are looking for, and any specific ideas you have in mind.',
    'contact.video.title': 'More Productions',
    'contact.video.cta': 'Play playlist',
    'contact.video.helper': 'Load the playlist to watch the videos without leaving the site.',
    
    // Footer
    'footer.quick.services': 'Services',
    'footer.quick.works': 'Works',
    'footer.quick.bio': 'Bio',
    'footer.quick.contact': 'Contact',
    'footer.copyright': 'Ezequiel Faurt - ECHI-PROD. All rights reserved.',
    'footer.privacy': 'Privacy Policy',
    'footer.terms': 'Terms of Service',
    'footer.back.top': 'Back to top',
    
    // WhatsApp
    'whatsapp.online': 'Online now',
    'whatsapp.greeting': 'Hello! How can we help you?',
    'whatsapp.tooltip': 'Chat with us!',
    'whatsapp.close.label': 'Close WhatsApp chat',
    'whatsapp.open.label': 'Open WhatsApp chat',
    'whatsapp.message.packages': 'What production packages are available?',
    'whatsapp.message.package.template': 'Hello, I am interested in the package',
    'whatsapp.message.delivery': 'What is the delivery time for a song?',
    'whatsapp.message.mixing': 'Do you offer mixing and mastering services?',
    'whatsapp.message.consultation': 'I would like to schedule a consultation',
    'whatsapp.send.message': 'Send message:',
    
    // Audio Player
    'audio.progress.label': 'Playback progress control',
    'audio.play.label': 'Play audio',
    'audio.pause.label': 'Pause audio',
    'audio.volume.label': 'Volume control',
  }
}

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  // Leer del sessionStorage al iniciar, o usar 'es' como default
  const [language, setLanguageState] = useState<Language>(() => {
    if (typeof window !== 'undefined') {
      const savedLanguage = sessionStorage.getItem('selectedLanguage') as Language | null
      return savedLanguage || 'es'
    }
    return 'es'
  })

  // Guardar en sessionStorage cuando cambie el idioma
  const setLanguage = (lang: Language) => {
    setLanguageState(lang)
    if (typeof window !== 'undefined') {
      sessionStorage.setItem('selectedLanguage', lang)
    }
  }

  const t = (key: string): string => {
    return translations[language]?.[key] || key
  }

  return (
    <LanguageContext.Provider value={{ language, setLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  )
}

export const useLanguage = () => {
  const context = useContext(LanguageContext)
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider')
  }
  return context
}

