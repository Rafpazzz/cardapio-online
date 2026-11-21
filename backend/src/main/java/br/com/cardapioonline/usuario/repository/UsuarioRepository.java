package br.com.cardapioonline.usuario.repository;

import br.com.cardapioonline.usuario.entity.Usuario;
import br.com.cardapioonline.usuario.enums.Perfil;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface UsuarioRepository extends JpaRepository<Usuario, UUID> {

    @EntityGraph(attributePaths = "restauranteIds")
    Optional<Usuario> findByEmailIgnoreCase(String email);

    @EntityGraph(attributePaths = "restauranteIds")
    Optional<Usuario> findByIdAndAtivoTrue(UUID id);

    boolean existsByPerfil(Perfil perfil);

    boolean existsByEmailIgnoreCase(String email);

    boolean existsByEmailIgnoreCaseAndIdNot(String email, UUID id);

    @EntityGraph(attributePaths = "restauranteIds")
    List<Usuario> findByPerfilOrderByNomeAsc(Perfil perfil);

    @EntityGraph(attributePaths = "restauranteIds")
    Optional<Usuario> findByIdAndPerfil(UUID id, Perfil perfil);

    /** Restaurantes de um usuário ATIVO. */
    @Query("select rid from Usuario u join u.restauranteIds rid where u.id = :usuarioId and u.ativo = true")
    List<UUID> findRestauranteIdsDoUsuarioAtivo(@Param("usuarioId") UUID usuarioId);

    /** O usuário está ativo e vinculado ao restaurante? (fonte da verdade do acesso do gestor) */
    @Query("""
            select count(u) > 0 from Usuario u join u.restauranteIds rid
            where u.id = :usuarioId and rid = :restauranteId and u.ativo = true
            """)
    boolean temAcessoAoRestaurante(@Param("usuarioId") UUID usuarioId, @Param("restauranteId") UUID restauranteId);
}
