import { motion } from 'framer-motion'
import { Link } from 'react-router-dom'
import { FaGithub, FaLinkedin, FaFacebook, FaWhatsapp } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

const socials = [
  { icon: FaGithub,   href: 'https://github.com/LisetteDEV',                                   label: 'GitHub'   },
  { icon: FaLinkedin, href: 'https://www.linkedin.com/in/lisette-obognon-04a468332',            label: 'LinkedIn' },
  { icon: FaFacebook, href: 'https://www.facebook.com/gwladys.akpo.18',                         label: 'Facebook' },
  { icon: FaWhatsapp, href: 'https://wa.me/2290154306699',                                      label: 'WhatsApp' },
]

const NAV_LINKS = [
  { key: 'accueil',     to: '/'            },
  { key: 'apropos',     to: '/a-propos'    },
  { key: 'competences', to: '/competences' },
  { key: 'services',    to: '/#services'   },
  { key: 'projets',     to: '/projets'     },
  { key: 'faq',         to: '/#faq'        },
  { key: 'contact',     to: '/contact'     },
]

function Footer() {
  const { t, i18n } = useTranslation()
  const lang = i18n.language

  return (
    <motion.footer
      initial={{ opacity: 0, y: 40 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, ease: 'easeOut' }}
      className="relative pt-16 pb-8 overflow-hidden border-t"
      style={{ borderColor: 'var(--surface-border)' }}
    >
      {/* Lueur de fond */}
      <div
        className="absolute left-1/2 top-0 -translate-x-1/2 w-[600px] h-[200px] pointer-events-none rounded-full"
        style={{ background: 'radial-gradient(ellipse, rgba(192,0,26,0.06) 0%, transparent 70%)' }}
      />

      <div className="max-w-6xl mx-auto px-6">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12 mb-12">

          {/* Branding */}
          <div className="flex flex-col gap-4">
            <Link to="/" className="font-bold text-xl tracking-tight" style={{ color: 'var(--text)' }}>
              Lisette <span style={{ color: 'var(--accent)' }}>OBOGNON</span>
            </Link>
            <p className="text-sm leading-relaxed max-w-xs" style={{ color: 'var(--text-40)' }}>
              {lang === 'fr'
                ? 'Développeuse web fullstack passionnée, basée à Parakou, Bénin.'
                : 'Passionate fullstack web developer based in Parakou, Benin.'}
            </p>
            <div className="flex items-center gap-3 mt-2">
              {socials.map(s => {
                const Icon = s.icon
                return (
                  <motion.a
                    key={s.label}
                    href={s.href} target="_blank" rel="noopener noreferrer" aria-label={s.label}
                    whileHover={{ y: -3 }}
                    className="w-9 h-9 rounded-lg glass-card flex items-center justify-center transition-colors duration-200"
                    style={{ color: 'var(--text-60)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-60)'}
                  >
                    <Icon className="text-sm" />
                  </motion.a>
                )
              })}
            </div>
          </div>

          {/* Navigation */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider" style={{ color: 'var(--text)' }}>
              {lang === 'fr' ? 'Navigation' : 'Navigation'}
            </h4>
            <ul className="flex flex-col gap-2">
              {NAV_LINKS.map(link => (
                <li key={link.key}>
                  <Link
                    to={link.to}
                    className="text-sm transition-colors duration-200"
                    style={{ color: 'var(--text-40)' }}
                    onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                    onMouseLeave={e => e.currentTarget.style.color = 'var(--text-40)'}
                  >
                    {t(`nav.${link.key}`)}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact rapide */}
          <div className="flex flex-col gap-4">
            <h4 className="font-semibold text-sm uppercase tracking-wider" style={{ color: 'var(--text)' }}>
              {lang === 'fr' ? 'Contact rapide' : 'Quick contact'}
            </h4>
            <div className="flex flex-col gap-3">
              <p className="text-sm" style={{ color: 'var(--text-40)' }}>
                {lang === 'fr' ? 'Un projet ? Une question ?' : 'A project? A question?'}
              </p>
              <Link
                to="/contact"
                className="inline-flex items-center gap-2 text-white text-sm px-5 py-2.5 rounded-lg transition-all duration-200 font-medium w-fit"
                style={{ background: 'var(--accent)' }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
              >
                {lang === 'fr' ? 'Me contacter' : 'Contact me'}
              </Link>
              <div className="flex items-center gap-2 mt-2">
                <span className="w-2 h-2 rounded-full animate-pulse" style={{ background: 'var(--accent)' }} />
                <span className="text-xs" style={{ color: 'var(--text-40)' }}>
                  {lang === 'fr' ? 'Disponible à tout moment' : 'Available anytime'}
                </span>
              </div>
            </div>
          </div>
        </div>

        {/* Bottom bar */}
        <div
          className="border-t pt-8 flex flex-col md:flex-row items-center justify-between gap-4"
          style={{ borderColor: 'var(--surface-border)' }}
        >
          <p className="text-xs" style={{ color: 'var(--text-25)' }}>
            © {new Date().getFullYear()} Lisette Obognon.{' '}
            {lang === 'fr' ? 'Tous droits réservés.' : 'All rights reserved.'}
          </p>
          <p className="text-xs" style={{ color: 'var(--text-25)' }}>
            {lang === 'fr' ? 'Conçu & développé par Lisette Obognon' : 'Designed & built by Lisette Obognon'}
          </p>
        </div>
      </div>
    </motion.footer>
  )
}

export default Footer
