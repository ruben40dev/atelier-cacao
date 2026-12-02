import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'motion/react'
import { ArrowDown, ArrowRight, Award, ShieldCheck, Sparkles, Truck } from 'lucide-react'
import type { Product } from '../store/useStore'

interface HeroSectionProps {
  featuredProduct?: Product
  onExploreCarta: () => void
  onExploreOficio: () => void
  onSelectFeatured: (product: Product) => void
}

const EASE_OUT_EXPO: [number, number, number, number] = [0.22, 1, 0.36, 1]

export function HeroSection({
  featuredProduct,
  onExploreCarta,
  onExploreOficio,
  onSelectFeatured,
}: HeroSectionProps) {
  const heroRef = useRef<HTMLElement | null>(null)
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ['start start', 'end start'],
  })

  const bgY = useTransform(scrollYProgress, [0, 1], ['0%', '22%'])
  const bgScale = useTransform(scrollYProgress, [0, 1], [1.04, 1.18])
  const contentOpacity = useTransform(scrollYProgress, [0, 0.75], [1, 0.25])
  const contentY = useTransform(scrollYProgress, [0, 1], ['0%', '14%'])

  return (
    <section
      ref={heroRef}
      className="relative flex min-h-[calc(100vh-98px)] items-center overflow-hidden bg-[#170D09] text-[#FAF6F0]"
    >
      <motion.div
        style={{ y: bgY, scale: bgScale }}
        initial={{ opacity: 0, scale: 1.12 }}
        animate={{ opacity: 0.34, scale: 1.04 }}
        transition={{ duration: 1.6, ease: EASE_OUT_EXPO }}
        className="pointer-events-none absolute inset-0"
      >
        <img
          src="https://images.unsplash.com/photo-1606312619070-d48b4c652a52?auto=format&fit=crop&w=1800&q=80"
          alt=""
          className="h-full w-full object-cover"
        />
      </motion.div>

      <div className="pointer-events-none absolute inset-0 bg-gradient-to-b from-[#160C08]/88 via-[#261610]/78 to-[#170D09]" />
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(ellipse_at_top,_rgba(217,119,6,0.16),transparent_60%)]" />

      <motion.div
        animate={{ scale: [1, 1.08, 1], opacity: [0.14, 0.24, 0.14] }}
        transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
        className="pointer-events-none absolute left-1/2 top-1/2 h-[540px] w-[540px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#D97706] blur-[140px]"
      />

      <motion.div
        style={{ opacity: contentOpacity, y: contentY }}
        className="relative z-10 mx-auto grid w-full max-w-7xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-12 lg:px-8 lg:py-20"
      >
        <div className="text-center lg:col-span-7 lg:text-left">
          <motion.div
            initial={{ opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.65, ease: EASE_OUT_EXPO }}
            className="inline-flex items-center gap-2 rounded-full border border-[#E5B973]/25 bg-white/5 px-4 py-1.5 text-[11px] font-medium uppercase tracking-[0.26em] text-[#EED9C0] backdrop-blur-sm"
          >
            <Sparkles className="h-3.5 w-3.5 text-[#E5B973]" />
            Alta Chocolatería Bean-to-Bar
          </motion.div>

          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.12, ease: EASE_OUT_EXPO }}
            className="font-serif mt-6 text-5xl font-semibold tracking-tight text-[#FAF6F0] sm:text-7xl lg:text-[5.25rem] lg:leading-[0.95]"
          >
            Atelier Cacao
            <span className="mt-2 block text-3xl font-normal italic tracking-normal text-[#E5B973] sm:text-4xl lg:text-5xl">
              El arte del origen único
            </span>
          </motion.h1>

          <motion.div
            initial={{ scaleX: 0, opacity: 0 }}
            animate={{ scaleX: 1, opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.35, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-7 h-px w-28 origin-center bg-gradient-to-r from-transparent via-[#E5B973] to-transparent lg:mx-0 lg:origin-left lg:bg-gradient-to-r lg:from-[#E5B973] lg:to-transparent"
          />

          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.42, ease: EASE_OUT_EXPO }}
            className="mx-auto mt-7 max-w-xl text-base font-light leading-relaxed text-[#E3D3C2] sm:text-xl lg:mx-0"
          >
            Diez tabletas de autor tostadas en pequeños lotes, conchadas durante 48 horas y moldeadas a mano para revelar cada matiz floral, frutal y especiado del cacao.
          </motion.p>

          <motion.div
            initial={{ opacity: 0, y: 22 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.75, delay: 0.56, ease: EASE_OUT_EXPO }}
            className="mt-10 flex flex-col items-center gap-4 sm:flex-row sm:justify-center lg:justify-start"
          >
            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreCarta}
              className="group inline-flex items-center gap-3 rounded-full bg-[#FAF6F0] px-8 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#21140E] shadow-[0_14px_35px_rgba(0,0,0,0.35)] transition hover:bg-[#EFE4D5]"
            >
              Explorar la carta
              <ArrowDown className="h-4 w-4 transition-transform duration-300 group-hover:translate-y-1" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.03, y: -2 }}
              whileTap={{ scale: 0.97 }}
              onClick={onExploreOficio}
              className="inline-flex items-center gap-2.5 rounded-full border border-[#E5B973]/35 bg-white/5 px-7 py-4 text-xs font-semibold uppercase tracking-[0.18em] text-[#F2E3D2] backdrop-blur-sm transition hover:border-[#E5B973]/70 hover:bg-white/10"
            >
              Descubrir el oficio
              <ArrowRight className="h-4 w-4 text-[#E5B973]" />
            </motion.button>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.85, delay: 0.78 }}
            className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 text-[11px] uppercase tracking-[0.18em] text-[#C8B29D] lg:justify-start"
          >
            <span className="flex items-center gap-2">
              <Truck className="h-4 w-4 text-[#E5B973]" />
              Envío refrigerado 24h
            </span>
            <span className="flex items-center gap-2">
              <ShieldCheck className="h-4 w-4 text-[#E5B973]" />
              Trazabilidad directa
            </span>
            <span className="flex items-center gap-2">
              <Award className="h-4 w-4 text-[#E5B973]" />
              10 cosechas de autor
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0, y: 34, scale: 0.96 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          transition={{ duration: 0.95, delay: 0.45, ease: EASE_OUT_EXPO }}
          className="hidden lg:col-span-5 lg:block"
        >
          <div className="relative mx-auto max-w-md rounded-[2rem] border border-[#E5B973]/25 bg-gradient-to-b from-white/10 to-white/[0.03] p-5 shadow-[0_30px_70px_rgba(0,0,0,0.45)] backdrop-blur-md">
            <div className="flex items-center justify-between text-[11px] uppercase tracking-[0.22em] text-[#E5B973]">
              <span>Cosecha de Temporada</span>
              <span>Lote Nº 26</span>
            </div>

            <div className="mt-4 overflow-hidden rounded-2xl border border-white/10 bg-[#24150F]">
              <img
                src={featuredProduct?.image || '/tabletas/tab-01.jpg'}
                alt={featuredProduct?.name || 'Tableta Negro 72% Origen Ecuador'}
                className="h-56 w-full object-cover transition duration-700 hover:scale-105"
              />
            </div>

            <div className="mt-5">
              <div className="flex items-center justify-between text-xs text-[#CBB5A0]">
                <span>{featuredProduct?.origin || 'Esmeraldas, Ecuador'}</span>
                <span className="rounded-full border border-[#E5B973]/30 px-2.5 py-0.5 text-[11px] font-medium text-[#EED9C0]">
                  {featuredProduct?.cacao || 72}% Cacao
                </span>
              </div>
              <h3 className="font-serif mt-2 text-2xl font-semibold text-[#FAF6F0]">
                {featuredProduct?.name || 'Tableta Negro 72% Origen Ecuador'}
              </h3>
              <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#D8C5B2]">
                {featuredProduct?.description ||
                  'Cacao Arriba Nacional tostado a baja temperatura para conservar su perfil floral y fundente.'}
              </p>

              <div className="mt-5 flex items-center justify-between border-t border-white/10 pt-4">
                <div>
                  <span className="block text-[10px] uppercase tracking-[0.2em] text-[#B89F8A]">
                    Edición Atelier
                  </span>
                  <span className="tabular-nums text-xl font-semibold text-[#FAF6F0]">
                    {(featuredProduct?.price ?? 5.9).toFixed(2)} €
                  </span>
                </div>
                <button
                  onClick={() =>
                    featuredProduct ? onSelectFeatured(featuredProduct) : onExploreCarta()
                  }
                  className="inline-flex items-center gap-2 rounded-full bg-[#E5B973] px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#21140E] transition hover:bg-[#efc888]"
                >
                  Ver cata
                  <ArrowRight className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </div>
        </motion.div>
      </motion.div>
    </section>
  )
}
