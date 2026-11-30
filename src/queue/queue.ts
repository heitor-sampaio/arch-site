/** Quanto da leitura já foi feito entre dois pontos da página (0 a 1). */
export function progressBetween(y: number, start: number, end: number) {
  if (end <= start) return 1
  return Math.min(1, Math.max(0, (y - start) / (end - start)))
}

/** Mensagens que ainda faltam responder para um dado progresso. */
export function remaining(total: number, progress: number) {
  return Math.round(total * (1 - progress))
}
