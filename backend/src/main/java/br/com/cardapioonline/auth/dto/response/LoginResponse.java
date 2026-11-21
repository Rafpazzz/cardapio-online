package br.com.cardapioonline.auth.dto.response;

import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;

public record LoginResponse(String token, String tipo, long expiraEmSegundos, UsuarioResponse usuario) {
}
