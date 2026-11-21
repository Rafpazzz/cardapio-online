package br.com.cardapioonline.restaurante.repository;

import br.com.cardapioonline.restaurante.entity.Restaurante;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface RestauranteRepository extends JpaRepository<Restaurante, UUID> {

    Optional<Restaurante> findByIdAndAtivoTrue(UUID id);

    Optional<Restaurante> findBySlugAndAtivoTrue(String slug);

    boolean existsBySlug(String slug);

    boolean existsBySlugAndIdNot(String slug, UUID id);
}
