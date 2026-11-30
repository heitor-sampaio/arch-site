import { StrictMode } from 'react'
import { createRoot, hydrateRoot } from 'react-dom/client'
import { App } from './App'
import './index.css'

// com JS rodando, os elementos com [data-reveal] começam escondidos e entram ao rolar (sem JS, tudo visível)
document.documentElement.classList.add('js')

const root = document.getElementById('root')!
const app = (
  <StrictMode>
    <App />
  </StrictMode>
)

// HTML pré-renderizado no build (SEO/GEO): hidrata; em dev, renderiza do zero.
if (root.hasChildNodes()) hydrateRoot(root, app)
else createRoot(root).render(app)
