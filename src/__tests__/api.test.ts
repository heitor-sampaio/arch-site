import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest'
import { POST, _resetRateLimit, systemPrompt } from '../../api/diagnose'

const req = (body: unknown, ip = '1.1.1.1') =>
  new Request('http://x/api/diagnose', {
    method: 'POST',
    headers: { 'content-type': 'application/json', 'x-forwarded-for': ip },
    body: typeof body === 'string' ? body : JSON.stringify(body),
  })

beforeEach(() => {
  _resetRateLimit()
  vi.stubEnv('ANTHROPIC_API_KEY', 'test-key')
  vi.stubGlobal('fetch', vi.fn().mockImplementation(async () => new Response(JSON.stringify({ content: [{ type: 'text', text: '{"ok":1}' }] }))))
})
afterEach(() => {
  vi.unstubAllEnvs()
  vi.unstubAllGlobals()
})

describe('POST /api/diagnose', () => {
  it('repassa o texto do modelo', async () => {
    const res = await POST(req({ task: 'respondo WhatsApp o dia todo', lang: 'pt' }))
    expect(res.status).toBe(200)
    expect(await res.json()).toEqual({ text: '{"ok":1}' })
    const [, init] = (fetch as any).mock.calls[0]
    const sent = JSON.parse(init.body)
    expect(sent.messages[0].content).toBe('respondo WhatsApp o dia todo')
    expect(sent.max_tokens).toBeLessThanOrEqual(1000)
  })

  it('sem chave configurada, responde 503 (o site usa os roteiros)', async () => {
    vi.stubEnv('ANTHROPIC_API_KEY', '')
    expect((await POST(req({ task: 'qualquer coisa' }))).status).toBe(503)
  })

  it('recusa corpo inválido e tarefas vazias ou longas demais', async () => {
    expect((await POST(req('não é json'))).status).toBe(400)
    expect((await POST(req({ task: 'a' }))).status).toBe(400)
    expect((await POST(req({ task: 'x'.repeat(301) }))).status).toBe(400)
    expect(fetch).not.toHaveBeenCalled()
  })

  it('limita pedidos por IP', async () => {
    const codes = []
    for (let i = 0; i < 8; i++) codes.push((await POST(req({ task: 'tarefa repetitiva' }, '9.9.9.9'))).status)
    expect(codes.filter((c) => c === 429).length).toBe(2)
    expect((await POST(req({ task: 'tarefa repetitiva' }, '8.8.8.8'))).status).toBe(200)
  })

  it('falha do provedor vira 502', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(new Response('x', { status: 500 })))
    expect((await POST(req({ task: 'tarefa repetitiva' }))).status).toBe(502)
  })

  it('o prompt pede JSON e respeita o idioma', () => {
    expect(systemPrompt('pt')).toContain('português do Brasil')
    expect(systemPrompt('en')).toContain('English')
    expect(systemPrompt('pt')).toContain('exatamente 4 etapas')
  })
})
