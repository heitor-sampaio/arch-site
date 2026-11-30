import { act, renderHook } from '@testing-library/react'
import { usePreferences } from '../hooks/usePreferences'

let systemDark = false
beforeEach(() => {
  systemDark = false
  window.matchMedia = ((q: string) => ({ matches: q.includes('dark') && systemDark, media: q })) as any
  localStorage.clear()
  document.documentElement.className = ''
  document.documentElement.lang = ''
})

describe('usePreferences', () => {
  it('começa em PT e no tema claro do sistema quando não há nada salvo', () => {
    const { result } = renderHook(() => usePreferences())
    expect(result.current.lang).toBe('pt')
    expect(result.current.theme).toBe('light')
    expect(document.documentElement.lang).toBe('pt-BR')
  })

  it('sem escolha salva, segue o tema escuro do sistema', () => {
    systemDark = true
    const { result } = renderHook(() => usePreferences())
    expect(result.current.theme).toBe('dark')
  })

  it('restaura as preferências salvas pelo site atual (mesmas chaves)', () => {
    localStorage.setItem('arch-theme', 'dark')
    localStorage.setItem('arch-lang', 'en')
    const { result } = renderHook(() => usePreferences())
    expect(result.current.theme).toBe('dark')
    expect(result.current.lang).toBe('en')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
    expect(document.documentElement.lang).toBe('en')
  })

  it('ignora valores inválidos no armazenamento', () => {
    localStorage.setItem('arch-theme', 'roxo')
    localStorage.setItem('arch-lang', 'fr')
    const { result } = renderHook(() => usePreferences())
    expect(result.current.theme).toBe('light')
    expect(result.current.lang).toBe('pt')
  })

  it('alterna tema e idioma e persiste', () => {
    const { result } = renderHook(() => usePreferences())
    act(() => result.current.toggleTheme())
    act(() => result.current.toggleLang())
    expect(result.current.theme).toBe('dark')
    expect(result.current.lang).toBe('en')
    expect(localStorage.getItem('arch-theme')).toBe('dark')
    expect(localStorage.getItem('arch-lang')).toBe('en')
    expect(document.documentElement.classList.contains('dark')).toBe(true)
  })
})
