import { ArrowUp } from 'lucide-react'
import { CacaoPodMark } from './AtelierIcons'

interface FooterProps {
  onScrollToSection: (id: string) => void
  onOpenPrelude: () => void
}

export function Footer({ onScrollToSection, onOpenPrelude }: FooterProps) {
  return (
    <footer className="border-t border-[#E0D6C8] bg-[#0E0805] text-[#DDD0C4]">
      <div className="mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid gap-10 md:grid-cols-12">
          <div className="md:col-span-5">
            <div className="flex items-center gap-3">
              <CacaoPodMark className="h-6 w-6 text-[#D4A86A]" />
              <div>
                <span className="font-serif block text-xl font-medium tracking-[0.06em] text-[#F6F2EB]">
                  Atelier Cacao
                </span>
                <span className="block font-mono text-[9px] uppercase tracking-[0.24em] text-[#B8A89A]">
                  Maison Bean-to-Bar
                </span>
              </div>
            </div>
            <p className="mt-4 max-w-xs text-sm font-light leading-relaxed text-[#C4B4A5]">
              Alta chocolatería artesanal elaborada en pequeños lotes con cacao de finca única.
            </p>
          </div>

          <div className="md:col-span-3">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4A86A]">
              Explorar
            </p>
            <ul className="mt-4 space-y-2.5 text-sm text-[#DDD0C4]">
              <li>
                <button
                  type="button"
                  onClick={onOpenPrelude}
                  className="text-[#D4A86A] transition hover:text-white"
                >
                  Bienvenida del Atelier
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('carta')}
                  className="transition hover:text-white"
                >
                  La Carta
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('quienes-somos')}
                  className="transition hover:text-white"
                >
                  Quiénes Somos
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('oficio')}
                  className="transition hover:text-white"
                >
                  El Oficio
                </button>
              </li>
              <li>
                <button
                  type="button"
                  onClick={() => onScrollToSection('maridajes')}
                  className="transition hover:text-white"
                >
                  Maridajes
                </button>
              </li>
            </ul>
          </div>

          <div className="md:col-span-4">
            <p className="font-mono text-[10px] font-medium uppercase tracking-[0.22em] text-[#D4A86A]">
              Obrador
            </p>
            <ul className="mt-4 space-y-2.5 text-xs font-light text-[#C4B4A5]">
              <li>Envío isotérmico refrigerado en 24h · Gratis desde 35 €</li>
              <li>Tueste lento sin lecitinas ni aromas añadidos</li>
            </ul>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-8 text-xs text-[#B8A89A] sm:flex-row">
          <p>
            © 2026 Atelier Cacao · Desarrollado por{' '}
            <a
              href="https://ruben-fuego.vercel.app"
              target="_blank"
              rel="noopener noreferrer"
              className="font-semibold text-[#F6F2EB] underline decoration-[#D4A86A]/60 underline-offset-4 transition hover:text-[#E4BE80]"
            >
              Rubén Fuego
            </a>
          </p>

          <button
            type="button"
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="inline-flex items-center gap-2 border border-white/15 px-4 py-2 font-mono text-[10px] font-medium uppercase tracking-[0.2em] text-[#F6F2EB] transition hover:border-white/35"
          >
            Subir
            <ArrowUp strokeWidth={1.5} className="h-3.5 w-3.5" />
          </button>
        </div>
      </div>
    </footer>
  )
}
