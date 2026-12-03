import { useState } from 'react'
import { content } from '../content'
import Reveal from './Reveal'

function Envelope({ onOpen, opening, card }) {
  return (
    <div className="flex flex-col items-center">
      <button onClick={onOpen} aria-label="Abrir a carta"
        className="relative aspect-[3/2] w-[min(86vw,440px)] [perspective:1200px] focus:outline-none">
        {/* fundo */}
        <div className="absolute inset-0 rounded-sm bg-[#ece1c9] shadow-[0_30px_60px_-25px_rgba(46,42,36,.45)]" />
        {/* cartão */}
        <div className={`absolute inset-x-5 top-3 bottom-3 z-10 flex items-center justify-center bg-white px-4 text-center transition-transform duration-1000 ease-out ${opening ? '-translate-y-[58%] delay-500' : ''}`}>
          <p className="font-serif text-3xl italic md:text-4xl">{card}</p>
        </div>
        {/* bolso da frente */}
        <div className="absolute inset-0 z-20 rounded-sm bg-[#f5ecda] [clip-path:polygon(0_0,50%_56%,100%_0,100%_100%,0_100%)]" />
        <div className="absolute inset-0 z-20 bg-[#efe4cd] [clip-path:polygon(0_100%,50%_52%,100%_100%)]" />
        {/* aba */}
        <div className={`absolute inset-x-0 top-0 h-[60%] origin-top bg-[#e6d8b9] [clip-path:polygon(0_0,100%_0,50%_100%)] [backface-visibility:hidden] transition-transform duration-700 ease-in-out ${opening ? 'z-0 [transform:rotateX(180deg)]' : 'z-30'}`} />
        {/* selo */}
        <div className={`absolute top-[60%] left-1/2 z-40 flex h-16 w-16 -translate-x-1/2 -translate-y-1/2 items-center justify-center rounded-full bg-sun font-serif text-3xl text-white shadow-[inset_0_0_0_3px_rgba(255,255,255,.35),0_4px_10px_rgba(0,0,0,.2)] transition duration-500 ${opening ? 'scale-75 opacity-0' : ''}`}>
          6
        </div>
      </button>
      <p className={`mt-10 font-serif text-xl italic text-muted transition-opacity duration-500 ${opening ? 'opacity-0' : 'animate-pulse'}`}>
        Toca no envelope
      </p>
    </div>
  )
}

export default function Letter() {
  const { letter } = content
  const [stage, setStage] = useState('closed') // closed → opening → open

  const openLetter = () => {
    if (stage !== 'closed') return
    setStage('opening')
    setTimeout(() => setStage('open'), 1900)
  }

  return (
    <section className="border-t border-line bg-white px-6 py-24 md:py-32">
      <Reveal className="mx-auto max-w-2xl">
        {stage !== 'open' ? (
          <Envelope onOpen={openLetter} opening={stage === 'opening'} card={letter.envelope} />
        ) : (
          <div className="animate-[fadeIn_1s_ease]">
            <p className="font-serif text-3xl italic md:text-4xl">{letter.greeting}</p>
            {letter.paragraphs.map((p, i) =>
              p.startsWith('<<') ? (
                <p key={i} className="mt-14 mb-4 font-serif text-3xl italic md:text-4xl">{p.slice(2, -2)}</p>
              ) : (
                <p key={i} className="mt-6 text-lg leading-[1.9] text-ink/90">{p}</p>
              )
            )}
            <p className="mt-12 text-lg text-ink/80">{letter.signature}</p>
            <p className="mt-1 font-serif text-3xl italic text-honey">{letter.signedBy}</p>
          </div>
        )}
      </Reveal>
    </section>
  )
}
