package br.com.cardapioonline.cardapio.repository;

import br.com.cardapioonline.cardapio.entity.Categoria;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface CategoriaRepository extends JpaRepository<Categoria, UUID> {

    List<Categoria> findByCardapioIdOrderByOrdemAscNomeAsc(UUID cardapioId);

    Optional<Categoria> findByIdAndCardapioIdAndRestauranteId(UUID id, UUID cardapioId, UUID restauranteId);

    /** Usado ao cadastrar produtos: a categoria precisa ser do restaurante. */
    Optional<Categoria> findByIdAndRestauranteId(UUID id, UUID restauranteId);

    boolean existsByCardapioIdAndNomeIgnoreCase(UUID cardapioId, String nome);

    boolean existsByCardapioIdAndNomeIgnoreCaseAndIdNot(UUID cardapioId, String nome, UUID id);

    long countByCardapioId(UUID cardapioId);

    /** Linhas {cardapioId, quantidade} para todos os cardápios do restaurante. */
    @Query("select c.cardapio.id, count(c) from Categoria c where c.restauranteId = :restauranteId group by c.cardapio.id")
    List<Object[]> contarPorCardapio(@Param("restauranteId") UUID restauranteId);
}
