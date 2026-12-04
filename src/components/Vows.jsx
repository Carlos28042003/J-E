import { content } from '../content'
import Photo from './Photo'
import AudioPlayer from './AudioPlayer'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

export default function Vows() {
  const { vows, letter } = content
  return (
    <section className="px-6 py-24 md:py-32">
      <SectionTitle title={vows.title} />
      <Reveal className="mx-auto flex max-w-5xl flex-col items-center gap-12 md:flex-row md:items-start md:gap-16">
        <div className="md:w-5/12">
          <Photo src={vows.photo} position={vows.position} alt={vows.title}
            className="mx-auto max-h-[75vh] w-auto max-w-full bg-white p-3 shadow-[0_20px_50px_-20px_rgba(46,42,36,.35)]" />
        </div>
        <div className="md:w-7/12 md:pt-6">
          {vows.paragraphs.map((p, i) => (
            <p key={i} className={`mt-6 leading-[1.9] first:mt-0 ${i === vows.paragraphs.length - 1 ? 'font-serif text-3xl leading-snug italic' : 'text-lg text-ink/90'}`}>{p}</p>
          ))}
          <p className="mt-12 text-lg text-ink/80">{letter.signature}</p>
          <p className="mt-1 font-serif text-3xl italic text-honey">{letter.signedBy}</p>
          {vows.audio && <div className="mt-12"><AudioPlayer src={vows.audio} label={vows.audioLabel} /></div>}
        </div>
      </Reveal>
    </section>
  )
}
