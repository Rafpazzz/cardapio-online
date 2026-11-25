package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.dto.response.CardapioAtivoPublicoResponse;
import br.com.cardapioonline.cardapio.dto.response.ProdutoPublicoResponse;
import br.com.cardapioonline.cardapio.entity.Cardapio;
import br.com.cardapioonline.cardapio.mapper.CardapioPublicoMapper;
import br.com.cardapioonline.cardapio.repository.CardapioRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.NaoEncontradoException;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Leitura do cardápio para o cliente final (via módulo publico).
 * Mostra o cardápio ATIVO do restaurante (só existe um por vez), com os produtos ativos das categorias ativas;
 * categoria sem produto visível não aparece.
 */
@Service
public class CardapioPublicoService {

    private final CardapioRepository cardapios;
    private final ProdutoRepository produtos;

    public CardapioPublicoService(CardapioRepository cardapios, ProdutoRepository produtos) {
        this.cardapios = cardapios;
        this.produtos = produtos;
    }

    /** @throws NaoEncontradoException se o restaurante não tiver cardápio ativo no momento */
    @Transactional(readOnly = true)
    public CardapioAtivoPublicoResponse cardapioAtivo(UUID restauranteId) {
        Cardapio ativo = cardapios.findByRestauranteIdAndAtivoTrue(restauranteId)
                .orElseThrow(() -> new NaoEncontradoException("Este restaurante não tem um cardápio ativo no momento."));
        return new CardapioAtivoPublicoResponse(ativo.getNome(), ativo.getDescricao(),
                CardapioPublicoMapper.categorias(produtos.findVisiveisDoCardapio(ativo.getId())));
    }

    @Transactional(readOnly = true)
    public ProdutoPublicoResponse produto(UUID restauranteId, UUID produtoId) {
        return produtos.findVisivel(produtoId, restauranteId).stream().findFirst()
                .map(CardapioPublicoMapper::produto)
                .orElseThrow(() -> new NaoEncontradoException("Produto não encontrado"));
    }
}
