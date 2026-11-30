export type Lang = 'pt' | 'en'
export type Step = { title: string; detail: string; tools: string[] }
/** Desenho de automação mostrado no topo do site (vindo da IA ou de um roteiro de reserva). */
export type Blueprint = {
  id: string
  label: string
  summary: string
  steps: Step[]
  hours: string | null
  caseRef: string | null
}
