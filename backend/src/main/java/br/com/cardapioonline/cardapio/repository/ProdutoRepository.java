package br.com.cardapioonline.cardapio.repository;

import br.com.cardapioonline.cardapio.entity.Produto;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.EntityGraph;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;

public interface ProdutoRepository extends JpaRepository<Produto, UUID> {

    @EntityGraph(attributePaths = "midias")
    List<Produto> findByRestauranteIdOrderByOrdemAscNomeAsc(UUID restauranteId);

    @EntityGraph(attributePaths = "midias")
    List<Produto> findByRestauranteIdAndCategoriaIdOrderByOrdemAscNomeAsc(UUID restauranteId, UUID categoriaId);

    @EntityGraph(attributePaths = "midias")
    Optional<Produto> findByIdAndRestauranteId(UUID id, UUID restauranteId);

    /** Produtos de um cardápio (todas as categorias dele), na ordem das categorias e depois dos produtos. */
    @EntityGraph(attributePaths = "midias")
    List<Produto> findByRestauranteIdAndCategoriaCardapioIdOrderByCategoriaOrdemAscCategoriaNomeAscOrdemAscNomeAsc(
            UUID restauranteId, UUID cardapioId);

    boolean existsByCategoriaId(UUID categoriaId);

    /** Produtos visíveis ao cliente final em um cardápio (produto e categoria ativos), na ordem do cardápio. */
    @Query("""
            select p from Produto p join fetch p.categoria c left join fetch p.midias
            where c.cardapio.id = :cardapioId and p.ativo = true and c.ativo = true
            order by c.ordem, c.nome, p.ordem, p.nome
            """)
    List<Produto> findVisiveisDoCardapio(@Param("cardapioId") UUID cardapioId);

    /** Um produto visível ao cliente final: ativo, em categoria ativa e no cardápio ATIVO do restaurante. */
    @Query("""
            select p from Produto p join fetch p.categoria c left join fetch p.midias
            where p.id = :id and p.restauranteId = :restauranteId and p.ativo = true and c.ativo = true
              and c.cardapio.ativo = true
            """)
    List<Produto> findVisivel(@Param("id") UUID id, @Param("restauranteId") UUID restauranteId);

    /** Linhas {cardapioId, quantidade de produtos} para todos os cardápios do restaurante. */
    @Query("select p.categoria.cardapio.id, count(p) from Produto p where p.restauranteId = :restauranteId group by p.categoria.cardapio.id")
    List<Object[]> contarPorCardapio(@Param("restauranteId") UUID restauranteId);
}
