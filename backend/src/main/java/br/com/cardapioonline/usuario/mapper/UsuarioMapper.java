package br.com.cardapioonline.usuario.mapper;

import br.com.cardapioonline.restaurante.dto.response.RestauranteResumo;
import br.com.cardapioonline.usuario.dto.response.GestorResponse;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import br.com.cardapioonline.usuario.entity.Usuario;
import java.util.Comparator;
import java.util.Map;
import java.util.UUID;

/** Conversões entidade -> dto. Precisam de transação aberta (a coleção de vínculos é lazy). */
public final class UsuarioMapper {

    private UsuarioMapper() {
    }

    public static UsuarioResponse paraResponse(Usuario u) {
        return new UsuarioResponse(u.getId(), u.getNome(), u.getEmail(), u.getPerfil(),
                u.getRestauranteIds().stream().sorted().toList());
    }

    /** {@code resumos}: restaurantes (por id) que o módulo restaurante informou para este gestor. */
    public static GestorResponse paraGestorResponse(Usuario u, Map<UUID, RestauranteResumo> resumos) {
        return new GestorResponse(u.getId(), u.getNome(), u.getEmail(), u.isAtivo(),
                u.getRestauranteIds().stream()
                        .map(resumos::get)
                        .filter(java.util.Objects::nonNull)
                        .sorted(Comparator.comparing(RestauranteResumo::nome, String.CASE_INSENSITIVE_ORDER))
                        .toList());
    }
}
