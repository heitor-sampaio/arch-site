import { reveal } from '../hooks/useReveal'
import { useSeen } from '../hooks/useSeen'
import type { Content } from '../content'

/* As tarefas são riscadas uma a uma quando a lista entra na tela: é o que a ARCH tira da mesa. */
export function Problem({ t }: { t: Content['problem'] }) {
  const { ref, seen } = useSeen<HTMLUListElement>()
  return (
    <section aria-labelledby="problema" className="bg-surface">
      <div className="wrap grid gap-12 py-[clamp(80px,10vw,150px)] lg:grid-cols-[0.9fr_1.1fr]">
        <div>
          <span className="kicker" {...reveal()}>{t.kicker}</span>
          <h2 id="problema" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
        </div>
        <div>
          <ul ref={ref} data-seen={seen ? '' : undefined} className="m-0 grid list-none gap-4 p-0">
            {t.tasks.map((task, i) => (
              <li key={task} className="border-b border-line pb-4 font-display text-[clamp(22px,2.2vw,32px)] leading-[1.2] font-medium tracking-[-0.02em]">
                <span className="strike" style={{ '--d': `${i * 260 + 200}ms` } as React.CSSProperties}>{task}</span>
              </li>
            ))}
          </ul>
          <p {...reveal(200)} className="m-0 mt-10 max-w-[34em] text-[clamp(17px,1.3vw,19px)] leading-relaxed text-muted">{t.close}</p>
        </div>
      </div>
    </section>
  )
}
