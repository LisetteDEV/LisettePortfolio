import { useTranslation } from 'react-i18next'
import { FiCode, FiLayout, FiTrendingUp, FiLayers } from 'react-icons/fi'

const ORBIT_NODES = [
  { label: 'Clean code', icon: FiCode,       posClass: 'top-0 left-1/2 -translate-x-1/2 -translate-y-1/2' },
  { label: 'Design pro', icon: FiLayout,     posClass: 'top-1/2 right-0 translate-x-1/2 -translate-y-1/2' },
  { label: 'SEO',        icon: FiTrendingUp, posClass: 'bottom-0 left-1/2 -translate-x-1/2 translate-y-1/2' },
  { label: 'Fullstack',  icon: FiLayers,     posClass: 'top-1/2 left-0 -translate-x-1/2 -translate-y-1/2' },
]

/**
 * HeroOrbit — Cercle orbital fixe mettant en avant les atouts clés
 * (Clean code, Design pro, SEO, Fullstack) autour des chiffres clés.
 */
function HeroOrbit() {
  const { t } = useTranslation()

  return (
    <div className="relative flex items-center justify-center w-[228px] h-[228px] sm:w-[244px] sm:h-[244px] my-4 select-none">
      {/* Orbite externe pointillée fixe */}
      <div
        className="relative w-full h-full rounded-full"
        style={{
          border: '1.5px dashed var(--surface-border-hover)',
        }}
      >
        {ORBIT_NODES.map((node) => {
          const Icon = node.icon
          return (
            <div
              key={node.label}
              className={`absolute ${node.posClass} flex flex-col items-center gap-1`}
            >
              <div
                className="w-10 h-10 sm:w-11 sm:h-11 rounded-full glass-card flex items-center justify-center shadow-md transition-transform duration-200 hover:scale-110"
                style={{
                  color: 'var(--text)',
                  boxShadow: '0 4px 14px rgba(0,0,0,0.1)',
                }}
              >
                <Icon className="text-base sm:text-lg" style={{ color: 'var(--accent)' }} />
              </div>
              <span
                className="text-[9px] font-bold tracking-[0.14em] uppercase whitespace-nowrap px-2 py-0.5 rounded-full border"
                style={{
                  color: 'var(--accent)',
                  background: 'var(--bg)',
                  borderColor: 'var(--surface-border)',
                }}
              >
                {node.label}
              </span>
            </div>
          )
        })}
      </div>

      {/* Anneau interne pointillé fixe autour de la sphère centrale */}
      <div
        aria-hidden="true"
        className="absolute w-[114px] h-[114px] sm:w-[122px] sm:h-[122px] rounded-full pointer-events-none"
        style={{
          border: '1px dashed rgba(232, 0, 61, 0.35)',
        }}
      />

      {/* Sphère centrale fixe : Chiffres clés */}
      <div
        className="absolute w-[92px] h-[92px] sm:w-[98px] sm:h-[98px] rounded-full flex flex-col items-center justify-center text-center px-2"
        style={{
          background:
            'radial-gradient(circle at 32% 28%, rgba(228, 35, 65, 0.96) 0%, var(--accent) 55%, #6e0012 100%)',
          boxShadow:
            '0 0 28px rgba(232, 0, 61, 0.34), inset 0 2px 10px rgba(255, 255, 255, 0.22)',
        }}
      >
        <span className="text-xl sm:text-2xl font-extrabold leading-none text-white">
          2+
        </span>
        <span className="text-[8.5px] font-bold tracking-[0.14em] uppercase text-white/90 mt-1">
          {t('hero.exp_label')}
        </span>
        <span className="mt-1 px-2 py-0.5 rounded-full text-[8px] font-semibold tracking-wider uppercase bg-black/25 text-white/95">
          {t('hero.projects_label')}
        </span>
      </div>
    </div>
  )
}

export default HeroOrbit
