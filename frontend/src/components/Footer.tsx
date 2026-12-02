import { ArrowUp, Award, ShieldCheck, Truck } from 'lucide-react'

interface FooterProps {
  onScrollToSection: (id: string) => void
}

export function Footer({ onScrollToSection }: FooterProps) {
  return (
    <footer className="border-t border-[#E6D9CA] bg-[#190F0B] text-[#E5D5C5]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#D4A359]/30 bg-[#2A1B14] text-[#E5B973]">
                <Award className="h-5 w-5" />
              </div>
              <div>
                <span className="font-serif block text-xl font-semibold tracking-[0.08em] text-[#FAF6F0]">
                  ATELIER CACAO
                </span>
                <span className="block text-[10px] uppercase tracking-[0.22em] text-[#A88F79]">
                  Tabletas de Autor
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-[#BCA895]">
              Alta chocolatería artesanal elaborada en pequeños lotes con cacao de origen único, tostado lento y empaquetado en papel kraft.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5B973]">
              Explorar
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#D1BFB0]">
              <li>
                <button
                  onClick={() => onScrollToSection('carta')}
                  className="transition hover:text-white"
                >
                  La Carta de Tabletas
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('oficio')}
                  className="transition hover:text-white"
                >
                  El Oficio Bean-to-Bar
                </button>
              </li>
              <li>
                <button
                  onClick={() => onScrollToSection('maridajes')}
                  className="transition hover:text-white"
                >
                  Guía de Maridajes
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#E5B973]">
              Garantía del Taller
            </p>
            <ul className="mt-4 space-y-3 text-xs text-[#D1BFB0]">
              <li className="flex items-center gap-2.5">
                <Truck className="h-4 w-4 shrink-0 text-[#E5B973]" />
                Envío refrigerado en 24h · Gratis desde 35 €
              </li>
              <li className="flex items-center gap-2.5">
                <ShieldCheck className="h-4 w-4 shrink-0 text-[#E5B973]" />
                Cacao trazable y autenticación segura con JWT
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#9D8570] sm:flex-row">
          <p>
            Proyecto Full-Stack · React, TypeScript, Tailwind CSS, Motion, Node.js, Express y PostgreSQL.
          </p>

          <button
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/5 px-4 py-2 text-[11px] font-medium uppercase tracking-widest text-[#FAF6F0] transition hover:bg-white/15"
          >
            Volver arriba
            <ArrowUp className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
