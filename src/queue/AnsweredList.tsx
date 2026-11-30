import { CheckCheck } from 'lucide-react'
import { reveal } from '../hooks/useReveal'
import type { Content } from '../content'

/** No contato, as mesmas mensagens do topo — agora respondidas. */
export function AnsweredList({ t }: { t: Content['queue'] }) {
  const seconds = [3, 4, 2, 5]
  return (
    <div aria-hidden="true" className="mt-12 hidden lg:block">
      <p {...reveal()} className="m-0 font-mono text-xs text-muted">{t.answeredTitle}</p>
      <ol className="m-0 mt-4 grid list-none gap-2 p-0">
        {t.messages.slice(0, 4).map((m, i) => (
          <li key={m} {...reveal(120 + i * 90)} style={{ marginLeft: (i * 37) % 96, '--d': `${120 + i * 90}ms` } as React.CSSProperties}>
            <span className="inline-flex items-center gap-2.5 rounded-[14px] rounded-bl-[4px] border border-line bg-surface-2 py-1.5 pr-2.5 pl-3 text-[13.5px] text-muted">
              <span>{m}</span>
              <span className="font-mono text-[10.5px] text-faint">{t.answeredIn} {seconds[i]}s</span>
              <CheckCheck size={14} className="text-cyan-ink" />
            </span>
          </li>
        ))}
      </ol>
    </div>
  )
}
