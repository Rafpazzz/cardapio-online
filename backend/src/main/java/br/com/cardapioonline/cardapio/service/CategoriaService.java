package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.dto.request.CategoriaRequest;
import br.com.cardapioonline.cardapio.dto.response.CategoriaResponse;
import br.com.cardapioonline.cardapio.entity.Cardapio;
import br.com.cardapioonline.cardapio.entity.Categoria;
import br.com.cardapioonline.cardapio.mapper.CategoriaMapper;
import br.com.cardapioonline.cardapio.repository.CardapioRepository;
import br.com.cardapioonline.cardapio.repository.CategoriaRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.common.NaoEncontradoException;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Categorias de um cardápio. Todas as operações recebem o restauranteId já autorizado pelo controller. */
@Service
public class CategoriaService {

    private final CategoriaRepository categorias;
    private final CardapioRepository cardapios;
    private final ProdutoRepository produtos;

    public CategoriaService(CategoriaRepository categorias, CardapioRepository cardapios, ProdutoRepository produtos) {
        this.categorias = categorias;
        this.cardapios = cardapios;
        this.produtos = produtos;
    }

    @Transactional(readOnly = true)
    public List<CategoriaResponse> listar(UUID restauranteId, UUID cardapioId) {
        cardapioDoRestaurante(restauranteId, cardapioId);
        return categorias.findByCardapioIdOrderByOrdemAscNomeAsc(cardapioId).stream()
                .map(CategoriaMapper::paraResponse).toList();
    }

    @Transactional(readOnly = true)
    public CategoriaResponse buscar(UUID restauranteId, UUID cardapioId, UUID id) {
        return CategoriaMapper.paraResponse(buscarEntidade(restauranteId, cardapioId, id));
    }

    @Transactional
    public CategoriaResponse criar(UUID restauranteId, UUID cardapioId, CategoriaRequest req) {
        Cardapio cardapio = cardapioDoRestaurante(restauranteId, cardapioId);
        String nome = req.nome().trim();
        if (categorias.existsByCardapioIdAndNomeIgnoreCase(cardapioId, nome)) {
            throw nomeEmUso();
        }
        Categoria c = new Categoria(cardapio, nome);
        aplicar(c, req);
        return CategoriaMapper.paraResponse(categorias.save(c));
    }

    @Transactional
    public CategoriaResponse atualizar(UUID restauranteId, UUID cardapioId, UUID id, CategoriaRequest req) {
        Categoria c = buscarEntidade(restauranteId, cardapioId, id);
        String nome = req.nome().trim();
        if (categorias.existsByCardapioIdAndNomeIgnoreCaseAndIdNot(cardapioId, nome, id)) {
            throw nomeEmUso();
        }
        c.setNome(nome);
        aplicar(c, req);
        return CategoriaMapper.paraResponse(categorias.save(c));
    }

    @Transactional
    public void remover(UUID restauranteId, UUID cardapioId, UUID id) {
        Categoria c = buscarEntidade(restauranteId, cardapioId, id);
        if (produtos.existsByCategoriaId(id)) {
            throw new ConflitoException(
                    "A categoria possui produtos. Mova ou remova os produtos antes (ou apenas desative a categoria).");
        }
        categorias.delete(c);
    }

    private Cardapio cardapioDoRestaurante(UUID restauranteId, UUID cardapioId) {
        return cardapios.findByIdAndRestauranteId(cardapioId, restauranteId)
                .orElseThrow(() -> new NaoEncontradoException("Cardápio não encontrado"));
    }

    private Categoria buscarEntidade(UUID restauranteId, UUID cardapioId, UUID id) {
        return categorias.findByIdAndCardapioIdAndRestauranteId(id, cardapioId, restauranteId)
                .orElseThrow(() -> new NaoEncontradoException("Categoria não encontrada"));
    }

    private static void aplicar(Categoria c, CategoriaRequest req) {
        c.setDescricao(req.descricao() == null || req.descricao().isBlank() ? null : req.descricao().trim());
        if (req.ordem() != null) {
            c.setOrdem(req.ordem());
        }
        if (req.ativo() != null) {
            c.setAtivo(req.ativo());
        }
    }

    private static ConflitoException nomeEmUso() {
        return new ConflitoException("nome", "Já existe uma categoria com este nome neste cardápio.");
    }
}
