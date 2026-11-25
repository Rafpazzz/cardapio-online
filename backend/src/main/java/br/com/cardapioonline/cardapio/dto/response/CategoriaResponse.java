package br.com.cardapioonline.cardapio.dto.response;

import java.util.UUID;

public record CategoriaResponse(UUID id, UUID cardapioId, String nome, String descricao, int ordem, boolean ativo) {
}
