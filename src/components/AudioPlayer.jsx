import { useRef, useState } from 'react'

const fmt = s => (isFinite(s) ? `${Math.floor(s / 60)}:${String(Math.floor(s % 60)).padStart(2, '0')}` : '0:00')

export default function AudioPlayer({ src, label }) {
  const audio = useRef(null)
  const [playing, setPlaying] = useState(false)
  const [time, setTime] = useState(0)
  const [duration, setDuration] = useState(0)

  const toggle = () => {
    const a = audio.current
    if (a.paused) a.play(); else a.pause()
  }
  const seek = e => {
    const r = e.currentTarget.getBoundingClientRect()
    const a = audio.current
    if (duration) a.currentTime = ((e.clientX - r.left) / r.width) * duration
  }

  return (
    <div className="flex items-center gap-4 border border-line bg-white px-4 py-3">
      <audio ref={audio} src={src} preload="metadata"
        onPlay={() => setPlaying(true)} onPause={() => setPlaying(false)} onEnded={() => setPlaying(false)}
        onTimeUpdate={e => setTime(e.currentTarget.currentTime)}
        onLoadedMetadata={e => setDuration(e.currentTarget.duration)} />
      <button onClick={toggle} aria-label={playing ? 'Pausar' : 'Ouvir'}
        className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-sun text-white transition hover:bg-honey">
        {playing
          ? <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><rect x="2" y="1" width="3.5" height="12" /><rect x="8.5" y="1" width="3.5" height="12" /></svg>
          : <svg width="14" height="14" viewBox="0 0 14 14" fill="currentColor"><path d="M3 1l10 6-10 6z" /></svg>}
      </button>
      <div className="min-w-0 flex-1">
        <p className="truncate font-serif text-lg italic">{label}</p>
        <div className="mt-1 flex items-center gap-3">
          <div onClick={seek} className="h-1 flex-1 cursor-pointer bg-line">
            <div className="h-full bg-sun" style={{ width: duration ? `${(time / duration) * 100}%` : 0 }} />
          </div>
          <span className="text-xs text-muted tabular-nums">{fmt(time)} / {fmt(duration)}</span>
        </div>
      </div>
    </div>
  )
}
