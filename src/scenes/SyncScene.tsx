import type { Content } from '../content'
import { Bubble, Scene } from './Scene'
import { useScene, within } from './useScene'

/* Integração: o que hoje é digitado à mão (e com erro) passa a cair sozinho na planilha. */
const SCHEDULE = [0, 1700, 2300] // digitando à mão → sincroniza → pronto

export function SyncScene({ s }: { s: Content['scenes'] }) {
  const { ref, step, elapsed, replay } = useScene(SCHEDULE)
  const t = s.sync
  const typed = t.typo.slice(0, Math.round(within(elapsed, 200, 1500) * t.typo.length))
  const synced = step >= 1

  return (
    <Scene sceneRef={ref} onReplay={replay}>
      <Bubble>{t.message}</Bubble>
      <table className="mt-3 w-full border-collapse text-left text-[12px]">
        <thead>
          <tr>{t.cols.map((c) => <th key={c} className="border-b border-line pb-1 font-mono text-[10.5px] font-normal text-faint">{c}</th>)}</tr>
        </thead>
        <tbody>
          {synced ? (
            t.rows.map((row, i) => (
              <tr key={row[0]} className="bubble-in" style={{ animationDelay: `${i * 110}ms` }}>
                {row.map((cell, j) => <td key={j} className="border-b border-line py-1 text-ink">{cell}</td>)}
              </tr>
            ))
          ) : (
            <tr>
              <td className="border-b border-line py-1 text-ink">
                <span className="bg-[rgb(255_80_80/0.18)]">{typed}</span>
                <i className="caret" />
              </td>
              <td className="border-b border-line" />
              <td className="border-b border-line" />
            </tr>
          )}
        </tbody>
      </table>
      <p className="m-0 mt-2.5 flex items-center gap-2 font-mono text-[10.5px]">
        {step >= 2 ? (
          <span className="bubble-in flex items-center gap-2 text-cyan-ink">
            <span className="h-1.5 w-1.5 rounded-full bg-cyan" /> {t.synced}
          </span>
        ) : (
          <span className="text-faint">{t.manual}…</span>
        )}
      </p>
    </Scene>
  )
}
