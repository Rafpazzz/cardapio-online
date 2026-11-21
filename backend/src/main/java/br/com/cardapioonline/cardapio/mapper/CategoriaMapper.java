package br.com.cardapioonline.cardapio.mapper;

import br.com.cardapioonline.cardapio.dto.response.CategoriaResponse;
import br.com.cardapioonline.cardapio.entity.Categoria;

public final class CategoriaMapper {

    private CategoriaMapper() {
    }

    public static CategoriaResponse paraResponse(Categoria c) {
        return new CategoriaResponse(c.getId(), c.getNome(), c.getDescricao(), c.getOrdem(), c.isAtivo());
    }
}
