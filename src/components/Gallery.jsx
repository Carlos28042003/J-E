import { useCallback, useEffect, useRef, useState } from 'react'
import { content } from '../content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

// Todas as fotos da pasta src/galeria/ entram automaticamente na galeria.
const files = import.meta.glob('../galeria/*.{jpg,jpeg,png,webp,JPG,JPEG,PNG,WEBP}', {
  eager: true,
  query: '?url',
  import: 'default',
})

// Ordem: fotos "antiga" primeiro, depois números (1, 2, 3…), depois o resto.
function sortKey(name) {
  const n = name.toLowerCase()
  const num = parseInt(n.match(/\d+/)?.[0] ?? '0', 10)
  if (n.startsWith('antiga')) return [0, num, n]
  if (/^\d/.test(n)) return [1, num, n]
  return [2, 0, n]
}

const photos = Object.entries(files)
  .map(([path, url]) => {
    const name = path.split('/').pop()
    return { name, url, caption: content.galleryCaptions?.[name] ?? '' }
  })
  .sort((a, b) => {
    const ka = sortKey(a.name), kb = sortKey(b.name)
    return ka[0] - kb[0] || ka[1] - kb[1] || ka[2].localeCompare(kb[2])
  })

function Lightbox({ index, setIndex, autoplay }) {
  const [playing, setPlaying] = useState(autoplay)
  const touchX = useRef(null)
  const thumbs = useRef(null)
  const total = photos.length
  const next = useCallback(() => setIndex(i => (i + 1) % total), [setIndex, total])
  const prev = useCallback(() => setIndex(i => (i - 1 + total) % total), [setIndex, total])
  const close = useCallback(() => setIndex(null), [setIndex])

  useEffect(() => {
    const onKey = e => {
      if (e.key === 'Escape') close()
      if (e.key === 'ArrowRight') next()
      if (e.key === 'ArrowLeft') prev()
      if (e.key === ' ') { e.preventDefault(); setPlaying(p => !p) }
    }
    window.addEventListener('keydown', onKey)
    document.body.style.overflow = 'hidden'
    return () => { window.removeEventListener('keydown', onKey); document.body.style.overflow = '' }
  }, [next, prev, close])

  useEffect(() => {
    if (!playing) return
    const id = setInterval(next, 3500)
    return () => clearInterval(id)
  }, [playing, next])

  useEffect(() => {
    thumbs.current?.children[index]?.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' })
  }, [index])

  const photo = photos[index]

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-ink/95"
      onTouchStart={e => (touchX.current = e.touches[0].clientX)}
      onTouchEnd={e => {
        if (touchX.current === null) return
        const dx = e.changedTouches[0].clientX - touchX.current
        if (Math.abs(dx) > 50) (dx < 0 ? next : prev)()
        touchX.current = null
      }}>
      {/* barra de topo */}
      <div className="flex items-center justify-between px-4 py-3 text-paper/80 md:px-8">
        <span className="font-serif text-sm tracking-widest">{index + 1} / {total}</span>
        <div className="flex items-center gap-2">
          <button onClick={() => setPlaying(p => !p)}
            className="rounded-full border border-paper/30 px-4 py-1.5 text-sm transition hover:bg-paper/10">
            {playing ? '❚❚ Pausar' : '▶ Apresentação'}
          </button>
          <button onClick={close} aria-label="Fechar" className="px-3 text-3xl leading-none transition hover:text-white">×</button>
        </div>
      </div>

      {/* foto */}
      <div className="relative flex min-h-0 flex-1 items-center justify-center px-2 md:px-20" onClick={close}>
        <button aria-label="Anterior" onClick={e => { e.stopPropagation(); prev() }}
          className="absolute left-2 z-10 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/25 md:left-6 md:flex">‹</button>
        <figure key={photo.url} className="flex h-full max-w-full flex-col items-center justify-center animate-[fadeIn_.5s_ease]" onClick={e => e.stopPropagation()}>
          <img src={photo.url} alt={photo.caption} className="max-h-full max-w-full rounded-lg object-contain shadow-2xl" />
          {photo.caption && <figcaption className="mt-3 text-center font-serif text-xl italic text-paper/90">{photo.caption}</figcaption>}
        </figure>
        <button aria-label="Seguinte" onClick={e => { e.stopPropagation(); next() }}
          className="absolute right-2 z-10 hidden h-12 w-12 items-center justify-center rounded-full bg-white/10 text-3xl text-white transition hover:bg-white/25 md:right-6 md:flex">›</button>
      </div>

      {/* miniaturas */}
      <div ref={thumbs} className="flex gap-2 overflow-x-auto px-4 py-4 [scrollbar-width:none]">
        {photos.map((p, i) => (
          <button key={p.url} onClick={() => setIndex(i)}
            className={`h-16 w-16 shrink-0 overflow-hidden rounded-md transition md:h-20 md:w-20 ${i === index ? 'ring-2 ring-sun opacity-100' : 'opacity-40 hover:opacity-80'}`}>
            <img src={p.url} alt="" loading="lazy" className="h-full w-full object-cover" />
          </button>
        ))}
      </div>
    </div>
  )
}

export default function Gallery() {
  const [open, setOpen] = useState(null)
  const [autoplay, setAutoplay] = useState(false)
  if (!photos.length) return null

  return (
    <section className="bg-cream px-4 py-24 md:px-6 md:py-32">
      <SectionTitle title={content.galleryTitle} />

      <div className="mx-auto max-w-6xl columns-2 gap-4 md:columns-3 md:gap-6 lg:columns-4">
        {photos.map((p, i) => (
          <Reveal key={p.url} delay={(i % 4) * 100} className="mb-4 break-inside-avoid md:mb-6">
            <button onClick={() => { setAutoplay(false); setOpen(i) }}
              className="group block w-full bg-white p-2 text-left shadow-[0_10px_30px_-15px_rgba(46,42,36,.3)] transition duration-500 hover:-translate-y-1 hover:shadow-[0_20px_40px_-15px_rgba(46,42,36,.4)]">
              <img src={p.url} alt={p.caption} loading="lazy" className="w-full" />
              {p.caption && <p className="px-1 pt-3 pb-1 font-serif text-lg italic text-muted">{p.caption}</p>}
            </button>
          </Reveal>
        ))}
      </div>

      <div className="mt-14 text-center">
        <button onClick={() => { setAutoplay(true); setOpen(0) }}
          className="border-b border-sun pb-1 font-serif text-xl italic transition hover:text-honey">
          Ver todas, uma a uma
        </button>
      </div>

      {open !== null && <Lightbox index={open} setIndex={setOpen} autoplay={autoplay} />}
    </section>
  )
}
