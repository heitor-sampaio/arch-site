import { reveal } from '../hooks/useReveal'
import type { Content } from '../content'

export function About({ t }: { t: Content['about'] }) {
  return (
    <section id="sobre" aria-labelledby="sobre-t" className="dark bg-bg text-ink border-y border-line">
      <div className="wrap grid gap-12 py-[clamp(80px,10vw,150px)] lg:grid-cols-[1.15fr_0.85fr] lg:items-end">
      <div>
        <span className="kicker" {...reveal()}>{t.kicker}</span>
        <h2 id="sobre-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
        {t.body.map((p) => (
          <p key={p} {...reveal(160)} className="m-0 mt-6 max-w-[34em] text-[clamp(17px,1.3vw,19px)] leading-relaxed text-muted">{p}</p>
        ))}
        <p className="m-0 mt-8 text-[15px]">
          <strong className="font-semibold">{t.name}</strong> <span className="text-muted">· {t.role}</span>
        </p>
      </div>
      <ol {...reveal(240)} className="card m-0 list-none p-0">
        {t.principles.map(([title, desc], i) => (
          <li key={title} className="flex gap-5 border-b border-line p-6 last:border-b-0">
            <span className={`grid h-7 w-7 flex-none place-items-center rounded-lg font-mono text-xs ${i === t.principles.length - 1 ? 'bg-cyan text-[#0e0e10]' : 'bg-ink text-bg'}`}>
              {String(i + 1).padStart(2, '0')}
            </span>
            <span>
              <strong className="block font-display text-lg font-semibold tracking-[-0.01em]">{title}</strong>
              <span className="mt-1 block text-[15px] leading-relaxed text-muted">{desc}</span>
            </span>
          </li>
        ))}
      </ol>
      </div>
    </section>
  )
}
