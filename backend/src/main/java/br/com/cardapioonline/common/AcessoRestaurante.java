package br.com.cardapioonline.common;

import java.util.Set;
import org.springframework.security.oauth2.jwt.Jwt;

/**
 * Contrato (kernel compartilhado) para "quem pode mexer em qual restaurante".
 * Quem implementa é o módulo {@code usuario}; os módulos {@code restaurante} e
 * {@code cardapio} dependem só desta interface, o que evita dependência circular.
 */
public interface AcessoRestaurante {

    /** @throws AcessoNegadoException se o usuário (ativo) não estiver vinculado ao restaurante */
    void exigir(Long usuarioId, Long restauranteId);

    /** Ids dos restaurantes do usuário; vazio se o usuário estiver inativo. */
    Set<Long> restauranteIdsDe(Long usuarioId);

    default void exigir(Jwt jwt, Long restauranteId) {
        exigir(usuarioId(jwt), restauranteId);
    }

    static Long usuarioId(Jwt jwt) {
        return Long.valueOf(jwt.getSubject());
    }
}
