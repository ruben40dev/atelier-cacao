import { useState, useRef } from 'react'
import {
  motion,
  AnimatePresence,
  useMotionValue,
  useSpring,
  useTransform,
} from 'motion/react'
import { ArrowDown, ArrowRight } from 'lucide-react'
import type { Product } from '../store/useStore'
import { CacaoPodMark } from './AtelierIcons'
import { SmartImage } from './SmartImage'

interface HeroSectionProps {
  products: Product[]
  loadingProducts?: boolean
  onExploreCarta: () => void
  onExploreOficio: () => void
  onSelectFeatured: (product: Product) => void
}

const EASE_SILK: [number, number, number, number] = [0.22, 1, 0.36, 1]
const FEATURED_SHOWCASE_IDS = ['tab-01', 'tab-09', 'tab-10']

const COCOA_DUST_MOTES = [
  { x: '12%', y: '18%', size: 3, delay: 0.2, duration: 7.5 },
  { x: '26%', y: '78%', size: 2.5, delay: 1.1, duration: 8.5 },
  { x: '52%', y: '15%', size: 2, delay: 0.6, duration: 9 },
  { x: '88%', y: '22%', size: 3, delay: 1.6, duration: 8 },
  { x: '78%', y: '84%', size: 2.5, delay: 0.4, duration: 7 },
]

export function HeroSection({
  products,
  loadingProducts = false,
  onExploreCarta,
  onExploreOficio,
  onSelectFeatured,
}: HeroSectionProps) {
  const [activeIndex, setActiveIndex] = useState(0)
  const stageRef = useRef<HTMLDivElement>(null)

  const mouseX = useMotionValue(0)
  const mouseY = useMotionValue(0)
  const smoothX = useSpring(mouseX, { stiffness: 140, damping: 24 })
  const smoothY = useSpring(mouseY, { stiffness: 140, damping: 24 })

  const rotateY = useTransform(smoothX, [-0.5, 0.5], [-4.5, 4.5])
  const rotateX = useTransform(smoothY, [-0.5, 0.5], [4, -4])

  const showcaseProducts = FEATURED_SHOWCASE_IDS.map((id) =>
    products.find((p) => p.id === id)
  ).filter((p): p is Product => Boolean(p))

  const activeList = showcaseProducts.length > 0 ? showcaseProducts : products.slice(0, 3)
  const activeProduct = activeList[activeIndex % Math.max(1, activeList.length)]

  const handlePointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    const rect = stageRef.current?.getBoundingClientRect()
    if (!rect) return
    mouseX.set((e.clientX - rect.left) / rect.width - 0.5)
    mouseY.set((e.clientY - rect.top) / rect.height - 0.5)
  }

  const handlePointerLeave = () => {
    mouseX.set(0)
    mouseY.set(0)
  }

  return (
    <section
      ref={stageRef}
      onPointerMove={handlePointerMove}
      onPointerLeave={handlePointerLeave}
      className="relative overflow-hidden bg-[#0E0805] text-[#F6F2EB]"
    >
      {/* Telón líquido inicial de oro y cacao (se abre suavemente al entrar) */}
      <motion.div
        aria-hidden="true"
        initial={{ scaleY: 1, opacity: 1 }}
        animate={{ scaleY: 0, opacity: 0.25 }}
        transition={{ duration: 0.95, ease: EASE_SILK }}
        className="pointer-events-none absolute inset-0 z-30 origin-top bg-gradient-to-b from-[#2A180F] via-[#1B0F09] to-[#0E0805]"
      />

      {/* Onda orgánica sutil evocando ganache fundido en el fondo */}
      <motion.svg
        aria-hidden="true"
        viewBox="0 0 1440 420"
        fill="none"
        preserveAspectRatio="none"
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 0.22, y: 0 }}
        transition={{ duration: 1.4, ease: EASE_SILK }}
        className="pointer-events-none absolute inset-x-0 bottom-0 h-56 w-full sm:h-72"
      >
        <path
          d="M0 240C240 160 440 310 720 230C1000 150 1200 280 1440 190V420H0V240Z"
          fill="url(#ganacheWave)"
        />
        <path
          d="M0 240C240 160 440 310 720 230C1000 150 1200 280 1440 190"
          stroke="#C89A56"
          strokeOpacity="0.35"
          strokeWidth="1.2"
        />
        <defs>
          <linearGradient id="ganacheWave" x1="720" y1="150" x2="720" y2="420" gradientUnits="userSpaceOnUse">
            <stop stopColor="#3B2113" stopOpacity="0.65" />
            <stop offset="1" stopColor="#0E0805" stopOpacity="0" />
          </linearGradient>
        </defs>
      </motion.svg>

      {/* Halo cálido de bronce y polvo dorado de cacao flotante */}
      <motion.div
        aria-hidden="true"
        animate={{ scale: [1, 1.08, 1], opacity: [0.16, 0.26, 0.16] }}
        transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute right-[12%] top-[14%] h-[420px] w-[420px] rounded-full bg-[#C89A56]/30 blur-[150px]"
      />

      {COCOA_DUST_MOTES.map((mote, i) => (
        <motion.span
          key={i}
          aria-hidden="true"
          style={{ left: mote.x, top: mote.y, width: mote.size, height: mote.size }}
          animate={{ y: [0, -16, 0], opacity: [0.2, 0.65, 0.2] }}
          transition={{
            duration: mote.duration,
            delay: mote.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          className="pointer-events-none absolute rounded-full bg-[#E4BE80]"
        />
      ))}

      <div className="relative z-10 mx-auto grid min-h-[calc(100vh-65px)] max-w-7xl items-center gap-12 px-4 py-14 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-16">
        {/* Columna izquierda minimalista */}
        <div className="lg:col-span-5">
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, delay: 0.2, ease: EASE_SILK }}
            className="flex items-center gap-2.5 font-mono text-[10px] uppercase tracking-[0.26em] text-[#D4A86A]"
          >
            <CacaoPodMark className="h-4 w-4" />
            <span>Obrador Bean-to-Bar</span>
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.85, delay: 0.3, ease: EASE_SILK }}
            className="font-serif mt-6 text-5xl font-medium leading-[0.98] tracking-[-0.02em] text-[#FAF6F0] sm:text-6xl lg:text-[4.5rem]"
          >
            Cacao puro,
            <span className="mt-1 block font-normal italic text-[#E4BE80]">
              sin artificios.
            </span>
          </motion.h1>

          <motion.p
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EASE_SILK }}
            className="mt-6 max-w-sm text-base font-light leading-relaxed text-[#D8CBC0]"
          >
            Diez cosechas de finca única conchadas 48 horas en molino de piedra.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.52, ease: EASE_SILK }}
            className="mt-9 flex flex-wrap items-center gap-5"
          >
            <button
              type="button"
              onClick={onExploreCarta}
              className="group relative inline-flex items-center gap-3 overflow-hidden rounded-sm bg-[#F6F2EB] px-7 py-3.5 text-xs font-semibold uppercase tracking-[0.18em] text-[#140C08] transition hover:bg-[#EAE0D2]"
            >
              <span className="pointer-events-none absolute inset-y-0 left-0 w-1/3 bg-gradient-to-r from-transparent via-white/80 to-transparent animate-foil-glint" />
              <span>Explorar carta</span>
              <ArrowDown strokeWidth={1.6} className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-y-0.5" />
            </button>

            <button
              type="button"
              onClick={onExploreOficio}
              className="inline-flex items-center gap-2 border-b border-[#C89A56]/45 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#EFE3D5] transition hover:border-[#E4BE80] hover:text-[#E4BE80]"
            >
              El oficio
              <ArrowRight strokeWidth={1.6} className="h-3.5 w-3.5" />
            </button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.68 }}
            className="mt-12 flex flex-wrap items-center gap-x-5 gap-y-2 border-t border-white/10 pt-5 font-mono text-[10px] uppercase tracking-[0.2em] text-[#B8A89A]"
          >
            <span>Finca única</span>
            <span>·</span>
            <span>48 h en piedra</span>
            <span>·</span>
            <span>Envío frío 24 h</span>
          </motion.div>
        </div>

        {/* Columna derecha: vitrina interactiva 16:9 con inclinación sutil 3D */}
        <motion.div
          initial={{ opacity: 0, y: 22 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.9, delay: 0.34, ease: EASE_SILK }}
          style={{ perspective: 1100 }}
          className="lg:col-span-7"
        >
          {activeProduct ? (
            <motion.div
              style={{ rotateX, rotateY }}
              className="mx-auto w-full max-w-2xl"
            >
              <div className="relative overflow-hidden border border-[#C89A56]/30 bg-[#140C08] shadow-[0_32px_90px_rgba(0,0,0,0.65)]">
                {/* Destello dorado sutil en la entrada */}
                <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-1/4 bg-gradient-to-r from-transparent via-[#E4BE80]/25 to-transparent animate-foil-glint" />

                <AnimatePresence mode="wait">
                  <motion.button
                    key={activeProduct.id}
                    type="button"
                    onClick={() => onSelectFeatured(activeProduct)}
                    aria-label={`Ver ficha de cata de ${activeProduct.name}`}
                    initial={{ opacity: 0.35, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0.35 }}
                    transition={{ duration: 0.45, ease: EASE_SILK }}
                    className="group block aspect-[16/9] w-full overflow-hidden text-left focus:outline-none focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#E4BE80]"
                  >
                    <SmartImage
                      src={activeProduct.image}
                      alt={activeProduct.name}
                      loading="eager"
                      containerClassName="h-full w-full"
                      className="h-full w-full object-cover transition duration-700 ease-out group-hover:scale-[1.025]"
                    />
                  </motion.button>
                </AnimatePresence>
              </div>

              <div className="mt-5 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#D4A86A]">
                    {activeProduct.origin} · {activeProduct.cacao}% Cacao
                  </p>
                  <h2 className="font-serif mt-1 text-xl font-medium text-[#FAF6F0] sm:text-2xl">
                    {activeProduct.name}
                  </h2>
                </div>

                <div className="flex items-center gap-3">
                  {activeList.length > 1 && (
                    <div className="flex items-center gap-1.5 border border-white/12 bg-white/[0.03] p-1">
                      {activeList.map((item, idx) => {
                        const selected = item.id === activeProduct.id
                        return (
                          <button
                            key={item.id}
                            type="button"
                            onClick={() => setActiveIndex(idx)}
                            className={`px-2.5 py-1 font-mono text-[10px] transition ${
                              selected
                                ? 'bg-[#E4BE80] font-bold text-[#140C08]'
                                : 'text-[#C4B4A5] hover:text-white'
                            }`}
                          >
                            0{idx + 1}
                          </button>
                        )
                      })}
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => onSelectFeatured(activeProduct)}
                    className="inline-flex items-center gap-2 border border-[#C89A56]/55 px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#FAF6F0] transition hover:border-[#E4BE80] hover:bg-[#E4BE80] hover:text-[#140C08]"
                  >
                    <span className="tabular-nums font-mono">{activeProduct.price.toFixed(2)} €</span>
                    <span>·</span>
                    <span>Cata</span>
                  </button>
                </div>
              </div>
            </motion.div>
          ) : (
            <div className="mx-auto flex aspect-[16/9] max-w-2xl items-center justify-center border border-white/10 bg-[#160E0A]">
              <span className="font-serif text-lg italic text-[#C4B4A5]">
                {loadingProducts ? 'Preparando cosecha...' : 'Atelier Cacao'}
              </span>
            </div>
          )}
        </motion.div>
      </div>
    </section>
  )
}
