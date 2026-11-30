import { reveal } from '../hooks/useReveal'
import { Check } from 'lucide-react'
import type { Content } from '../content'

export function Compare({ t }: { t: Content['compare'] }) {
  return (
    <section aria-labelledby="comparativo" className="bg-surface">
      <div className="wrap py-[clamp(80px,10vw,150px)]">
        <span className="kicker" {...reveal()}>{t.kicker}</span>
        <h2 id="comparativo" className="h2 m-0 mt-5" {...reveal(80)}>{t.title}</h2>
        <div {...reveal(160)} className="mt-12 overflow-x-auto">
          <table className="w-full min-w-[760px] border-collapse text-left text-[15px]">
            <thead>
              <tr>
                <th scope="col" className="w-[19%] pb-4 font-mono text-xs font-medium text-faint">{t.criteria}</th>
                {t.cols.map((c, i) => (
                  <th
                    key={c}
                    scope="col"
                    className={`pb-4 font-display text-lg font-semibold tracking-[-0.01em] ${i === 0 ? 'rounded-t-[14px] bg-ink px-4 pt-4 text-bg' : 'px-4 text-muted'}`}
                  >
                    {c}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {t.rows.map(([label, ...cells], r) => (
                <tr key={label} className="border-t border-line">
                  <th scope="row" className="py-4 pr-4 font-medium">{label}</th>
                  {cells.map((cell, i) => (
                    <td
                      key={i}
                      className={`px-4 py-4 ${i === 0 ? `bg-ink font-semibold text-bg ${r === t.rows.length - 1 ? 'rounded-b-[14px]' : ''}` : 'text-muted'}`}
                    >
                      {i === 0 ? (
                        <span className="inline-flex items-center gap-2">
                          <Check size={15} className="flex-none text-cyan" aria-hidden="true" />
                          {cell}
                        </span>
                      ) : (
                        cell
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}
