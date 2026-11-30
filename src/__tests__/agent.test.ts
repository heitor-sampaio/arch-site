import { describe, expect, it, vi } from 'vitest'
import { matchScenario, SCENARIOS } from '../agent/scenarios'
import { parseBlueprint } from '../agent/validate'
import { diagnose } from '../agent/client'

describe('matchScenario (roteiros de reserva)', () => {
  it('reconhece a tarefa pelo texto livre, com ou sem acento', () => {
    expect(matchScenario('a gente responde orçamento no WhatsApp o dia inteiro', 'pt').id).toBe('whatsapp')
    expect(matchScenario('perdemos tempo fazendo contrato de cada cliente', 'pt').id).toBe('contracts')
    expect(matchScenario('cobranca de boleto atrasado', 'pt').id).toBe('billing')
    expect(matchScenario('ler editais de licitacao', 'pt').id).toBe('tenders')
    expect(matchScenario('montar relatorio em planilha toda semana', 'pt').id).toBe('reports')
    expect(matchScenario('os leads somem e ninguém faz follow up', 'pt').id).toBe('followup')
  })

  it('entende inglês também', () => {
    expect(matchScenario('we answer quotes on WhatsApp all day', 'en').id).toBe('whatsapp')
    expect(matchScenario('chasing late invoices', 'en').id).toBe('billing')
  })

  it('sem correspondência, devolve o roteiro genérico (nunca fica sem resposta)', () => {
    const r = matchScenario('organizar a escala do plantão', 'pt')
    expect(r.id).toBe('generic')
    expect(r.steps).toHaveLength(4)
  })

  it('todo roteiro tem resumo e 4 etapas com ferramentas, nos dois idiomas', () => {
    for (const lang of ['pt', 'en'] as const) {
      for (const s of Object.values(SCENARIOS[lang])) {
        expect(s.summary.length).toBeGreaterThan(40)
        expect(s.steps).toHaveLength(4)
        for (const step of s.steps) expect(step.title && step.detail && step.tools.length).toBeTruthy()
      }
    }
  })
})

describe('parseBlueprint (resposta da IA)', () => {
  const good = {
    label: 'Atendimento',
    summary: 'Um agente responde no WhatsApp e passa para a equipe só o que precisa de gente.',
    steps: [1, 2, 3, 4].map((n) => ({ title: `Etapa ${n}`, detail: 'Detalhe da etapa.', tools: ['n8n'] })),
    hours: '10–15',
  }

  it('aceita uma resposta bem formada', () => {
    expect(parseBlueprint(JSON.stringify(good))).toEqual({ ...good, id: 'ai', caseRef: null })
  })

  it('aceita JSON cercado de texto (o modelo às vezes explica antes)', () => {
    expect(parseBlueprint(`Aqui está:\n${JSON.stringify(good)}\nPronto.`)?.label).toBe('Atendimento')
  })

  it('rejeita respostas malformadas', () => {
    expect(parseBlueprint('não é json')).toBeNull()
    expect(parseBlueprint(JSON.stringify({ ...good, steps: good.steps.slice(0, 2) }))).toBeNull()
    expect(parseBlueprint(JSON.stringify({ ...good, summary: '' }))).toBeNull()
    expect(parseBlueprint(JSON.stringify({ ...good, steps: [...good.steps.slice(0, 3), { title: 'x' }] }))).toBeNull()
  })

  it('corta textos longos demais (nada quebra o layout)', () => {
    const long = { ...good, summary: 'a'.repeat(1000), steps: good.steps.map((s) => ({ ...s, tools: ['a', 'b', 'c', 'd', 'e'] })) }
    const r = parseBlueprint(JSON.stringify(long))!
    expect(r.summary.length).toBeLessThanOrEqual(320)
    expect(r.steps[0].tools.length).toBeLessThanOrEqual(3)
  })
})

describe('diagnose', () => {
  it('usa a resposta da IA quando a API responde bem', async () => {
    const steps = [1, 2, 3, 4].map((n) => ({ title: `E${n}`, detail: 'Detalhe.', tools: ['n8n'] }))
    const fetcher = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ text: JSON.stringify({ label: 'X', summary: 'Resumo da automação proposta para a tarefa.', steps, hours: null }) }) })
    const r = await diagnose('qualquer tarefa', 'pt', fetcher as any)
    expect(r.id).toBe('ai')
    expect(fetcher).toHaveBeenCalledWith('/api/diagnose', expect.objectContaining({ method: 'POST' }))
  })

  it('cai para o roteiro quando a API falha ou responde lixo', async () => {
    const failing = vi.fn().mockRejectedValue(new Error('offline'))
    expect((await diagnose('respondo whatsapp o dia todo', 'pt', failing as any)).id).toBe('whatsapp')
    const garbage = vi.fn().mockResolvedValue({ ok: true, json: async () => ({ text: 'oops' }) })
    expect((await diagnose('cobrança atrasada', 'pt', garbage as any)).id).toBe('billing')
    const http500 = vi.fn().mockResolvedValue({ ok: false, json: async () => ({}) })
    expect((await diagnose('editais', 'pt', http500 as any)).id).toBe('tenders')
  })
})
