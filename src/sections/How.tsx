import { reveal } from '../hooks/useReveal'
import type { Content } from '../content'

export function How({ t }: { t: Content['how'] }) {
  return (
    <section id="como-funciona" aria-labelledby="como-t" className="dark bg-bg text-ink border-y border-line">
      <div className="wrap py-[clamp(80px,10vw,150px)]">
      <span className="kicker" {...reveal()}>{t.kicker}</span>
      <h2 id="como-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
      <ol className="m-0 mt-14 grid list-none gap-10 p-0 md:grid-cols-3 md:gap-8">
        {t.steps.map((s, i) => (
          <li key={s.title} {...reveal(i * 120)} className="line-draw relative pt-6">
            <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
            <h3 className="m-0 mt-3 text-[28px] leading-none font-semibold tracking-[-0.025em]">{s.title}</h3>
            <p className="m-0 mt-4 leading-relaxed text-muted">{s.desc}</p>
          </li>
        ))}
      </ol>
      <div {...reveal()} className="mt-16 grid items-end gap-6 rounded-[22px] bg-ink p-[clamp(28px,4vw,56px)] text-bg md:grid-cols-[auto_1fr] md:gap-14">
        <p className="m-0 font-display text-[clamp(40px,5.5vw,84px)] leading-[0.95] font-semibold tracking-[-0.045em]">
          <span className="marker marker-draw" style={{ '--marker-from': 'var(--bg)' } as React.CSSProperties}>{t.guarantee}</span>
        </p>
        <p className="m-0 max-w-[30em] text-[clamp(16px,1.3vw,19px)] leading-relaxed opacity-75">{t.guaranteeDesc}</p>
      </div>
      </div>
    </section>
  )
}
