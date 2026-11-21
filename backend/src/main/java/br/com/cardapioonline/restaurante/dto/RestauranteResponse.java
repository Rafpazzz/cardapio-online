package br.com.cardapioonline.restaurante.dto;

public record RestauranteResponse(
        Long id,
        String nome,
        String slug,
        String descricao,
        String telefone,
        String logoUrl,
        String corPrimaria,
        boolean ativo) {
}
