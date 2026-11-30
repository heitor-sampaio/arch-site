import { act, render, screen } from '@testing-library/react'
import { reveal, useReveal } from '../hooks/useReveal'

type Fire = (e: { isIntersecting: boolean; target: Element }[]) => void
let fire: Fire = () => {}
let reduce = false

beforeEach(() => {
  reduce = false
  window.matchMedia = ((q: string) => ({ matches: q.includes('reduce') && reduce, media: q })) as any
  vi.stubGlobal('IntersectionObserver', class {
    constructor(cb: Fire) { fire = cb }
    observe() {}
    unobserve() {}
    disconnect() {}
  })
})
afterEach(() => vi.unstubAllGlobals())

function Page({ dep = 'a' }: { dep?: string }) {
  useReveal(dep)
  return (
    <>
      <p {...reveal()}>um</p>
      <p {...reveal(120)}>dois</p>
    </>
  )
}

describe('useReveal', () => {
  it('mostra cada elemento só quando ele entra na tela', () => {
    render(<Page />)
    const um = screen.getByText('um')
    expect(um).not.toHaveAttribute('data-shown')
    act(() => fire([{ isIntersecting: true, target: um }]))
    expect(um).toHaveAttribute('data-shown')
    expect(screen.getByText('dois')).not.toHaveAttribute('data-shown')
  })

  it('reveal() aplica o atraso da cascata', () => {
    render(<Page />)
    expect(screen.getByText('dois').style.getPropertyValue('--d')).toBe('120ms')
  })

  it('com movimento reduzido, tudo aparece de uma vez', () => {
    reduce = true
    render(<Page />)
    expect(screen.getByText('um')).toHaveAttribute('data-shown')
    expect(screen.getByText('dois')).toHaveAttribute('data-shown')
  })
})
