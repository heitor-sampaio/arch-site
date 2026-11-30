/*
  Projetos do portfólio. Os textos (nome, segmento, descrição) ficam em content.ts, por idioma, pelo id.
  Previews: capturas do topo de cada página, em public/previews/ (800×480).
  As páginas de sites ficam em archlabs.com.br/portfolio/<id>/ — arquivos estáticos em public/portfolio/ no repositório.
*/
export type Project = { id: string; url: string; image: string; concept?: boolean }

const PORTFOLIO = 'https://www.archlabs.com.br/portfolio'

export const SITES: Project[] = [
  { id: 'clinica-santa-ursula', url: `${PORTFOLIO}/clinica-santa-ursula/`, image: 'previews/santa-ursula.webp', concept: true },
  { id: 'canan-moveis-abrir', url: `${PORTFOLIO}/canan-moveis-abrir/`, image: 'previews/canan-moveis-abrir.webp', concept: true },
  { id: 'cota-premium', url: `${PORTFOLIO}/cota-premium/`, image: 'previews/cota-premium.webp', concept: true },
  { id: 'cota-engenharia', url: `${PORTFOLIO}/cota-engenharia/`, image: 'previews/cota-engenharia.webp', concept: true },
  { id: 'canan-moveis', url: `${PORTFOLIO}/canan-moveis/`, image: 'previews/canan-moveis.webp', concept: true },
]

export const SYSTEMS: Project[] = [{ id: 'bellarisos', url: 'https://bellarisos.com', image: 'previews/bellarisos.webp' }]
