package br.com.cardapioonline.cardapio.repository;

import br.com.cardapioonline.cardapio.entity.Categoria;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, UUID> {

    List<Categoria> findByRestauranteIdOrderByOrdemAscNomeAsc(UUID restauranteId);

    Optional<Categoria> findByIdAndRestauranteId(UUID id, UUID restauranteId);

    boolean existsByRestauranteIdAndNomeIgnoreCase(UUID restauranteId, String nome);

    boolean existsByRestauranteIdAndNomeIgnoreCaseAndIdNot(UUID restauranteId, String nome, UUID id);
}
