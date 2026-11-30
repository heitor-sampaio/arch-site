import { reveal } from '../hooks/useReveal'
import { ArrowUpRight } from 'lucide-react'
import { CALENDAR_URL, type Content } from '../content'
import { AnsweredList } from '../queue/AnsweredList'

export function Contact({ t, queue }: { t: Content['contact']; queue: Content['queue'] }) {
  return (
    <section id="contato" data-queue-end="" aria-labelledby="contato-t" className="dark bg-bg text-ink border-y border-line">
      <div className="wrap py-[clamp(80px,10vw,150px)]">
      <div className="grid gap-12 lg:grid-cols-[0.85fr_1.15fr]">
        <div>
          <span className="kicker" {...reveal()}>{t.kicker}</span>
          <h2 id="contato-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
          <p {...reveal(160)} className="m-0 mt-6 max-w-[30em] text-[clamp(17px,1.3vw,19px)] leading-relaxed text-muted">{t.desc}</p>
          <a className="btn btn-ghost mt-8" href={CALENDAR_URL} target="_blank" rel="noopener noreferrer">
            {t.open} <ArrowUpRight className="arrow" size={16} aria-hidden="true" />
          </a>
          <AnsweredList t={queue} />
        </div>
        <div {...reveal(200)} className="card relative min-h-[640px] overflow-hidden">
          <p className="absolute inset-0 m-0 grid place-items-center font-mono text-sm text-faint">{t.loading}</p>
          <iframe src={CALENDAR_URL} title={t.calendarTitle} loading="lazy" className="relative h-[640px] w-full border-0" />
        </div>
      </div>
      </div>
    </section>
  )
}
