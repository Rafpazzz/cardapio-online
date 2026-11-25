package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.dto.request.CardapioRequest;
import br.com.cardapioonline.cardapio.dto.response.CardapioResponse;
import br.com.cardapioonline.cardapio.entity.Cardapio;
import br.com.cardapioonline.cardapio.mapper.CardapioMapper;
import br.com.cardapioonline.cardapio.repository.CardapioRepository;
import br.com.cardapioonline.cardapio.repository.CategoriaRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.common.NaoEncontradoException;
import java.util.HashMap;
import java.util.List;
import java.util.Map;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Cardápios de um restaurante (já autorizado pelo controller).
 *
 * Regra principal: um restaurante tem no máximo UM cardápio ativo por vez. Tentar ativar outro enquanto
 * há um ativo é recusado com 409 (erro no campo "ativo"); é preciso desativar o atual antes.
 */
@Service
public class CardapioService {

    private final CardapioRepository cardapios;
    private final CategoriaRepository categorias;
    private final ProdutoRepository produtos;

    public CardapioService(CardapioRepository cardapios, CategoriaRepository categorias, ProdutoRepository produtos) {
        this.cardapios = cardapios;
        this.categorias = categorias;
        this.produtos = produtos;
    }

    @Transactional(readOnly = true)
    public List<CardapioResponse> listar(UUID restauranteId) {
        Map<UUID, Long> totalCategorias = contagem(categorias.contarPorCardapio(restauranteId));
        Map<UUID, Long> totalProdutos = contagem(produtos.contarPorCardapio(restauranteId));
        return cardapios.findByRestauranteIdOrderByAtivoDescNomeAsc(restauranteId).stream()
                .map(c -> CardapioMapper.paraResponse(c, totalCategorias.getOrDefault(c.getId(), 0L),
                        totalProdutos.getOrDefault(c.getId(), 0L)))
                .toList();
    }

    @Transactional(readOnly = true)
    public CardapioResponse buscar(UUID restauranteId, UUID id) {
        return resposta(buscarEntidade(restauranteId, id));
    }

    @Transactional
    public CardapioResponse criar(UUID restauranteId, CardapioRequest req) {
        String nome = req.nome().trim();
        if (cardapios.existsByRestauranteIdAndNomeIgnoreCase(restauranteId, nome)) {
            throw nomeEmUso();
        }
        boolean ativar = Boolean.TRUE.equals(req.ativo());
        if (ativar) {
            exigirSemOutroAtivo(restauranteId, null);
        }
        Cardapio c = new Cardapio(restauranteId, nome);
        c.setDescricao(vazioParaNulo(req.descricao()));
        c.setAtivo(ativar);
        return resposta(cardapios.saveAndFlush(c));
    }

    @Transactional
    public CardapioResponse atualizar(UUID restauranteId, UUID id, CardapioRequest req) {
        Cardapio c = buscarEntidade(restauranteId, id);
        String nome = req.nome().trim();
        if (cardapios.existsByRestauranteIdAndNomeIgnoreCaseAndIdNot(restauranteId, nome, id)) {
            throw nomeEmUso();
        }
        if (req.ativo() != null) {
            definirAtivo(c, req.ativo());
        }
        c.setNome(nome);
        c.setDescricao(vazioParaNulo(req.descricao()));
        return resposta(cardapios.saveAndFlush(c));
    }

    /** Ativa ou desativa o cardápio. Ativar é recusado se outro cardápio do restaurante já estiver ativo. */
    @Transactional
    public CardapioResponse alterarAtivo(UUID restauranteId, UUID id, boolean ativo) {
        Cardapio c = buscarEntidade(restauranteId, id);
        definirAtivo(c, ativo);
        return resposta(cardapios.saveAndFlush(c));
    }

    @Transactional
    public void remover(UUID restauranteId, UUID id) {
        Cardapio c = buscarEntidade(restauranteId, id);
        if (c.isAtivo()) {
            throw new ConflitoException("Este cardápio está ativo. Desative-o antes de excluir.");
        }
        long totalCategorias = categorias.countByCardapioId(id);
        if (totalCategorias > 0) {
            throw new ConflitoException("Este cardápio possui " + totalCategorias
                    + " categoria(s). Remova as categorias (e seus produtos) antes de excluir o cardápio.");
        }
        cardapios.delete(c);
    }

    // ---------- regras ----------

    private void definirAtivo(Cardapio c, boolean ativo) {
        if (ativo && !c.isAtivo()) {
            exigirSemOutroAtivo(c.getRestauranteId(), c.getId());
        }
        c.setAtivo(ativo);
    }

    /** @throws ConflitoException (campo "ativo") se o restaurante já tem outro cardápio ativo */
    private void exigirSemOutroAtivo(UUID restauranteId, UUID idIgnorado) {
        cardapios.findByRestauranteIdAndAtivoTrue(restauranteId)
                .filter(ativo -> !ativo.getId().equals(idIgnorado))
                .ifPresent(ativo -> {
                    throw new ConflitoException("ativo", "O cardápio \"" + ativo.getNome()
                            + "\" já está ativo. Um restaurante só pode ter um cardápio ativo por vez: "
                            + "desative-o antes de ativar este.");
                });
    }

    // ---------- util ----------

    private Cardapio buscarEntidade(UUID restauranteId, UUID id) {
        return cardapios.findByIdAndRestauranteId(id, restauranteId)
                .orElseThrow(() -> new NaoEncontradoException("Cardápio não encontrado"));
    }

    private CardapioResponse resposta(Cardapio c) {
        long totalCategorias = categorias.countByCardapioId(c.getId());
        long totalProdutos = contagem(produtos.contarPorCardapio(c.getRestauranteId())).getOrDefault(c.getId(), 0L);
        return CardapioMapper.paraResponse(c, totalCategorias, totalProdutos);
    }

    private static Map<UUID, Long> contagem(List<Object[]> linhas) {
        Map<UUID, Long> mapa = new HashMap<>();
        for (Object[] linha : linhas) {
            mapa.put((UUID) linha[0], (Long) linha[1]);
        }
        return mapa;
    }

    private static String vazioParaNulo(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }

    private static ConflitoException nomeEmUso() {
        return new ConflitoException("nome", "Já existe um cardápio com este nome neste restaurante.");
    }
}
