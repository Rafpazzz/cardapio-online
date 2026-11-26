package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.dto.request.MidiaRequest;
import br.com.cardapioonline.cardapio.dto.request.ProdutoRequest;
import br.com.cardapioonline.cardapio.dto.response.ProdutoResponse;
import br.com.cardapioonline.cardapio.entity.Categoria;
import br.com.cardapioonline.cardapio.entity.Produto;
import br.com.cardapioonline.cardapio.entity.ProdutoMidia;
import br.com.cardapioonline.cardapio.enums.TipoMidia;
import br.com.cardapioonline.cardapio.mapper.ProdutoMapper;
import br.com.cardapioonline.cardapio.repository.CardapioRepository;
import br.com.cardapioonline.cardapio.repository.CategoriaRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.common.RequisicaoInvalidaException;
import java.util.List;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;
import org.springframework.transaction.annotation.Transactional;

/** Todas as operações recebem o restauranteId já autorizado pelo controller. */
@Service
public class ProdutoService {

    private final ProdutoRepository produtos;
    private final CategoriaRepository categorias;
    private final CardapioRepository cardapios;
    private final ArquivoService arquivos;

    public ProdutoService(ProdutoRepository produtos, CategoriaRepository categorias, CardapioRepository cardapios,
            ArquivoService arquivos) {
        this.produtos = produtos;
        this.categorias = categorias;
        this.cardapios = cardapios;
        this.arquivos = arquivos;
    }

    /** Produtos de todas as categorias de um cardápio do restaurante. */
    @Transactional(readOnly = true)
    public List<ProdutoResponse> listarDoCardapio(UUID restauranteId, UUID cardapioId) {
        cardapios.findByIdAndRestauranteId(cardapioId, restauranteId)
                .orElseThrow(() -> new NaoEncontradoException("Cardápio não encontrado"));
        return produtos
                .findByRestauranteIdAndCategoriaCardapioIdOrderByCategoriaOrdemAscCategoriaNomeAscOrdemAscNomeAsc(
                        restauranteId, cardapioId)
                .stream().map(ProdutoMapper::paraResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<ProdutoResponse> listar(UUID restauranteId, UUID categoriaId) {
        List<Produto> lista = categoriaId == null
                ? produtos.findByRestauranteIdOrderByOrdemAscNomeAsc(restauranteId)
                : produtos.findByRestauranteIdAndCategoriaIdOrderByOrdemAscNomeAsc(restauranteId, categoriaId);
        return lista.stream().map(ProdutoMapper::paraResponse).toList();
    }

    @Transactional(readOnly = true)
    public ProdutoResponse buscar(UUID restauranteId, UUID id) {
        return ProdutoMapper.paraResponse(buscarEntidade(restauranteId, id));
    }

    @Transactional
    public ProdutoResponse criar(UUID restauranteId, ProdutoRequest req) {
        Produto p = new Produto(restauranteId, categoriaDoRestaurante(restauranteId, req.categoriaId()),
                req.nome().trim(), req.preco());
        aplicar(p, req);
        return ProdutoMapper.paraResponse(produtos.save(p));
    }

    @Transactional
    public ProdutoResponse atualizar(UUID restauranteId, UUID id, ProdutoRequest req) {
        Produto p = buscarEntidade(restauranteId, id);
        p.setCategoria(categoriaDoRestaurante(restauranteId, req.categoriaId()));
        p.setNome(req.nome().trim());
        p.setPreco(req.preco());
        aplicar(p, req);
        return ProdutoMapper.paraResponse(produtos.save(p));
    }

    @Transactional
    public ProdutoResponse alterarDisponibilidade(UUID restauranteId, UUID id, boolean disponivel) {
        Produto p = buscarEntidade(restauranteId, id);
        p.setDisponivel(disponivel);
        return ProdutoMapper.paraResponse(p);
    }

    @Transactional
    public void remover(UUID restauranteId, UUID id) {
        Produto p = buscarEntidade(restauranteId, id);
        List<String> urls = p.getMidias().stream().map(ProdutoMidia::getUrl).toList();
        produtos.delete(p);
        produtos.flush();
        urls.forEach(arquivos::excluirPelaUrl);
    }

    // ---------- mídias (2D / 3D) ----------

    /** Mídia a partir de um arquivo enviado do dispositivo do gestor (a API guarda o arquivo e gera a URL). */
    @Transactional
    public ProdutoResponse adicionarMidiaArquivo(UUID restauranteId, UUID produtoId, TipoMidia tipo,
            Boolean principal, MultipartFile arquivo) {
        buscarEntidade(restauranteId, produtoId); // produto de outro restaurante: 404 antes de gravar qualquer coisa
        ArquivoService.ArquivoSalvo salvo = arquivos.salvar(arquivo, tipo);
        try {
            return adicionarMidia(restauranteId, produtoId,
                    new MidiaRequest(tipo, salvo.url(), salvo.tamanhoBytes(), principal, null));
        } catch (RuntimeException e) {
            arquivos.excluirPelaUrl(salvo.url()); // não deixa arquivo órfão se o banco recusar
            throw e;
        }
    }

    @Transactional
    public ProdutoResponse adicionarMidia(UUID restauranteId, UUID produtoId, MidiaRequest req) {
        Produto p = buscarEntidade(restauranteId, produtoId);

        boolean primeiraDoTipo = p.getMidias().stream().noneMatch(m -> m.getTipo() == req.tipo());
        boolean principal = primeiraDoTipo || Boolean.TRUE.equals(req.principal());

        if (principal) {
            // só pode haver uma principal por produto+tipo (índice único parcial):
            // desmarca a atual e envia ao banco antes de inserir a nova.
            p.getMidias().stream()
                    .filter(m -> m.getTipo() == req.tipo() && m.isPrincipal())
                    .forEach(m -> m.setPrincipal(false));
            produtos.flush();
        }

        ProdutoMidia midia = new ProdutoMidia(req.tipo(), req.url().trim());
        midia.setTamanhoBytes(req.tamanhoBytes());
        midia.setPrincipal(principal);
        midia.setOrdem(req.ordem() != null ? req.ordem() : p.getMidias().size());
        p.adicionarMidia(midia);

        return ProdutoMapper.paraResponse(produtos.saveAndFlush(p));
    }

    @Transactional
    public ProdutoResponse removerMidia(UUID restauranteId, UUID produtoId, UUID midiaId) {
        Produto p = buscarEntidade(restauranteId, produtoId);
        ProdutoMidia removida = p.getMidias().stream()
                .filter(m -> m.getId().equals(midiaId))
                .findFirst()
                .orElseThrow(() -> new NaoEncontradoException("Mídia não encontrada"));

        p.getMidias().remove(removida);
        produtos.flush(); // efetiva o delete antes de promover outra mídia a principal

        if (removida.isPrincipal()) {
            p.getMidias().stream()
                    .filter(m -> m.getTipo() == removida.getTipo())
                    .findFirst()
                    .ifPresent(m -> m.setPrincipal(true));
        }
        ProdutoResponse resposta = ProdutoMapper.paraResponse(produtos.saveAndFlush(p));
        arquivos.excluirPelaUrl(removida.getUrl());
        return resposta;
    }

    // ---------- util ----------

    private Produto buscarEntidade(UUID restauranteId, UUID id) {
        return produtos.findByIdAndRestauranteId(id, restauranteId)
                .orElseThrow(() -> new NaoEncontradoException("Produto não encontrado"));
    }

    private Categoria categoriaDoRestaurante(UUID restauranteId, UUID categoriaId) {
        return categorias.findByIdAndRestauranteId(categoriaId, restauranteId)
                .orElseThrow(() -> new RequisicaoInvalidaException("categoriaId", "Categoria não encontrada neste restaurante"));
    }

    private static void aplicar(Produto p, ProdutoRequest req) {
        p.setDescricao(req.descricao() == null || req.descricao().isBlank() ? null : req.descricao().trim());
        if (req.ordem() != null) {
            p.setOrdem(req.ordem());
        }
        if (req.ativo() != null) {
            p.setAtivo(req.ativo());
        }
        if (req.disponivel() != null) {
            p.setDisponivel(req.disponivel());
        }
    }
}
