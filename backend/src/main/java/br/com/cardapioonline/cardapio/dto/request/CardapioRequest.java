package br.com.cardapioonline.cardapio.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Dados de um cardápio. {@code ativo} é opcional: ausente significa "não ativar" ao criar e "manter" ao atualizar.
 * Só um cardápio pode estar ativo por restaurante (a regra é validada pela API).
 */
public record CardapioRequest(
        @NotBlank @Size(max = 120) String nome,
        @Size(max = 500) String descricao,
        Boolean ativo) {
}
