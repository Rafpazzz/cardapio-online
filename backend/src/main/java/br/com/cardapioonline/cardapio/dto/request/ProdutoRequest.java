package br.com.cardapioonline.cardapio.dto.request;

import jakarta.validation.constraints.DecimalMin;
import jakarta.validation.constraints.Digits;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;
import java.math.BigDecimal;
import java.util.UUID;

public record ProdutoRequest(
        @NotNull UUID categoriaId,
        @NotBlank @Size(max = 120) String nome,
        @Size(max = 1000) String descricao,
        @NotNull @DecimalMin("0.00") @Digits(integer = 8, fraction = 2) BigDecimal preco,
        @PositiveOrZero Integer ordem,
        Boolean ativo,
        Boolean disponivel) {
}
