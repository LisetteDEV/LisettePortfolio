import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import { FiArrowUpRight } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'
import ContourLights from './ContourLights'
import HeroOrbit from './HeroOrbit'

const socials = [
  { icon: FaGithub,   href: 'https://github.com/LisetteDEV',                        label: 'GitHub'   },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/lisette-obognon-04a468332', label: 'LinkedIn' },
  { icon: FaFacebook, href: 'https://www.facebook.com/gwladys.akpo.18',              label: 'Facebook' },
  { icon: FaWhatsapp, href: 'https://wa.me/2290154306699',                           label: 'WhatsApp' },
]

const fadeUp = (delay = 0) => ({
  initial:    { opacity: 0, y: 24 },
  animate:    { opacity: 1, y: 0  },
  transition: { duration: 0.6, delay, ease: [0.22, 1, 0.36, 1] },
})

function Hero() {
  const { t } = useTranslation()
  const { isDark } = useTheme()

  return (
    <section
      id="accueil"
      className="relative min-h-[calc(100vh-54px)] flex flex-col justify-end overflow-hidden pt-24 lg:pt-12"
    >
      {/* Grille architecturale subtile avec fondu périphérique */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(rgba(192,0,26,0.045) 1px, transparent 1px), linear-gradient(90deg, rgba(192,0,26,0.045) 1px, transparent 1px)',
          backgroundSize: '60px 60px',
          maskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, black 25%, transparent 100%)',
          WebkitMaskImage: 'radial-gradient(ellipse 80% 75% at 50% 45%, black 25%, transparent 100%)',
        }}
      />

      {/* Halo studio doux derrière le portrait */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
        style={{
          background: isDark
            ? 'radial-gradient(ellipse 46% 65% at 50% 58%, rgba(255,255,255,0.085) 0%, rgba(192,0,26,0.05) 42%, transparent 74%)'
            : 'radial-gradient(ellipse 46% 65% at 50% 58%, rgba(0,0,0,0.055) 0%, rgba(192,0,26,0.035) 42%, transparent 74%)',
        }}
      />

      {/* Contenu principal en 3 colonnes resserrées autour du portrait */}
      <div className="relative z-10 max-w-6xl mx-auto px-6 w-full flex-1 grid grid-cols-1 lg:grid-cols-12 gap-6 lg:gap-0 items-center">

        {/* ── Colonne gauche : Accroche + CTA (rapprochée du portrait) ── */}
        <div className="relative z-20 lg:col-span-4 lg:self-center flex flex-col items-start text-left gap-4 lg:pr-4 lg:pb-8">
          <div className="flex flex-col items-start gap-4 w-full max-w-sm lg:ml-auto">
            <motion.div {...fadeUp(0.05)} className="flex items-center gap-2">
              <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
              <span
                className="text-xs font-semibold tracking-[0.2em] uppercase"
                style={{ color: 'var(--accent)' }}
              >
                {t('hero.greeting')}
              </span>
            </motion.div>

            <motion.h1
              {...fadeUp(0.12)}
              className="text-4xl sm:text-5xl xl:text-[3.25rem] font-extrabold leading-[1.06] tracking-tight"
              style={{ color: 'var(--text)' }}
            >
              Lisette{' '}
              <span className="block" style={{ color: 'var(--accent)' }}>
                OBOGNON
              </span>
            </motion.h1>

            <motion.h2
              {...fadeUp(0.18)}
              className="text-base sm:text-lg font-medium"
              style={{ color: 'var(--text)' }}
            >
              {t('hero.title')}
            </motion.h2>

            <motion.p
              {...fadeUp(0.24)}
              className="text-sm leading-relaxed"
              style={{ color: 'var(--text-60)' }}
            >
              {t('hero.description')}
            </motion.p>

            <motion.div {...fadeUp(0.3)} className="flex flex-wrap items-center gap-3 pt-1">
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold text-white transition-all duration-200 shadow-lg"
                style={{
                  background: 'var(--accent)',
                  boxShadow: '0 8px 24px rgba(192,0,26,0.25)',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
              >
                {t('hero.cta_primary')}
                <FiArrowUpRight className="text-base" />
              </Link>

              <Link
                to="/projets"
                className="inline-flex items-center gap-2 px-5 py-2.5 rounded-lg text-sm font-semibold glass-card transition-all duration-200"
                style={{ color: 'var(--text)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}
              >
                {t('hero.cta_secondary')}
              </Link>
            </motion.div>
          </div>
        </div>

        {/* ── Colonne centrale : Portrait hero.png grand format ancré en bas ── */}
        <motion.div
          initial={{ opacity: 0, y: 36 }}
          animate={{ opacity: 1, y: 0  }}
          transition={{ duration: 0.75, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
          className="lg:col-span-4 relative z-10 flex justify-center items-end self-end overflow-visible"
        >
          <div className="relative flex justify-center items-end overflow-visible">
            <ContourLights imageSrc="/hero.png" isDark={isDark} />

            <img
              src="/hero.png"
              alt="Lisette Obognon — Développeuse web fullstack"
              className="relative z-10 h-[58vh] sm:h-[66vh] lg:h-[88vh] max-h-[840px] w-auto max-w-none object-contain object-bottom select-none pointer-events-none block"
              style={{
                filter: isDark
                  ? 'drop-shadow(0 18px 42px rgba(0, 0, 0, 0.72))'
                  : 'drop-shadow(0 18px 34px rgba(0, 0, 0, 0.14))',
              }}
              fetchPriority="high"
            />

            {/* Fondu doux à la base du buste vers la bande circulante */}
            <div
              aria-hidden="true"
              className="absolute bottom-0 left-[-15%] right-[-15%] h-16 z-20 pointer-events-none"
              style={{
                background: 'linear-gradient(to top, var(--bg) 0%, transparent 100%)',
              }}
            />

            {/* Indicateur de scroll centré en bas du portrait */}
            <a
              href="#services"
              aria-label="Défiler vers le bas"
              className="hidden sm:flex absolute bottom-5 left-1/2 -translate-x-1/2 z-30 w-6 h-10 rounded-full border-2 justify-center pt-1.5 transition-colors duration-200"
              style={{
                borderColor: 'var(--surface-border-hover)',
                background: 'var(--nav-bg)',
                backdropFilter: 'blur(8px)',
              }}
            >
              <motion.span
                animate={{ y: [0, 12, 0], opacity: [1, 0.35, 1] }}
                transition={{ duration: 1.8, repeat: Infinity, ease: 'easeInOut' }}
                className="w-1.5 h-2 rounded-full block"
                style={{ background: 'var(--accent)' }}
              />
            </a>
          </div>
        </motion.div>

        {/* ── Colonne droite : Cercle fixe & Réseaux sociaux alignés sur le même axe ── */}
        <div className="relative z-20 lg:col-span-4 lg:self-stretch flex flex-col justify-center items-center lg:items-start pb-8 lg:pb-10 lg:pl-4 lg:pt-12">
          <div className="flex flex-col items-center justify-between gap-8 w-full max-w-[300px] lg:mr-auto lg:h-full">
            {/* Cercle fixe : Atouts & Chiffres clés */}
            <motion.div {...fadeUp(0.2)} className="lg:my-auto">
              <HeroOrbit />
            </motion.div>

            {/* Réseaux sociaux alignés sous le cercle */}
            <motion.div
              {...fadeUp(0.32)}
              className="flex items-center justify-center gap-3.5"
            >
              {socials.map(s => {
                const Icon = s.icon
                return (
                  <motion.a
                    key={s.label}
                    href={s.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={s.label}
                    whileHover={{ y: -3, scale: 1.08 }}
                    whileTap={{ scale: 0.94 }}
                    className="w-11 h-11 sm:w-12 sm:h-12 rounded-full glass-card flex items-center justify-center transition-colors duration-200"
                    style={{ color: 'var(--text)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}
                  >
                    <Icon className="text-lg sm:text-xl" />
                  </motion.a>
                )
              })}
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  )
}

export default Hero
