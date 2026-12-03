import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence, useInView, useMotionValue, useTransform, animate } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { HiLocationMarker } from 'react-icons/hi'
import { IoSchool } from 'react-icons/io5'
import {
  FiEye,
  FiDownload,
  FiX,
  FiExternalLink,
  FiFileText,
  FiArrowUpRight,
  FiCode,
  FiLayout,
  FiCpu,
  FiZap,
  FiUsers,
  FiShield,
} from 'react-icons/fi'
import Divider from './Divider'
import { useTheme } from '../context/ThemeContext'

const CV_PATH = '/CV_Lisette_Obognon.pdf'

const stats = [
  { target: 2,   suffix: '+', label: { fr: "Ans d'expérience", en: 'Years of experience' } },
  { target: 10,  suffix: '+', label: { fr: 'Projets réalisés',  en: 'Projects completed'  } },
  { target: 100, suffix: '%', label: { fr: 'Passion & rigueur', en: 'Passion & rigor'     } },
]

const qualities = [
  {
    icon: FiCode,
    title: { fr: 'Rigueur & Code propre', en: 'Rigor & Clean Code' },
    description: {
      fr: 'Souci du détail, code structuré et maintenable, avec une attention constante portée aux bonnes pratiques et à la sécurité.',
      en: 'Attention to detail, structured and maintainable code, with constant focus on best practices and security.',
    },
  },
  {
    icon: FiLayout,
    title: { fr: 'Sens du design & UX', en: 'Design & UX Sense' },
    description: {
      fr: 'Capacité à concevoir des interfaces soignées, harmonieuses et intuitives qui valorisent chaque projet sur tous les écrans.',
      en: 'Ability to craft refined, cohesive, and intuitive interfaces that elevate every project across all screens.',
    },
  },
  {
    icon: FiCpu,
    title: { fr: 'Esprit analytique', en: 'Analytical Mindset' },
    description: {
      fr: 'Approche méthodique pour décomposer des besoins complexes et concevoir des solutions techniques simples et efficaces.',
      en: 'Methodical approach to break down complex requirements into simple, effective technical solutions.',
    },
  },
  {
    icon: FiZap,
    title: { fr: 'Adaptabilité & Veille', en: 'Adaptability & Growth' },
    description: {
      fr: 'Montée en compétence rapide sur de nouveaux outils et veille active pour rester à jour sur les standards du web moderne.',
      en: 'Fast learner with active tech watch to stay aligned with modern web development standards.',
    },
  },
  {
    icon: FiUsers,
    title: { fr: "Écoute & Esprit d'équipe", en: 'Communication & Teamwork' },
    description: {
      fr: 'Communication claire, écoute des besoins clients et collaboration fluide aussi bien en autonomie qu’en équipe.',
      en: 'Clear communication, attentive listening to client needs, and smooth collaboration both solo and in teams.',
    },
  },
  {
    icon: FiShield,
    title: { fr: 'Fiabilité & Engagement', en: 'Reliability & Commitment' },
    description: {
      fr: 'Respect des engagements, sens des responsabilités et volonté de livrer des produits aboutis et durables.',
      en: 'Strong sense of ownership, deadline reliability, and dedication to delivering polished, lasting products.',
    },
  },
]

function Counter({ target, suffix }) {
  const ref     = useRef(null)
  const inView  = useInView(ref, { once: true })
  const count   = useMotionValue(0)
  const rounded = useTransform(count, v => Math.round(v))

  useEffect(() => {
    if (inView) animate(count, target, { duration: 1.8, ease: 'easeOut' })
  }, [inView, count, target])

  return (
    <span ref={ref} className="text-3xl font-bold tabular-nums" style={{ color: 'var(--accent)' }}>
      <motion.span>{rounded}</motion.span>{suffix}
    </span>
  )
}

function CVModal({ isOpen, onClose, lang }) {
  useEffect(() => {
    if (!isOpen) return
    const prevOverflow = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    const handleKey = (e) => {
      if (e.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', handleKey)
    return () => {
      document.body.style.overflow = prevOverflow
      window.removeEventListener('keydown', handleKey)
    }
  }, [isOpen, onClose])

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.22 }}
          onClick={onClose}
          role="dialog"
          aria-modal="true"
          aria-label={lang === 'fr' ? 'Aperçu du CV de Lisette Obognon' : 'Lisette Obognon CV preview'}
          className="fixed inset-0 z-[100] bg-black/75 backdrop-blur-md flex items-center justify-center p-3 sm:p-6"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.95, y: 16 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.96, y: 12 }}
            transition={{ duration: 0.25, ease: 'easeOut' }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-5xl h-[86vh] rounded-2xl overflow-hidden border flex flex-col shadow-2xl"
            style={{
              background: 'var(--bg)',
              borderColor: 'var(--surface-border-hover)',
            }}
          >
            {/* Barre supérieure de la modale */}
            <div
              className="px-4 sm:px-6 py-3.5 border-b flex flex-wrap items-center justify-between gap-3"
              style={{
                borderColor: 'var(--surface-border)',
                background: 'var(--surface)',
              }}
            >
              <div className="flex items-center gap-3">
                <span
                  className="w-9 h-9 rounded-xl flex items-center justify-center"
                  style={{ background: 'var(--accent-dark)' }}
                >
                  <FiFileText className="text-base" style={{ color: 'var(--accent)' }} />
                </span>
                <div>
                  <h3 className="text-sm sm:text-base font-bold" style={{ color: 'var(--text)' }}>
                    CV — Lisette OBOGNON
                  </h3>
                  <p className="text-[11px]" style={{ color: 'var(--text-40)' }}>
                    {lang === 'fr' ? 'Développeuse Web Fullstack' : 'Fullstack Web Developer'}
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-2">
                <a
                  href={CV_PATH}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium glass-card transition-colors duration-200"
                  style={{ color: 'var(--text)' }}
                >
                  <FiExternalLink className="text-sm" />
                  <span className="hidden sm:inline">
                    {lang === 'fr' ? 'Nouvel onglet' : 'New tab'}
                  </span>
                </a>

                <a
                  href={CV_PATH}
                  download="CV_Lisette_Obognon.pdf"
                  className="inline-flex items-center gap-1.5 px-3.5 py-1.5 rounded-lg text-xs font-semibold text-white transition-all duration-200"
                  style={{ background: 'var(--accent)' }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
                >
                  <FiDownload className="text-sm" />
                  <span>{lang === 'fr' ? 'Télécharger' : 'Download'}</span>
                </a>

                <button
                  type="button"
                  onClick={onClose}
                  aria-label={lang === 'fr' ? 'Fermer' : 'Close'}
                  className="w-8 h-8 rounded-lg glass-card flex items-center justify-center cursor-pointer transition-colors duration-200"
                  style={{ color: 'var(--text)' }}
                >
                  <FiX className="text-base" />
                </button>
              </div>
            </div>

            {/* Visionneuse PDF */}
            <div className="relative flex-1 bg-neutral-900/10">
              <iframe
                src={`${CV_PATH}#toolbar=1&navpanes=0`}
                title="CV Lisette Obognon"
                className="w-full h-full border-0"
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}

function About() {
  const { t, i18n } = useTranslation()
  const { isDark } = useTheme()
  const lang = i18n.language === 'en' ? 'en' : 'fr'
  const [cvOpen, setCvOpen] = useState(false)

  return (
    <div id="apropos" className="relative overflow-hidden">
      {/* ── 1. SECTION HERO DE LA PAGE À PROPOS ── */}
      <section className="relative pt-28 pb-14 sm:pt-32 sm:pb-16 overflow-hidden">
        <div
          aria-hidden="true"
          className="absolute inset-0 pointer-events-none"
          style={{
            backgroundImage:
              'linear-gradient(rgba(192,0,26,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(192,0,26,0.045) 1px, transparent 1px)',
            backgroundSize: '60px 60px',
            maskImage: 'radial-gradient(ellipse 75% 70% at 50% 40%, black 20%, transparent 100%)',
            WebkitMaskImage: 'radial-gradient(ellipse 75% 70% at 50% 40%, black 20%, transparent 100%)',
          }}
        />

        <div className="relative z-10 max-w-5xl mx-auto px-6 text-center flex flex-col items-center gap-5">
          <motion.span
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.45 }}
            className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full text-xs font-semibold tracking-widest uppercase border"
            style={{
              color: 'var(--accent)',
              borderColor: 'var(--surface-border)',
              background: 'var(--accent-dark)',
            }}
          >
            <span className="w-1.5 h-1.5 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
            {t('about.tag')}
          </motion.span>

          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08 }}
            className="text-4xl sm:text-5xl md:text-6xl font-extrabold leading-[1.08] tracking-tight max-w-3xl"
            style={{ color: 'var(--text)' }}
          >
            {lang === 'fr' ? (
              <>Développeuse Fullstack <span style={{ color: 'var(--accent)' }}>orientée impact.</span></>
            ) : (
              <>Fullstack Developer <span style={{ color: 'var(--accent)' }}>driven by impact.</span></>
            )}
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.16 }}
            className="text-sm sm:text-base leading-relaxed max-w-2xl"
            style={{ color: 'var(--text-60)' }}
          >
            {lang === 'fr'
              ? "Découvrez mon parcours, ma façon de concevoir des applications web modernes, mon CV complet ainsi que les qualités qui guident mon travail au quotidien."
              : 'Discover my journey, how I craft modern web applications, my full resume, and the core qualities behind my daily work.'}
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.24 }}
            className="flex flex-wrap items-center justify-center gap-3.5 pt-2"
          >
            <button
              type="button"
              onClick={() => setCvOpen(true)}
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 shadow-lg cursor-pointer"
              style={{
                background: 'var(--accent)',
                boxShadow: '0 8px 24px rgba(192,0,26,0.25)',
              }}
              onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
              onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
            >
              <FiEye className="text-base" />
              <span>{lang === 'fr' ? 'Consulter mon CV' : 'View my CV'}</span>
            </button>

            <Link
              to="/contact"
              className="inline-flex items-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold glass-card transition-all duration-200"
              style={{ color: 'var(--text)' }}
              onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
              onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}
            >
              <span>{t('hero.cta_primary')}</span>
              <FiArrowUpRight className="text-base" />
            </Link>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ── 2. SECTION PRÉSENTATION AVEC apropos.png À DROITE ── */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">

            {/* Texte à gauche */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="lg:col-span-6 flex flex-col gap-5"
            >
              <span className="text-xs font-semibold tracking-widest uppercase" style={{ color: 'var(--accent)' }}>
                {lang === 'fr' ? 'Qui suis-je ?' : 'Who am I?'}
              </span>
              <h2 className="text-3xl md:text-4xl font-bold leading-tight" style={{ color: 'var(--text)' }}>
                {t('about.title')}
              </h2>
              <p className="leading-relaxed text-sm sm:text-base" style={{ color: 'var(--text-60)' }}>
                {t('about.p1')}
              </p>
              <p className="leading-relaxed text-sm sm:text-base" style={{ color: 'var(--text-60)' }}>
                {t('about.p2')}
              </p>
              <p className="leading-relaxed text-sm sm:text-base" style={{ color: 'var(--text-60)' }}>
                {t('about.p3')}
              </p>

              <div className="flex flex-wrap gap-4 pt-1">
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl glass-card">
                  <HiLocationMarker className="text-base shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text)' }}>
                    {t('about.location')}
                  </span>
                </div>
                <div className="inline-flex items-center gap-2.5 px-3.5 py-2 rounded-xl glass-card">
                  <IoSchool className="text-base shrink-0" style={{ color: 'var(--accent)' }} />
                  <span className="text-xs sm:text-sm font-medium" style={{ color: 'var(--text)' }}>
                    {t('about.status')}
                  </span>
                </div>
              </div>

              <div
                className="grid grid-cols-3 gap-4 py-5 mt-2 border-y"
                style={{ borderColor: 'var(--surface-border)' }}
              >
                {stats.map(stat => (
                  <div key={stat.suffix + stat.target} className="flex flex-col gap-1">
                    <Counter target={stat.target} suffix={stat.suffix} />
                    <span className="text-xs leading-tight" style={{ color: 'var(--text-40)' }}>
                      {stat.label[lang]}
                    </span>
                  </div>
                ))}
              </div>
            </motion.div>

            {/* Photo apropos.png en grand cercle à droite */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.65, ease: 'easeOut' }}
              className="lg:col-span-6 relative flex justify-center py-4"
            >
              <div className="relative w-[320px] h-[320px] sm:w-[410px] sm:h-[410px] lg:w-[440px] lg:h-[440px]">
                {/* Anneau externe pointillé discret */}
                <div
                  aria-hidden="true"
                  className="absolute -inset-3 rounded-full border border-dashed pointer-events-none"
                  style={{ borderColor: 'var(--surface-border-hover)' }}
                />

                {/* Conteneur circulaire principal */}
                <div
                  className="relative w-full h-full rounded-full overflow-hidden glass-card"
                  style={{
                    boxShadow: isDark
                      ? '0 0 0 2px rgba(232,0,61,0.45), 0 24px 60px rgba(0,0,0,0.55)'
                      : '0 0 0 2px rgba(192,0,26,0.35), 0 20px 48px rgba(17,17,17,0.12)',
                  }}
                >
                  <img
                    src="/apropos.jpg"
                    alt="Lisette Obognon — Développeuse web fullstack"
                    className="w-full h-full object-cover object-[50%_14%]"
                  />
                </div>

                {/* Badge disponibilité */}
                <div className="absolute -bottom-3 left-1/2 -translate-x-1/2 z-20 glass-card rounded-full px-4 py-2 flex items-center gap-2 whitespace-nowrap">
                  <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
                  <span className="text-xs font-medium" style={{ color: 'var(--text)' }}>
                    {t('about.disponible')}
                  </span>
                </div>
              </div>
            </motion.div>

          </div>
        </div>
      </section>

      <Divider />

      {/* ── 3. SECTION MON CV (OUVERTURE EN BOÎTE MODALE) ── */}
      <section className="relative py-16 overflow-hidden">
        <div className="max-w-5xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="glass-card relative rounded-3xl p-7 sm:p-10 overflow-hidden"
          >
            <div
              aria-hidden="true"
              className="absolute inset-0 pointer-events-none"
              style={{
                background:
                  'radial-gradient(ellipse 65% 60% at 90% 10%, rgba(232,0,61,0.09) 0%, transparent 70%)',
              }}
            />

            <div className="relative z-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-8">
              <div className="flex flex-col gap-3 max-w-xl">
                <div className="flex items-center gap-3">
                  <span
                    className="w-11 h-11 rounded-2xl flex items-center justify-center shrink-0"
                    style={{ background: 'var(--accent-dark)' }}
                  >
                    <FiFileText className="text-xl" style={{ color: 'var(--accent)' }} />
                  </span>
                  <div>
                    <span
                      className="text-xs font-bold tracking-widest uppercase block"
                      style={{ color: 'var(--accent)' }}
                    >
                      {lang === 'fr' ? 'Curriculum Vitae' : 'Resume'}
                    </span>
                    <h2 className="text-2xl sm:text-3xl font-bold" style={{ color: 'var(--text)' }}>
                      {lang === 'fr' ? 'Mon CV complet' : 'My full resume'}
                    </h2>
                  </div>
                </div>

                <p className="text-sm sm:text-base leading-relaxed" style={{ color: 'var(--text-60)' }}>
                  {lang === 'fr'
                    ? 'Retrouvez en détail ma formation (Licence à l’IUT de Parakou), mes expériences en développement web, mes projets réalisés et mes compétences techniques.'
                    : 'Explore my academic background (Bachelor\'s degree at IUT Parakou), web development experience, completed projects, and technical stack in detail.'}
                </p>

                <div className="flex flex-wrap gap-2 pt-1">
                  {(lang === 'fr'
                    ? ['Licence IUT Parakou', 'Expériences Fullstack', 'React · Laravel · PHP']
                    : ['Bachelor\'s Degree (IUT)', 'Fullstack Experience', 'React · Laravel · PHP']
                  ).map(tag => (
                    <span
                      key={tag}
                      className="text-xs font-medium px-3 py-1 rounded-full border"
                      style={{
                        color: 'var(--accent)',
                        borderColor: 'var(--surface-border)',
                        background: 'var(--accent-dark)',
                      }}
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              <div className="flex flex-wrap sm:flex-nowrap items-center gap-3 shrink-0 w-full md:w-auto">
                <button
                  type="button"
                  onClick={() => setCvOpen(true)}
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 shadow-lg cursor-pointer"
                  style={{
                    background: 'var(--accent)',
                    boxShadow: '0 8px 24px rgba(192,0,26,0.25)',
                  }}
                  onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                  onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
                >
                  <FiEye className="text-base" />
                  <span>{lang === 'fr' ? 'Voir le CV' : 'View CV'}</span>
                </button>

                <a
                  href={CV_PATH}
                  download="CV_Lisette_Obognon.pdf"
                  className="flex-1 md:flex-none inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl text-sm font-semibold glass-card transition-colors duration-200"
                  style={{ color: 'var(--text)' }}
                  onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                  onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}
                >
                  <FiDownload className="text-base" />
                  <span>{lang === 'fr' ? 'Télécharger' : 'Download'}</span>
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </section>

      <Divider />

      {/* ── 4. SECTION MES QUALITÉS ── */}
      <section className="relative py-16 sm:py-20 overflow-hidden">
        <div className="max-w-6xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 24 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <span className="text-sm font-medium tracking-widest uppercase" style={{ color: 'var(--accent)' }}>
              {lang === 'fr' ? 'Savoir-être & Valeurs' : 'Mindset & Values'}
            </span>
            <h2 className="text-3xl md:text-4xl font-bold mt-3" style={{ color: 'var(--text)' }}>
              {lang === 'fr' ? 'Mes qualités' : 'My qualities'}
            </h2>
            <p className="text-sm sm:text-base mt-3 max-w-lg mx-auto" style={{ color: 'var(--text-60)' }}>
              {lang === 'fr'
                ? 'Au-delà de la technique, voici les engagements humains et professionnels que j’apporte à chaque collaboration.'
                : 'Beyond technical skills, here are the personal and professional values I bring to every project.'}
            </p>
          </motion.div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {qualities.map((q, i) => {
              const Icon = q.icon
              return (
                <motion.div
                  key={q.title.fr}
                  initial={{ opacity: 0, y: 28 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08, ease: 'easeOut' }}
                  whileHover={{ y: -6 }}
                  className="glass-card group relative rounded-2xl p-6 flex flex-col gap-3.5 overflow-hidden cursor-default"
                >
                  <div
                    className="w-11 h-11 rounded-xl flex items-center justify-center transition-transform duration-300 group-hover:scale-105"
                    style={{ background: 'var(--accent-dark)' }}
                  >
                    <Icon className="text-lg" style={{ color: 'var(--accent)' }} />
                  </div>
                  <h3 className="font-semibold text-base" style={{ color: 'var(--text)' }}>
                    {q.title[lang]}
                  </h3>
                  <p className="text-sm leading-relaxed" style={{ color: 'var(--text-60)' }}>
                    {q.description[lang]}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      {/* Boîte modale d'aperçu du CV */}
      <CVModal isOpen={cvOpen} onClose={() => setCvOpen(false)} lang={lang} />
    </div>
  )
}

export default About
