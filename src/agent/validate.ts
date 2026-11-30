import type { Blueprint } from './types'

const clip = (s: unknown, max: number) => (typeof s === 'string' ? s.trim().slice(0, max) : '')

/**
 * Valida e normaliza a resposta do modelo. Qualquer coisa fora do formato vira null
 * (e o site usa o roteiro de reserva). Textos são cortados para nunca quebrar o layout.
 */
export function parseBlueprint(raw: string): Blueprint | null {
  const start = raw.indexOf('{')
  const end = raw.lastIndexOf('}')
  if (start < 0 || end <= start) return null
  let data: any
  try {
    data = JSON.parse(raw.slice(start, end + 1))
  } catch {
    return null
  }
  const summary = clip(data?.summary, 320)
  const label = clip(data?.label, 60)
  if (!summary || !label || !Array.isArray(data.steps) || data.steps.length !== 4) return null
  const steps = data.steps.map((s: any) => ({
    title: clip(s?.title, 70),
    detail: clip(s?.detail, 140),
    tools: Array.isArray(s?.tools) ? s.tools.map((t: unknown) => clip(t, 24)).filter(Boolean).slice(0, 3) : [],
  }))
  if (steps.some((s: any) => !s.title || !s.detail || !s.tools.length)) return null
  const hours = typeof data.hours === 'string' && data.hours.trim() ? clip(data.hours, 12) : null
  return { id: 'ai', label, summary, steps, hours, caseRef: null }
}
