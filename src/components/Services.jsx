import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaCode, FaRocket, FaCogs, FaSearch } from 'react-icons/fa'

const services = [
  {
    icon: FaCode,
    title:       { fr: 'Développement de sites web',       en: 'Website development'          },
    description: { fr: 'Conception et développement de sites web modernes, responsives et performants, adaptés à vos besoins et à votre image.', en: 'Design and development of modern, responsive and performant websites, tailored to your needs and brand.' },
  },
  {
    icon: FaCogs,
    title:       { fr: "Développement d'applications web", en: 'Web application development'  },
    description: { fr: "Création d'applications web complètes et robustes, de la conception de l'interface jusqu'au développement backend.", en: 'Building complete and robust web applications, from interface design to backend development.' },
  },
  {
    icon: FaRocket,
    title:       { fr: 'Déploiement & configuration',      en: 'Deployment & configuration'   },
    description: { fr: 'Mise en ligne et configuration de vos projets web sur les meilleures plateformes : Vercel, Netlify, GitHub Pages.', en: 'Deployment and configuration of your web projects on the best platforms: Vercel, Netlify, GitHub Pages.' },
  },
  {
    icon: FaSearch,
    title:       { fr: 'SEO & optimisation',               en: 'SEO & optimization'           },
    description: { fr: "Optimisation de votre site pour les moteurs de recherche afin d'améliorer votre visibilité en ligne et attirer plus de visiteurs.", en: 'Optimizing your website for search engines to improve your online visibility and attract more visitors.' },
  },
]

function Services() {
  const { i18n } = useTranslation()
  const lang = i18n.language

  return (
    <section id="services" className="relative py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">

        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-14"
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight" style={{ color: 'var(--text)' }}>
            {lang === 'fr' ? (
              <>Mes domaines <span style={{ color: 'var(--accent)' }}>d&apos;expertise</span></>
            ) : (
              <>My areas of <span style={{ color: 'var(--accent)' }}>expertise</span></>
            )}
          </h2>
          <p className="text-sm sm:text-base mt-3 max-w-lg mx-auto" style={{ color: 'var(--text-60)' }}>
            {lang === 'fr'
              ? "De la conception d'interface à la mise en ligne, je bâtis des expériences web rapides, fiables et adaptées à vos objectifs."
              : 'From interface design to production launch, I build fast, reliable web experiences tailored to your goals.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, i) => {
            const Icon = service.icon
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 40 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.15, ease: 'easeOut' }}
                whileHover={{ y: -8 }}
                className="glass-card group relative rounded-2xl p-6 flex flex-col gap-4 cursor-default overflow-hidden"
              >
                {/* Hover glow */}
                <div
                  className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ background: 'radial-gradient(ellipse at top, rgba(232,0,61,0.08) 0%, transparent 70%)' }}
                />
                <motion.div
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.3 }}
                  className="w-12 h-12 rounded-xl flex items-center justify-center transition-colors duration-300"
                  style={{ background: 'var(--accent-dark)' }}
                >
                  <Icon className="text-xl" style={{ color: 'var(--accent)' }} />
                </motion.div>
                <h3 className="font-semibold text-base leading-tight" style={{ color: 'var(--text)' }}>
                  {service.title[lang]}
                </h3>
                <p className="text-sm leading-relaxed" style={{ color: 'var(--text-60)' }}>
                  {service.description[lang]}
                </p>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

export default Services
