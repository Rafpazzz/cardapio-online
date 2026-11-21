package br.com.cardapioonline.cardapio;

import br.com.cardapioonline.cardapio.dto.ProdutoResponse;
import br.com.cardapioonline.cardapio.dto.ProdutoResponse.MidiaResponse;

/** Precisa de transação aberta (acessa categoria e mídias lazy). */
final class ProdutoMapper {

    private ProdutoMapper() {
    }

    static ProdutoResponse paraResponse(Produto p) {
        return new ProdutoResponse(p.getId(), p.getCategoria().getId(), p.getNome(), p.getDescricao(), p.getPreco(),
                p.getOrdem(), p.isAtivo(), p.isDisponivel(),
                p.getMidias().stream().map(ProdutoMapper::paraMidia).toList());
    }

    private static MidiaResponse paraMidia(ProdutoMidia m) {
        return new MidiaResponse(m.getId(), m.getTipo(), m.getUrl(), m.getTamanhoBytes(), m.isPrincipal(), m.getOrdem());
    }
}
