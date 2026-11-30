import { act, fireEvent, render, screen } from '@testing-library/react'
import { AgentCard } from '../components/AgentCard'
import { content } from '../content'

const t = content.pt.agent

beforeEach(() => {
  vi.useFakeTimers()
  window.matchMedia = ((q: string) => ({ matches: false, media: q })) as any
  // sem API disponível: o agente usa os roteiros de reserva
  vi.stubGlobal('fetch', vi.fn().mockRejectedValue(new Error('offline')))
})
afterEach(() => {
  vi.useRealTimers()
  vi.unstubAllGlobals()
})

const finish = async () => {
  for (let i = 0; i < 40; i++) await act(async () => vi.advanceTimersByTime(500))
}

describe('AgentCard', () => {
  it('desenha o fluxo a partir do texto livre', async () => {
    render(<AgentCard t={t} lang="pt" />)
    fireEvent.change(screen.getByLabelText(t.inputLabel), { target: { value: 'a gente responde orçamento no WhatsApp o dia inteiro' } })
    fireEvent.click(screen.getByRole('button', { name: new RegExp(t.submit) }))
    await act(async () => vi.advanceTimersByTime(100))
    expect(screen.getByText(t.stages[0])).toBeInTheDocument()
    await finish()
    expect(screen.getByText(`${t.flow} · Atendimento no WhatsApp`)).toBeInTheDocument()
    expect(screen.getByText('Mensagem chega no WhatsApp')).toBeInTheDocument()
    expect(screen.getByText(/15–25/)).toBeInTheDocument()
    expect(screen.getByText(/Drakkar Expedições e Marek Campesatto/)).toBeInTheDocument()
  })

  it('os atalhos levam direto ao fluxo correspondente', async () => {
    render(<AgentCard t={t} lang="pt" />)
    fireEvent.click(screen.getByRole('button', { name: 'Cobranças' }))
    await finish()
    expect(screen.getByText(`${t.flow} · Cobranças`)).toBeInTheDocument()
  })

  it('não envia tarefa vazia', () => {
    render(<AgentCard t={t} lang="pt" />)
    fireEvent.click(screen.getByRole('button', { name: new RegExp(t.submit) }))
    expect(screen.queryByText(t.stages[0])).not.toBeInTheDocument()
  })

  it('"Testar outra tarefa" volta para a pergunta', async () => {
    render(<AgentCard t={t} lang="pt" />)
    fireEvent.click(screen.getByRole('button', { name: 'Editais e licitações' }))
    await finish()
    fireEvent.click(screen.getByRole('button', { name: t.again }))
    expect(screen.getByLabelText(t.inputLabel)).toBeVisible()
  })
})
