// Pré-renderiza a página (SSG): buscadores e assistentes de IA leem o conteúdo sem executar JS.
import { readFileSync, rmSync, writeFileSync } from 'node:fs'
import { resolve } from 'node:path'
import { pathToFileURL } from 'node:url'

const dist = resolve('dist/index.html')
const { render } = await import(pathToFileURL(resolve('dist-ssr/entry-server.js')).href)
const html = readFileSync(dist, 'utf8').replace('<!--app-->', render())
writeFileSync(dist, html)
rmSync(resolve('dist-ssr'), { recursive: true, force: true })
console.log('prerender ok →', dist, `(${(html.length / 1024).toFixed(1)} kB)`)
