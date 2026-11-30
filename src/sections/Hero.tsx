import { AgentCard } from '../components/AgentCard'
import { IncomingStream } from '../queue/IncomingStream'
import type { Content, Lang } from '../content'

const CLIENTS = ['Drakkar Expedições', 'Marek Campesatto', 'Grandes Marcas']

export function Hero({ t, agent, queue, lang }: { t: Content['hero']; agent: Content['agent']; queue: Content['queue']; lang: Lang }) {
  return (
    <div className="dark bg-bg text-ink">
      <section
        id="topo"
        aria-labelledby="titulo"
        className="wrap grid grid-cols-[minmax(0,1fr)] items-start gap-[clamp(40px,5vw,80px)] py-[clamp(36px,4.5vw,64px)] lg:grid-cols-[minmax(0,1.05fr)_minmax(0,1fr)]"
      >
        {/* alinhado ao topo: quando o cartão cresce com a resposta, o texto não se mexe */}
        <div className="lg:pt-[clamp(8px,1.5vw,24px)]">
          <span className="kicker rise">{t.kicker}</span>
          <h1 id="titulo" className="m-0 mt-[26px] text-[clamp(42px,4.6vw,72px)] leading-[0.98] font-semibold tracking-[-0.04em]">
            <span className="rise block" style={{ '--d': '60ms' } as React.CSSProperties}>{t.line1}</span>
            <span className="rise block" style={{ '--d': '140ms' } as React.CSSProperties}><span className="marker marker-draw">{t.line2}</span></span>
          </h1>
          <p className="rise m-0 mt-7 max-w-[33em] text-[clamp(18px,1.45vw,21px)] leading-normal text-pretty text-muted" style={{ '--d': '240ms' } as React.CSSProperties}>
            {t.lede}
          </p>
          <ul className="rise m-0 mt-9 grid list-none gap-3 p-0" style={{ '--d': '320ms' } as React.CSSProperties}>
            {t.facts.map(([bold, rest]) => (
              <li key={bold} className="flex items-baseline gap-3 text-[15.5px] text-muted before:h-[1.5px] before:w-3.5 before:flex-none before:-translate-y-1 before:bg-ink before:content-['']">
                <span><b className="font-semibold text-ink">{bold}</b> {rest}</span>
              </li>
            ))}
          </ul>
          <div data-queue-start="" className="rise" style={{ '--d': '420ms' } as React.CSSProperties}>
            <IncomingStream t={queue} />
          </div>
        </div>
        <div className="rise" style={{ '--d': '200ms' } as React.CSSProperties}>
          <AgentCard t={agent} lang={lang} />
        </div>
      </section>

      <aside aria-label={t.clientsLabel} className="border-t border-line">
        <div className="wrap flex min-h-[72px] flex-wrap items-center justify-between gap-x-8 gap-y-3 py-3.5">
          <small className="font-mono text-xs tracking-[0.08em] text-faint uppercase">{t.clientsLabel}</small>
          <ul className="m-0 flex list-none flex-wrap gap-x-9 gap-y-2 p-0 font-display text-[17px] font-semibold tracking-[-0.01em]">
            {CLIENTS.map((c) => <li key={c}>{c}</li>)}
          </ul>
        </div>
      </aside>
    </div>
  )
}
