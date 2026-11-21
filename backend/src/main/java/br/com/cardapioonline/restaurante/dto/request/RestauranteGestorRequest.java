package br.com.cardapioonline.restaurante.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Dados do restaurante que o próprio gestor pode editar (sem slug e sem ativo). */
public record RestauranteGestorRequest(
        @NotBlank @Size(max = 120) String nome,
        @Size(max = 500) String descricao,
        @Size(max = 20) String telefone,
        @Size(max = 500) String logoUrl,
        @Pattern(regexp = "^#[0-9A-Fa-f]{6}$", message = "use o formato #RRGGBB") String corPrimaria) {
}
