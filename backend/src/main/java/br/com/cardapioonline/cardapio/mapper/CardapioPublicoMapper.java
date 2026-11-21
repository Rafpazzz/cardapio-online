package br.com.cardapioonline.cardapio.mapper;

import br.com.cardapioonline.cardapio.dto.response.CategoriaPublicaResponse;
import br.com.cardapioonline.cardapio.dto.response.MidiaPublicaResponse;
import br.com.cardapioonline.cardapio.dto.response.ProdutoPublicoResponse;
import br.com.cardapioonline.cardapio.entity.Categoria;
import br.com.cardapioonline.cardapio.entity.Produto;
import br.com.cardapioonline.cardapio.entity.ProdutoMidia;
import java.util.ArrayList;
import java.util.Comparator;
import java.util.LinkedHashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;

/** Visão do cardápio para o cliente final. Precisa de transação aberta (coleções lazy). */
public final class CardapioPublicoMapper {

    private CardapioPublicoMapper() {
    }

    /** Agrupa os produtos (já ordenados por categoria) em categorias, preservando a ordem. */
    public static List<CategoriaPublicaResponse> categorias(List<Produto> produtosOrdenados) {
        Map<UUID, Categoria> categorias = new LinkedHashMap<>();
        Map<UUID, List<ProdutoPublicoResponse>> produtosPorCategoria = new LinkedHashMap<>();
        for (Produto p : produtosOrdenados) {
            Categoria c = p.getCategoria();
            categorias.putIfAbsent(c.getId(), c);
            produtosPorCategoria.computeIfAbsent(c.getId(), k -> new ArrayList<>()).add(produto(p));
        }
        return categorias.values().stream()
                .map(c -> new CategoriaPublicaResponse(c.getId(), c.getNome(), c.getDescricao(),
                        produtosPorCategoria.get(c.getId())))
                .toList();
    }

    public static ProdutoPublicoResponse produto(Produto p) {
        List<MidiaPublicaResponse> midias = p.getMidias().stream()
                .sorted(Comparator.comparing(ProdutoMidia::isPrincipal).reversed()
                        .thenComparingInt(ProdutoMidia::getOrdem))
                .map(m -> new MidiaPublicaResponse(m.getTipo(), m.getUrl(), m.getTamanhoBytes(), m.isPrincipal()))
                .toList();
        return new ProdutoPublicoResponse(p.getId(), p.getNome(), p.getDescricao(), p.getPreco(), p.isDisponivel(),
                midias);
    }
}
