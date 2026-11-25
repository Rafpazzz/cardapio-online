package br.com.cardapioonline.cardapio.mapper;

import br.com.cardapioonline.cardapio.dto.response.CardapioResponse;
import br.com.cardapioonline.cardapio.entity.Cardapio;

public final class CardapioMapper {

    private CardapioMapper() {
    }

    public static CardapioResponse paraResponse(Cardapio c, long totalCategorias, long totalProdutos) {
        return new CardapioResponse(c.getId(), c.getNome(), c.getDescricao(), c.isAtivo(), totalCategorias,
                totalProdutos);
    }
}
