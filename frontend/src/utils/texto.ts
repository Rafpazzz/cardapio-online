/** Iniciais para o avatar: "Maria Souza" -> "MS", "Administrador" -> "A". */
export function iniciais(nome: string): string {
  const partes = nome.trim().split(/\s+/).filter(Boolean)
  if (partes.length === 0) return '?'
  const primeira = partes[0][0]
  const ultima = partes.length > 1 ? partes[partes.length - 1][0] : ''
  return (primeira + ultima).toUpperCase()
}

/** "Pizzaria do Zé!" -> "pizzaria-do-ze" (formato aceito pelo slug da API). */
export function gerarSlug(texto: string): string {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)
}

/** Texto vazio vira null (a API rejeita string vazia em campos opcionais com formato). */
export function vazioParaNulo(valor: string | undefined | null): string | null {
  const limpo = valor?.trim()
  return limpo ? limpo : null
}
