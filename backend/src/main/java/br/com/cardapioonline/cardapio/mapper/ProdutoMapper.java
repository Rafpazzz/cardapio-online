package br.com.cardapioonline.cardapio.mapper;

import br.com.cardapioonline.cardapio.dto.response.ProdutoResponse.MidiaResponse;
import br.com.cardapioonline.cardapio.dto.response.ProdutoResponse;
import br.com.cardapioonline.cardapio.entity.Produto;
import br.com.cardapioonline.cardapio.entity.ProdutoMidia;

/** Precisa de transação aberta (acessa categoria e mídias lazy). */
public final class ProdutoMapper {

    private ProdutoMapper() {
    }

    public static ProdutoResponse paraResponse(Produto p) {
        return new ProdutoResponse(p.getId(), p.getCategoria().getId(), p.getNome(), p.getDescricao(), p.getPreco(),
                p.getOrdem(), p.isAtivo(), p.isDisponivel(),
                p.getMidias().stream().map(ProdutoMapper::paraMidia).toList());
    }

    private static MidiaResponse paraMidia(ProdutoMidia m) {
        return new MidiaResponse(m.getId(), m.getTipo(), m.getUrl(), m.getTamanhoBytes(), m.isPrincipal(), m.getOrdem());
    }
}
