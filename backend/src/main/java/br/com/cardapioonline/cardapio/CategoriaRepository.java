package br.com.cardapioonline.cardapio;

import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CategoriaRepository extends JpaRepository<Categoria, Long> {

    List<Categoria> findByRestauranteIdOrderByOrdemAscIdAsc(Long restauranteId);

    Optional<Categoria> findByIdAndRestauranteId(Long id, Long restauranteId);

    boolean existsByRestauranteIdAndNomeIgnoreCase(Long restauranteId, String nome);

    boolean existsByRestauranteIdAndNomeIgnoreCaseAndIdNot(Long restauranteId, String nome, Long id);
}
