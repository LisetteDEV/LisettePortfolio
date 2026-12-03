import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'
import { HiMail } from 'react-icons/hi'
import { FaWhatsapp } from 'react-icons/fa'

const EMAIL_HREF = 'mailto:obognonlisette@gmail.com'
const WHATSAPP_HREF = 'https://wa.me/2290154306699'

function ProjectCTA() {
  const { i18n } = useTranslation()
  const lang = i18n.language === 'en' ? 'en' : 'fr'

  return (
    <section id="projet-cta" className="relative py-20 overflow-hidden">
      <div className="max-w-4xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, ease: 'easeOut' }}
          className="glass-card relative rounded-3xl px-6 py-12 sm:px-12 sm:py-14 text-center overflow-hidden"
        >
          {/* Lueur subtile en haut de la carte */}
          <div
            aria-hidden="true"
            className="absolute inset-0 pointer-events-none"
            style={{
              background:
                'radial-gradient(ellipse 70% 55% at 50% 0%, rgba(232, 0, 61, 0.09) 0%, transparent 72%)',
            }}
          />

          <div className="relative z-10 flex flex-col items-center gap-5">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full border"
              style={{
                borderColor: 'var(--surface-border)',
                background: 'var(--accent-dark)',
              }}
            >
              <span
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: 'var(--accent)' }}
              />
              <span
                className="text-xs font-semibold tracking-wider uppercase"
                style={{ color: 'var(--accent)' }}
              >
                {lang === 'fr' ? 'Disponible pour vos projets' : 'Available for new projects'}
              </span>
            </div>

            <h2
              className="text-3xl sm:text-4xl font-bold tracking-tight"
              style={{ color: 'var(--text)' }}
            >
              {lang === 'fr' ? (
                <>Prêt à lancer votre <span style={{ color: 'var(--accent)' }}>prochain projet ?</span></>
              ) : (
                <>Ready to launch your <span style={{ color: 'var(--accent)' }}>next project?</span></>
              )}
            </h2>

            <p
              className="text-sm sm:text-base leading-relaxed max-w-xl"
              style={{ color: 'var(--text-60)' }}
            >
              {lang === 'fr'
                ? 'Parlons de vos besoins et voyons comment concevoir ensemble une solution web moderne, rapide et adaptée à vos objectifs.'
                : 'Let us talk about your needs and see how we can build a modern, fast, and tailored web solution together.'}
            </p>

            {/* 2 boutons : Email et WhatsApp */}
            <div className="flex flex-wrap items-center justify-center gap-4 pt-2">
              <a
                href={EMAIL_HREF}
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold text-white transition-all duration-200 shadow-lg"
                style={{
                  background: 'var(--accent)',
                  boxShadow: '0 8px 24px rgba(192, 0, 26, 0.25)',
                }}
                onMouseEnter={e => e.currentTarget.style.background = 'var(--accent-hover)'}
                onMouseLeave={e => e.currentTarget.style.background = 'var(--accent)'}
              >
                <HiMail className="text-lg" />
                <span>{lang === 'fr' ? 'Envoyer un email' : 'Send an email'}</span>
              </a>

              <a
                href={WHATSAPP_HREF}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2.5 px-6 py-3 rounded-xl text-sm font-semibold glass-card transition-all duration-200"
                style={{ color: 'var(--text)' }}
                onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
                onMouseLeave={e => e.currentTarget.style.color = 'var(--text)'}
              >
                <FaWhatsapp className="text-lg" style={{ color: '#25D366' }} />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default ProjectCTA
