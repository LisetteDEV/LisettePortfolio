import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { FaGithub, FaExternalLinkAlt } from 'react-icons/fa'

const projects = [
  {
    title:     'MonChoix',
    description: { fr: "Plateforme d'aide à la décision en matière de contraception, destinée aux jeunes filles du Bénin.", en: 'A decision-support platform for contraception, designed for young women in Benin.' },
    techs:  ['React', 'Tailwind CSS', 'HTML'],
    github: 'https://github.com/LisetteDEV/monchoix',
    demo:   'https://monchoix-benin.netlify.app/',
    image:  'monchoix.webp',
    available: true,
  },
  {
    title:     'Sam Boutique',
    description: { fr: 'Site pour une boutique spécialisée dans la vente de téléphones portables et accessoires de qualité.', en: 'Website for a shop specialized in selling mobile phones and quality accessories.' },
    techs:  ['React', 'Tailwind CSS', 'HTML'],
    github: 'https://github.com/LisetteDEV/sam-gsm',
    demo:   'https://sam-boutique.netlify.app/',
    image:  'sam-boutique.webp',
    available: true,
  },
  {
    title:     'Réservation Salle',
    description: { fr: "Site de réservation de salles pour l'organisation d'événements.", en: 'Room booking website for event organization.' },
    techs:  ['React', 'Tailwind CSS', 'HTML', 'PHP'],
    github: 'https://github.com/LisetteDEV/reservation-salle',
    demo:   null,
    image:  'sallepro.webp',
    available: false,
  },
]

function ProjectCard({ project, index }) {
  const { i18n } = useTranslation()
  const lang = i18n.language

  return (
    <motion.div
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: index * 0.15 }}
      whileHover={{ y: -10, scale: 1.02 }}
      className="glass-card group relative rounded-2xl overflow-hidden cursor-default"
    >
      {/* Image */}
      <div className="relative h-48 overflow-hidden" style={{ background: 'rgba(0,0,0,0.3)' }}>
        <motion.img
          whileHover={{ scale: 1.12 }}
          transition={{ duration: 0.5, ease: 'easeOut' }}
          src={project.image}
          alt={`${project.title} — projet de Lisette Obognon`}
          className="w-full h-full object-cover object-top"
          loading="lazy"
          onError={e => { e.target.style.display = 'none' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent" />
        <motion.div
          initial={{ opacity: 0 }} whileHover={{ opacity: 1 }}
          className="absolute inset-0"
          style={{ background: 'rgba(232,0,61,0.08)' }}
        />
        {!project.available && (
          <div
            className="absolute top-3 right-3 text-xs px-3 py-1 rounded-full glass-card"
            style={{ color: 'var(--text-60)' }}
          >
            {lang === 'fr' ? 'Démo indisponible' : 'Demo unavailable'}
          </div>
        )}
      </div>

      {/* Content */}
      <div className="p-6 flex flex-col gap-4">
        <h3 className="font-bold text-xl" style={{ color: 'var(--text)' }}>{project.title}</h3>
        <p className="text-sm leading-relaxed" style={{ color: 'var(--text-60)' }}>{project.description[lang]}</p>

        {/* Tech tags */}
        <div className="flex flex-wrap gap-2">
          {project.techs.map(tech => (
            <span
              key={tech}
              className="text-xs px-3 py-1 rounded-full border"
              style={{ color: 'var(--accent)', borderColor: 'var(--surface-border)' }}
            >
              {tech}
            </span>
          ))}
        </div>

        {/* Links */}
        <div className="flex items-center gap-4 pt-2 border-t" style={{ borderColor: 'var(--surface-border)' }}>
          <a
            href={project.github} target="_blank" rel="noopener noreferrer"
            className="flex items-center gap-2 text-sm transition-colors duration-200"
            style={{ color: 'var(--text-60)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--text)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-60)'}
          >
            <FaGithub className="text-base" />
            <span>Code</span>
          </a>
          {project.demo && (
            <a
              href={project.demo} target="_blank" rel="noopener noreferrer"
              className="flex items-center gap-2 text-sm transition-colors duration-200"
              style={{ color: 'var(--text-60)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text-60)'}
            >
              <FaExternalLinkAlt className="text-sm" />
              <span>Demo</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  )
}

function Projects() {
  const { i18n } = useTranslation()
  const lang = i18n.language

  return (
    <section id="projets" className="relative py-24 overflow-hidden">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <span className="text-sm font-medium tracking-widest uppercase" style={{ color: 'var(--accent)' }}>
            {lang === 'fr' ? 'Mes projets' : 'My projects'}
          </span>
          <h2 className="text-3xl md:text-4xl font-bold mt-3" style={{ color: 'var(--text)' }}>
            {lang === 'fr' ? "Ce que j'ai réalisé" : 'What I have built'}
          </h2>
          <p className="text-sm mt-3 max-w-md mx-auto" style={{ color: 'var(--text-60)' }}>
            {lang === 'fr'
              ? "Une sélection de projets qui reflètent mes compétences et ma passion pour le développement web."
              : 'A selection of projects that reflect my skills and passion for web development.'}
          </p>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, i) => (
            <ProjectCard key={project.title} project={project} index={i} />
          ))}
        </div>

        <motion.div
          initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }} transition={{ duration: 0.5, delay: 0.4 }}
          className="text-center mt-12"
        >
          <a
            href="https://github.com/LisetteDEV" target="_blank" rel="noopener noreferrer"
            className="inline-flex items-center gap-2 border px-6 py-3 rounded-md text-sm font-medium transition-all duration-200 glass-card"
            style={{ color: 'var(--text-60)' }}
            onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
            onMouseLeave={e => e.currentTarget.style.color = 'var(--text-60)'}
          >
            <FaGithub className="text-base" />
            {lang === 'fr' ? 'Voir tous mes projets sur GitHub' : 'See all my projects on GitHub'}
          </a>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
