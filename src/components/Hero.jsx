import { content } from '../content'
import Photo from './Photo'

const days = Math.floor((Date.now() - new Date(content.startDate + 'T00:00:00')) / 864e5)

export default function Hero() {
  const { hero } = content
  return (
    <header className="mx-auto flex min-h-screen max-w-6xl flex-col items-center justify-center gap-12 px-6 py-16 md:flex-row md:gap-20">
      <div className="w-full max-w-sm shrink-0 animate-[fadeIn_1.2s_ease] md:order-2">
        <Photo src={hero.photo} alt={hero.title} className="aspect-[4/5] w-full bg-white p-3 shadow-[0_20px_50px_-20px_rgba(46,42,36,.35)]" />
      </div>
      <div className="animate-[fadeIn_1.6s_ease] text-center md:text-left">
        <p className="text-sm text-muted">{hero.dates}</p>
        <h1 className="mt-6 font-serif text-6xl leading-none font-medium md:text-8xl">{hero.title}</h1>
        <div className="mx-auto mt-8 h-px w-16 bg-sun md:mx-0" />
        <p className="mt-8 font-serif text-2xl italic text-muted md:text-3xl">
          6 anos de casados, {days.toLocaleString('pt-PT')} dias.
        </p>
      </div>
    </header>
  )
}
