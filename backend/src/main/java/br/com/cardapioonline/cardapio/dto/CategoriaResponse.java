package br.com.cardapioonline.cardapio.dto;

public record CategoriaResponse(Long id, String nome, String descricao, int ordem, boolean ativo) {
}
