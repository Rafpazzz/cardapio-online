package br.com.cardapioonline.usuario.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;
import java.util.Set;
import java.util.UUID;

/**
 * Atualização do gestor. {@code senha} é opcional (null/ausente mantém a atual) e
 * {@code restauranteIds} substitui o conjunto de vínculos (ausente mantém os atuais).
 */
public record GestorUpdateRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Email @Size(max = 180) String email,
        @Size(min = 8, max = 72) String senha,
        Boolean ativo,
        Set<UUID> restauranteIds) {
}
