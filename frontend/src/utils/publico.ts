import type { MidiaPublica, ProdutoPublico, TipoMidia } from '../types'

const formatadorReal = new Intl.NumberFormat('pt-BR', { style: 'currency', currency: 'BRL' })

export const formatarPreco = (valor: number) => formatadorReal.format(valor)

/** Primeira mídia do tipo (a API manda a principal primeiro). */
export function midiaDoTipo(produto: ProdutoPublico, tipo: TipoMidia): MidiaPublica | undefined {
  return produto.midias.find((m) => m.tipo === tipo)
}

/**
 * Endereço que o QR code abre. Em produção é o próprio endereço do site. Para escanear pelo celular durante o
 * desenvolvimento, defina VITE_PUBLIC_BASE_URL com o endereço do computador na rede (ex.: http://192.168.0.10:5173).
 */
export function baseUrlPublica(): string {
  const definido = (import.meta.env.VITE_PUBLIC_BASE_URL as string | undefined)?.trim()
  return definido ? definido.replace(/\/$/, '') : window.location.origin
}

export const linkCardapioPublico = (codigo: string) => `${baseUrlPublica()}/r/${codigo}`
