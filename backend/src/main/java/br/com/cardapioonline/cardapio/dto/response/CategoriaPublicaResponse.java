package br.com.cardapioonline.cardapio.dto.response;

import java.util.List;
import java.util.UUID;

public record CategoriaPublicaResponse(UUID id, String nome, String descricao, List<ProdutoPublicoResponse> produtos) {
}
