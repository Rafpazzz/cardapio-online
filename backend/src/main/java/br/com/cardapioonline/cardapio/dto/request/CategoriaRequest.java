package br.com.cardapioonline.cardapio.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

public record CategoriaRequest(
        @NotBlank @Size(max = 80) String nome,
        @Size(max = 300) String descricao,
        @PositiveOrZero Integer ordem,
        Boolean ativo) {
}
