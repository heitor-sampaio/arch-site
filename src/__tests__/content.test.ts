import { content } from '../content'

// Coleta todos os caminhos de chaves (e tamanhos de listas) de um objeto.
function shape(value: unknown, path = ''): string[] {
  if (Array.isArray(value)) return [`${path}[${value.length}]`, ...value.flatMap((v, i) => shape(v, `${path}[${i}]`))]
  if (value && typeof value === 'object')
    return Object.entries(value).flatMap(([k, v]) => shape(v, path ? `${path}.${k}` : k))
  return [path]
}

describe('conteúdo PT/EN', () => {
  it('EN tem exatamente a mesma estrutura de PT (nenhuma chave ou item faltando)', () => {
    expect(shape(content.en)).toEqual(shape(content.pt))
  })

  it('nenhum texto está vazio', () => {
    for (const lang of ['pt', 'en'] as const) {
      const empties = shape(content[lang]).filter((p) => {
        const v = p.split(/\.|\[|\]/).filter(Boolean).reduce<any>((o, k) => o?.[k], content[lang])
        return typeof v === 'string' && v.trim() === ''
      })
      expect(empties).toEqual([])
    }
  })

  it('a tabela comparativa tem uma célula por coluna em cada linha', () => {
    for (const lang of ['pt', 'en'] as const) {
      const { cols, rows } = content[lang].compare
      for (const row of rows) expect(row).toHaveLength(cols.length + 1)
    }
  })

})
