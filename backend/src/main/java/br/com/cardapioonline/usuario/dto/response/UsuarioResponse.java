package br.com.cardapioonline.usuario.dto.response;

import br.com.cardapioonline.usuario.enums.Perfil;
import java.util.List;
import java.util.UUID;

/** Usuário autenticado/logado. {@code restaurantes} são os ids dos restaurantes vinculados. */
public record UsuarioResponse(UUID id, String nome, String email, Perfil perfil, List<UUID> restaurantes) {
}
