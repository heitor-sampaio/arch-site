import { Logo } from '../components/Logo'
import type { Content } from '../content'

export function Footer({ t }: { t: Content['footer'] }) {
  return (
    <footer className="border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-6 py-10 text-[14px] text-muted">
        <div className="flex items-center gap-4">
          <Logo className="!h-6" />
          <span>{t.tagline}</span>
        </div>
        <div className="flex items-center gap-6">
          <span>{t.rights}</span>
        </div>
      </div>
    </footer>
  )
}
