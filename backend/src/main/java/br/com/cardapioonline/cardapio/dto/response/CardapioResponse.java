package br.com.cardapioonline.cardapio.dto.response;

import java.util.UUID;

public record CardapioResponse(
        UUID id,
        String nome,
        String descricao,
        boolean ativo,
        long totalCategorias,
        long totalProdutos) {
}
