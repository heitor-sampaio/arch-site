import { Check } from 'lucide-react'
import type { Content } from '../content'
import { Scene } from './Scene'
import { useScene } from './useScene'

/* Follow-up e cobranças: cada pendência se resolve sozinha e o valor em aberto cai até zero. */
const SCHEDULE = [0, 800, 1600, 2400, 2900] // uma etapa por linha + fechamento

export function FlowsScene({ s }: { s: Content['scenes'] }) {
  const { ref, step, done, replay } = useScene(SCHEDULE)
  const { rows, open } = s.flows
  const money = new Intl.NumberFormat(s.locale, { style: 'currency', currency: s.currency, maximumFractionDigits: 0 })
  const total = rows.reduce((sum, r, i) => (i < step ? sum : sum + r.amount), 0)

  return (
    <Scene sceneRef={ref} onReplay={replay}>
      <ul className="m-0 grid list-none gap-1.5 p-0">
        {rows.map((r, i) => {
          const ok = i < step
          return (
            <li key={r.label} className="flex items-center justify-between gap-3 rounded-[10px] border border-line bg-surface-2 px-3 py-2 text-[12.5px]">
              <span className="min-w-0">
                <b className="block font-semibold text-ink">{r.label}</b>
                <span key={String(ok)} className={`bubble-in block truncate font-mono text-[10.5px] ${ok ? 'text-cyan-ink' : 'text-faint'}`}>
                  {ok ? r.after : r.before}
                </span>
              </span>
              {ok ? <Check size={15} className="bubble-in flex-none text-cyan-ink" /> : r.amount > 0 && <span className="flex-none font-mono text-[11px] text-muted">{money.format(r.amount)}</span>}
            </li>
          )
        })}
      </ul>
      <p className="m-0 mt-3 flex items-baseline justify-between font-mono text-[11px] text-faint">
        {open}
        <b data-testid="open-total" key={total} className={`bubble-in font-display text-lg font-semibold tabular-nums ${done ? 'text-cyan-ink' : 'text-ink'}`}>
          {money.format(total)}
        </b>
      </p>
    </Scene>
  )
}
