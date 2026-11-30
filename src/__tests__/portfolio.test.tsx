import { render, screen, within } from '@testing-library/react'
import { existsSync } from 'node:fs'
import { SITES, SYSTEMS } from '../portfolio'
import { Portfolio } from '../sections/Portfolio'
import { content } from '../content'

const t = content.pt.portfolio

describe('portfólio — dados', () => {
  it('cada projeto tem texto em PT e EN', () => {
    for (const lang of ['pt', 'en'] as const) {
      for (const p of SITES) expect(content[lang].portfolio.sites.items[p.id]?.name).toBeTruthy()
      for (const p of SYSTEMS) expect(content[lang].portfolio.systems.items[p.id]?.name).toBeTruthy()
    }
  })

  it('toda imagem de preview existe em public/', () => {
    for (const p of [...SITES, ...SYSTEMS]) expect(existsSync(`public/${p.image}`)).toBe(true)
  })

  it('links são absolutos (funcionam fora do domínio, como no preview)', () => {
    for (const p of [...SITES, ...SYSTEMS]) expect(p.url).toMatch(/^https:\/\//)
  })
})

describe('Portfolio', () => {
  it('mostra um cartão por site, com preview, rótulo de conceito e link em nova aba', () => {
    render(<Portfolio t={t} />)
    const sites = screen.getByRole('region', { name: t.sites.title })
    const links = within(sites).getAllByRole('link')
    expect(links).toHaveLength(SITES.length)
    for (const [i, a] of links.entries()) {
      expect(a).toHaveAttribute('href', SITES[i].url)
      expect(a).toHaveAttribute('target', '_blank')
      expect(a).toHaveAttribute('rel', expect.stringContaining('noopener'))
    }
    expect(within(sites).getAllByRole('img')).toHaveLength(SITES.length)
    expect(within(sites).getAllByText(t.sites.concept)).toHaveLength(SITES.filter((s) => s.concept).length)
  })

  it('mostra o BellarisOS em sistemas, com link para o site dele', () => {
    render(<Portfolio t={t} />)
    const systems = screen.getByRole('region', { name: t.systems.title })
    expect(within(systems).getByText('BellarisOS')).toBeInTheDocument()
    expect(within(systems).getByRole('link')).toHaveAttribute('href', 'https://bellarisos.com')
  })
})
