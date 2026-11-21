package br.com.cardapioonline.auth.dto;

import br.com.cardapioonline.usuario.dto.UsuarioResponse;

public record LoginResponse(String token, String tipo, long expiraEmSegundos, UsuarioResponse usuario) {
}
