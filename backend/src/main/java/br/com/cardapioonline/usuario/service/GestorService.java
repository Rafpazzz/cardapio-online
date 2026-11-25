package br.com.cardapioonline.usuario.service;

import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResumo;
import br.com.cardapioonline.restaurante.service.RestauranteService;
import br.com.cardapioonline.usuario.dto.request.GestorCreateRequest;
import br.com.cardapioonline.usuario.dto.request.GestorUpdateRequest;
import br.com.cardapioonline.usuario.dto.response.GestorResponse;
import br.com.cardapioonline.usuario.entity.Usuario;
import br.com.cardapioonline.usuario.enums.Perfil;
import br.com.cardapioonline.usuario.mapper.UsuarioMapper;
import br.com.cardapioonline.usuario.repository.UsuarioRepository;
import java.util.HashSet;
import java.util.List;
import java.util.Map;
import java.util.Set;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** Gestão (pelo ADMIN) dos usuários de perfil GESTOR e de seus vínculos com restaurantes. */
@Service
public class GestorService {

    private final UsuarioRepository usuarios;
    private final RestauranteService restaurantes;
    private final PasswordEncoder passwordEncoder;

    public GestorService(UsuarioRepository usuarios, RestauranteService restaurantes,
            PasswordEncoder passwordEncoder) {
        this.usuarios = usuarios;
        this.restaurantes = restaurantes;
        this.passwordEncoder = passwordEncoder;
    }

    @Transactional(readOnly = true)
    public List<GestorResponse> listar() {
        List<Usuario> gestores = usuarios.findByPerfilOrderByNomeAsc(Perfil.GESTOR);
        Set<UUID> todosIds = new HashSet<>();
        gestores.forEach(g -> todosIds.addAll(g.getRestauranteIds()));
        Map<UUID, RestauranteResumo> resumos = restaurantes.resumos(todosIds); // 1 consulta para todos
        return gestores.stream().map(g -> UsuarioMapper.paraGestorResponse(g, resumos)).toList();
    }

    @Transactional(readOnly = true)
    public GestorResponse buscar(UUID id) {
        return resposta(buscarEntidade(id));
    }

    @Transactional
    public GestorResponse criar(GestorCreateRequest req) {
        String email = req.email().trim().toLowerCase();
        if (usuarios.existsByEmailIgnoreCase(email)) {
            throw emailEmUso(email);
        }
        restaurantes.exigirExistentes(req.restauranteIds());

        Usuario gestor = new Usuario(req.nome().trim(), email, passwordEncoder.encode(req.senha()), Perfil.GESTOR);
        if (req.restauranteIds() != null) {
            gestor.getRestauranteIds().addAll(req.restauranteIds());
        }
        return resposta(usuarios.save(gestor));
    }

    @Transactional
    public GestorResponse atualizar(UUID id, GestorUpdateRequest req) {
        Usuario gestor = buscarEntidade(id);
        String email = req.email().trim().toLowerCase();
        if (usuarios.existsByEmailIgnoreCaseAndIdNot(email, id)) {
            throw emailEmUso(email);
        }
        gestor.setNome(req.nome().trim());
        gestor.setEmail(email);
        if (req.senha() != null && !req.senha().isBlank()) {
            gestor.setSenhaHash(passwordEncoder.encode(req.senha()));
        }
        if (req.ativo() != null) {
            gestor.setAtivo(req.ativo());
        }
        if (req.restauranteIds() != null) {
            restaurantes.exigirExistentes(req.restauranteIds());
            gestor.getRestauranteIds().clear();
            gestor.getRestauranteIds().addAll(req.restauranteIds());
        }
        return resposta(usuarios.save(gestor));
    }

    /** Não apaga: desativa o gestor (o login passa a ser recusado). */
    @Transactional
    public void desativar(UUID id) {
        buscarEntidade(id).setAtivo(false);
    }

    private GestorResponse resposta(Usuario gestor) {
        return UsuarioMapper.paraGestorResponse(gestor, restaurantes.resumos(gestor.getRestauranteIds()));
    }

    private Usuario buscarEntidade(UUID id) {
        return usuarios.findByIdAndPerfil(id, Perfil.GESTOR)
                .orElseThrow(() -> new NaoEncontradoException("Gestor não encontrado"));
    }

    private static ConflitoException emailEmUso(String email) {
        return new ConflitoException("email", "Já existe um usuário com o e-mail '" + email + "'");
    }
}
