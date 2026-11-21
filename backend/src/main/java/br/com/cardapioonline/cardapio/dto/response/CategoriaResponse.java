package br.com.cardapioonline.cardapio.dto.response;

public record CategoriaResponse(Long id, String nome, String descricao, int ordem, boolean ativo) {
}
