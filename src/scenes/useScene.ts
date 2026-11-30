import { useEffect, useState } from 'react'
import { useSeen } from '../hooks/useSeen'

/** Em que etapa a cena está, dado o tempo desde o início e o horário de cada etapa (ms). */
export function stepAt(elapsed: number, schedule: number[]) {
  let step = 0
  schedule.forEach((t, i) => {
    if (elapsed >= t) step = i
  })
  return step
}

/** Fração (0 a 1) de um intervalo de tempo dentro da cena — para contadores e digitação. */
export const within = (elapsed: number, from: number, to: number) => Math.min(1, Math.max(0, (elapsed - from) / (to - from)))

/*
  Cada cena roda UMA vez, quando entra na tela, e para no estado resolvido.
  Com mouse, passar por cima depois do fim roda de novo. Com movimento reduzido, mostra direto o final.
*/
export function useScene(schedule: number[]) {
  const { ref, seen } = useSeen<HTMLDivElement>(0.5)
  const [elapsed, setElapsed] = useState(0)
  const [run, setRun] = useState(0)
  const end = schedule[schedule.length - 1]

  useEffect(() => {
    if (!seen) return
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) return setElapsed(Infinity)
    const start = Date.now()
    setElapsed(0)
    const id = setInterval(() => {
      const e = Date.now() - start
      setElapsed(e)
      if (e >= end) clearInterval(id)
    }, 50)
    return () => clearInterval(id)
  }, [seen, run, end])

  const step = stepAt(elapsed, schedule)
  const done = step === schedule.length - 1
  const replay = () => {
    if (done && matchMedia('(hover: hover) and (pointer: fine)').matches) setRun((r) => r + 1)
  }
  return { ref, step, elapsed, done, replay }
}
