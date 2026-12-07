import { useState } from 'react'
import { motion, AnimatePresence } from 'motion/react'
import { ArrowRight, Plus } from 'lucide-react'
import type { Product } from '../store/useStore'
import {
  BotanicalLeafIcon,
  CacaoOriginIcon,
  MaisonSealIcon,
  MarbleTemperIcon,
  PureFlameIcon,
  StoneMillIcon,
  SweetCreamIcon,
  TastingCupIcon,
  WineGlassIcon,
} from './AtelierIcons'
import { SmartImage } from './SmartImage'

interface OriginsStorySectionProps {
  products: Product[]
  onSelectProduct: (product: Product) => void
  onAddPairingToCart: (products: Product[]) => void
}

const CRAFT_PILLARS = [
  {
    step: '01',
    icon: CacaoOriginIcon,
    title: 'Finca Única',
    description:
      'Microlotes de Ecuador, Madagascar, Santo Tomé y Perú cosechados en su punto exacto de maduración.',
  },
  {
    step: '02',
    icon: StoneMillIcon,
    title: 'Conchado 48h',
    description:
      'Tostado lento por origen y dos días en molino de piedra hasta lograr una fundencia sedosa.',
  },
  {
    step: '03',
    icon: MarbleTemperIcon,
    title: 'Templado Manual',
    description:
      'Cristalizado sobre mármol y envuelto en papel kraft con lámina dorada sin aditivos.',
  },
]

const PAIRINGS = [
  {
    id: 'espresso',
    label: 'Café Espresso & Tueste',
    icon: TastingCupIcon,
    recommendation:
      'Perfil floral de Ecuador y avellana tostada para equilibrar un espresso recién molido.',
    productIds: ['tab-01', 'tab-03'],
  },
  {
    id: 'sobremesa',
    label: 'Sobremesa Cremosa & Salina',
    icon: SweetCreamIcon,
    recommendation:
      'Leche de pastura en Madagascar y pistacho tostado con escamas de sal Maldon.',
    productIds: ['tab-02', 'tab-04'],
  },
  {
    id: 'te',
    label: 'Té Blanco & Fruta Confitada',
    icon: BotanicalLeafIcon,
    recommendation:
      'Naranja valenciana confitada y frambuesa liofilizada junto a infusiones florales.',
    productIds: ['tab-05', 'tab-06'],
  },
  {
    id: 'vino',
    label: 'Vino Tinto & Especias',
    icon: WineGlassIcon,
    recommendation:
      'Pimienta rosa, flor de sal atlántica y AOVE para acompañar taninos maduros.',
    productIds: ['tab-09', 'tab-10'],
  },
  {
    id: 'puro',
    label: 'Cata Pura Sin Azúcares',
    icon: PureFlameIcon,
    recommendation:
      'Cacao 85% de finca única y almendra Marcona tostada sin azúcares añadidos.',
    productIds: ['tab-07', 'tab-08'],
  },
]

export function OriginsStorySection({
  products,
  onSelectProduct,
  onAddPairingToCart,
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
        id="quienes-somos"
        className="mx-auto max-w-7xl scroll-mt-20 border-t border-[#E0D6C8] px-4 py-16 sm:px-6 lg:px-8 lg:py-20"
      >
        <div className="grid gap-10 lg:grid-cols-12 lg:items-center">
          <div className="lg:col-span-5">
            <div className="flex items-center gap-2 font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A6629]">
              <MaisonSealIcon className="h-4 w-4" />
              <span>Quiénes Somos</span>
            </div>
            <h2 className="font-serif mt-2 text-3xl font-medium tracking-[-0.015em] text-[#18100C] sm:text-4xl">
              Una casa dedicada al cacao sin atajos.
            </h2>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-[#E0D6C8] lg:pl-10">
            <p className="font-serif text-xl italic leading-relaxed text-[#2D1E16] sm:text-2xl">
              «Creemos en diez tabletas honestas antes que en cien referencias industriales: solo habas seleccionadas, manteca pura y tiempo de obrador.»
            </p>
            <div className="mt-6 grid grid-cols-3 gap-4 border-t border-[#E0D6C8] pt-5">
              <div>
                <span className="font-serif block text-2xl font-medium text-[#18100C]">10</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5443]">
                  Cosechas únicas
                </span>
              </div>
              <div>
                <span className="font-serif block text-2xl font-medium text-[#18100C]">48 h</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5443]">
                  Conchado en piedra
                </span>
              </div>
              <div>
                <span className="font-serif block text-2xl font-medium text-[#18100C]">0%</span>
                <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5443]">
                  Lecitinas o aditivos
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      <section
        id="oficio"
        className="scroll-mt-20 border-y border-white/10 bg-[#0E0805] py-20 text-[#F6F2EB] sm:py-24"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 border-b border-white/10 pb-8 md:flex-row md:items-end md:justify-between">
            <div>
              <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#D4A86A]">
                Del Haba a la Tableta
              </p>
              <h2 className="font-serif mt-1.5 text-4xl font-medium tracking-[-0.015em] sm:text-5xl">
                El Oficio
              </h2>
            </div>
            <p className="max-w-sm text-sm font-light text-[#C4B4A5]">
              Solo cacao seleccionado, tiempo y respeto por la materia prima.
            </p>
          </div>

          <div className="grid divide-y divide-white/10 md:grid-cols-3 md:divide-x md:divide-y-0">
            {CRAFT_PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.step}
                  initial={{ opacity: 0, y: 16 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.45, delay: idx * 0.08 }}
                  className="py-8 md:px-8 md:py-10 first:md:pl-0 last:md:pr-0"
                >
                  <div className="flex items-center justify-between text-[#D4A86A]">
                    <span className="font-mono text-xs tracking-[0.2em]">
                      {pillar.step}
                    </span>
                    <Icon className="h-6 w-6 opacity-85" />
                  </div>
                  <h3 className="font-serif mt-6 text-2xl font-medium text-[#FAF6F0]">
                    {pillar.title}
                  </h3>
                  <p className="mt-2.5 text-sm font-light leading-relaxed text-[#D8CBC0]">
                    {pillar.description}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </section>

      <section
        id="maridajes"
        className="mx-auto max-w-7xl scroll-mt-20 px-4 py-20 sm:px-6 lg:px-8"
      >
        <div className="grid gap-12 border-t border-[#E0D6C8] pt-14 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-5">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.24em] text-[#9A6629]">
              Guía de Cata
            </p>
            <h2 className="font-serif mt-1.5 text-3xl font-medium tracking-[-0.015em] text-[#18100C] sm:text-4xl">
              Maridajes
            </h2>

            <div className="mt-7 border-t border-[#E0D6C8]">
              {PAIRINGS.map((pairing) => {
                const Icon = pairing.icon
                const isActive = pairing.id === activePairing.id
                return (
                  <button
                    key={pairing.id}
                    type="button"
                    onClick={() => setActivePairingId(pairing.id)}
                    className={`flex w-full items-center justify-between gap-4 border-b border-[#E0D6C8] py-4 text-left transition focus:outline-none focus-visible:ring-1 focus-visible:ring-[#9A6629] ${
                      isActive
                        ? 'border-l-2 border-l-[#9A6629] pl-4 text-[#18100C]'
                        : 'text-[#6E5443] hover:pl-2 hover:text-[#18100C]'
                    }`}
                  >
                    <span className="flex items-center gap-3">
                      <Icon
                        className={`h-4 w-4 ${
                          isActive ? 'text-[#9A6629]' : 'text-[#8C7260]'
                        }`}
                      />
                      <span
                        className={`text-sm ${
                          isActive ? 'font-semibold' : 'font-medium'
                        }`}
                      >
                        {pairing.label}
                      </span>
                    </span>
                    <ArrowRight
                      strokeWidth={1.5}
                      className={`h-4 w-4 transition-opacity ${
                        isActive ? 'opacity-100 text-[#9A6629]' : 'opacity-0'
                      }`}
                    />
                  </button>
                )
              })}
            </div>
          </div>

          <div className="lg:col-span-7 lg:border-l lg:border-[#E0D6C8] lg:pl-10">
            <AnimatePresence mode="wait">
              <motion.div
                key={activePairing.id}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.22 }}
              >
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#9A6629]">
                    Nota del Atelier
                  </p>
                  {matchedProducts.length > 0 && (
                    <button
                      type="button"
                      onClick={() => onAddPairingToCart(matchedProducts)}
                      className="inline-flex items-center gap-1.5 rounded-sm bg-[#18100C] px-4 py-2 text-[11px] font-semibold uppercase tracking-[0.14em] text-[#F6F2EB] transition hover:bg-[#2F1F17]"
                    >
                      <Plus strokeWidth={1.6} className="h-3.5 w-3.5" />
                      Añadir pareja
                    </button>
                  )}
                </div>

                <p className="font-serif mt-3 text-2xl italic leading-snug text-[#18100C] sm:text-[1.7rem]">
                  “{activePairing.recommendation}”
                </p>

                {matchedProducts.length > 0 && (
                  <div className="mt-8 grid gap-6 sm:grid-cols-2">
                    {matchedProducts.map((product) => (
                      <button
                        key={product.id}
                        type="button"
                        onClick={() => onSelectProduct(product)}
                        className="group flex flex-col border-b border-[#DDD3C4] pb-4 text-left transition"
                      >
                        <div className="aspect-[16/9] w-full overflow-hidden bg-[#160E0A]">
                          <SmartImage
                            src={product.image}
                            alt={product.name}
                            containerClassName="h-full w-full"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-[1.03]"
                          />
                        </div>
                        <div className="flex flex-1 flex-col pt-3.5">
                          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#6E5443]">
                            {product.cacao}% · {product.origin}
                          </span>
                          <h4 className="font-serif mt-1 text-lg font-medium leading-snug text-[#18100C] group-hover:text-[#7D4F1D]">
                            {product.name}
                          </h4>
                          <div className="mt-3 flex items-center justify-between pt-1 text-xs font-semibold text-[#18100C]">
                            <span className="tabular-nums font-mono text-base">
                              {product.price.toFixed(2)} €
                            </span>
                            <span className="inline-flex items-center gap-1 text-[11px] uppercase tracking-[0.14em] text-[#9A6629]">
                              Cata
                              <ArrowRight strokeWidth={1.6} className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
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
      </section>
    </>
  )
}
