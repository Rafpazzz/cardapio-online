package br.com.cardapioonline.cardapio.mapper;

import br.com.cardapioonline.cardapio.dto.response.CategoriaResponse;
import br.com.cardapioonline.cardapio.entity.Categoria;

public final class CategoriaMapper {

    private CategoriaMapper() {
    }

    /** Precisa de transação aberta (lê o id do cardápio pela associação lazy). */
    public static CategoriaResponse paraResponse(Categoria c) {
        return new CategoriaResponse(c.getId(), c.getCardapio().getId(), c.getNome(), c.getDescricao(), c.getOrdem(),
                c.isAtivo());
    }
}
