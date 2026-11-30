import { useEffect, useState } from 'react'
import { Check } from 'lucide-react'
import { progressBetween, remaining } from './queue'
import type { Content } from '../content'

/*
  Enquanto a pessoa lê, a fila vai sendo respondida: o contador desce do topo até o contato, onde zera.
  Aparece só depois que a fila do topo sai da tela.
*/
export function QueuePill({ t }: { t: Content['queue'] }) {
  const [state, setState] = useState({ visible: false, left: t.total })

  useEffect(() => {
    let raf = 0
    const update = () => {
      raf = 0
      const from = document.querySelector('[data-queue-start]')
      const to = document.querySelector('[data-queue-end]')
      if (!from || !to) return
      const start = from.getBoundingClientRect().bottom + scrollY
      const end = to.getBoundingClientRect().top + scrollY - innerHeight * 0.5
      const progress = progressBetween(scrollY, start, end)
      setState({ visible: scrollY > start, left: remaining(t.total, progress) })
    }
    const schedule = () => {
      if (!raf) raf = requestAnimationFrame(update)
    }
    update()
    addEventListener('scroll', schedule, { passive: true })
    addEventListener('resize', schedule)
    return () => {
      cancelAnimationFrame(raf)
      removeEventListener('scroll', schedule)
      removeEventListener('resize', schedule)
    }
  }, [t])

  const done = state.left === 0
  return (
    <div
      aria-hidden="true"
      data-visible={state.visible ? '' : undefined}
      className={`queue-pill fixed bottom-4 left-4 z-40 flex items-center gap-2 rounded-full border px-3 py-2 font-mono text-[11px] shadow-[0_12px_30px_-12px_rgb(0_0_0/0.45)] ${
        done ? 'border-cyan bg-cyan text-[#0e0e10]' : 'dark border-cyan/40 bg-bg text-muted'
      }`}
    >
      {done ? (
        <>
          <Check size={14} strokeWidth={2.5} /> {t.cleared}
        </>
      ) : (
        <>
          <span className="h-2 w-2 rounded-full bg-cyan" />
          <b className="font-medium text-ink tabular-nums">{state.left}</b> {t.pending}
        </>
      )}
    </div>
  )
}
