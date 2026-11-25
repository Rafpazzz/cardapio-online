import type { LoginResponse } from './types'

/**
 * Sessão guardada no localStorage. A tela de sucesso (public/sucesso.html, HTML puro)
 * lê esta mesma chave, então mantenha o formato em sincronia com ela.
 */
export const CHAVE_SESSAO = 'cardapio.sessao'

export function salvarSessao(resposta: LoginResponse) {
  const sessao = {
    token: resposta.token,
    usuario: resposta.usuario,
    expiraEm: Date.now() + resposta.expiraEmSegundos * 1000,
  }
  localStorage.setItem(CHAVE_SESSAO, JSON.stringify(sessao))
}
