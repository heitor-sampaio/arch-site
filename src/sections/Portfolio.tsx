import { ArrowUpRight } from 'lucide-react'
import { reveal } from '../hooks/useReveal'
import { SITES, SYSTEMS, type Project } from '../portfolio'
import type { Content } from '../content'

/* Prova concreta depois do discurso de SEO/GEO: os sites e sistemas que já estão no ar. */
export function Portfolio({ t }: { t: Content['portfolio'] }) {
  return (
    <section id="portfolio" aria-labelledby="portfolio-t" className="bg-surface">
      <div className="wrap py-[clamp(80px,10vw,150px)]">
        <span className="kicker" {...reveal()}>{t.kicker}</span>
        <h2 id="portfolio-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>

        <section aria-labelledby="portfolio-sites" className="mt-16">
          <Heading id="portfolio-sites" title={t.sites.title} desc={t.sites.desc} />
          <ul className="m-0 mt-8 grid list-none grid-cols-[minmax(0,1fr)] gap-x-8 gap-y-12 p-0 md:grid-cols-2">
            {SITES.map((p, i) => {
              const item = t.sites.items[p.id]
              return (
                <li key={p.id} {...reveal((i % 2) * 120)}>
                  <a href={p.url} target="_blank" rel="noopener noreferrer" className="pcard group block text-ink no-underline">
                    <Preview project={p} alt={`${t.sites.previewAlt} ${item.name}`} />
                    <div className="mt-4 flex items-start justify-between gap-4">
                      <div>
                        <h4 className="m-0 font-display text-xl font-semibold tracking-[-0.015em]">{item.name}</h4>
                        <p className="m-0 mt-1 text-[15px] text-muted">{item.segment}</p>
                      </div>
                      <span className="flex flex-none items-center gap-1.5 pt-1 text-[14px] font-semibold">
                        {t.sites.open} <ArrowUpRight className="arrow" size={16} aria-hidden="true" />
                      </span>
                    </div>
                    {p.concept && <span className="tool mt-3 inline-block">{t.sites.concept}</span>}
                  </a>
                </li>
              )
            })}
          </ul>
        </section>

        <section aria-labelledby="portfolio-systems" className="mt-24">
          <Heading id="portfolio-systems" title={t.systems.title} desc={t.systems.desc} />
          {SYSTEMS.map((p) => {
            const item = t.systems.items[p.id]
            return (
              <a
                key={p.id}
                {...reveal()}
                href={p.url}
                target="_blank"
                rel="noopener noreferrer"
                className="pcard group dark mt-8 grid grid-cols-[minmax(0,1fr)] items-center gap-10 rounded-[22px] bg-bg p-[clamp(24px,3.5vw,48px)] text-ink no-underline lg:grid-cols-[minmax(0,0.85fr)_minmax(0,1.15fr)]"
              >
                <div>
                  <span className="font-mono text-xs tracking-[0.08em] text-faint uppercase">{item.segment}</span>
                  <h4 className="m-0 mt-3 font-display text-[clamp(32px,3.4vw,48px)] leading-none font-semibold tracking-[-0.035em]">{item.name}</h4>
                  <p className="m-0 mt-5 max-w-[32em] leading-relaxed text-muted">{item.desc}</p>
                  <ul className="m-0 mt-6 flex list-none flex-wrap gap-1.5 p-0">
                    {item.features.map((f) => <li key={f} className="tool">{f}</li>)}
                  </ul>
                  <span className="btn btn-cyan mt-8">
                    {t.systems.open} {item.name} <ArrowUpRight className="arrow" size={16} aria-hidden="true" />
                  </span>
                </div>
                <Preview project={p} alt={`${t.systems.previewAlt} ${item.name}`} />
              </a>
            )
          })}
        </section>
      </div>
    </section>
  )
}

function Heading({ id, title, desc }: { id: string; title: string; desc: string }) {
  return (
    <div {...reveal()} className="grid gap-3 border-t border-line pt-6 md:grid-cols-[0.6fr_1fr] md:gap-10">
      <h3 id={id} className="m-0 text-[clamp(26px,2.4vw,34px)] leading-none font-semibold tracking-[-0.03em]">{title}</h3>
      <p className="m-0 max-w-[36em] leading-relaxed text-muted">{desc}</p>
    </div>
  )
}

/** Captura do topo da página numa moldura de navegador, com o endereço real. */
function Preview({ project, alt }: { project: Project; alt: string }) {
  const address = project.url.replace(/^https:\/\/(www\.)?/, '').replace(/\/$/, '')
  return (
    <div className="overflow-hidden rounded-[14px] border border-line bg-surface-2 shadow-[var(--shadow)]">
      <div className="flex items-center gap-3 border-b border-line px-3.5 py-2.5">
        <span className="flex gap-1.5" aria-hidden="true">
          {[0, 1, 2].map((i) => <i key={i} className="h-2 w-2 rounded-full bg-line" />)}
        </span>
        <span className="truncate font-mono text-[11px] text-faint">{address}</span>
      </div>
      <div className="overflow-hidden">
        <img src={import.meta.env.BASE_URL + project.image} alt={alt} width={790} height={474} loading="lazy" decoding="async" className="pcard-img block aspect-[5/3] w-full object-cover object-top" />
      </div>
    </div>
  )
}
