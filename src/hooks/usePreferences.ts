import { useCallback, useEffect, useState } from 'react'
import type { Lang } from '../content'

export type Theme = 'light' | 'dark'

// Mesmas chaves do site anterior: quem já visitou mantém suas escolhas.
const THEME_KEY = 'arch-theme'
const LANG_KEY = 'arch-lang'

function read<T extends string>(key: string, allowed: readonly T[]): T | null {
  try {
    const value = localStorage.getItem(key)
    return allowed.includes(value as T) ? (value as T) : null
  } catch {
    return null
  }
}

function write(key: string, value: string) {
  try {
    localStorage.setItem(key, value)
  } catch {
    /* armazenamento indisponível: a preferência vale só para esta visita */
  }
}

export function usePreferences() {
  // Estado inicial fixo (pt/light) para o HTML pré-renderizado bater com a hidratação.
  const [theme, setTheme] = useState<Theme>('light')
  const [lang, setLang] = useState<Lang>('pt')

  useEffect(() => {
    // Sem escolha salva, segue o tema do sistema operacional.
    const system: Theme = matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light'
    setTheme(read(THEME_KEY, ['light', 'dark'] as const) ?? system)
    setLang(read(LANG_KEY, ['pt', 'en'] as const) ?? 'pt')
  }, [])

  useEffect(() => {
    document.documentElement.classList.toggle('dark', theme === 'dark')
  }, [theme])

  useEffect(() => {
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : 'en'
  }, [lang])

  const toggleTheme = useCallback(() => {
    setTheme((t) => {
      const next = t === 'light' ? 'dark' : 'light'
      write(THEME_KEY, next)
      return next
    })
  }, [])

  const toggleLang = useCallback(() => {
    setLang((l) => {
      const next = l === 'pt' ? 'en' : 'pt'
      write(LANG_KEY, next)
      return next
    })
  }, [])

  return { theme, lang, toggleTheme, toggleLang }
}
