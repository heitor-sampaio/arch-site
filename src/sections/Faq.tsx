import { reveal } from '../hooks/useReveal'
import { Plus } from 'lucide-react'
import type { Content } from '../content'

/* Perguntas em <details> nativo (funciona sem JS) + FAQPage em JSON-LD para buscadores e IAs. */
export function Faq({ t }: { t: Content['faq'] }) {
  const schema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: t.items.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } })),
  }
  return (
    <section id="duvidas" aria-labelledby="duvidas-t" className="bg-surface">
      <div className="wrap grid gap-12 py-[clamp(80px,10vw,150px)] lg:grid-cols-[0.8fr_1.2fr]">
        <div>
          <span className="kicker" {...reveal()}>{t.kicker}</span>
          <h2 id="duvidas-t" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
        </div>
        <div {...reveal(160)} className="faq border-t border-line">
          {t.items.map(([q, a]) => (
            <details key={q} className="border-b border-line">
              <summary className="flex items-center justify-between gap-6 py-6 font-display text-[clamp(19px,1.6vw,23px)] font-medium tracking-[-0.015em]">
                {q}
                <Plus className="plus flex-none text-muted" size={20} aria-hidden="true" />
              </summary>
              <p className="m-0 max-w-[38em] pb-6 leading-relaxed text-muted">{a}</p>
            </details>
          ))}
        </div>
      </div>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
    </section>
  )
}
