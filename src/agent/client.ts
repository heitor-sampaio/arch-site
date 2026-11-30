import { matchScenario } from './scenarios'
import { parseBlueprint } from './validate'
import type { Blueprint, Lang } from './types'

type Fetcher = typeof fetch

/**
 * Pede o desenho da automação ao agente de IA (/api/diagnose).
 * Se a API não responder a tempo, falhar ou devolver algo fora do formato,
 * usa o roteiro de reserva — o visitante nunca fica sem resposta.
 */
export async function diagnose(task: string, lang: Lang, fetcher: Fetcher = fetch, timeoutMs = 9000): Promise<Blueprint> {
  const ctrl = new AbortController()
  const timer = setTimeout(() => ctrl.abort(), timeoutMs)
  try {
    const res = await fetcher('/api/diagnose', {
      method: 'POST',
      headers: { 'content-type': 'application/json' },
      body: JSON.stringify({ task, lang }),
      signal: ctrl.signal,
    })
    if (res.ok) {
      const { text } = await res.json()
      const blueprint = typeof text === 'string' ? parseBlueprint(text) : null
      if (blueprint) return blueprint
    }
  } catch {
    /* sem rede / sem API (ex.: prévia estática): segue para o roteiro */
  } finally {
    clearTimeout(timer)
  }
  return matchScenario(task, lang)
}
