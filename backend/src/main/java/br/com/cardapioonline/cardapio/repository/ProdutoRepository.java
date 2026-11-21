package br.com.cardapioonline.cardapio.repository;

import br.com.cardapioonline.cardapio.entity.Produto;
import java.util.List;
import java.util.Optional;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;

public interface ProdutoRepository extends JpaRepository<Produto, Long> {

    @EntityGraph(attributePaths = "midias")
    List<Produto> findByRestauranteIdOrderByOrdemAscIdAsc(Long restauranteId);

    @EntityGraph(attributePaths = "midias")
    List<Produto> findByRestauranteIdAndCategoriaIdOrderByOrdemAscIdAsc(Long restauranteId, Long categoriaId);

    @EntityGraph(attributePaths = "midias")
    Optional<Produto> findByIdAndRestauranteId(Long id, Long restauranteId);

    boolean existsByCategoriaId(Long categoriaId);
}
