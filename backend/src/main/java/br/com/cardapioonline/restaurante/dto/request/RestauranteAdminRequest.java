package br.com.cardapioonline.restaurante.dto.request;

import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.Size;

/** Dados de restaurante editáveis pelo ADMIN (inclui slug e ativo). */
public record RestauranteAdminRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Size(max = 80)
        @Pattern(regexp = "^[a-z0-9]+(-[a-z0-9]+)*$",
                message = "use apenas letras minúsculas, números e hífens (ex.: pizzaria-do-ze)") String slug,
        @Size(max = 500) String descricao,
        @Size(max = 20) String telefone,
        @Size(max = 500) String logoUrl,
        @Pattern(regexp = "^#[0-9A-Fa-f]{6}$", message = "use o formato #RRGGBB") String corPrimaria,
        Boolean ativo) {
}
