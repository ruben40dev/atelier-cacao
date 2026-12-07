import { useState } from 'react'
import { CacaoPodMark } from './AtelierIcons'

interface SmartImageProps {
  src: string
  alt: string
  className?: string
  containerClassName?: string
  onClick?: () => void
  loading?: 'lazy' | 'eager'
}

function SmartImageInner({
  src,
  alt,
  className = '',
  containerClassName = '',
  onClick,
  loading = 'lazy',
}: SmartImageProps) {
  const [loaded, setLoaded] = useState(false)
  const [failed, setFailed] = useState(false)

  if (failed) {
    return (
      <div
        className={`flex flex-col items-center justify-center bg-gradient-to-br from-[#2B1911] to-[#170D09] p-4 text-center text-[#E5B973] ${containerClassName}`}
      >
        <CacaoPodMark className="h-8 w-8 opacity-85" />
        <span className="mt-2 line-clamp-2 font-serif text-sm text-[#FAF6F0]">
          {alt}
        </span>
      </div>
    )
  }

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
        onError={() => setFailed(true)}
        onClick={onClick}
        className={`transition-opacity duration-500 ${
          loaded ? 'opacity-100' : 'opacity-0'
        } ${className}`}
      />
    </div>
  )
}

export function SmartImage(props: SmartImageProps) {
  return <SmartImageInner key={props.src} {...props} />
}
