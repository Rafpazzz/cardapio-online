package br.com.cardapioonline.restaurante.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import br.com.cardapioonline.common.AcessoRestaurante;
import br.com.cardapioonline.restaurante.dto.request.RestauranteGestorRequest;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResponse;
import br.com.cardapioonline.restaurante.entity.Restaurante;
import br.com.cardapioonline.restaurante.repository.RestauranteRepository;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

/** O gestor cria o próprio restaurante: slug gerado, único, e vínculo automático. */
class RestauranteServiceGestorTest {

    private final RestauranteRepository restaurantes = mock(RestauranteRepository.class);
    private final AcessoRestaurante acesso = mock(AcessoRestaurante.class);
    private final RestauranteService service = new RestauranteService(restaurantes, acesso);
    private final UUID gestor = UUID.randomUUID();

    private RestauranteResponse criar(String nome) {
        when(restaurantes.save(any(Restaurante.class))).thenAnswer(inv -> {
            Restaurante r = inv.getArgument(0);
            ReflectionTestUtils.setField(r, "id", UUID.randomUUID());
            return r;
        });
        return service.criarPeloGestor(gestor, new RestauranteGestorRequest(nome, null, null, null, null));
    }

    @Test
    void geraSlugSemAcentosEVinculaOGestor() {
        RestauranteResponse resposta = criar("  Pizzaria do Zé & Cia!  ");

        assertThat(resposta.slug()).isEqualTo("pizzaria-do-ze-cia");
        assertThat(resposta.ativo()).isTrue();
        verify(acesso).vincular(gestor, resposta.id());
    }

    @Test
    void slugRepetidoGanhaSufixoNumerico() {
        when(restaurantes.existsBySlug("burger-lab")).thenReturn(true);
        when(restaurantes.existsBySlug("burger-lab-2")).thenReturn(true);

        assertThat(criar("Burger Lab").slug()).isEqualTo("burger-lab-3");
    }

    @Test
    void nomeSemLetrasOuNumerosUsaSlugPadrao() {
        assertThat(criar("???").slug()).isEqualTo("restaurante");
    }
}
