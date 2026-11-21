package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.dto.response.CategoriaPublicaResponse;
import br.com.cardapioonline.cardapio.dto.response.ProdutoPublicoResponse;
import br.com.cardapioonline.cardapio.mapper.CardapioPublicoMapper;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.NaoEncontradoException;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Leitura do cardápio para o cliente final (via módulo publico).
 * Só mostra produto ativo em categoria ativa; categoria sem produto visível não aparece.
 */
@Service
public class CardapioPublicoService {

    private final ProdutoRepository produtos;

    public CardapioPublicoService(ProdutoRepository produtos) {
        this.produtos = produtos;
    }

    @Transactional(readOnly = true)
    public List<CategoriaPublicaResponse> cardapio(UUID restauranteId) {
        return CardapioPublicoMapper.categorias(produtos.findVisiveisDoRestaurante(restauranteId));
    }

    @Transactional(readOnly = true)
    public ProdutoPublicoResponse produto(UUID restauranteId, UUID produtoId) {
        return produtos.findVisivel(produtoId, restauranteId).stream().findFirst()
                .map(CardapioPublicoMapper::produto)
                .orElseThrow(() -> new NaoEncontradoException("Produto não encontrado"));
    }
}
