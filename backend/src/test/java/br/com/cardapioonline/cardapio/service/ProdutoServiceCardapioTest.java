package br.com.cardapioonline.cardapio.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import br.com.cardapioonline.cardapio.entity.Cardapio;
import br.com.cardapioonline.cardapio.repository.CardapioRepository;
import br.com.cardapioonline.cardapio.repository.CategoriaRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.NaoEncontradoException;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.junit.jupiter.api.Test;

/** Listagem dos produtos de um cardápio (tela de edição do cardápio). */
class ProdutoServiceCardapioTest {

    private final UUID restaurante = UUID.randomUUID();
    private final UUID cardapio = UUID.randomUUID();
    private final ProdutoRepository produtos = mock(ProdutoRepository.class);
    private final CardapioRepository cardapios = mock(CardapioRepository.class);
    private final ProdutoService service =
            new ProdutoService(produtos, mock(CategoriaRepository.class), cardapios, mock(ArquivoService.class));

    @Test
    void cardapioDeOutroRestauranteOuInexistenteDa404SemConsultarProdutos() {
        when(cardapios.findByIdAndRestauranteId(cardapio, restaurante)).thenReturn(Optional.empty());

        assertThatThrownBy(() -> service.listarDoCardapio(restaurante, cardapio))
                .isInstanceOf(NaoEncontradoException.class);
        verify(produtos, never()).findByRestauranteIdAndCategoriaCardapioIdOrderByCategoriaOrdemAscCategoriaNomeAscOrdemAscNomeAsc(
                restaurante, cardapio);
    }

    @Test
    void cardapioSemProdutosDevolveListaVazia() {
        when(cardapios.findByIdAndRestauranteId(cardapio, restaurante))
                .thenReturn(Optional.of(new Cardapio(restaurante, "Almoço")));
        when(produtos.findByRestauranteIdAndCategoriaCardapioIdOrderByCategoriaOrdemAscCategoriaNomeAscOrdemAscNomeAsc(
                restaurante, cardapio)).thenReturn(List.of());

        assertThat(service.listarDoCardapio(restaurante, cardapio)).isEmpty();
    }
}
