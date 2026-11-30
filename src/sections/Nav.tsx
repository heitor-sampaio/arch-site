import { useEffect, useState } from 'react'
import { Menu, Moon, Sun, X } from 'lucide-react'
import { Logo } from '../components/Logo'
import type { Content } from '../content'
import type { Theme } from '../hooks/usePreferences'

type Props = { t: Content['nav']; lang: 'pt' | 'en'; theme: Theme; onTheme: () => void; onLang: () => void }

export function Nav({ t, lang, theme, onTheme, onLang }: Props) {
  const [open, setOpen] = useState(false)
  const [scrolled, setScrolled] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const links = [
    ['#servicos', t.services],
    ['#casos', t.cases],
    ['#portfolio', t.portfolio],
    ['#seo-geo', t.geo],
    ['#como-funciona', t.how],
    ['#sobre', t.about],
    ['#duvidas', t.faq],
  ] as const

  const tools = (
    <>
      <button type="button" className="btn btn-ghost !h-10 !px-3 font-mono !text-[13px]" onClick={onLang} aria-label={t.lang}>
        {lang === 'pt' ? 'EN' : 'PT'}
      </button>
      <button type="button" className="btn btn-ghost !h-10 !w-10 !p-0" onClick={onTheme} aria-label={t.theme}>
        {theme === 'dark' ? <Sun size={17} aria-hidden="true" /> : <Moon size={17} aria-hidden="true" />}
      </button>
    </>
  )

  return (
    <header
      className={`dark sticky top-0 z-50 bg-bg text-ink transition-[background-color,border-color] duration-200 ${
        scrolled || open ? 'border-b border-line' : 'border-b border-transparent'
      }`}
    >
      <div className="wrap flex h-[72px] items-center justify-between gap-6">
        <a href="#topo" aria-label="ARCH" onClick={() => setOpen(false)}>
          <Logo />
        </a>
        <nav aria-label="Principal" className="hidden xl:block">
          <ul className="m-0 flex list-none gap-6 p-0">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} className="navlink text-[15px] text-muted no-underline transition-colors hover:text-ink">{label}</a>
              </li>
            ))}
          </ul>
        </nav>
        <div className="flex items-center gap-2">
          <div className="hidden items-center gap-2 sm:flex">{tools}</div>
          <a className="btn btn-ink !h-10 max-sm:hidden" href="#contato">{t.cta}</a>
          <button
            type="button"
            className="btn btn-ghost !h-10 !w-10 !p-0 xl:hidden"
            aria-expanded={open}
            aria-controls="menu-mobile"
            aria-label={open ? t.close : t.menu}
            onClick={() => setOpen((o) => !o)}
          >
            {open ? <X size={18} aria-hidden="true" /> : <Menu size={18} aria-hidden="true" />}
          </button>
        </div>
      </div>
      {open && (
        <nav id="menu-mobile" aria-label="Menu" className="wrap pb-6 xl:hidden">
          <ul className="m-0 grid list-none gap-1 p-0">
            {links.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)} className="block py-3 font-display text-2xl font-semibold tracking-[-0.02em] text-ink no-underline">
                  {label}
                </a>
              </li>
            ))}
          </ul>
          <div className="mt-4 flex items-center gap-2">
            {tools}
            <a className="btn btn-ink flex-1" href="#contato" onClick={() => setOpen(false)}>{t.cta}</a>
          </div>
        </nav>
      )}
    </header>
  )
}
