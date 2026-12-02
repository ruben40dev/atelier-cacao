import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Coffee, Compass, Flame, Sparkles, Wine } from 'lucide-react'
import type { Product } from '../store/useStore'
import { SmartImage } from './SmartImage'

interface OriginsStorySectionProps {
  products: Product[]
  onSelectProduct: (product: Product) => void
}

const CRAFT_PILLARS = [
  {
    step: '01',
    title: 'Selección en Finca Única',
    subtitle: 'Trazabilidad & Comercio Directo',
    description:
      'Trabajamos micro-lotes de Ecuador, Madagascar, Sao Tomé y Perú recolectados en su punto exacto de maduración para preservar sus aromas primarios.',
  },
  {
    step: '02',
    title: 'Tostado Lento & Conchado 48h',
    subtitle: 'Precisión Térmica Artesanal',
    description:
      'Cada origen recibe una curva de tueste propia a baja temperatura antes de pasar dos días completos en molino de piedra hasta lograr una textura sedosa.',
  },
  {
    step: '03',
    title: 'Templado & Papel Kraft',
    subtitle: 'Chasquido Limpio y Brillo Satinado',
    description:
      'Templamos manualmente sobre mármol, decoramos con inclusiones naturales y envolvemos cada tableta en papel kraft con lámina dorada protectora.',
  },
]

const PAIRINGS = [
  {
    id: 'espresso',
    label: 'Café Espresso & Sobremesa',
    icon: Coffee,
    recommendation:
      'El tostado floral y los frutos secos caramelizados equilibran la acidez brillante de un espresso recién molido.',
    productIds: ['tab-01', 'tab-03'],
  },
  {
    id: 'vino',
    label: 'Vino Tinto & Especias',
    icon: Wine,
    recommendation:
      'Matices salinos, pimienta rosa y aceite de oliva virgen extra que se funden con taninos maduros y quesos curados.',
    productIds: ['tab-09', 'tab-10'],
  },
  {
    id: 'te',
    label: 'Té Blanco & Fruta Fresca',
    icon: Sparkles,
    recommendation:
      'Cacao con leche aterciopelada o manteca pura contrastados con cítricos confitados, pistacho verde y frambuesa liofilizada.',
    productIds: ['tab-04', 'tab-06'],
  },
  {
    id: 'puro',
    label: 'Cata Pura Sin Azúcares',
    icon: Flame,
    recommendation:
      'Intensidad directa de finca sin azúcares añadidos, perfecta para saborear el cacao en estado puro a cualquier hora.',
    productIds: ['tab-07', 'tab-08'],
  },
]

export function OriginsStorySection({
  products,
  onSelectProduct,
}: OriginsStorySectionProps) {
  const [activePairingId, setActivePairingId] = useState(PAIRINGS[0].id)
  const activePairing =
    PAIRINGS.find((p) => p.id === activePairingId) || PAIRINGS[0]

  const matchedProducts = products.filter((p) =>
    activePairing.productIds.includes(p.id)
  )

  return (
    <>
      <section
        id="oficio"
        className="relative overflow-hidden bg-[#190F0B] py-20 text-[#FAF6F0] sm:py-24"
      >
        <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_20%_20%,rgba(200,138,59,0.14),transparent_55%)]" />
        <div className="relative mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.6 }}
            className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between"
          >
            <div>
              <span className="inline-flex items-center gap-2 text-[11px] font-semibold uppercase tracking-[0.26em] text-[#E5B973]">
                <Compass className="h-3.5 w-3.5" />
                Del Haba a la Tableta
              </span>
              <h2 className="font-serif mt-2 text-4xl font-semibold tracking-tight sm:text-5xl">
                El Oficio del Atelier
              </h2>
            </div>
            <p className="max-w-md text-sm leading-relaxed text-[#D1BFB0]">
              Sin lecitinas artificiales ni aromas añadidos: solo cacao seleccionado, tiempo y respeto por la materia prima.
            </p>
          </motion.div>

          <div className="mt-12 grid gap-6 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar, idx) => (
              <motion.div
                key={pillar.step}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{ duration: 0.55, delay: idx * 0.1 }}
                className="group relative rounded-3xl border border-white/10 bg-white/[0.04] p-7 transition duration-300 hover:-translate-y-1 hover:border-[#E5B973]/40 hover:bg-white/[0.07]"
              >
                <span className="font-serif text-4xl font-semibold text-[#E5B973]/80">
                  {pillar.step}
                </span>
                <p className="mt-4 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B89F8A]">
                  {pillar.subtitle}
                </p>
                <h3 className="font-serif mt-1.5 text-2xl font-semibold text-[#FAF6F0]">
                  {pillar.title}
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-[#D8C5B2]">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      <section
        id="maridajes"
        className="mx-auto max-w-7xl scroll-mt-24 px-4 py-20 sm:px-6 lg:px-8"
      >
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.55 }}
          className="rounded-[2.25rem] border border-[#E6D9CA] bg-[#FFFDF9] p-6 shadow-[0_12px_40px_rgba(33,20,14,0.05)] sm:p-10 lg:p-12"
        >
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
            <div className="lg:col-span-5">
              <span className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#B45309]">
                Guía de Sommelier
              </span>
              <h2 className="font-serif mt-2 text-3xl font-semibold tracking-tight text-[#21140E] sm:text-4xl">
                Encuentra tu maridaje ideal
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-[#6B4C3B]">
                Elige el momento de cata para descubrir las dos tabletas recomendadas por nuestro maestro chocolatero.
              </p>

              <div className="mt-6 space-y-2.5">
                {PAIRINGS.map((pairing) => {
                  const Icon = pairing.icon
                  const isActive = pairing.id === activePairing.id
                  return (
                    <button
                      key={pairing.id}
                      onClick={() => setActivePairingId(pairing.id)}
                      className={`flex w-full items-center gap-3.5 rounded-2xl border px-4 py-3.5 text-left transition ${
                        isActive
                          ? 'border-[#21140E] bg-[#21140E] text-[#FAF6F0] shadow-md'
                          : 'border-[#EAE0D3] bg-[#FAF6F0] text-[#4A3224] hover:border-[#C8B29C]'
                      }`}
                    >
                      <div
                        className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-xl ${
                          isActive
                            ? 'bg-[#E5B973]/20 text-[#E5B973]'
                            : 'bg-white text-[#B45309]'
                        }`}
                      >
                        <Icon className="h-4 w-4" />
                      </div>
                      <span className="text-sm font-semibold">{pairing.label}</span>
                    </button>
                  )
                })}
              </div>
            </div>

            <div className="lg:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activePairing.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -12 }}
                  transition={{ duration: 0.3 }}
                  className="rounded-3xl border border-[#EAE0D3] bg-[#FAF6F0] p-6 sm:p-7"
                >
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#B45309]">
                    Nota del Atelier
                  </p>
                  <p className="font-serif mt-2 text-2xl italic leading-snug text-[#21140E]">
                    “{activePairing.recommendation}”
                  </p>

                  {matchedProducts.length > 0 && (
                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {matchedProducts.map((product) => (
                        <button
                          key={product.id}
                          onClick={() => onSelectProduct(product)}
                          className="group flex flex-col overflow-hidden rounded-2xl border border-[#E6D9CA] bg-white text-left transition hover:-translate-y-1 hover:border-[#CFB89D] hover:shadow-lg"
                        >
                          <SmartImage
                            src={product.image}
                            alt={product.name}
                            containerClassName="h-36 w-full"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                          <div className="flex flex-1 flex-col p-4">
                            <span className="text-[10px] font-semibold uppercase tracking-[0.18em] text-[#8A6B54]">
                              {product.cacao}% Cacao · {product.origin}
                            </span>
                            <h4 className="font-serif mt-1 text-lg font-semibold leading-tight text-[#21140E] group-hover:text-[#9A3412]">
                              {product.name}
                            </h4>
                            <div className="mt-3 flex items-center justify-between pt-2 text-xs font-semibold text-[#21140E]">
                              <span className="tabular-nums text-base">
                                {product.price.toFixed(2)} €
                              </span>
                              <span className="inline-flex items-center gap-1 text-[#B45309]">
                                Ver ficha
                                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                              </span>
                            </div>
                          </div>
                        </button>
                      ))}
                    </div>
                  )}
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </motion.div>
      </section>
    </>
  )
}
