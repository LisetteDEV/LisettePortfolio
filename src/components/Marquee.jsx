import { motion } from 'framer-motion'

const items = [
  'React', 'Tailwind CSS', 'Laravel', 'PHP',
  'MySQL', 'Firebase', 'GitHub', 'Fullstack',
  'SEO', 'PostgreSQL', 'REST API', 'Responsive',
]

const doubled = [...items, ...items]

function MarqueeItem({ text }) {
  return (
    <div className="flex items-center gap-6 mx-4 group cursor-default">
      <span
        className="font-medium text-xs tracking-[0.2em] uppercase transition-colors duration-300 whitespace-nowrap"
        style={{ color: 'var(--text-60)' }}
        onMouseEnter={e => e.currentTarget.style.color = 'var(--accent)'}
        onMouseLeave={e => e.currentTarget.style.color = 'var(--text-60)'}
      >
        {text}
      </span>
      <span
        className="w-1 h-1 rounded-full transition-colors duration-300"
        style={{ background: 'var(--surface-border-hover)' }}
      />
    </div>
  )
}

function Marquee() {
  return (
    <div
      className="relative py-4 overflow-hidden border-y"
      style={{
        borderColor: 'var(--surface-border)',
        background: 'var(--surface)',
        backdropFilter: 'blur(12px)',
        WebkitBackdropFilter: 'blur(12px)',
      }}
    >
      {/* Fade gauche */}
      <div
        className="absolute left-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(90deg, var(--marquee-fade), transparent)' }}
      />
      {/* Fade droite */}
      <div
        className="absolute right-0 top-0 bottom-0 w-32 z-10 pointer-events-none"
        style={{ background: 'linear-gradient(-90deg, var(--marquee-fade), transparent)' }}
      />

      <motion.div
        animate={{ x: ['0%', '-50%'] }}
        transition={{ duration: 30, repeat: Infinity, ease: 'linear' }}
        className="flex items-center w-max"
      >
        {doubled.map((item, i) => (
          <MarqueeItem key={i} text={item} />
        ))}
      </motion.div>
    </div>
  )
}

export default Marquee
