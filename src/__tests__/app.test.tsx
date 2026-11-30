import { act, fireEvent, render, screen, within } from '@testing-library/react'
import { renderToString } from 'react-dom/server'
import { App } from '../App'
import { content } from '../content'

beforeEach(() => {
  window.matchMedia = ((q: string) => ({ matches: false, media: q })) as any
  localStorage.clear()
})

describe('App', () => {
  it('o HTML pré-renderizado já traz todo o conteúdo (SEO/GEO)', () => {
    const html = renderToString(<App />)
    const pt = content.pt
    for (const text of [pt.hero.line1, pt.problem.title, pt.services.items[0].title, pt.cases.items[2].company, pt.how.guarantee, pt.faq.items[0][0]]) {
      expect(html).toContain(text)
    }
    expect(html).toContain('"@type":"FAQPage"')
  })

  it('troca o site inteiro para inglês e lembra da escolha', () => {
    render(<App />)
    fireEvent.click(screen.getAllByRole('button', { name: content.pt.nav.lang })[0])
    expect(screen.getByRole('heading', { level: 1 })).toHaveTextContent(content.en.hero.line1)
    expect(screen.getByText(content.en.cases.title)).toBeInTheDocument()
    expect(localStorage.getItem('arch-lang')).toBe('en')
  })

  it('todos os links do menu apontam para seções que existem', () => {
    const { container } = render(<App />)
    const nav = screen.getByRole('navigation', { name: 'Principal' })
    for (const a of within(nav).getAllByRole('link')) {
      const id = a.getAttribute('href')!.slice(1)
      expect(container.querySelector(`#${id}`)).not.toBeNull()
    }
    expect(container.querySelector('#contato')).not.toBeNull()
  })

  it('o menu mobile abre e fecha', () => {
    render(<App />)
    const toggle = screen.getByRole('button', { name: content.pt.nav.menu })
    fireEvent.click(toggle)
    expect(screen.getByRole('navigation', { name: 'Menu' })).toBeInTheDocument()
    fireEvent.click(screen.getByRole('button', { name: content.pt.nav.close }))
    expect(screen.queryByRole('navigation', { name: 'Menu' })).not.toBeInTheDocument()
  })
})

describe('Problema', () => {
  it('risca as tarefas só quando a lista entra na tela', () => {
    const triggers: ((e: { isIntersecting: boolean; target: Element }[]) => void)[] = []
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb: (e: { isIntersecting: boolean; target: Element }[]) => void) { triggers.push(cb) }
      observe() {}
      unobserve() {}
      disconnect() {}
    })
    render(<App />)
    const list = screen.getByText(content.pt.problem.tasks[0]).closest('ul')!
    expect(list).not.toHaveAttribute('data-seen')
    act(() => triggers.forEach((fire) => fire([{ isIntersecting: true, target: document.createElement('div') }])))
    expect(list).toHaveAttribute('data-seen')
    vi.unstubAllGlobals()
  })
})

describe('SEO e GEO', () => {
  it('está no menu e no HTML pré-renderizado', () => {
    const html = renderToString(<App />)
    expect(html).toContain(content.pt.geo.title)
    expect(html).toContain('href="#seo-geo"')
  })

  it('a resposta da IA aparece quando o cartão entra na tela e cita o site do cliente', () => {
    const triggers: ((e: { isIntersecting: boolean; target: Element }[]) => void)[] = []
    vi.stubGlobal('IntersectionObserver', class {
      constructor(cb: (e: { isIntersecting: boolean; target: Element }[]) => void) { triggers.push(cb) }
      observe() {}
      unobserve() {}
      disconnect() {}
    })
    render(<App />)
    const firstLine = screen.getByText(content.pt.geo.demo.answer[1])
    expect(firstLine).not.toHaveAttribute('data-in')
    act(() => triggers.forEach((fire) => fire([{ isIntersecting: true, target: document.createElement('div') }])))
    expect(firstLine).toHaveAttribute('data-in')
    expect(screen.getByText(content.pt.geo.demo.cited)).toBeInTheDocument()
    vi.unstubAllGlobals()
  })
})

describe('Sobre', () => {
  it('não usa foto nem monograma; mostra os princípios', () => {
    const { container } = render(<App />)
    const about = container.querySelector('#sobre')!
    expect(about.querySelector('img, figure')).toBeNull()
    for (const [title] of content.pt.about.principles) expect(within(about as HTMLElement).getByText(title)).toBeInTheDocument()
  })
})

describe('Ritmo das seções', () => {
  it('escuras e brancas se alternam, sem duas escuras seguidas', () => {
    const { container } = render(<App />)
    const blocks = [...container.querySelector('main')!.children]
    const dark = blocks.map((b) => b.classList.contains('dark'))
    expect(dark).toEqual(dark.map((_, i) => i % 2 === 0))
  })
})
