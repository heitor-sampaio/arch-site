import type { Blueprint, Lang, Step } from './types'

/*
  Roteiros de reserva: usados quando a IA não está disponível (sem chave, fora do ar,
  prévia estática). Também são os atalhos das sugestões do topo.
*/

type Scenario = Omit<Blueprint, 'id'> & { keywords: string[] }

const s = (title: string, detail: string, tools: string[]): Step => ({ title, detail, tools })

const pt: Record<string, Scenario> = {
  whatsapp: {
    label: 'Atendimento no WhatsApp',
    keywords: ['whatsapp', 'whats', 'zap', 'atendimento', 'atender', 'responder', 'resposta', 'mensagem', 'orcamento', 'lead', 'duvida'],
    summary: 'Um agente de IA responde no WhatsApp como a sua melhor pessoa de atendimento, a qualquer hora, e só passa para a equipe o que precisa de gente.',
    steps: [
      s('Mensagem chega no WhatsApp', 'Pela API oficial, no número que você já usa.', ['WhatsApp']),
      s('O agente responde e qualifica', 'Com base nos seus preços, regras e perguntas frequentes.', ['Agente IA']),
      s('Lead vai para o CRM com resumo', 'Quem é, o que quer e em que etapa está — sem digitação.', ['CRM', 'n8n']),
      s('Casos especiais chegam à pessoa certa', 'Com o contexto da conversa, para ninguém perguntar de novo.', ['Equipe']),
    ],
    hours: '15–25',
    caseRef: 'Drakkar Expedições e Marek Campesatto usam este fluxo.',
  },
  followup: {
    label: 'Follow-up de leads',
    keywords: ['follow', 'retorno', 'retomar', 'esquece', 'sumiu', 'somem', 'parado', 'acompanhar', 'reativar', 'funil'],
    summary: 'Nenhuma conversa morre esquecida: o sistema percebe quem parou de responder e retoma no momento certo, com uma mensagem que faz sentido.',
    steps: [
      s('Detecta conversas paradas', 'Leads sem resposta há alguns dias, por etapa do funil.', ['CRM', 'n8n']),
      s('A IA escreve a mensagem certa', 'Personalizada pelo histórico daquela conversa.', ['Agente IA']),
      s('Envia no melhor horário', 'Sem parecer robô e sem lotar o cliente.', ['WhatsApp', 'Gmail']),
      s('Avisa o vendedor quando responde', 'E atualiza o funil automaticamente.', ['CRM']),
    ],
    hours: '6–10',
    caseRef: 'Drakkar Expedições e Marek Campesatto usam este fluxo.',
  },
  contracts: {
    label: 'Contratos e documentos',
    keywords: ['contrato', 'documento', 'proposta', 'procuracao', 'onboarding', 'cadastro', 'ficha', 'assinatura'],
    summary: 'Os dados que o cliente já passou viram contrato pronto, revisado em um clique e enviado para assinatura — sem copiar e colar.',
    steps: [
      s('Coleta os dados no atendimento', 'O agente pede o que falta, na própria conversa.', ['Agente IA', 'WhatsApp']),
      s('Preenche o seu modelo', 'Contrato, proposta ou procuração, no seu padrão.', ['Google Docs']),
      s('Revisão humana em um clique', 'Você aprova; nada sai sem o seu ok.', ['Equipe']),
      s('Envia e arquiva', 'Para assinatura e na pasta certa do cliente.', ['Gmail', 'Drive']),
    ],
    hours: '5–8',
    caseRef: 'O escritório Marek Campesatto usa este fluxo.',
  },
  billing: {
    label: 'Cobranças',
    keywords: ['cobranca', 'cobrar', 'boleto', 'fatura', 'pagamento', 'inadimpl', 'vencimento', 'financeiro', 'pix', 'atrasad'],
    summary: 'Lembretes e cobranças saem sozinhos, com o tom certo para cada cliente, e o financeiro só cuida das exceções.',
    steps: [
      s('Lê os vencimentos', 'Da sua planilha, ERP ou sistema financeiro.', ['Sheets', 'ERP']),
      s('Lembra antes de vencer', 'Mensagem cordial, com o link de pagamento.', ['WhatsApp', 'Gmail']),
      s('Cobra depois do atraso', 'Escalando o tom com calma, pelas suas regras.', ['Agente IA']),
      s('Dá baixa e reporta', 'Resumo semanal do que entrou e do que falta.', ['n8n', 'Sheets']),
    ],
    hours: '4–8',
    caseRef: 'O escritório Marek Campesatto usa este fluxo.',
  },
  tenders: {
    label: 'Editais e licitações',
    keywords: ['edital', 'editais', 'licitacao', 'licitacoes', 'pregao', 'concorrencia', 'portal'],
    summary: 'A IA lê os editais por você e só chegam à equipe as oportunidades que realmente valem a pena disputar.',
    steps: [
      s('Monitora os portais', 'Todos os dias, nos órgãos e segmentos que importam.', ['n8n']),
      s('Lê e extrai os requisitos', 'Prazos, exigências, valores e documentos.', ['Agente IA']),
      s('Avalia o fit com seus critérios', 'Descarta o que não é para você.', ['Agente IA']),
      s('Entrega um resumo das boas', 'Por e-mail, com o edital anexado.', ['Gmail', 'Drive']),
    ],
    hours: '8–15',
    caseRef: 'A Grandes Marcas usa este fluxo.',
  },
  reports: {
    label: 'Relatórios e planilhas',
    keywords: ['relatorio', 'planilha', 'excel', 'dados', 'dashboard', 'indicador', 'consolidar', 'copiar', 'digitacao', 'lancar'],
    summary: 'Os dados param de ser copiados à mão entre sistemas: o relatório se monta sozinho e chega pronto, todo dia ou toda semana.',
    steps: [
      s('Conecta os sistemas', 'CRM, financeiro, planilhas — onde os dados já estão.', ['n8n', 'API']),
      s('Consolida e confere', 'Sem digitação dupla e sem erro de cópia.', ['Sheets']),
      s('A IA destaca o que mudou', 'O que subiu, o que caiu e o que pede atenção.', ['Agente IA']),
      s('Entrega no horário', 'Por e-mail ou no canal da equipe.', ['Gmail']),
    ],
    hours: '4–10',
    caseRef: 'A Grandes Marcas usa análise automatizada de relatórios.',
  },
}

const en: Record<string, Scenario> = {
  whatsapp: {
    label: 'WhatsApp customer service',
    keywords: ['whatsapp', 'support', 'service', 'answer', 'reply', 'message', 'quote', 'lead', 'question', 'inquir'],
    summary: 'An AI agent answers on WhatsApp like your best customer-service person, at any hour, and only hands the team what truly needs a human.',
    steps: [
      s('Message arrives on WhatsApp', 'Through the official API, on the number you already use.', ['WhatsApp']),
      s('The agent answers and qualifies', 'Based on your prices, rules and FAQs.', ['AI agent']),
      s('Lead goes to the CRM with a summary', 'Who they are, what they want, which stage — no typing.', ['CRM', 'n8n']),
      s('Special cases reach the right person', 'With the conversation context, so nobody asks twice.', ['Team']),
    ],
    hours: '15–25',
    caseRef: 'Drakkar Expedições and Marek Campesatto run this flow.',
  },
  followup: {
    label: 'Lead follow-up',
    keywords: ['follow', 'chase', 'ghost', 'forgot', 'stalled', 'pipeline', 'reactivat', 'nurtur'],
    summary: 'No conversation dies forgotten: the system notices who stopped replying and picks it up at the right time, with a message that makes sense.',
    steps: [
      s('Detects stalled conversations', 'Leads without a reply for a few days, by pipeline stage.', ['CRM', 'n8n']),
      s('AI writes the right message', 'Personalized from that conversation’s history.', ['AI agent']),
      s('Sends at the best time', 'Without sounding robotic or spamming the client.', ['WhatsApp', 'Gmail']),
      s('Alerts the salesperson on reply', 'And updates the pipeline automatically.', ['CRM']),
    ],
    hours: '6–10',
    caseRef: 'Drakkar Expedições and Marek Campesatto run this flow.',
  },
  contracts: {
    label: 'Contracts and documents',
    keywords: ['contract', 'document', 'proposal', 'onboarding', 'form', 'signature', 'paperwork'],
    summary: 'The data your client already gave becomes a ready contract, reviewed in one click and sent for signature — no copy and paste.',
    steps: [
      s('Collects data during service', 'The agent asks for what’s missing, in the chat.', ['AI agent', 'WhatsApp']),
      s('Fills in your template', 'Contract, proposal or power of attorney, your way.', ['Google Docs']),
      s('One-click human review', 'You approve; nothing goes out without your ok.', ['Team']),
      s('Sends and files', 'For signature and in the client’s folder.', ['Gmail', 'Drive']),
    ],
    hours: '5–8',
    caseRef: 'Marek Campesatto’s law firm runs this flow.',
  },
  billing: {
    label: 'Billing and collections',
    keywords: ['billing', 'invoice', 'payment', 'collect', 'late', 'overdue', 'due date', 'finance'],
    summary: 'Reminders and collections go out on their own, in the right tone for each client, and finance only handles exceptions.',
    steps: [
      s('Reads due dates', 'From your spreadsheet, ERP or finance system.', ['Sheets', 'ERP']),
      s('Reminds before the due date', 'A friendly message with the payment link.', ['WhatsApp', 'Gmail']),
      s('Follows up when late', 'Escalating the tone calmly, by your rules.', ['AI agent']),
      s('Reconciles and reports', 'Weekly summary of what came in and what’s missing.', ['n8n', 'Sheets']),
    ],
    hours: '4–8',
    caseRef: 'Marek Campesatto’s law firm runs this flow.',
  },
  tenders: {
    label: 'Public tenders',
    keywords: ['tender', 'bid', 'rfp', 'procurement', 'public notice', 'portal'],
    summary: 'AI reads the tender notices for you, and only the opportunities worth competing for reach your team.',
    steps: [
      s('Monitors the portals', 'Daily, for the agencies and segments that matter.', ['n8n']),
      s('Reads and extracts requirements', 'Deadlines, requirements, values and documents.', ['AI agent']),
      s('Checks fit with your criteria', 'Discards what isn’t for you.', ['AI agent']),
      s('Delivers a summary of the good ones', 'By email, with the notice attached.', ['Gmail', 'Drive']),
    ],
    hours: '8–15',
    caseRef: 'Grandes Marcas runs this flow.',
  },
  reports: {
    label: 'Reports and spreadsheets',
    keywords: ['report', 'spreadsheet', 'excel', 'data', 'dashboard', 'kpi', 'consolidat', 'copy', 'manual entry'],
    summary: 'Data stops being copied by hand between systems: the report builds itself and arrives ready, daily or weekly.',
    steps: [
      s('Connects the systems', 'CRM, finance, spreadsheets — wherever the data already is.', ['n8n', 'API']),
      s('Consolidates and checks', 'No double entry, no copy errors.', ['Sheets']),
      s('AI highlights what changed', 'What went up, what went down, what needs attention.', ['AI agent']),
      s('Delivers on time', 'By email or in the team channel.', ['Gmail']),
    ],
    hours: '4–10',
    caseRef: 'Grandes Marcas uses automated report analysis.',
  },
}

export const SCENARIOS: Record<Lang, Record<string, Scenario>> = { pt, en }

const GENERIC: Record<Lang, Omit<Blueprint, 'id'>> = {
  pt: {
    label: 'Sua tarefa',
    summary: 'Toda tarefa repetitiva segue o mesmo desenho: algo dispara, regras decidem, a IA faz o que exige leitura e escrita, e a equipe só entra nas exceções.',
    steps: [
      s('Identificamos o gatilho', 'O que inicia a tarefa hoje: mensagem, e-mail, data, planilha.', ['Diagnóstico']),
      s('Automatizamos o repetitivo', 'Regras claras viram um fluxo que roda sozinho.', ['n8n', 'API']),
      s('A IA faz o que exige julgamento', 'Ler, resumir, responder, classificar.', ['Agente IA']),
      s('A equipe cuida das exceções', 'Com contexto, sem retrabalho.', ['Equipe']),
    ],
    hours: null,
    caseRef: null,
  },
  en: {
    label: 'Your task',
    summary: 'Every repetitive task follows the same shape: something triggers it, rules decide, AI does the reading and writing, and the team only steps in for exceptions.',
    steps: [
      s('We find the trigger', 'What starts the task today: a message, email, date, spreadsheet.', ['Diagnosis']),
      s('We automate the repetitive part', 'Clear rules become a flow that runs on its own.', ['n8n', 'API']),
      s('AI handles what needs judgment', 'Reading, summarizing, replying, classifying.', ['AI agent']),
      s('The team handles exceptions', 'With context, no rework.', ['Team']),
    ],
    hours: null,
    caseRef: null,
  },
}

const normalize = (t: string) => t.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '')

/** Escolhe o roteiro cujas palavras-chave mais aparecem no texto; sem correspondência, o genérico. */
export function matchScenario(text: string, lang: Lang): Blueprint {
  const t = normalize(text)
  let best: string | null = null
  let bestScore = 0
  for (const [id, sc] of Object.entries(SCENARIOS[lang])) {
    const score = sc.keywords.filter((k) => t.includes(normalize(k))).length
    if (score > bestScore) {
      best = id
      bestScore = score
    }
  }
  if (!best) return { id: 'generic', ...GENERIC[lang] }
  const { keywords: _k, ...scenario } = SCENARIOS[lang][best]
  return { id: best, ...scenario }
}

/** Atalhos do topo: os cinco roteiros mais comuns. */
export function shortcuts(lang: Lang): { id: string; label: string }[] {
  return Object.entries(SCENARIOS[lang])
    .slice(0, 5)
    .map(([id, sc]) => ({ id, label: sc.label }))
}

export function scenarioById(id: string, lang: Lang): Blueprint {
  const { keywords: _k, ...scenario } = SCENARIOS[lang][id]
  return { id, ...scenario }
}
