package br.com.cardapioonline.usuario.service;

import br.com.cardapioonline.common.AcessoNegadoException;
import br.com.cardapioonline.common.AcessoRestaurante;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.usuario.entity.Usuario;
import br.com.cardapioonline.usuario.repository.UsuarioRepository;
import java.util.HashSet;
import java.util.Set;
import java.util.UUID;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/**
 * Isolamento entre restaurantes: o gestor só mexe nos restaurantes aos quais está vinculado.
 * Consulta o banco (e não o claim do token) para que mudanças de vínculo e a desativação do
 * gestor valham na hora.
 */
@Service
public class AcessoRestauranteService implements AcessoRestaurante {

    private final UsuarioRepository usuarios;

    public AcessoRestauranteService(UsuarioRepository usuarios) {
        this.usuarios = usuarios;
    }

    @Override
    @Transactional(readOnly = true)
    public void exigir(UUID usuarioId, UUID restauranteId) {
        if (!usuarios.temAcessoAoRestaurante(usuarioId, restauranteId)) {
            throw new AcessoNegadoException("Você não tem acesso a este restaurante");
        }
    }

    @Override
    @Transactional(readOnly = true)
    public Set<UUID> restauranteIdsDe(UUID usuarioId) {
        return new HashSet<>(usuarios.findRestauranteIdsDoUsuarioAtivo(usuarioId));
    }

    @Override
    @Transactional
    public void vincular(UUID usuarioId, UUID restauranteId) {
        Usuario usuario = usuarios.findById(usuarioId)
                .orElseThrow(() -> new NaoEncontradoException("Usuário não encontrado"));
        usuario.getRestauranteIds().add(restauranteId);
    }
}
