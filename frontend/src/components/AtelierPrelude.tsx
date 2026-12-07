import { useState } from 'react'
import { motion } from 'motion/react'
import { ArrowRight } from 'lucide-react'
import {
  CartaPdfIcon,
  ChocolateBarIcon,
  MaisonSealIcon,
  StoneMillIcon,
  WineGlassIcon,
} from './AtelierIcons'

export type PreludeDestination = 'carta' | 'quienes-somos' | 'oficio' | 'maridajes'

interface AtelierPreludeProps {
  onEnter: (destination: PreludeDestination) => void
  onDownloadPdf: () => void | Promise<void>
  downloadingPdf?: boolean
}

// Curva sedosa de desaceleración larga para transiciones lentas y fluidas
const EASE_VELVET: [number, number, number, number] = [0.16, 1, 0.3, 1]

const EDITORIAL_SECTIONS: Array<{
  id: Exclude<PreludeDestination, 'carta'>
  index: string
  title: string
  icon: typeof MaisonSealIcon
}> = [
  {
    id: 'quienes-somos',
    index: '01',
    title: 'Quiénes Somos',
    icon: MaisonSealIcon,
  },
  {
    id: 'oficio',
    index: '02',
    title: 'El Oficio',
    icon: StoneMillIcon,
  },
  {
    id: 'maridajes',
    index: '03',
    title: 'Maridajes',
    icon: WineGlassIcon,
  },
]

const AMBIENT_MOTES = [
  { left: '18%', top: '26%', size: 2.5, duration: 11, delay: 0.4 },
  { left: '34%', top: '62%', size: 2, duration: 13.5, delay: 1.8 },
  { left: '54%', top: '20%', size: 2, duration: 12.2, delay: 0.9 },
  { left: '72%', top: '58%', size: 2.5, duration: 10.8, delay: 2.1 },
  { left: '84%', top: '30%', size: 2, duration: 14, delay: 1.2 },
]

function AnimatedMinimalLogo() {
  return (
    <div className="relative mx-auto flex h-28 w-28 items-center justify-center sm:h-32 sm:w-32">
      {/* Resplandor cálido de respiración lenta */}
      <div
        aria-hidden="true"
        className="animate-ambient-glow pointer-events-none absolute inset-1 rounded-full bg-[#C89A56]/25 blur-2xl"
      />

      <svg
        viewBox="0 0 120 120"
        fill="none"
        aria-hidden="true"
        className="relative z-10 h-full w-full"
      >
        {/* Halo expansivo sutil de cacao */}
        <motion.circle
          cx="60"
          cy="60"
          r="46"
          stroke="#E4BE80"
          strokeWidth="0.6"
          initial={{ scale: 0.86, opacity: 0 }}
          animate={{ scale: [0.88, 1.18], opacity: [0.36, 0] }}
          transition={{ duration: 5.4, repeat: Infinity, delay: 1.4, ease: 'easeOut' }}
          style={{ transformOrigin: '60px 60px' }}
        />

        {/* Anillo arquitectónico fino */}
        <motion.circle
          cx="60"
          cy="60"
          r="50"
          stroke="url(#minimalGold)"
          strokeWidth="0.75"
          strokeOpacity="0.48"
          initial={{ pathLength: 0, opacity: 0, rotate: -40 }}
          animate={{ pathLength: 1, opacity: 1, rotate: 0 }}
          transition={{ duration: 2.3, ease: EASE_VELVET }}
          style={{ transformOrigin: '60px 60px' }}
        />

        {/* Contorno único minimalista de mazorca de cacao */}
        <motion.path
          d="M60 24C46.5 37.5 39 51.5 39 67C39 81.5 48.2 93.2 60 96.5C71.8 93.2 81 81.5 81 67C81 51.5 73.5 37.5 60 24Z"
          stroke="url(#minimalGold)"
          strokeWidth="1.4"
          strokeLinejoin="round"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 1 }}
          transition={{ duration: 2.1, delay: 0.35, ease: EASE_VELVET }}
        />

        {/* Eje vertical fino único */}
        <motion.path
          d="M60 28V93"
          stroke="#E4BE80"
          strokeWidth="0.85"
          strokeLinecap="round"
          strokeOpacity="0.85"
          initial={{ pathLength: 0, opacity: 0 }}
          animate={{ pathLength: 1, opacity: 0.85 }}
          transition={{ duration: 1.5, delay: 1.15, ease: EASE_VELVET }}
        />

        <defs>
          <linearGradient id="minimalGold" x1="30" y1="20" x2="90" y2="100" gradientUnits="userSpaceOnUse">
            <stop stopColor="#F5E1B8" />
            <stop offset="0.55" stopColor="#C89A56" />
            <stop offset="1" stopColor="#8C622B" />
          </linearGradient>
        </defs>
      </svg>
    </div>
  )
}

export function AtelierPrelude({
  onEnter,
  onDownloadPdf,
  downloadingPdf = false,
}: AtelierPreludeProps) {
  const [hoveredSection, setHoveredSection] = useState<string | null>(null)

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1, transition: { duration: 1.1, ease: EASE_VELVET } }}
      exit={{ opacity: 0, y: -20, transition: { duration: 0.85, ease: EASE_VELVET } }}
      className="relative flex min-h-screen flex-col justify-between overflow-hidden bg-[#080402] text-[#FAF6F0]"
    >
      {/* Telón atmosférico inicial con apertura muy lenta y sedosa */}
      <motion.div
        aria-hidden="true"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ duration: 2.2, ease: EASE_VELVET }}
        className="pointer-events-none absolute inset-0 z-30 bg-[#050201]"
      />

      {/* Capas visuales de cacao fundido, brillo diagonal y partículas doradas */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        {/* Aura radial cálida expansiva */}
        <motion.div
          initial={{ opacity: 0, scale: 0.55 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 3.1, ease: EASE_VELVET }}
          className="absolute inset-0 bg-[radial-gradient(ellipse_72%_52%_at_50%_40%,rgba(200,154,86,0.14),transparent_72%)]"
        />

        {/* Haz suave de luz dorada en movimiento continuo */}
        <motion.div
          animate={{ x: ['-20%', '18%', '-20%'], opacity: [0.06, 0.14, 0.06] }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-1/3 left-1/4 h-[140%] w-96 -rotate-12 bg-gradient-to-r from-transparent via-[#E4BE80]/20 to-transparent blur-3xl"
        />

        {/* Siluetas fotográficas suaves en los márgenes para textura visual */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 0.13, y: 0 }}
          transition={{ duration: 2.8, delay: 0.8, ease: EASE_VELVET }}
          className="absolute -left-28 bottom-14 hidden w-80 overflow-hidden border border-[#C89A56]/20 blur-[1px] lg:block -rotate-6"
        >
          <img src="/tabletas/tab-01.jpg" alt="" className="aspect-[16/9] w-full object-cover" />
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 28 }}
          animate={{ opacity: 0.13, y: 0 }}
          transition={{ duration: 2.8, delay: 1.0, ease: EASE_VELVET }}
          className="absolute -right-28 bottom-18 hidden w-80 overflow-hidden border border-[#C89A56]/20 blur-[1px] lg:block rotate-6"
        >
          <img src="/tabletas/tab-03.jpg" alt="" className="aspect-[16/9] w-full object-cover" />
        </motion.div>

        {/* Olas fluidas de chocolate negro y ganache con ascenso lento */}
        <motion.div
          initial={{ opacity: 0, y: 42 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 2.6, delay: 0.35, ease: EASE_VELVET }}
          className="absolute inset-x-0 bottom-0 h-56 sm:h-68"
        >
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 1440 360"
            fill="none"
            preserveAspectRatio="none"
            animate={{ x: [0, -32, 0] }}
            transition={{ duration: 28, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-10 bottom-0 h-full w-[110%]"
          >
            <path
              d="M0 190C240 120 480 250 760 175C1040 100 1240 220 1440 150V360H0V190Z"
              fill="url(#velvetCacaoOne)"
            />
            <path
              d="M0 190C240 120 480 250 760 175C1040 100 1240 220 1440 150"
              stroke="#E4BE80"
              strokeOpacity="0.22"
              strokeWidth="1"
            />
            <defs>
              <linearGradient id="velvetCacaoOne" x1="720" y1="120" x2="720" y2="360" gradientUnits="userSpaceOnUse">
                <stop stopColor="#3B2012" stopOpacity="0.5" />
                <stop offset="1" stopColor="#080402" stopOpacity="0.92" />
              </linearGradient>
            </defs>
          </motion.svg>

          <motion.svg
            aria-hidden="true"
            viewBox="0 0 1440 360"
            fill="none"
            preserveAspectRatio="none"
            animate={{ x: [-24, 16, -24] }}
            transition={{ duration: 36, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -left-10 bottom-0 h-full w-[110%]"
          >
            <path
              d="M0 245C290 185 530 295 830 225C1100 165 1280 255 1440 210V360H0V245Z"
              fill="url(#velvetCacaoTwo)"
            />
            <defs>
              <linearGradient id="velvetCacaoTwo" x1="720" y1="185" x2="720" y2="360" gradientUnits="userSpaceOnUse">
                <stop stopColor="#201009" stopOpacity="0.82" />
                <stop offset="1" stopColor="#060301" />
              </linearGradient>
            </defs>
          </motion.svg>
        </motion.div>

        {AMBIENT_MOTES.map((mote, idx) => (
          <motion.span
            key={idx}
            style={{
              left: mote.left,
              top: mote.top,
              width: mote.size,
              height: mote.size,
            }}
            animate={{ y: [10, -24, 10], opacity: [0.1, 0.55, 0.1] }}
            transition={{
              duration: mote.duration,
              delay: mote.delay,
              repeat: Infinity,
              ease: 'easeInOut',
            }}
            className="absolute rounded-full bg-[#E4BE80]"
          />
        ))}
      </div>

      {/* Cabecera minimalista superior */}
      <motion.header
        initial={{ opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1.5, delay: 0.7, ease: EASE_VELVET }}
        className="relative z-10 mx-auto flex w-full max-w-5xl items-center justify-center px-6 pt-7"
      >
        <span className="font-mono text-[10px] uppercase tracking-[0.3em] text-[#C4B4A5]">
          Maison Bean-to-Bar · Est. 2026
        </span>
      </motion.header>

      {/* Núcleo central: Logo minimalista + Título + Acciones principales */}
      <main className="relative z-10 mx-auto flex w-full max-w-4xl flex-col items-center px-6 py-8 text-center">
        <AnimatedMinimalLogo />

        <motion.div
          initial={{ scaleX: 0, opacity: 0 }}
          animate={{ scaleX: 1, opacity: 1 }}
          transition={{ duration: 1.7, delay: 0.9, ease: EASE_VELVET }}
          className="mt-6 h-[1px] w-16 origin-center bg-gradient-to-r from-transparent via-[#C89A56]/70 to-transparent"
        />

        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.42em' }}
          animate={{ opacity: 1, letterSpacing: '0.34em' }}
          transition={{ duration: 1.6, delay: 1.1, ease: EASE_VELVET }}
          className="mt-5 font-mono text-[10px] uppercase text-[#D4A86A]"
        >
          Alta Chocolatería de Autor
        </motion.p>

        <motion.h1
          initial={{ opacity: 0, letterSpacing: '0.2em', y: 20 }}
          animate={{ opacity: 1, letterSpacing: '0.07em', y: 0 }}
          transition={{ duration: 1.9, delay: 1.3, ease: EASE_VELVET }}
          className="font-serif mt-3 text-5xl font-medium uppercase text-[#FAF6F0] sm:text-6xl lg:text-[4.6rem]"
        >
          Atelier Cacao
        </motion.h1>

        <motion.p
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.6, delay: 1.8, ease: EASE_VELVET }}
          className="font-serif mt-2.5 text-xl italic text-[#E4BE80] sm:text-2xl"
        >
          El arte lento del origen único
        </motion.p>

        {/* Acciones principales: Ver la Carta + Descargar Carta en PDF */}
        <motion.div
          initial={{ opacity: 0, y: 18 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 2.15, ease: EASE_VELVET }}
          className="mt-10 flex flex-wrap items-center justify-center gap-4"
        >
          <button
            type="button"
            onClick={() => onEnter('carta')}
            className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm bg-[#F6F2EB] px-8 py-4 text-xs font-semibold uppercase tracking-[0.2em] text-[#140C08] shadow-[0_18px_50px_rgba(228,190,128,0.2)] transition-colors duration-500 hover:bg-[#E4BE80]"
          >
            <span className="pointer-events-none absolute inset-y-0 left-0 z-0 w-1/3 bg-gradient-to-r from-transparent via-white/75 to-transparent animate-foil-glint" />
            <ChocolateBarIcon className="relative z-10 h-4 w-4 text-[#140C08]" />
            <span className="relative z-10">Ver la Carta</span>
            <ArrowRight
              strokeWidth={1.5}
              className="relative z-10 h-3.5 w-3.5 transition-transform duration-500 group-hover:translate-x-1"
            />
          </button>

          <button
            type="button"
            onClick={onDownloadPdf}
            disabled={downloadingPdf}
            className="inline-flex items-center gap-2.5 rounded-sm border border-[#C89A56]/45 bg-[#120906]/70 px-7 py-4 text-xs font-medium uppercase tracking-[0.18em] text-[#FAF6F0] transition duration-500 hover:border-[#E4BE80] hover:bg-[#E4BE80]/10 hover:text-[#E4BE80] disabled:opacity-60"
          >
            <CartaPdfIcon className="h-4 w-4 text-[#D4A86A]" />
            <span>{downloadingPdf ? 'Generando PDF...' : 'Carta en PDF'}</span>
          </button>
        </motion.div>

        {/* Navegación editorial reducida: solo 3 secciones esenciales */}
        <motion.nav
          aria-label="Secciones de Atelier Cacao"
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.5, delay: 2.55, ease: EASE_VELVET }}
          className="mt-14 grid w-full max-w-2xl grid-cols-1 border-t border-white/12 sm:grid-cols-3"
        >
          {EDITORIAL_SECTIONS.map((item) => {
            const Icon = item.icon
            const isHovered = hoveredSection === item.id
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => onEnter(item.id)}
                onMouseEnter={() => setHoveredSection(item.id)}
                onMouseLeave={() => setHoveredSection(null)}
                className="group relative flex items-center justify-center gap-3 px-4 py-5 text-center transition-colors duration-500 hover:text-[#E4BE80] focus:outline-none focus-visible:text-[#E4BE80]"
              >
                <span
                  aria-hidden="true"
                  className={`absolute inset-x-6 top-0 h-[1px] origin-center bg-[#E4BE80] transition-transform duration-500 ${
                    isHovered ? 'scale-x-100' : 'scale-x-0'
                  }`}
                />
                <span className="font-mono text-[10px] tracking-[0.18em] text-[#C89A56]">
                  {item.index}
                </span>
                <Icon
                  className={`h-3.5 w-3.5 transition-colors duration-500 ${
                    isHovered ? 'text-[#E4BE80]' : 'text-[#9C8B7C]'
                  }`}
                />
                <span className="font-serif text-base font-medium text-[#FAF6F0] transition-colors duration-500 group-hover:text-[#E4BE80]">
                  {item.title}
                </span>
              </button>
            )
          })}
        </motion.nav>
      </main>

      <motion.footer
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1.5, delay: 2.9, ease: EASE_VELVET }}
        className="relative z-10 pb-6 text-center font-mono text-[10px] uppercase tracking-[0.22em] text-[#9C8B7C]"
      >
        Diez cosechas de finca única · Conchado 48 h · Envío refrigerado
      </motion.footer>
    </motion.div>
  )
}
