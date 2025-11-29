import { FaVideo, FaCompactDisc, FaMusic, FaPenNib } from 'react-icons/fa'

const Novedades = () => {
  const novedades = [
    {
      title: "Incorporación de Equipo Visual",
      description: "Próximamente incorporaremos servicios de producción visual para complementar tus proyectos musicales.",
      icon: FaVideo,
      status: "próximamente",
      color: "blue"
    },
    {
      title: "Presupuestos para EP y Disco",
      description: "¡Ahora también ofrecemos presupuestos especiales para proyectos de mayor envergadura como EP y discos completos!",
      icon: FaCompactDisc,
      status: "disponible",
      color: "green"
    },
    {
      title: "Última Producción: TriCks",
      description: "Nueva producción de ECHI disponible en YouTube. Un trabajo que combina elementos electrónicos con melodías orgánicas.",
      icon: FaMusic,
      status: "nuevo",
      color: "purple",
      link: "https://www.youtube.com/live/ER7LsaOGZps"
    },
    {
      title: "Servicios Ampliados",
      description: "Ahora también ofrecemos servicios de Composición, Instrumentación, Registro de Obra y más servicios especializados.",
      icon: FaPenNib,
      status: "disponible",
      color: "green"
    }
  ]

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'nuevo':
        return 'bg-gradient-to-r from-purple-600 to-pink-600'
      case 'disponible':
        return 'bg-gradient-to-r from-green-600 to-emerald-600'
      case 'próximamente':
        return 'bg-gradient-to-r from-blue-600 to-cyan-600'
      default:
        return 'bg-gradient-to-r from-gray-600 to-gray-700'
    }
  }

  return (
    <section className="hidden md:block py-20 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            <span className="bg-gradient-to-r from-purple-400 to-blue-400 bg-clip-text text-transparent">
              NOVEDADES
            </span>
          </h2>
          <p className="text-xl text-gray-300 max-w-3xl mx-auto">
            Mantente al día con las últimas actualizaciones, nuevos servicios y proyectos destacados.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-8">
          {novedades.map((novedad, index) => (
            <div 
              key={index}
              className="bg-gradient-to-br from-gray-800 to-gray-900 rounded-xl border border-gray-700 hover:border-purple-500 transition-all duration-300 hover:transform hover:scale-105 p-6 animate__animated animate__fadeInUp"
              style={{ animationDelay: `${index * 0.2}s` }}
            >
            <div className="flex items-start space-x-4">
              <div className="text-4xl text-purple-400">
                <novedad.icon />
              </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-3 mb-3">
                    <h3 className="text-xl font-bold text-white">{novedad.title}</h3>
                    <span className={`px-3 py-1 rounded-full text-xs font-semibold text-white ${getStatusColor(novedad.status)}`}>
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
                      Ver en YouTube
                    </a>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Novedades
