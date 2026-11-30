# ARCH — site v6.6

**Ideia:** o site é a demonstração. No topo, um agente de diagnóstico desenha a automação da tarefa que o visitante descrever. O resto da página repete o mesmo desenho (fluxos numerados que terminam no ciano) para contar casos, serviços e processo.

React 19 + Vite 8 + Tailwind CSS v4. Fontes self-hosted: Funnel Display (títulos), Funnel Sans (texto), Geist Mono (rótulos).

## Comandos

```bash
npm install
npm run dev        # desenvolvimento (o agente usa os roteiros de reserva; a função /api só roda na Vercel ou com `vercel dev`)
npm test           # testes (Vitest + Testing Library)
npm run typecheck
npm run build      # build + pré-renderização (dist/index.html já vem com todo o conteúdo em HTML)
```

## Deploy na Vercel

Substitua o conteúdo do repositório `arch-site` por esta pasta, **mantendo a pasta `public/portfolio/`** do repositório (as vitrines publicadas: Santa Úrsula, Canan, COTA). Ela não vem neste zip. Framework: Vite · Build: `npm run build` · Output: `dist`.

### Ligar o agente de verdade

Em **Project → Settings → Environment Variables**:

| Variável | Obrigatória | Valor |
|---|---|---|
| `ANTHROPIC_API_KEY` | sim | chave da API da Anthropic |
| `ANTHROPIC_MODEL` | não | padrão `claude-haiku-5-5` |

Sem a chave, `/api/diagnose` responde 503 e o site usa os roteiros prontos — nada quebra, só deixa de ser personalizado.

**Proteções da função (`api/diagnose.ts`):**
- tarefa de 3 a 300 caracteres;
- 6 pedidos por minuto por IP (em memória: vale por instância; se o tráfego crescer, mover para Upstash/Vercel KV);
- resposta do modelo validada e cortada por `parseBlueprint` antes de aparecer na tela;
- tempo limite de 9 s no navegador; qualquer falha cai no roteiro mais parecido com o texto.

## Estrutura

- `src/content.ts` — todo o texto, PT e EN (os testes garantem a mesma estrutura nos dois idiomas)
- `src/agent/` — o agente: `scenarios.ts` (roteiros de reserva + busca por palavra-chave), `validate.ts` (valida a resposta da IA), `client.ts` (chama a API com tempo limite e reserva)
- `api/diagnose.ts` — função da Vercel que conversa com o modelo
- `src/components/AgentCard.tsx` — o cartão do agente (pergunta → pensando → resultado)
- `src/sections/` — uma seção da página por arquivo
- `src/hooks/usePreferences.ts` — tema e idioma (mesmas chaves `arch-theme` / `arch-lang` do site anterior)
- `src/queue/` — a fila de mensagens: chega no topo, o contador desce ao rolar e zera no contato
- `src/scenes/` — uma cena por serviço (atendimento, fluxos, editais, planilha). Rodam uma vez ao entrar na tela, param no estado resolvido e repetem no hover; `useScene` controla o tempo
- `src/portfolio.ts` + `src/sections/Portfolio.tsx` — portfólio (sites e sistemas). Para incluir um projeto: adicionar em `SITES`/`SYSTEMS`, o texto em `content.portfolio` (PT e EN) e a captura do topo em `public/previews/` (790×474). Os testes acusam o que faltar
- `src/hooks/useSeen.ts` — marca quando um elemento entra na tela (usado no "riscar" das tarefas)
- `scripts/prerender.mjs` — gera o HTML estático para SEO/GEO (inclui `FAQPage` em JSON-LD)
- `public/llms.txt`, `robots.txt`, `sitemap.xml` — o site pratica o que a seção de SEO/GEO vende; atualizar o `llms.txt` quando mudar serviços ou casos

## Pendências de conteúdo

- Valores e nomes das cenas (`content.scenes`) são exemplos ilustrativos; ajustar se quiser números reais de clientes.
- Horas recuperadas são estimativas dos roteiros (`scenarios.ts`); trocar por números reais dos casos quando houver.
