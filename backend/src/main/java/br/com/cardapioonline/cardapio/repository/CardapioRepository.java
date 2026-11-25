package br.com.cardapioonline.cardapio.repository;

import br.com.cardapioonline.cardapio.entity.Cardapio;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.springframework.data.jpa.repository.JpaRepository;

public interface CardapioRepository extends JpaRepository<Cardapio, UUID> {

    /** O cardápio ativo vem primeiro, depois os demais por nome. */
    List<Cardapio> findByRestauranteIdOrderByAtivoDescNomeAsc(UUID restauranteId);

    Optional<Cardapio> findByIdAndRestauranteId(UUID id, UUID restauranteId);

    Optional<Cardapio> findByRestauranteIdAndAtivoTrue(UUID restauranteId);

    boolean existsByRestauranteIdAndNomeIgnoreCase(UUID restauranteId, String nome);

    boolean existsByRestauranteIdAndNomeIgnoreCaseAndIdNot(UUID restauranteId, String nome, UUID id);
}
