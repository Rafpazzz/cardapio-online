package br.com.cardapioonline.cardapio;

import br.com.cardapioonline.cardapio.dto.CategoriaResponse;

final class CategoriaMapper {

    private CategoriaMapper() {
    }

    static CategoriaResponse paraResponse(Categoria c) {
        return new CategoriaResponse(c.getId(), c.getNome(), c.getDescricao(), c.getOrdem(), c.isAtivo());
    }
}
