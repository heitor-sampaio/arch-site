import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { diagnose } from '../agent/client'
import { scenarioById, shortcuts } from '../agent/scenarios'
import type { Blueprint, Lang } from '../agent/types'
import type { Content } from '../content'

/*
  O coração do site: o visitante descreve uma tarefa e o agente desenha a automação.
  Sequência: pergunta → pensando (3 estágios) → resultado (resumo "escrito" + etapas em onda).
*/

type View = 'ask' | 'thinking' | 'result'

const STAGE_MS = 520
const WORD_MS = 28
const STEP_GAPS = [0, 110, 90, 75] // intervalos que encurtam: lê como onda, não como metrônomo

export function AgentCard({ t, lang }: { t: Content['agent']; lang: Lang }) {
  const [view, setView] = useState<View>('ask')
  const [task, setTask] = useState('')
  const [question, setQuestion] = useState('')
  const [stage, setStage] = useState(0)
  const [blueprint, setBlueprint] = useState<Blueprint | null>(null)
  const [typed, setTyped] = useState('')
  const [shownSteps, setShownSteps] = useState(0)
  const [footIn, setFootIn] = useState(false)
  const run = useRef(0) // descarta uma resposta antiga se o visitante pedir outra no meio
  const inputRef = useRef<HTMLInputElement>(null)

  useEffect(() => () => void run.current++, [])

  const start = async (q: string, preset?: string) => {
    const id = ++run.current
    const alive = () => id === run.current
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches
    const wait = (ms: number) => new Promise((r) => setTimeout(r, reduce ? 0 : ms))

    setQuestion(q)
    setView('thinking')
    setStage(0)
    setTyped('')
    setShownSteps(0)
    setFootIn(false)

    // a resposta é pedida já no início; os estágios cobrem o tempo de espera
    const answer = preset ? Promise.resolve(scenarioById(preset, lang)) : diagnose(q, lang)
    for (let i = 0; i < t.stages.length; i++) {
      setStage(i)
      await wait(STAGE_MS)
      if (!alive()) return
    }
    const bp = await answer
    if (!alive()) return
    setStage(t.stages.length)
    setBlueprint(bp)
    setView('result')

    if (reduce) {
      setTyped(bp.summary)
    } else {
      const words = bp.summary.split(' ')
      for (let w = 1; w <= words.length; w++) {
        setTyped(words.slice(0, w).join(' '))
        await wait(WORD_MS)
        if (!alive()) return
      }
    }
    for (let i = 0; i < bp.steps.length; i++) {
      await wait(STEP_GAPS[i] ?? 70)
      if (!alive()) return
      setShownSteps(i + 1)
    }
    await wait(140)
    if (alive()) setFootIn(true)
  }

  const reset = () => {
    run.current++
    setView('ask')
    setTask('')
    requestAnimationFrame(() => inputRef.current?.focus())
  }

  const stageState = (i: number) => (i < stage ? 'done' : i === stage ? 'doing' : '')
  const writing = view === 'result' && blueprint && typed.length < blueprint.summary.length

  return (
    <section className="card overflow-hidden" aria-label={t.name}>
      <div className="flex items-center justify-between gap-3 border-b border-line px-[22px] py-4">
        <span className="font-mono text-[13px] text-muted">{t.name}</span>
        <span className="live">{t.live}</span>
      </div>

      <div className="grid min-h-[520px] grid-cols-[minmax(0,1fr)] p-[clamp(22px,2.6vw,34px)]">
        {view === 'ask' && (
          <div className="view-in [grid-area:1/1]">
            <h2 className="m-0 text-[clamp(24px,2.2vw,32px)] font-semibold leading-[1.15] tracking-[-0.02em]">{t.question}</h2>
            <form
              className="mt-[22px] flex gap-2 rounded-[14px] border border-line bg-surface-2 py-1.5 pr-1.5 pl-[18px] transition-[border-color,box-shadow] focus-within:border-ink focus-within:shadow-[0_0_0_4px_rgb(0_229_255/0.25)]"
              onSubmit={(e) => {
                e.preventDefault()
                if (task.trim()) start(task.trim())
              }}
            >
              <label htmlFor="agent-task" className="sr-only">{t.inputLabel}</label>
              <input
                id="agent-task"
                ref={inputRef}
                value={task}
                onChange={(e) => setTask(e.target.value)}
                maxLength={300}
                autoComplete="off"
                placeholder={t.placeholder}
                className="min-h-11 min-w-0 flex-1 border-0 bg-transparent text-base text-ink outline-none placeholder:text-faint"
              />
              <button type="submit" className="btn btn-ink !h-11 !px-4">
                {t.submit} <ArrowRight className="arrow" size={16} strokeWidth={2} aria-hidden="true" />
              </button>
            </form>
            <p className="mt-[26px] mb-3 font-mono text-xs text-faint">{t.or}</p>
            <div className="flex flex-wrap gap-2">
              {shortcuts(lang).map((s) => (
                <button key={s.id} type="button" className="chip" onClick={() => start(s.label, s.id)}>
                  {s.label}
                </button>
              ))}
            </div>
            {/* o vazio já ensina o formato do que vai aparecer */}
            <div className="mt-[34px] grid gap-3 border-t border-dashed border-line pt-[22px] opacity-55" aria-hidden="true">
              {[72, 58, 66, 44].map((w) => (
                <div key={w} className="grid grid-cols-[26px_1fr] items-center gap-3.5">
                  <span className="h-[26px] w-[26px] rounded-lg border border-dashed border-faint" />
                  <span className="h-2.5 rounded border border-line bg-surface-2" style={{ width: `${w}%` }} />
                </div>
              ))}
            </div>
          </div>
        )}

        {view === 'thinking' && (
          <div className="view-in grid content-start gap-3.5 [grid-area:1/1]" aria-live="polite">
            <p className="m-0 mb-2.5 font-display text-[22px] font-semibold leading-tight tracking-[-0.015em]">“{question}”</p>
            {t.stages.map((label, i) => (
              <div key={label} className="stage" data-state={stageState(i)}>
                <span className="dot" />
                {label}
              </div>
            ))}
          </div>
        )}

        {view === 'result' && blueprint && (
          <div className="view-in [grid-area:1/1]" aria-live="polite">
            <div className="flex items-center justify-between gap-3">
              <span className="font-mono text-xs text-muted">{t.flow} · {blueprint.label}</span>
              <span className="live max-sm:hidden">{t.proposed}</span>
            </div>
            <p className="mt-3 mb-0 min-h-[2.8em] font-display text-[clamp(18px,1.5vw,21px)] font-medium leading-[1.4] tracking-[-0.01em]">
              {typed}
              {writing && <i className="caret" aria-hidden="true" />}
            </p>

            <ol className="flow mt-[22px]">
              {blueprint.steps.map((s, i) => (
                <li key={s.title} className="step-enter" data-in={i < shownSteps ? '' : undefined}>
                  <span className="n">{String(i + 1).padStart(2, '0')}</span>
                  <div>
                    <h4 className="m-0 mt-0.5 font-sans text-base font-semibold leading-snug">{s.title}</h4>
                    <p className="m-0 mt-0.5 text-[14.5px] leading-normal text-muted">{s.detail}</p>
                  </div>
                  <div className="flex max-w-[170px] flex-wrap justify-end gap-1.5 pt-1 max-sm:col-start-2 max-sm:max-w-none max-sm:justify-start">
                    {s.tools.map((tool) => <span key={tool} className="tool">{tool}</span>)}
                  </div>
                </li>
              ))}
            </ol>

            <div className="step-enter mt-[22px]" data-in={footIn ? '' : undefined}>
              <div className="grid grid-cols-2 gap-2.5">
                <div className="rounded-[14px] border border-line bg-surface-2 px-4 py-3.5">
                  <small className="block font-mono text-[11.5px] text-faint">{t.liveIn}</small>
                  <strong className="mt-1 block font-display text-2xl font-semibold tracking-[-0.02em]">{t.liveInValue}</strong>
                </div>
                <div className="rounded-[14px] border border-line bg-surface-2 px-4 py-3.5">
                  <small className="block font-mono text-[11.5px] text-faint">{t.hours}</small>
                  <strong className="mt-1 block font-display text-2xl font-semibold tracking-[-0.02em] tabular-nums">
                    {blueprint.hours ? (
                      <>
                        {blueprint.hours} <em className="text-[15px] font-medium text-muted not-italic">{t.hoursUnit}</em>
                      </>
                    ) : (
                      <em className="text-[15px] font-medium text-muted not-italic">{t.hoursUnknown}</em>
                    )}
                  </strong>
                </div>
              </div>
              <p className="mt-3.5 mb-0 flex items-center gap-2.5 text-[14.5px] text-muted">
                <span className="h-4 w-4 flex-none rounded-full border-4 border-surface bg-cyan outline outline-1 outline-cyan" aria-hidden="true" />
                {blueprint.caseRef || t.noCase}
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                <a className="btn btn-cyan" href="#contato">
                  {t.want} <ArrowRight className="arrow" size={16} strokeWidth={2} aria-hidden="true" />
                </a>
                <button type="button" className="btn btn-ghost" onClick={reset}>{t.again}</button>
              </div>
              <p className="mt-3 mb-0 text-[12.5px] text-faint">{t.footnote}</p>
            </div>
          </div>
        )}
      </div>
    </section>
  )
}
