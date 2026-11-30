import type { ReactNode, RefObject } from 'react'

/** Moldura comum das cenas: decorativa (o texto do cartão já explica), roda de novo no hover. */
export function Scene({ sceneRef, onReplay, children }: { sceneRef: RefObject<HTMLDivElement | null>; onReplay: () => void; children: ReactNode }) {
  return (
    <div ref={sceneRef} aria-hidden="true" onPointerEnter={onReplay} className="scene">
      {children}
    </div>
  )
}

/** Balão de conversa: "in" é o cliente, "out" é o agente. */
export function Bubble({ side = 'in', children }: { side?: 'in' | 'out'; children: ReactNode }) {
  return (
    <span
      className={`bubble-in inline-block w-fit max-w-[88%] rounded-[14px] px-3 py-1.5 text-[13px] leading-snug ${
        side === 'in' ? 'rounded-bl-[4px] border border-line bg-surface-2 text-ink' : 'ml-auto rounded-br-[4px] bg-ink text-bg'
      }`}
    >
      {children}
    </span>
  )
}
