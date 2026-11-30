import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import type { Content } from '../content'

/*
  Topo: as mensagens dos clientes não param de chegar e o contador de "sem resposta" sobe.
  É o retrato do problema antes de qualquer explicação. Decorativo (aria-hidden): o texto da página já conta a história.
*/
const VISIBLE = 6
const FIRST_GAP = 140 // as primeiras chegam juntas
const SLOW_GAP = 950 // depois o ritmo acelera até RUSH_GAP
const RUSH_GAP = 320

type Msg = { id: number; text: string; time: string; indent: number }

export function IncomingStream({ t }: { t: Content['queue'] }) {
  const [msgs, setMsgs] = useState<Msg[]>([])
  const [pending, setPending] = useState(0)
  const listRef = useRef<HTMLOListElement>(null)

  useEffect(() => {
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const make = (id: number): Msg => ({
      id,
      text: t.messages[id % t.messages.length],
      time: `09:${String(12 + Math.floor(id / 2)).padStart(2, '0')}`,
      indent: (id * 37) % 96,
    })
    if (reduce) {
      setMsgs(Array.from({ length: VISIBLE }, (_, i) => make(i)))
      setPending(t.total)
      return
    }
    let id = 0
    let count = 0
    let timer: ReturnType<typeof setTimeout>
    const arrive = () => {
      count = Math.min(t.total, count + 1 + (id % 3)) // às vezes chegam várias de uma vez
      setMsgs((m) => [...m.slice(-(VISIBLE - 1)), make(id)])
      setPending(count)
      id++
      if (count >= t.total) return
      const gap = id < 4 ? FIRST_GAP : Math.max(RUSH_GAP, SLOW_GAP - id * 45)
      timer = setTimeout(arrive, gap)
    }
    timer = setTimeout(arrive, 900)
    return () => clearTimeout(timer)
  }, [t])

  // a lista sobe suavemente quando uma mensagem nova entra embaixo
  useLayoutEffect(() => {
    const list = listRef.current
    const last = list?.lastElementChild as HTMLElement | null
    if (!list || !last || !list.animate) return
    list.animate([{ transform: `translateY(${last.offsetHeight + 8}px)` }, { transform: 'none' }], {
      duration: 420,
      easing: 'cubic-bezier(0.23, 1, 0.32, 1)',
    })
  }, [msgs])

  return (
    <div aria-hidden="true" className="mt-8">
      <p className="m-0 flex items-center gap-2 font-mono text-xs text-muted">
        <span className="h-2 w-2 rounded-full bg-cyan shadow-[0_0_0_3px_rgb(0_229_255/0.2)]" />
        <b data-testid="pending" className="font-medium text-ink tabular-nums">{pending}</b> {t.pending}
      </p>
      <div className="relative mt-3 h-[150px] overflow-hidden [mask-image:linear-gradient(transparent,#000_45%)]">
        <ol ref={listRef} className="absolute inset-x-0 bottom-0 m-0 grid list-none gap-2 p-0">
          {msgs.map((m) => (
            <li key={m.id} className="bubble-in" style={{ marginLeft: m.indent }}>
              <span className="inline-flex items-center gap-2.5 rounded-[14px] rounded-bl-[4px] border border-line bg-surface-2 py-1.5 pr-2.5 pl-3 text-[13.5px] text-ink">
                {m.text}
                <span className="font-mono text-[10.5px] text-faint">{m.time}</span>
                <span className="h-[7px] w-[7px] rounded-full bg-cyan" />
              </span>
            </li>
          ))}
        </ol>
      </div>
    </div>
  )
}
