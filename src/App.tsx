import { content } from './content'
import { usePreferences } from './hooks/usePreferences'
import { useReveal } from './hooks/useReveal'
import { Nav } from './sections/Nav'
import { Hero } from './sections/Hero'
import { Problem } from './sections/Problem'
import { Services } from './sections/Services'
import { Cases } from './sections/Cases'
import { Geo } from './sections/Geo'
import { Portfolio } from './sections/Portfolio'
import { How } from './sections/How'
import { Compare } from './sections/Compare'
import { About } from './sections/About'
import { Faq } from './sections/Faq'
import { Contact } from './sections/Contact'
import { Footer } from './sections/Footer'
import { QueuePill } from './queue/QueuePill'

/*
  Ordem da página = ordem da conversa de venda:
  demonstração (o agente) → dor → o que fazemos → prova → ser encontrado pelas IAs → processo → comparação → quem → dúvidas → agenda.
*/
export function App() {
  const { theme, lang, toggleTheme, toggleLang } = usePreferences()
  const t = content[lang]
  useReveal(lang)
  return (
    <>
      <a href="#conteudo" className="sr-only focus:not-sr-only focus:fixed focus:top-3 focus:left-3 focus:z-[60] focus:rounded-lg focus:bg-ink focus:px-4 focus:py-2 focus:text-bg">
        {lang === 'pt' ? 'Pular para o conteúdo' : 'Skip to content'}
      </a>
      <Nav t={t.nav} lang={lang} theme={theme} onTheme={toggleTheme} onLang={toggleLang} />
      <main id="conteudo">
        <Hero t={t.hero} agent={t.agent} queue={t.queue} lang={lang} />
        <Problem t={t.problem} />
        <Services t={t.services} scenes={t.scenes} />
        <Cases t={t.cases} />
        <Geo t={t.geo} />
        <Portfolio t={t.portfolio} />
        <How t={t.how} />
        <Compare t={t.compare} />
        <About t={t.about} />
        <Faq t={t.faq} />
        <Contact t={t.contact} queue={t.queue} />
      </main>
      <Footer t={t.footer} />
      <QueuePill t={t.queue} />
    </>
  )
}
