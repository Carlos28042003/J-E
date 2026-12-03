import { content } from '../content'
import Photo from './Photo'
import Reveal from './Reveal'
import SectionTitle from './SectionTitle'

export default function Dedications() {
  return (
    <section className="px-6 py-24 md:py-32">
      <SectionTitle title={content.dedicationsTitle} />
      <div className="mx-auto max-w-5xl space-y-24 md:space-y-32">
        {content.dedications.map((d, i) => (
          <Reveal key={i}>
            <div className={`flex flex-col items-center gap-10 md:flex-row md:gap-16 ${i % 2 ? 'md:flex-row-reverse' : ''}`}>
              <div className="md:w-1/2">
                <Photo src={d.photo} position={d.position} alt=""
                  className="mx-auto max-h-[75vh] w-auto max-w-full bg-white p-3 shadow-[0_20px_50px_-20px_rgba(46,42,36,.35)]" />
              </div>
              <div className="md:w-1/2">
                {d.paragraphs.map((p, j) => (
                  <p key={j} className="mt-5 font-serif text-2xl leading-snug first:mt-0 md:text-[1.7rem]">{p}</p>
                ))}
              </div>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  )
}
