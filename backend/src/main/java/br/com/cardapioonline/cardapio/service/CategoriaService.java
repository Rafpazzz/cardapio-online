package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.dto.request.CategoriaRequest;
import br.com.cardapioonline.cardapio.dto.response.CategoriaResponse;
import br.com.cardapioonline.cardapio.entity.Categoria;
import br.com.cardapioonline.cardapio.mapper.CategoriaMapper;
import br.com.cardapioonline.cardapio.repository.CategoriaRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.common.NaoEncontradoException;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Todas as operações recebem o restauranteId já autorizado pelo controller. */
@Service
public class CategoriaService {

    private final CategoriaRepository categorias;
    private final ProdutoRepository produtos;

    public CategoriaService(CategoriaRepository categorias, ProdutoRepository produtos) {
        this.categorias = categorias;
        this.produtos = produtos;
    }

    @Transactional(readOnly = true)
    public List<CategoriaResponse> listar(UUID restauranteId) {
        return categorias.findByRestauranteIdOrderByOrdemAscNomeAsc(restauranteId).stream()
                .map(CategoriaMapper::paraResponse).toList();
    }

    @Transactional(readOnly = true)
    public CategoriaResponse buscar(UUID restauranteId, UUID id) {
        return CategoriaMapper.paraResponse(buscarEntidade(restauranteId, id));
    }

    @Transactional
    public CategoriaResponse criar(UUID restauranteId, CategoriaRequest req) {
        String nome = req.nome().trim();
        if (categorias.existsByRestauranteIdAndNomeIgnoreCase(restauranteId, nome)) {
            throw nomeEmUso(nome);
        }
        Categoria c = new Categoria(restauranteId, nome);
        aplicar(c, req);
        return CategoriaMapper.paraResponse(categorias.save(c));
    }

    @Transactional
    public CategoriaResponse atualizar(UUID restauranteId, UUID id, CategoriaRequest req) {
        Categoria c = buscarEntidade(restauranteId, id);
        String nome = req.nome().trim();
        if (categorias.existsByRestauranteIdAndNomeIgnoreCaseAndIdNot(restauranteId, nome, id)) {
            throw nomeEmUso(nome);
        }
        c.setNome(nome);
        aplicar(c, req);
        return CategoriaMapper.paraResponse(categorias.save(c));
    }

    @Transactional
    public void remover(UUID restauranteId, UUID id) {
        Categoria c = buscarEntidade(restauranteId, id);
        if (produtos.existsByCategoriaId(id)) {
            throw new ConflitoException(
                    "A categoria possui produtos. Mova ou remova os produtos antes (ou apenas desative a categoria).");
        }
        categorias.delete(c);
    }

    private Categoria buscarEntidade(UUID restauranteId, UUID id) {
        return categorias.findByIdAndRestauranteId(id, restauranteId)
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

    private static ConflitoException nomeEmUso(String nome) {
        return new ConflitoException("Já existe uma categoria '" + nome + "' neste restaurante");
    }
}
