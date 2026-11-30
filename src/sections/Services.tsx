import { reveal } from '../hooks/useReveal'
import type { Content } from '../content'
import { SCENES } from '../scenes'

/* a luz ciano segue o cursor dentro do cartão (só aparece com mouse, ver .spot no CSS) */
function followPointer(e: React.PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect()
  e.currentTarget.style.setProperty('--mx', `${e.clientX - r.left}px`)
  e.currentTarget.style.setProperty('--my', `${e.clientY - r.top}px`)
}

export function Services({ t, scenes }: { t: Content['services']; scenes: Content['scenes'] }) {
  return (
    <section id="servicos" aria-labelledby="servicos-t" className="dark bg-bg text-ink border-y border-line">
      <div className="wrap py-[clamp(80px,10vw,150px)]">
      <span className="kicker" {...reveal()}>{t.kicker}</span>
      <h2 id="servicos-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
      <div {...reveal(160)} className="mt-14 grid grid-cols-[minmax(0,1fr)] gap-px overflow-hidden rounded-[22px] border border-line bg-line md:grid-cols-2">
        {t.items.map((s, i) => {
          const Demo = SCENES[i]
          return (
          <article key={s.title} className="spot flex flex-col bg-bg p-[clamp(26px,3vw,44px)]" onPointerMove={followPointer}>
            <span className="font-mono text-xs text-faint">{String(i + 1).padStart(2, '0')}</span>
            {/* o serviço se demonstra: o problema acontecendo e sendo resolvido */}
            <div className="mt-5">{Demo && <Demo s={scenes} />}</div>
            <h3 className="m-0 mt-7 text-[clamp(26px,2.4vw,34px)] leading-[1.05] font-semibold tracking-[-0.03em]">{s.title}</h3>
            <p className="m-0 mt-4 max-w-[30em] leading-relaxed text-muted">{s.desc}</p>
            <ul className="m-0 mt-auto flex list-none flex-wrap gap-1.5 p-0 pt-8">
              {s.examples.map((e) => <li key={e} className="tool">{e}</li>)}
            </ul>
          </article>
          )
        })}
      </div>
      </div>
    </section>
  )
}
