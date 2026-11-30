import type { Content } from '../content'
import { Scene } from './Scene'
import { useScene, within } from './useScene'

/* Editais: a IA lê todos, descarta o que não serve e entrega só os que valem a proposta. */
const READ_FROM = 300
const READ_TO = 1900
const SCHEDULE = [0, READ_FROM, READ_TO, 2300] // parado → lendo → resultado

export function DocsScene({ s }: { s: Content['scenes'] }) {
  const { ref, step, elapsed, replay } = useScene(SCHEDULE)
  const t = s.docs
  const read = Math.round(within(elapsed, READ_FROM, READ_TO) * t.total)
  const struck = Math.floor((read / t.total) * (t.names.length + 1))

  return (
    <Scene sceneRef={ref} onReplay={replay}>
      <p className="m-0 flex items-center justify-between font-mono text-[11px] text-faint">
        <span>
          <b data-testid="read-count" className="font-medium text-ink tabular-nums">{read}</b>/{t.total} {t.read}
        </span>
        {step >= 2 && <span className="bubble-in text-cyan-ink">{t.result}</span>}
      </p>
      <div className="mt-2 h-1 overflow-hidden rounded-full bg-surface-2">
        <div className="h-full origin-left bg-cyan" style={{ transform: `scaleX(${read / t.total})` }} />
      </div>
      {step < 2 ? (
        <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
          {t.names.map((n, i) => (
            <li key={n} className={`truncate text-[12.5px] transition-colors duration-300 ${i < struck ? 'text-faint line-through' : 'text-ink'}`}>{n}</li>
          ))}
        </ul>
      ) : (
        <ul className="m-0 mt-3 grid list-none gap-1.5 p-0">
          {t.matches.map(([name, fit], i) => (
            <li key={name} className="bubble-in flex items-center justify-between gap-3 rounded-[10px] border border-cyan/50 bg-cyan/10 px-3 py-2 text-[12.5px]" style={{ animationDelay: `${i * 120}ms` }}>
              <b className="truncate font-semibold text-ink">{name}</b>
              <span className="flex-none font-mono text-[10.5px] text-cyan-ink">{fit}</span>
            </li>
          ))}
        </ul>
      )}
    </Scene>
  )
}
