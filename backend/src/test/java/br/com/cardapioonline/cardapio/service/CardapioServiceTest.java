package br.com.cardapioonline.cardapio.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatCode;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import br.com.cardapioonline.cardapio.dto.request.CardapioRequest;
import br.com.cardapioonline.cardapio.entity.Cardapio;
import br.com.cardapioonline.cardapio.repository.CardapioRepository;
import br.com.cardapioonline.cardapio.repository.CategoriaRepository;
import br.com.cardapioonline.cardapio.repository.ProdutoRepository;
import br.com.cardapioonline.common.ConflitoException;
import java.util.List;
import java.util.Optional;
import java.util.UUID;
import org.junit.jupiter.api.Test;
import org.springframework.test.util.ReflectionTestUtils;

/** Regra: um restaurante só pode ter um cardápio ativo por vez, e os erros dizem em qual campo ocorreram. */
class CardapioServiceTest {

    private final UUID restaurante = UUID.randomUUID();
    private final CardapioRepository cardapios = mock(CardapioRepository.class);
    private final CategoriaRepository categorias = mock(CategoriaRepository.class);
    private final ProdutoRepository produtos = mock(ProdutoRepository.class);
    private final CardapioService service = new CardapioService(cardapios, categorias, produtos);

    private Cardapio cardapio(String nome, boolean ativo) {
        Cardapio c = new Cardapio(restaurante, nome);
        ReflectionTestUtils.setField(c, "id", UUID.randomUUID());
        c.setAtivo(ativo);
        when(cardapios.findByIdAndRestauranteId(c.getId(), restaurante)).thenReturn(Optional.of(c));
        when(cardapios.saveAndFlush(any(Cardapio.class))).thenAnswer(inv -> inv.getArgument(0));
        when(produtos.contarPorCardapio(restaurante)).thenReturn(List.of());
        return c;
    }

    @Test
    void ativarEnquantoOutroEstaAtivoEhRecusadoNoCampoAtivo() {
        Cardapio almoco = cardapio("Almoço", true);
        Cardapio jantar = cardapio("Jantar", false);
        when(cardapios.findByRestauranteIdAndAtivoTrue(restaurante)).thenReturn(Optional.of(almoco));

        assertThatThrownBy(() -> service.alterarAtivo(restaurante, jantar.getId(), true))
                .isInstanceOfSatisfying(ConflitoException.class, e -> {
                    assertThat(e.getCampo()).isEqualTo("ativo");
                    assertThat(e.getMessage()).contains("Almoço").contains("um cardápio ativo por vez");
                });
        assertThat(jantar.isAtivo()).isFalse();
    }

    @Test
    void criarJaAtivoEnquantoOutroEstaAtivoEhRecusadoESemSalvar() {
        Cardapio almoco = cardapio("Almoço", true);
        when(cardapios.findByRestauranteIdAndAtivoTrue(restaurante)).thenReturn(Optional.of(almoco));

        assertThatThrownBy(() -> service.criar(restaurante, new CardapioRequest("Jantar", null, true)))
                .isInstanceOfSatisfying(ConflitoException.class, e -> assertThat(e.getCampo()).isEqualTo("ativo"));
        verify(cardapios, never()).saveAndFlush(any());
    }

    @Test
    void atualizarComAtivoTrueEnquantoOutroEstaAtivoEhRecusado() {
        Cardapio almoco = cardapio("Almoço", true);
        Cardapio jantar = cardapio("Jantar", false);
        when(cardapios.findByRestauranteIdAndAtivoTrue(restaurante)).thenReturn(Optional.of(almoco));

        assertThatThrownBy(() -> service.atualizar(restaurante, jantar.getId(),
                new CardapioRequest("Jantar", "Noite", true)))
                .isInstanceOfSatisfying(ConflitoException.class, e -> assertThat(e.getCampo()).isEqualTo("ativo"));
    }

    @Test
    void ativarQuandoNaoHaOutroAtivoFunciona() {
        Cardapio jantar = cardapio("Jantar", false);
        when(cardapios.findByRestauranteIdAndAtivoTrue(restaurante)).thenReturn(Optional.empty());

        assertThat(service.alterarAtivo(restaurante, jantar.getId(), true).ativo()).isTrue();
    }

    @Test
    void reativarOCardapioQueJaEstaAtivoNaoEhConflito() {
        Cardapio almoco = cardapio("Almoço", true);
        when(cardapios.findByRestauranteIdAndAtivoTrue(restaurante)).thenReturn(Optional.of(almoco));

        assertThatCode(() -> service.alterarAtivo(restaurante, almoco.getId(), true)).doesNotThrowAnyException();
    }

    @Test
    void desativarSempreEhPermitido() {
        Cardapio almoco = cardapio("Almoço", true);

        assertThat(service.alterarAtivo(restaurante, almoco.getId(), false).ativo()).isFalse();
    }

    @Test
    void nomeRepetidoNoMesmoRestauranteEhRecusadoNoCampoNome() {
        when(cardapios.existsByRestauranteIdAndNomeIgnoreCase(restaurante, "Almoço")).thenReturn(true);

        assertThatThrownBy(() -> service.criar(restaurante, new CardapioRequest("Almoço", null, null)))
                .isInstanceOfSatisfying(ConflitoException.class, e -> assertThat(e.getCampo()).isEqualTo("nome"));
    }

    @Test
    void naoExcluiCardapioAtivo() {
        Cardapio almoco = cardapio("Almoço", true);

        assertThatThrownBy(() -> service.remover(restaurante, almoco.getId()))
                .isInstanceOf(ConflitoException.class).hasMessageContaining("Desative");
        verify(cardapios, never()).delete(any());
    }

    @Test
    void naoExcluiCardapioComCategorias() {
        Cardapio jantar = cardapio("Jantar", false);
        when(categorias.countByCardapioId(jantar.getId())).thenReturn(3L);

        assertThatThrownBy(() -> service.remover(restaurante, jantar.getId()))
                .isInstanceOf(ConflitoException.class).hasMessageContaining("3 categoria");
        verify(cardapios, never()).delete(any());
    }

    @Test
    void excluiCardapioInativoSemCategorias() {
        Cardapio jantar = cardapio("Jantar", false);
        when(categorias.countByCardapioId(jantar.getId())).thenReturn(0L);

        service.remover(restaurante, jantar.getId());

        verify(cardapios).delete(jantar);
    }
}
