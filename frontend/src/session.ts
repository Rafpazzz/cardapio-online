import type { LoginResponse, Sessao } from './types'

/**
 * Sessão guardada no localStorage. A tela de sucesso (public/sucesso.html, HTML puro)
 * lê esta mesma chave, então mantenha o formato em sincronia com ela.
 */
export const CHAVE_SESSAO = 'cardapio.sessao'

export function salvarSessao(resposta: LoginResponse) {
  const sessao: Sessao = {
    token: resposta.token,
    usuario: resposta.usuario,
    expiraEm: Date.now() + resposta.expiraEmSegundos * 1000,
  }
  localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao))
}

/** Devolve a sessão salva, ou null se não existir, estiver corrompida ou tiver expirado. */
export function lerSessao(): Sessao | null {
  try {
    const bruto = localStorage.getItem(CHAVE_SESSAO)
    if (!bruto) return null
    const sessao = JSON.parse(bruto) as Sessao
    if (!sessao?.token || !sessao.usuario || sessao.expiraEm < Date.now()) {
      localStorage.removeItem(CHAVE_SESSAO)
      return null
    }
    return sessao
  } catch {
    localStorage.removeItem(CHAVE_SESSAO)
    return null
  }
}

export function limparSessao() {
  localStorage.removeItem(CHAVE_SESSAO)
}
