package br.com.cardapioonline.cardapio.dto.response;

import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

/** Produto como o cliente final vê. {@code disponivel=false} indica produto em falta. */
public record ProdutoPublicoResponse(
        UUID id,
        String nome,
        String descricao,
        BigDecimal preco,
        boolean disponivel,
        List<MidiaPublicaResponse> midias) {
}
