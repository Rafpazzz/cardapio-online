package br.com.cardapioonline.usuario.dto;

import java.util.List;

/** Usuário autenticado/logado. {@code restaurantes} são os ids dos restaurantes vinculados. */
public record UsuarioResponse(Long id, String nome, String email, Perfil perfil, List<Long> restaurantes) {
}
