import { reveal } from '../hooks/useReveal'
import type { Content } from '../content'

/* Cada caso é contado pelo mesmo desenho do agente: um fluxo em produção que termina no ciano. */
export function Cases({ t }: { t: Content['cases'] }) {
  return (
    <section id="casos" aria-labelledby="casos-t" className="bg-surface">
      <div className="wrap py-[clamp(80px,10vw,150px)]">
        <span className="kicker" {...reveal()}>{t.kicker}</span>
        <h2 id="casos-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
        <div className="mt-14 grid gap-6">
          {t.items.map((c) => (
            <article key={c.company} {...reveal()} className="grid gap-8 rounded-[22px] border border-line bg-bg p-[clamp(24px,3vw,44px)] lg:grid-cols-[1fr_1.05fr] lg:gap-14">
              <div>
                <span className="font-mono text-xs tracking-[0.08em] text-faint uppercase">{c.segment}</span>
                <h3 className="m-0 mt-3 text-[clamp(28px,2.8vw,40px)] leading-none font-semibold tracking-[-0.03em]">{c.company}</h3>
                <p className="m-0 mt-4 leading-relaxed text-muted">{c.about}</p>
                <h4 className="m-0 mt-8 font-mono text-xs font-medium text-faint">{t.built}</h4>
                <ul className="m-0 mt-3 grid list-none gap-2 p-0">
                  {c.built.map((b) => (
                    <li key={b} className="flex gap-3 text-[15.5px] before:mt-[0.6em] before:h-1.5 before:w-1.5 before:flex-none before:rounded-full before:bg-cyan before:content-['']">{b}</li>
                  ))}
                </ul>
              </div>
              <div className="card p-[clamp(20px,2.4vw,30px)]">
                <div className="flex items-center justify-between gap-3">
                  <span className="font-mono text-xs text-muted">{t.flow}</span>
                  <span className="live">24/7</span>
                </div>
                <ol className="flow flow-draw mt-4" data-reveal="">
                  {c.flow.map((step, i) => (
                    <li key={step} className="!grid-cols-[28px_1fr]" style={{ '--i': i } as React.CSSProperties}>
                      <span className="n">{String(i + 1).padStart(2, '0')}</span>
                      <span className="pt-0.5 text-[15.5px] leading-snug font-medium">{step}</span>
                    </li>
                  ))}
                </ol>
                <div className="mt-5 border-t border-dashed border-line pt-4">
                  <span className="sr-only">{t.stack}: </span>
                  <ul className="m-0 flex list-none flex-wrap gap-1.5 p-0">
                    {c.stack.map((s) => <li key={s} className="tool">{s}</li>)}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
