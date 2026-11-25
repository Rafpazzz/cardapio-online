package br.com.cardapioonline.restaurante.service;

import br.com.cardapioonline.common.AcessoRestaurante;
import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.common.RequisicaoInvalidaException;
import br.com.cardapioonline.restaurante.dto.request.RestauranteAdminRequest;
import br.com.cardapioonline.restaurante.dto.request.RestauranteGestorRequest;
import br.com.cardapioonline.restaurante.dto.response.RestaurantePublicoResponse;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResponse;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResumo;
import br.com.cardapioonline.restaurante.entity.Restaurante;
import br.com.cardapioonline.restaurante.mapper.RestauranteMapper;
import br.com.cardapioonline.restaurante.repository.RestauranteRepository;
import java.text.Normalizer;
import java.util.Collection;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import java.util.function.Function;
import java.util.stream.Collectors;
import org.springframework.data.domain.Sort;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** API pública do módulo restaurante (os outros módulos só usam esta classe e o pacote dto). */
@Service
public class RestauranteService {

    private final RestauranteRepository restaurantes;
    private final AcessoRestaurante acesso;

    public RestauranteService(RestauranteRepository restaurantes, AcessoRestaurante acesso) {
        this.restaurantes = restaurantes;
        this.acesso = acesso;
    }

    // ---------- consultas usadas por outros módulos ----------

    /** Resumo (id, nome, slug) dos restaurantes informados, indexado pelo id. */
    @Transactional(readOnly = true)
    public Map<UUID, RestauranteResumo> resumos(Collection<UUID> ids) {
        if (ids.isEmpty()) {
            return Map.of();
        }
        return restaurantes.findAllById(ids).stream()
                .map(RestauranteMapper::paraResumo)
                .collect(Collectors.toMap(RestauranteResumo::id, Function.identity()));
    }

    /** @throws RequisicaoInvalidaException se algum id não existir */
    @Transactional(readOnly = true)
    public void exigirExistentes(Set<UUID> ids) {
        if (ids == null || ids.isEmpty()) {
            return;
        }
        Set<UUID> faltando = new HashSet<>(ids);
        restaurantes.findAllById(ids).forEach(r -> faltando.remove(r.getId()));
        if (!faltando.isEmpty()) {
            throw new RequisicaoInvalidaException("restauranteIds", "Restaurante(s) inexistente(s): " + faltando);
        }
    }

    /** Dados públicos de um restaurante ATIVO. @throws NaoEncontradoException se não existir ou estiver inativo */
    @Transactional(readOnly = true)
    public RestaurantePublicoResponse buscarAtivoPublico(UUID id) {
        return restaurantes.findByIdAndAtivoTrue(id)
                .map(RestauranteMapper::paraPublico)
                .orElseThrow(() -> new NaoEncontradoException("Cardápio não encontrado"));
    }

    // ---------- ADMIN ----------

    @Transactional(readOnly = true)
    public List<RestauranteResponse> listar() {
        return restaurantes.findAll(Sort.by("nome")).stream().map(RestauranteMapper::paraResponse).toList();
    }

    @Transactional(readOnly = true)
    public List<RestauranteResponse> listarPorIds(Collection<UUID> ids) {
        if (ids.isEmpty()) {
            return List.of();
        }
        return restaurantes.findAllById(ids).stream()
                .sorted((a, b) -> a.getNome().compareToIgnoreCase(b.getNome()))
                .map(RestauranteMapper::paraResponse)
                .toList();
    }

    @Transactional(readOnly = true)
    public RestauranteResponse buscar(UUID id) {
        return RestauranteMapper.paraResponse(buscarEntidade(id));
    }

    @Transactional
    public RestauranteResponse criar(RestauranteAdminRequest req) {
        String slug = req.slug().trim().toLowerCase();
        if (restaurantes.existsBySlug(slug)) {
            throw slugEmUso(slug);
        }
        Restaurante r = new Restaurante(req.nome().trim(), slug);
        aplicarDadosBasicos(r, req.descricao(), req.telefone(), req.logoUrl(), req.corPrimaria());
        r.setAtivo(req.ativo() == null || req.ativo());
        return RestauranteMapper.paraResponse(restaurantes.save(r));
    }

    @Transactional
    public RestauranteResponse atualizar(UUID id, RestauranteAdminRequest req) {
        Restaurante r = buscarEntidade(id);
        String slug = req.slug().trim().toLowerCase();
        if (restaurantes.existsBySlugAndIdNot(slug, id)) {
            throw slugEmUso(slug);
        }
        r.setNome(req.nome().trim());
        r.setSlug(slug);
        aplicarDadosBasicos(r, req.descricao(), req.telefone(), req.logoUrl(), req.corPrimaria());
        if (req.ativo() != null) {
            r.setAtivo(req.ativo());
        }
        return RestauranteMapper.paraResponse(restaurantes.save(r));
    }

    /** Não apaga: apenas desativa (o cardápio público deixa de aparecer). */
    @Transactional
    public void desativar(UUID id) {
        buscarEntidade(id).setAtivo(false);
    }

    // ---------- GESTOR ----------

    /**
     * O gestor cria o próprio restaurante: o slug é gerado a partir do nome (único) e o gestor já fica
     * vinculado a ele. Tudo na mesma transação.
     */
    @Transactional
    public RestauranteResponse criarPeloGestor(UUID usuarioId, RestauranteGestorRequest req) {
        Restaurante r = new Restaurante(req.nome().trim(), gerarSlugUnico(req.nome()));
        aplicarDadosBasicos(r, req.descricao(), req.telefone(), req.logoUrl(), req.corPrimaria());
        Restaurante salvo = restaurantes.save(r);
        acesso.vincular(usuarioId, salvo.getId());
        return RestauranteMapper.paraResponse(salvo);
    }

    @Transactional
    public RestauranteResponse atualizarPeloGestor(UUID id, RestauranteGestorRequest req) {
        Restaurante r = buscarEntidade(id);
        r.setNome(req.nome().trim());
        aplicarDadosBasicos(r, req.descricao(), req.telefone(), req.logoUrl(), req.corPrimaria());
        return RestauranteMapper.paraResponse(restaurantes.save(r));
    }

    // ---------- util ----------

    private Restaurante buscarEntidade(UUID id) {
        return restaurantes.findById(id).orElseThrow(() -> new NaoEncontradoException("Restaurante não encontrado"));
    }

    private static void aplicarDadosBasicos(Restaurante r, String descricao, String telefone, String logoUrl,
            String corPrimaria) {
        r.setDescricao(vazioParaNulo(descricao));
        r.setTelefone(vazioParaNulo(telefone));
        r.setLogoUrl(vazioParaNulo(logoUrl));
        r.setCorPrimaria(vazioParaNulo(corPrimaria));
    }

    private static String vazioParaNulo(String s) {
        return s == null || s.isBlank() ? null : s.trim();
    }

    /** "Pizzaria do Zé" -> "pizzaria-do-ze"; se já existir, "pizzaria-do-ze-2", "-3"... */
    private String gerarSlugUnico(String nome) {
        String base = Normalizer.normalize(nome, Normalizer.Form.NFD)
                .replaceAll("\\p{M}", "")
                .toLowerCase()
                .replaceAll("[^a-z0-9]+", "-")
                .replaceAll("^-+|-+$", "");
        if (base.length() > 70) {
            base = base.substring(0, 70).replaceAll("-+$", "");
        }
        if (base.isEmpty()) {
            base = "restaurante";
        }
        String slug = base;
        for (int n = 2; restaurantes.existsBySlug(slug); n++) {
            slug = base + "-" + n;
        }
        return slug;
    }

    private static ConflitoException slugEmUso(String slug) {
        return new ConflitoException("slug", "Já existe um restaurante com o slug '" + slug + "'");
    }
}
