interface IconProps {
  className?: string
}

/** Emblema minimalista de la casa: contorno único de cacao y eje central. */
export function CacaoPodMark({ className = 'h-5 w-5' }: IconProps) {
  return (
    <svg viewBox="0 0 32 32" fill="none" aria-hidden="true" className={className}>
      <path
        d="M16 4.2C11.4 8.7 8.4 13.6 8.4 18.8C8.4 23.6 11.7 27.2 16 28.1C20.3 27.2 23.6 23.6 23.6 18.8C23.6 13.6 20.6 8.7 16 4.2Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M16 5.2V27.6" stroke="currentColor" strokeWidth="1" strokeLinecap="round" strokeOpacity="0.85" />
    </svg>
  )
}

/** Bolsa boutique de líneas finas. */
export function AtelierBagIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 8.5H19L20 20.5H4L5 8.5Z"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinejoin="round"
      />
      <path
        d="M8.5 8.5V6.8C8.5 4.867 10.067 3.3 12 3.3C13.933 3.3 15.5 4.867 15.5 6.8V8.5"
        stroke="currentColor"
        strokeWidth="1.45"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Icono botánico de origen en finca. */
export function CacaoOriginIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 20.5C12 20.5 18 15.3 18 10C18 6.686 15.314 4 12 4C8.686 4 6 6.686 6 10C6 15.3 12 20.5 12 20.5Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path
        d="M12 7.2C10.5 8.7 9.8 10.1 9.8 11.4C9.8 12.7 10.8 13.7 12 13.9C13.2 13.7 14.2 12.7 14.2 11.4C14.2 10.1 13.5 8.7 12 7.2Z"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Molino de piedra para el conchado de 48 horas. */
export function StoneMillIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.35" />
      <circle cx="12" cy="12" r="2.7" stroke="currentColor" strokeWidth="1.35" />
      <path d="M12 3.5V9.3M12 14.7V20.5M3.5 12H9.3M14.7 12H20.5" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
    </svg>
  )
}

/** Cristalización del templado sobre mármol y onza de tableta. */
export function MarbleTemperIcon({ className = 'h-6 w-6' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="4" y="4" width="16" height="16" rx="1.5" stroke="currentColor" strokeWidth="1.35" />
      <path d="M12 4V20M4 12H20" stroke="currentColor" strokeWidth="1.15" />
      <rect x="6.5" y="6.5" width="3" height="3" stroke="currentColor" strokeWidth="1" />
      <rect x="14.5" y="14.5" width="3" height="3" stroke="currentColor" strokeWidth="1" />
    </svg>
  )
}

/** Taza espresso fina para maridaje. */
export function TastingCupIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M5 9H16V14C16 16.761 13.761 19 11 19H10C7.239 19 5 16.761 5 14V9Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M16 10.5H17.8C19.015 10.5 20 11.485 20 12.7C20 13.915 19.015 14.9 17.8 14.9H16"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinecap="round"
      />
      <path d="M9 4.5C9 5.5 9.8 6 9.8 6.8M12.5 4C12.5 5 13.3 5.5 13.3 6.3" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

/** Gota / crema de cacao suave para sobremesa. */
export function SweetCreamIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12 3.5C12 3.5 6.5 10.2 6.5 14.5C6.5 17.538 8.962 20 12 20C15.038 20 17.5 17.538 17.5 14.5C17.5 10.2 12 3.5 12 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path
        d="M9.8 14.8C9.8 16.2 10.8 17.2 12 17.3"
        stroke="currentColor"
        strokeWidth="1.25"
        strokeLinecap="round"
      />
    </svg>
  )
}

/** Hoja de té y cítrico para infusiones. */
export function BotanicalLeafIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M19.5 4.5C12 4.5 5.5 8.8 5.5 16.5C5.5 17.6 5.7 18.6 6 19.5C6.9 19.8 7.9 20 9 20C16.7 20 19.5 13 19.5 4.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M5.5 19.5C9.2 15.8 12.8 12.2 16 8.8" stroke="currentColor" strokeWidth="1.25" strokeLinecap="round" />
    </svg>
  )
}

/** Copa fina de cata para vinos y especias. */
export function WineGlassIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7.5 4H16.5L15.8 10.2C15.5 12.6 13.9 14 12 14C10.1 14 8.5 12.6 8.2 10.2L7.5 4Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
      <path d="M12 14V20M8.5 20H15.5" stroke="currentColor" strokeWidth="1.4" strokeLinecap="round" />
    </svg>
  )
}

/** Llama de cacao puro de alto porcentaje. */
export function PureFlameIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M12.3 3.5C12.3 3.5 17.5 8.1 17.5 13.6C17.5 17.135 15.038 20 12 20C8.962 20 6.5 17.135 6.5 13.6C6.5 11.2 7.8 8.9 9.2 7.5C9.3 9.2 10.2 10.3 11.2 10.5C10.8 8.2 11.2 5.6 12.3 3.5Z"
        stroke="currentColor"
        strokeWidth="1.4"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Tableta artesanal segmentada para la Carta. */
export function ChocolateBarIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <rect x="4.5" y="3" width="15" height="18" rx="1.2" stroke="currentColor" strokeWidth="1.35" />
      <path d="M4.5 9H19.5M4.5 15H19.5M9.5 3V21M14.5 3V21" stroke="currentColor" strokeWidth="1.15" />
    </svg>
  )
}

/** Sello arquitectónico minimalista de la Maison. */
export function MaisonSealIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <circle cx="12" cy="12" r="8.5" stroke="currentColor" strokeWidth="1.2" />
      <path
        d="M12 6.8C9.9 8.8 8.8 10.8 8.8 12.9C8.8 15 10.2 16.6 12 17C13.8 16.6 15.2 15 15.2 12.9C15.2 10.8 14.1 8.8 12 6.8Z"
        stroke="currentColor"
        strokeWidth="1.2"
        strokeLinejoin="round"
      />
    </svg>
  )
}

/** Documento de cata minimalista para descargar la carta en PDF. */
export function CartaPdfIcon({ className = 'h-4 w-4' }: IconProps) {
  return (
    <svg viewBox="0 0 24 24" fill="none" aria-hidden="true" className={className}>
      <path
        d="M7 3.8H14.2L17.8 7.4V20.2H7V3.8Z"
        stroke="currentColor"
        strokeWidth="1.35"
        strokeLinejoin="round"
      />
      <path d="M12 10.5V16M12 16L9.7 13.7M12 16L14.3 13.7" stroke="currentColor" strokeWidth="1.35" strokeLinecap="round" strokeLinejoin="round" />
    </svg>
  )
}
