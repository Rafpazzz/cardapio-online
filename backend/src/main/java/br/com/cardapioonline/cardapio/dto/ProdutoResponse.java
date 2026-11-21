package br.com.cardapioonline.cardapio.dto;

import java.math.BigDecimal;
import java.util.List;

public record ProdutoResponse(
        Long id,
        Long categoriaId,
        String nome,
        String descricao,
        BigDecimal preco,
        int ordem,
        boolean ativo,
        boolean disponivel,
        List<MidiaResponse> midias) {

    public record MidiaResponse(Long id, TipoMidia tipo, String url, Long tamanhoBytes, boolean principal, int ordem) {
    }
}
