import { CheckCheck } from 'lucide-react'
import type { Content } from '../content'
import { Bubble, Scene } from './Scene'
import { useScene } from './useScene'

/* Atendimento: a mensagem que ficaria parada recebe resposta em segundos e vira venda. */
const SCHEDULE = [0, 1000, 2000, 3000] // pergunta → digitando → resposta → cliente fecha

export function ReplyScene({ s }: { s: Content['scenes'] }) {
  const { ref, step, replay } = useScene(SCHEDULE)
  const t = s.reply
  return (
    <Scene sceneRef={ref} onReplay={replay}>
      <div className="grid content-start gap-2">
        <Bubble>{t.incoming}</Bubble>
        {step === 0 && <small className="font-mono text-[10.5px] text-faint">{t.waiting}</small>}
        {step === 1 && (
          <span className="bubble-in ml-auto inline-flex gap-1 rounded-[14px] rounded-br-[4px] bg-ink px-3 py-2.5" aria-label={t.agent}>
            {[0, 1, 2].map((i) => <i key={i} className="typing-dot h-1.5 w-1.5 rounded-full bg-bg" style={{ animationDelay: `${i * 140}ms` }} />)}
          </span>
        )}
        {step >= 2 && (
          <>
            <Bubble side="out">{t.answer}</Bubble>
            <small className="bubble-in ml-auto font-mono text-[10.5px] text-cyan-ink">{t.answeredIn}</small>
          </>
        )}
        {step >= 3 && (
          <span className="flex items-center gap-2">
            <Bubble>{t.client}</Bubble>
            <CheckCheck size={15} className="bubble-in text-cyan-ink" />
          </span>
        )}
      </div>
    </Scene>
  )
}
