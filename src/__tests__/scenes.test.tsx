import { act, fireEvent, render, screen } from '@testing-library/react'
import { stepAt } from '../scenes/useScene'
import { SCENES } from '../scenes'
import { content } from '../content'

const s = content.pt.scenes
type Fire = (e: { isIntersecting: boolean }[]) => void
let fireAll: () => void
let reduce = false

beforeEach(() => {
  vi.useFakeTimers()
  reduce = false
  window.matchMedia = ((q: string) => ({ matches: (q.includes('reduce') && reduce) || q.includes('hover'), media: q })) as any
  const fires: Fire[] = []
  fireAll = () => act(() => fires.forEach((f) => f([{ isIntersecting: true }])))
  vi.stubGlobal('IntersectionObserver', class {
    constructor(cb: Fire) { fires.push(cb) }
    observe() {}
    unobserve() {}
    disconnect() {}
  })
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const play = () => {
  fireAll()
  act(() => vi.advanceTimersByTime(6000))
}

describe('linha do tempo das cenas', () => {
  it('stepAt devolve a etapa do momento', () => {
    expect(stepAt(0, [0, 900, 1900])).toBe(0)
    expect(stepAt(950, [0, 900, 1900])).toBe(1)
    expect(stepAt(5000, [0, 900, 1900])).toBe(2)
  })
})

describe('cenas dos serviços', () => {
  it('há uma cena para cada serviço', () => {
    expect(SCENES).toHaveLength(content.pt.services.items.length)
  })

  it('atendimento: antes fica sem resposta; depois o agente responde e o cliente fecha', () => {
    const [Reply] = SCENES
    render(<Reply s={s} />)
    expect(screen.getByText(s.reply.waiting)).toBeInTheDocument()
    expect(screen.queryByText(s.reply.client)).not.toBeInTheDocument()
    play()
    expect(screen.getByText(s.reply.answer)).toBeInTheDocument()
    expect(screen.getByText(s.reply.client)).toBeInTheDocument()
  })

  it('fluxos: o valor em aberto cai até zero e cada linha fica resolvida', () => {
    const [, Flows] = SCENES
    render(<Flows s={s} />)
    expect(screen.getByTestId('open-total')).toHaveTextContent('12.400')
    play()
    expect(screen.getByTestId('open-total')).toHaveTextContent(/R\$\s?0/)
    for (const row of s.flows.rows) expect(screen.getByText(row.after)).toBeInTheDocument()
  })

  it('editais: lê todos e sobram só os que servem', () => {
    const [, , Docs] = SCENES
    render(<Docs s={s} />)
    play()
    expect(screen.getByTestId('read-count')).toHaveTextContent(String(s.docs.total))
    expect(screen.getByText(s.docs.result)).toBeInTheDocument()
    for (const [name] of s.docs.matches) expect(screen.getByText(name)).toBeInTheDocument()
  })

  it('planilha: digitação à mão com erro vira linhas sincronizadas', () => {
    const [, , , Sync] = SCENES
    render(<Sync s={s} />)
    expect(screen.getByText(new RegExp(s.sync.manual))).toBeInTheDocument()
    play()
    expect(screen.getByText(s.sync.synced)).toBeInTheDocument()
    for (const [name] of s.sync.rows) expect(screen.getByText(name)).toBeInTheDocument()
  })

  it('só roda quando entra na tela', () => {
    const [Reply] = SCENES
    render(<Reply s={s} />)
    act(() => vi.advanceTimersByTime(6000))
    expect(screen.queryByText(s.reply.client)).not.toBeInTheDocument()
  })

  it('com movimento reduzido, já mostra o estado resolvido', () => {
    reduce = true
    const [, Flows] = SCENES
    render(<Flows s={s} />)
    fireAll()
    expect(screen.getByTestId('open-total')).toHaveTextContent(/R\$\s?0/)
  })

  it('passar o mouse depois de terminar roda de novo', () => {
    const [Reply] = SCENES
    const { container } = render(<Reply s={s} />)
    play()
    fireEvent.pointerEnter(container.firstElementChild!)
    expect(screen.queryByText(s.reply.client)).not.toBeInTheDocument()
    act(() => vi.advanceTimersByTime(6000))
    expect(screen.getByText(s.reply.client)).toBeInTheDocument()
  })
})
