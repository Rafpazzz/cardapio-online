package br.com.cardapioonline.common;

import java.util.Set;
import java.util.UUID;
import org.springframework.security.oauth2.jwt.Jwt;

/**
 * Contrato (kernel compartilhado) para "quem pode mexer em qual restaurante".
 * Quem implementa é o módulo {@code usuario}; os módulos {@code restaurante} e
 * {@code cardapio} dependem só desta interface, o que evita dependência circular.
 */
public interface AcessoRestaurante {

    /** @throws AcessoNegadoException se o usuário (ativo) não estiver vinculado ao restaurante */
    void exigir(UUID usuarioId, UUID restauranteId);

    /** Ids dos restaurantes do usuário; vazio se o usuário estiver inativo. */
    Set<UUID> restauranteIdsDe(UUID usuarioId);

    /** Vincula o usuário (gestor) ao restaurante. Participa da transação de quem chama. */
    void vincular(UUID usuarioId, UUID restauranteId);

    default void exigir(Jwt jwt, UUID restauranteId) {
        exigir(usuarioId(jwt), restauranteId);
    }

    static UUID usuarioId(Jwt jwt) {
        return UUID.fromString(jwt.getSubject());
    }
}
