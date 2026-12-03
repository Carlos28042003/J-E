import { useState } from 'react'

// Imagem com uma caixa simples quando o ficheiro ainda não existe.
export default function Photo({ src, alt = '', className = '', position }) {
  const [failed, setFailed] = useState(false)
  if (!src || failed) {
    return <div className={`flex items-center justify-center bg-cream text-xs text-muted ${className}`}>{src}</div>
  }
  return (
    <img src={src} alt={alt} loading="lazy" onError={() => setFailed(true)}
      style={position ? { objectPosition: position } : undefined} className={`object-cover ${className}`} />
  )
}
