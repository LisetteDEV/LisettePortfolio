import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { useLocation, useNavigate } from 'react-router-dom'
import { FaSun, FaMoon } from 'react-icons/fa'
import { useTheme } from '../context/ThemeContext'

const NAV_LINKS = [
  { key: 'accueil',     to: '/',            sectionId: 'accueil'  },
  { key: 'apropos',     to: '/a-propos',    sectionId: null       },
  { key: 'competences', to: '/competences', sectionId: null       },
  { key: 'services',    to: '/#services',   sectionId: 'services' },
  { key: 'projets',     to: '/projets',     sectionId: null       },
  { key: 'faq',         to: '/#faq',        sectionId: 'faq'      },
  { key: 'contact',     to: '/contact',     sectionId: null       },
]

const LANGUAGES = [
  { code: 'fr', label: 'FR', flag: 'https://flagcdn.com/w20/fr.png' },
  { code: 'en', label: 'EN', flag: 'https://flagcdn.com/w20/gb.png' },
]

function Navbar() {
  const { t, i18n } = useTranslation()
  const { isDark, toggleTheme } = useTheme()
  const location = useLocation()
  const navigate = useNavigate()
  const [scrolled, setScrolled]           = useState(false)
  const [menuOpen, setMenuOpen]           = useState(false)
  const [activeSection, setActiveSection] = useState('accueil')

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 40)
      if (location.pathname !== '/') return
      const sections = ['accueil', 'services', 'faq']
        .map(id => document.getElementById(id))
        .filter(Boolean)
      const current = sections.findLast(s => s.getBoundingClientRect().top <= 140)
      if (current) setActiveSection(current.id)
    }

    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [location.pathname])

  const isLinkActive = (link) => {
    if (link.to === '/a-propos' || link.to === '/competences' || link.to === '/projets' || link.to === '/contact') {
      return location.pathname === link.to
    }
    if (location.pathname !== '/') return false
    return activeSection === link.sectionId
  }

  const handleNavClick = (e, link) => {
    e.preventDefault()
    setMenuOpen(false)

    if (link.to === '/') {
      if (location.pathname === '/') {
        window.scrollTo({ top: 0, behavior: 'smooth' })
        setActiveSection('accueil')
      } else {
        navigate('/')
      }
      return
    }

    if (link.to.startsWith('/#')) {
      const id = link.sectionId
      if (location.pathname === '/') {
        setTimeout(() => {
          const el = document.getElementById(id)
          if (el) {
            el.scrollIntoView({ behavior: 'smooth', block: 'start' })
            setActiveSection(id)
          }
        }, menuOpen ? 220 : 0)
      } else {
        navigate(link.to)
      }
      return
    }

    navigate(link.to)
  }

  const toggleLang  = () => i18n.changeLanguage(i18n.language === 'fr' ? 'en' : 'fr')
  const currentLang = LANGUAGES.find(l => l.code === i18n.language) || LANGUAGES[0]
  const otherLang   = LANGUAGES.find(l => l.code !== i18n.language)

  return (
    <motion.nav
      initial={{ y: -60, opacity: 0 }}
      animate={{ y: 0,   opacity: 1 }}
      transition={{ duration: 0.5, ease: 'easeOut' }}
      className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${scrolled ? 'glass-nav border-b' : 'bg-transparent'}`}
    >
      <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between gap-4">

        {/* Logo */}
        <a
          href="/"
          onClick={e => handleNavClick(e, NAV_LINKS[0])}
          className="flex items-center gap-2.5 shrink-0 group"
        >
          <span
            className="w-9 h-9 rounded-xl glass-card flex items-center justify-center font-extrabold text-sm tracking-tight transition-transform duration-200 group-hover:scale-105"
            style={{ color: 'var(--text)' }}
          >
            L<span style={{ color: 'var(--accent)' }}>O</span>
          </span>
          <span className="hidden sm:inline font-bold text-base tracking-tight" style={{ color: 'var(--text)' }}>
            Lisette <span style={{ color: 'var(--accent)' }}>OBOGNON</span>
          </span>
        </a>

        {/* Desktop nav — pillule centrale */}
        <ul
          className="hidden lg:flex items-center gap-1 px-2 py-1.5 rounded-full glass-card"
          aria-label="Navigation principale"
        >
          {NAV_LINKS.map(link => {
            const active = isLinkActive(link)
            return (
              <li key={link.key}>
                <a
                  href={link.to}
                  onClick={e => handleNavClick(e, link)}
                  className="relative px-3.5 py-1.5 rounded-full text-xs xl:text-sm font-medium block transition-colors duration-200 whitespace-nowrap"
                  style={{
                    color: active ? 'var(--accent)' : 'var(--text-60)',
                    background: active ? 'var(--accent-dark)' : 'transparent',
                  }}
                >
                  {t(`nav.${link.key}`)}
                </a>
              </li>
            )
          })}
        </ul>

        {/* Controls (desktop + mobile) */}
        <div className="flex items-center gap-2.5 shrink-0">
          {/* Toggle dark/light */}
          <motion.button
            id="theme-toggle"
            onClick={toggleTheme}
            aria-label={isDark ? 'Passer en mode clair' : 'Passer en mode sombre'}
            whileHover={{ scale: 1.06 }}
            whileTap={{ scale: 0.94 }}
            className="flex items-center justify-center w-9 h-9 rounded-xl glass-card transition-all duration-200 cursor-pointer"
            style={{ color: 'var(--accent)' }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={isDark ? 'moon' : 'sun'}
                initial={{ opacity: 0, rotate: -30, scale: 0.7 }}
                animate={{ opacity: 1, rotate: 0,   scale: 1   }}
                exit={{    opacity: 0, rotate:  30, scale: 0.7 }}
                transition={{ duration: 0.2 }}
              >
                {isDark ? <FaMoon className="text-sm" /> : <FaSun className="text-sm" />}
              </motion.span>
            </AnimatePresence>
          </motion.button>

          {/* Langue */}
          <button
            onClick={toggleLang}
            aria-label={`Passer en ${otherLang?.label}`}
            className="flex items-center gap-2 text-xs sm:text-sm h-9 px-3 rounded-xl glass-card transition-all duration-200 cursor-pointer"
            style={{ color: 'var(--text)' }}
          >
            <AnimatePresence mode="wait">
              <motion.span
                key={currentLang.code}
                initial={{ opacity: 0, y: -6 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: 6 }}
                transition={{ duration: 0.2 }}
                className="flex items-center gap-2"
              >
                <img src={currentLang.flag} alt={currentLang.label} className="w-4 h-3 object-cover rounded-sm" />
                <span className="font-medium">{currentLang.label}</span>
              </motion.span>
            </AnimatePresence>
            <span style={{ color: 'var(--text-40)', fontSize: '0.65rem' }}>▾</span>
          </button>

          {/* Burger (tablette & mobile) */}
          <button
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label="Menu"
            className="lg:hidden flex flex-col items-center justify-center gap-1.5 w-9 h-9 rounded-xl glass-card cursor-pointer"
          >
            {[0, 1, 2].map(i => (
              <span
                key={i}
                className="block w-4.5 h-0.5 transition-all duration-300 origin-center"
                style={{
                  background: 'var(--text)',
                  transform: i === 0 && menuOpen ? 'rotate(45deg) translateY(6px)' :
                             i === 1 && menuOpen ? 'scaleX(0)' :
                             i === 2 && menuOpen ? 'rotate(-45deg) translateY(-6px)' : 'none',
                  opacity: i === 1 && menuOpen ? 0 : 1,
                }}
              />
            ))}
          </button>
        </div>
      </div>

      {/* Menu mobile / tablette */}
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{    opacity: 0, height: 0 }}
            transition={{ duration: 0.25 }}
            className="lg:hidden overflow-hidden border-t"
            style={{ background: 'var(--mobile-menu-bg)', borderColor: 'var(--surface-border)' }}
          >
            <div className="px-6 py-4 flex flex-col gap-3">
              {NAV_LINKS.map(link => {
                const active = isLinkActive(link)
                return (
                  <a
                    key={link.key}
                    href={link.to}
                    onClick={e => handleNavClick(e, link)}
                    className="text-sm font-medium py-1 transition-colors duration-200"
                    style={{ color: active ? 'var(--accent)' : 'var(--text-60)' }}
                  >
                    {t(`nav.${link.key}`)}
                  </a>
                )
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  )
}

export default Navbar
