package br.com.cardapioonline.cardapio.dto.response;

import br.com.cardapioonline.cardapio.enums.TipoMidia;
import java.math.BigDecimal;
import java.util.List;
import java.util.UUID;

public record ProdutoResponse(
        UUID id,
        UUID categoriaId,
        String nome,
        String descricao,
        BigDecimal preco,
        int ordem,
        boolean ativo,
        boolean disponivel,
        List<MidiaResponse> midias) {

    public record MidiaResponse(UUID id, TipoMidia tipo, String url, Long tamanhoBytes, boolean principal, int ordem) {
    }
}
