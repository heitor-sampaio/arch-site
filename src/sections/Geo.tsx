import { reveal } from '../hooks/useReveal'
import { Sparkles } from 'lucide-react'
import { useSeen } from '../hooks/useSeen'
import type { Content } from '../content'

/*
  Seção escura de propósito (classe `dark` local): é a virada do "o que a IA faz pela sua operação"
  para "como a IA encontra a sua empresa". A demonstração é uma resposta de assistente que cita o site do cliente.
*/
export function Geo({ t }: { t: Content['geo'] }) {
  const { ref, seen } = useSeen<HTMLDivElement>(0.4)
  const on = (i: number) => ({ 'data-in': seen ? '' : undefined, style: { transitionDelay: `${i * 140}ms` } })

  return (
    <section id="seo-geo" aria-labelledby="geo-t" className="dark bg-bg text-ink border-y border-line">
      <div className="wrap grid gap-14 py-[clamp(80px,10vw,150px)] lg:grid-cols-[1fr_1fr] lg:items-center">
        <div>
          <span className="kicker" {...reveal()}>{t.kicker}</span>
          <h2 id="geo-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
          <p {...reveal(160)} className="m-0 mt-6 max-w-[34em] text-[clamp(17px,1.3vw,19px)] leading-relaxed text-muted">{t.lede}</p>
          <dl {...reveal(240)} className="m-0 mt-10 grid gap-x-8 gap-y-6 sm:grid-cols-2">
            {t.points.map(([title, desc]) => (
              <div key={title} className="border-t border-line pt-4">
                <dt className="font-display text-lg font-semibold tracking-[-0.01em]">{title}</dt>
                <dd className="m-0 mt-1.5 text-[15px] leading-relaxed text-muted">{desc}</dd>
              </div>
            ))}
          </dl>
          <p className="m-0 mt-8 font-mono text-xs text-faint">{t.proof}</p>
        </div>

        <div ref={ref} {...reveal(200)} className="card overflow-hidden" aria-label={t.demo.label}>
          <div className="flex items-center gap-2 border-b border-line px-[22px] py-4 font-mono text-[13px] text-muted">
            <Sparkles size={14} aria-hidden="true" /> {t.demo.label}
          </div>
          <div className="p-[clamp(22px,2.6vw,34px)]">
            <p className="m-0 ml-auto w-fit max-w-[85%] rounded-[16px] rounded-br-[4px] bg-surface-2 px-4 py-3 text-[15.5px]">{t.demo.question}</p>
            <div className="mt-6 grid gap-3 text-[16px] leading-relaxed">
              {t.demo.answer.map((line, i) => (
                <p key={line} className="step-enter m-0" {...on(i)}>
                  {i === 0 ? <Highlight text={line} /> : line}
                  {i === 0 && <sup className="ml-0.5 font-mono text-[11px] text-cyan-ink">1</sup>}
                </p>
              ))}
            </div>
            <div className="step-enter mt-7 border-t border-dashed border-line pt-5" {...on(t.demo.answer.length)}>
              <small className="font-mono text-[11.5px] text-faint">{t.demo.sources}</small>
              <ol className="m-0 mt-3 grid list-none gap-2 p-0">
                {t.demo.sourceList.map((src, i) => (
                  <li
                    key={src}
                    className={`flex items-center justify-between gap-3 rounded-[12px] border px-3.5 py-2.5 text-[14px] ${
                      i === 0 ? 'border-cyan bg-cyan/10 font-semibold' : 'border-line text-muted'
                    }`}
                  >
                    <span className="flex items-center gap-2.5">
                      <span className="font-mono text-[11px] text-faint">{i + 1}</span>
                      {src}
                    </span>
                    {i === 0 && <span className="live">{t.demo.cited}</span>}
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/** Destaca o nome da empresa ("Sua Empresa" / "Your Company") com o marca-texto. */
function Highlight({ text }: { text: string }) {
  const name = /Sua Empresa|Your Company/.exec(text)
  if (!name) return <>{text}</>
  const [before, after] = [text.slice(0, name.index), text.slice(name.index + name[0].length)]
  return (
    <>
      {before}
      <span className="marker font-semibold whitespace-nowrap">{name[0]}</span>
      {after}
    </>
  )
}
