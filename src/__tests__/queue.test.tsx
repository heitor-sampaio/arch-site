import { act, render, screen } from '@testing-library/react'
import { progressBetween, remaining } from '../queue/queue'
import { IncomingStream } from '../queue/IncomingStream'
import { content } from '../content'

const q = content.pt.queue

describe('fila — contas', () => {
  it('progresso vai de 0 a 1 entre o fim do topo e o contato, sem passar dos limites', () => {
    expect(progressBetween(100, 200, 1200)).toBe(0)
    expect(progressBetween(700, 200, 1200)).toBe(0.5)
    expect(progressBetween(5000, 200, 1200)).toBe(1)
  })

  it('a fila esvazia conforme o progresso e zera no fim', () => {
    expect(remaining(47, 0)).toBe(47)
    expect(remaining(47, 0.5)).toBe(24)
    expect(remaining(47, 1)).toBe(0)
  })
})

describe('IncomingStream', () => {
  beforeEach(() => {
    vi.useFakeTimers()
    window.matchMedia = ((m: string) => ({ matches: false, media: m })) as any
  })
  afterEach(() => vi.useRealTimers())

  it('as mensagens chegam com o tempo e o contador sobe junto', () => {
    render(<IncomingStream t={q} />)
    const before = Number(screen.getByTestId('pending').textContent)
    act(() => vi.advanceTimersByTime(4000))
    const after = Number(screen.getByTestId('pending').textContent)
    expect(after).toBeGreaterThan(before)
    expect(q.messages.some((m) => screen.queryAllByText(m).length > 0)).toBe(true)
  })

  it('para de contar no total da fila', () => {
    render(<IncomingStream t={q} />)
    act(() => vi.advanceTimersByTime(120000))
    expect(screen.getByTestId('pending').textContent).toBe(String(q.total))
  })

  it('com movimento reduzido, mostra a fila cheia de uma vez', () => {
    window.matchMedia = ((m: string) => ({ matches: m.includes('reduce'), media: m })) as any
    render(<IncomingStream t={q} />)
    act(() => vi.advanceTimersByTime(0))
    expect(screen.getByTestId('pending').textContent).toBe(String(q.total))
  })
})
