import { useState } from 'react'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  onClick?: () => void
  loading?: 'lazy' | 'eager'
}

export function SmartImage({
  src,
  alt,
  className = '',
  containerClassName = '',
  onClick,
  loading = 'lazy',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)

  return (
    <div className={`relative overflow-hidden bg-[#EDE3D6] ${containerClassName}`}>
      {!loaded && (
        <div className="pointer-events-none absolute inset-0 overflow-hidden bg-[#EDE3D6]">
          <div className="animate-shimmer h-full w-1/2 bg-gradient-to-r from-transparent via-white/45 to-transparent" />
        </div>
      )}
      <img
        src={src}
        alt={alt}
        loading={loading}
        decoding="async"
        onLoad={() => setLoaded(true)}
        onClick={onClick}
        className={`transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  )
}
