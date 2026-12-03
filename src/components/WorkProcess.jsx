import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import {
  FiCompass,
  FiLayout,
  FiCode,
  FiCheckCircle,
  FiCheck,
  FiChevronLeft,
  FiChevronRight,
} from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

const steps = [
  {
    number: '01',
    icon: FiCompass,
    title: {
      fr: 'Découverte & Cadrage',
      en: 'Discovery & Scoping',
    },
    short: {
      fr: 'Comprendre votre besoin et fixer le cap',
      en: 'Understanding your goals and roadmap',
    },
    description: {
      fr: 'Nous échangeons autour de votre vision, de votre cible et de vos priorités business. Je traduis vos besoins en une architecture claire et un plan d\'action concret avant d\'écrire la moindre ligne de code.',
      en: 'We align on your vision, target audience, and business priorities. I translate your requirements into a clear architecture and concrete action plan before writing a single line of code.',
    },
    deliverables: {
      fr: [
        'Cahier des charges synthétique & périmètre',
        'Arborescence des pages et parcours utilisateur',
        'Planning détaillé et estimation transparente',
      ],
      en: [
        'Concise project brief & clear scope',
        'Page sitemap and user journey mapping',
        'Detailed timeline and transparent estimate',
      ],
    },
    tools: ['Atelier brief', 'Architecture', 'Roadmap'],
  },
  {
    number: '02',
    icon: FiLayout,
    title: {
      fr: 'Design & Ergonomie',
      en: 'Design & UX',
    },
    short: {
      fr: 'Interface soignée, lisible et responsive',
      en: 'Clean, readable, and responsive UI',
    },
    description: {
      fr: 'Je conçois une identité visuelle cohérente et des écrans épurés centrés sur la lisibilité et la conversion. Chaque composant est pensé dès le départ pour être fluide sur mobile, tablette et ordinateur.',
      en: 'I design a cohesive visual hierarchy and clean screens focused on readability and conversion. Every component is crafted mobile-first for seamless display across phone, tablet, and desktop.',
    },
    deliverables: {
      fr: [
        'Maquettes interactives et système de couleurs',
        'Design responsive (mobile, tablette, desktop)',
        'Validation visuelle avant développement',
      ],
      en: [
        'Interactive mockups and design tokens',
        'Responsive layouts (mobile, tablet, desktop)',
        'Visual sign-off before development',
      ],
    },
    tools: ['Figma', 'Canva', 'UI/UX'],
  },
  {
    number: '03',
    icon: FiCode,
    title: {
      fr: 'Développement Fullstack',
      en: 'Fullstack Development',
    },
    short: {
      fr: 'Code propre, performant et évolutif',
      en: 'Clean, fast, and scalable code',
    },
    description: {
      fr: 'Intégration fidèle de l\'interface en React & Tailwind CSS, couplée à un backend sécurisé (Laravel, PHP, MySQL ou Firebase). Le code est structuré, versionné sur GitHub et optimisé pour la maintenabilité.',
      en: 'Pixel-accurate frontend implementation in React & Tailwind CSS paired with a secure backend (Laravel, PHP, MySQL, or Firebase). Code is modular, versioned on GitHub, and built for maintainability.',
    },
    deliverables: {
      fr: [
        'Frontend fluide avec animations maîtrisées',
        'Base de données, APIs REST et authentification',
        'Code source propre hébergé sur GitHub',
      ],
      en: [
        'Smooth frontend with purposeful animations',
        'Database schema, REST APIs, and authentication',
        'Clean source code hosted on GitHub',
      ],
    },
    tools: ['React', 'Tailwind', 'Laravel', 'MySQL'],
  },
  {
    number: '04',
    icon: FiCheckCircle,
    title: {
      fr: 'Tests, SEO & Déploiement',
      en: 'Testing, SEO & Launch',
    },
    short: {
      fr: 'Qualité vérifiée, rapidité et mise en ligne',
      en: 'Verified quality, speed, and live launch',
    },
    description: {
      fr: 'Avant la mise en production, chaque fonctionnalité est testée sur différents navigateurs. J\'optimise la vitesse de chargement, les balises SEO et je déploie le site avec un accompagnement après livraison.',
      en: 'Before going live, every feature is tested across browsers and devices. I optimize loading speed and SEO metadata, deploy to production, and provide post-launch support.',
    },
    deliverables: {
      fr: [
        'Tests multi-écrans & audit de performance',
        'Optimisation SEO technique & accessibilité',
        'Mise en production et suivi post-lancement',
      ],
      en: [
        'Cross-device QA & performance audit',
        'Technical SEO & accessibility optimization',
        'Production deployment & post-launch support',
      ],
    },
    tools: ['Lighthouse', 'SEO', 'Vercel / Netlify'],
  },
]

function WorkProcess() {
  const { i18n } = useTranslation()
  const { isDark } = useTheme()
  const lang = i18n.language === 'en' ? 'en' : 'fr'
  const [activeIndex, setActiveIndex] = useState(0)

  const current = steps[activeIndex]
  const ActiveIcon = current.icon

  const handlePrev = () => setActiveIndex((prev) => (prev - 1 + steps.length) % steps.length)
  const handleNext = () => setActiveIndex((prev) => (prev + 1) % steps.length)

  return (
    <section id="processus" className="relative py-14 sm:py-16 overflow-hidden">
      {/* Image de fond section.jpg avec voile adaptatif dark/light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-cover bg-center bg-no-repeat pointer-events-none"
        style={{
          backgroundImage: "url('/section.jpg')",
          filter: isDark
            ? 'saturate(0.75)'
            : 'brightness(1.25) contrast(0.95) saturate(0.7)',
        }}
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none transition-colors duration-400"
        style={{
          background: isDark
            ? 'linear-gradient(180deg, var(--bg) 0%, rgba(0, 0, 0, 0.78) 18%, rgba(0, 0, 0, 0.80) 82%, var(--bg) 100%)'
            : 'linear-gradient(180deg, var(--bg) 0%, rgba(242, 242, 242, 0.56) 20%, rgba(242, 242, 242, 0.58) 80%, var(--bg) 100%)',
        }}
      />

      <div className="relative z-10 max-w-6xl mx-auto px-6">
        {/* En-tête */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-8 sm:mb-10"
        >
          <h2
            className="text-3xl sm:text-4xl md:text-5xl font-bold tracking-tight"
            style={{
              color: 'var(--text)',
              textShadow: isDark ? 'none' : '0 2px 16px rgba(255, 255, 255, 0.85)',
            }}
          >
            {lang === 'fr' ? (
              <>Processus <span style={{ color: 'var(--accent)' }}>de travail</span></>
            ) : (
              <>Work <span style={{ color: 'var(--accent)' }}>process</span></>
            )}
          </h2>
          <p
            className="text-sm sm:text-base mt-3 max-w-lg mx-auto font-medium"
            style={{
              color: 'var(--text-60)',
              textShadow: isDark ? 'none' : '0 1px 12px rgba(255, 255, 255, 0.95)',
            }}
          >
            {lang === 'fr'
              ? "Parcourez chaque phase clé pour voir comment votre projet prend forme, de l'idée initiale jusqu'au lancement."
              : 'Explore each key phase to see how your project takes shape, from initial concept to launch.'}
          </p>
        </motion.div>

        {/* Parcours interactif en 2 colonnes */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-5 lg:gap-6 items-stretch">

          {/* ── Colonne gauche : Liste verticale des 4 étapes ── */}
          <div className="lg:col-span-5 flex flex-col justify-between gap-2.5">
            {steps.map((step, i) => {
              const Icon = step.icon
              const isActive = i === activeIndex
              return (
                <button
                  key={step.number}
                  type="button"
                  onClick={() => setActiveIndex(i)}
                  className="glass-card relative text-left rounded-xl px-4 py-3 flex items-center gap-3.5 transition-all duration-300 cursor-pointer overflow-hidden"
                  style={{
                    borderColor: isActive ? 'var(--surface-border-hover)' : undefined,
                  }}
                >
                  {/* Barre verticale animée pour l'étape active */}
                  {isActive && (
                    <motion.span
                      layoutId="workProcessActiveBar"
                      className="absolute left-0 top-2.5 bottom-2.5 w-1 rounded-r-full"
                      style={{ background: 'var(--accent)' }}
                      transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                    />
                  )}

                  {/* Numéro / Icône */}
                  <div
                    className="w-9 h-9 rounded-lg flex items-center justify-center shrink-0 transition-colors duration-300"
                    style={{
                      background: isActive ? 'var(--accent)' : 'var(--accent-dark)',
                      color: isActive ? '#ffffff' : 'var(--accent)',
                    }}
                  >
                    <Icon className="text-base" />
                  </div>

                  {/* Titre & résumé */}
                  <div className="flex-1 min-w-0">
                    <span
                      className="text-[10px] font-bold tracking-widest uppercase tabular-nums block"
                      style={{ color: 'var(--accent)' }}
                    >
                      {step.number}
                    </span>
                    <h3
                      className="font-semibold text-sm truncate"
                      style={{ color: 'var(--text)' }}
                    >
                      {step.title[lang]}
                    </h3>
                    <p
                      className="text-xs truncate"
                      style={{ color: 'var(--text-60)' }}
                    >
                      {step.short[lang]}
                    </p>
                  </div>

                  {/* Flèche discrète */}
                  <FiChevronRight
                    className="shrink-0 text-sm transition-transform duration-200"
                    style={{
                      color: isActive ? 'var(--accent)' : 'var(--text-40)',
                      transform: isActive ? 'translateX(3px)' : 'none',
                    }}
                  />
                </button>
              )
            })}
          </div>

          {/* ── Colonne droite : Détail interactif de l'étape active ── */}
          <div className="lg:col-span-7 flex">
            <div className="glass-card relative rounded-2xl p-5 sm:p-6 w-full flex flex-col justify-between overflow-hidden">
              {/* Numéro filigrane en arrière-plan */}
              <span
                aria-hidden="true"
                className="pointer-events-none select-none absolute -top-3 right-5 text-[5.5rem] sm:text-[6.5rem] font-black leading-none tabular-nums opacity-15"
                style={{ color: 'var(--accent)' }}
              >
                {current.number}
              </span>

              <AnimatePresence mode="wait">
                <motion.div
                  key={current.number}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  transition={{ duration: 0.24, ease: 'easeOut' }}
                  className="relative z-10 flex flex-col gap-4 flex-1"
                >
                  {/* Badge étape */}
                  <div className="flex items-center gap-3">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center"
                      style={{ background: 'var(--accent-dark)' }}
                    >
                      <ActiveIcon className="text-lg" style={{ color: 'var(--accent)' }} />
                    </div>
                    <span
                      className="text-xs font-bold tracking-[0.18em] uppercase"
                      style={{ color: 'var(--accent)' }}
                    >
                      {lang === 'fr' ? `Étape ${current.number} / 04` : `Step ${current.number} / 04`}
                    </span>
                  </div>

                  {/* Titre & description */}
                  <div className="flex flex-col gap-2">
                    <h3
                      className="text-xl sm:text-2xl font-bold tracking-tight"
                      style={{ color: 'var(--text)' }}
                    >
                      {current.title[lang]}
                    </h3>
                    <p
                      className="text-sm leading-relaxed"
                      style={{ color: 'var(--text-60)' }}
                    >
                      {current.description[lang]}
                    </p>
                  </div>

                  {/* Livrables concrets */}
                  <div className="flex flex-col gap-2 pt-1">
                    <span
                      className="text-[11px] font-semibold uppercase tracking-widest"
                      style={{ color: 'var(--accent)' }}
                    >
                      {lang === 'fr' ? 'Livrables clés' : 'Key deliverables'}
                    </span>
                    <ul className="flex flex-col gap-1.5">
                      {current.deliverables[lang].map((item) => (
                        <li key={item} className="flex items-start gap-2.5">
                          <span
                            className="w-4 h-4 rounded-full flex items-center justify-center shrink-0 mt-0.5"
                            style={{ background: 'var(--accent-dark)' }}
                          >
                            <FiCheck className="text-[10px]" style={{ color: 'var(--accent)' }} />
                          </span>
                          <span className="text-xs sm:text-sm" style={{ color: 'var(--text)' }}>
                            {item}
                          </span>
                        </li>
                      ))}
                    </ul>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Pied de carte : Outils + Contrôles Suivant / Précédent */}
              <div
                className="relative z-10 mt-5 pt-4 border-t flex flex-wrap items-center justify-between gap-3"
                style={{ borderColor: 'var(--surface-border)' }}
              >
                <div className="flex flex-wrap items-center gap-1.5">
                  {current.tools.map((tool) => (
                    <span
                      key={tool}
                      className="text-[11px] font-medium px-2.5 py-0.5 rounded-full border"
                      style={{
                        color: 'var(--accent)',
                        borderColor: 'var(--surface-border)',
                        background: 'var(--accent-dark)',
                      }}
                    >
                      {tool}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label={lang === 'fr' ? 'Étape précédente' : 'Previous step'}
                    className="w-8 h-8 rounded-lg glass-card flex items-center justify-center transition-colors duration-200 cursor-pointer"
                    style={{ color: 'var(--text)' }}
                  >
                    <FiChevronLeft className="text-sm" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label={lang === 'fr' ? 'Étape suivante' : 'Next step'}
                    className="inline-flex items-center gap-1 px-3 h-8 rounded-lg text-xs font-semibold text-white transition-all duration-200 cursor-pointer"
                    style={{ background: 'var(--accent)' }}
                    onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                    onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
                  >
                    <span>{lang === 'fr' ? 'Suivant' : 'Next'}</span>
                    <FiChevronRight className="text-sm" />
                  </button>
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  )
}

export default WorkProcess
