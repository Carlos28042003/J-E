import { content } from '../content'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

export default function Prayer() {
  const { prayer } = content
  return (
    <section className="bg-cream px-6 py-24 md:py-32">
      <SectionTitle title={prayer.title} />
      <Reveal className="mx-auto max-w-2xl text-center">
        {prayer.paragraphs.map((p, i) => (
          <p key={i} className="mt-6 font-serif text-2xl leading-snug italic md:text-3xl">{p}</p>
        ))}
        <p className="mt-14 font-serif text-3xl text-honey md:text-4xl">{prayer.closing}</p>
      </Reveal>
    </section>
  )
}
