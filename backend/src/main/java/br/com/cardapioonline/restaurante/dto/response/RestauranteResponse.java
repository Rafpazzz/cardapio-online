package br.com.cardapioonline.restaurante.dto.response;

import java.util.UUID;

public record RestauranteResponse(
        UUID id,
        String nome,
        String slug,
        String descricao,
        String telefone,
        String logoUrl,
        String corPrimaria,
        boolean ativo) {
}
