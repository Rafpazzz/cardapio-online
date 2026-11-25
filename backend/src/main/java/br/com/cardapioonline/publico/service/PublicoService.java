package br.com.cardapioonline.publico.service;

import br.com.cardapioonline.cardapio.dto.response.ProdutoPublicoResponse;
import br.com.cardapioonline.cardapio.service.CardapioPublicoService;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.publico.dto.response.CardapioPublicoResponse;
import br.com.cardapioonline.restaurante.dto.response.RestaurantePublicoResponse;
import br.com.cardapioonline.restaurante.service.RestauranteService;
import java.util.UUID;
import org.springframework.stereotype.Service;

/**
 * Orquestra o cardápio público. O código do restaurante é o UUID dele (o mesmo do QR code).
 * Código malformado, inexistente ou de restaurante inativo dão o mesmo 404 (sem pistas).
 */
@Service
public class PublicoService {

    private final RestauranteService restaurantes;
    private final CardapioPublicoService cardapio;

    public PublicoService(RestauranteService restaurantes, CardapioPublicoService cardapio) {
        this.restaurantes = restaurantes;
        this.cardapio = cardapio;
    }

    public CardapioPublicoResponse cardapio(String codigo) {
        UUID restauranteId = parse(codigo, "Cardápio não encontrado");
        RestaurantePublicoResponse restaurante = restaurantes.buscarAtivoPublico(restauranteId);
        return new CardapioPublicoResponse(restaurante, cardapio.cardapioAtivo(restauranteId));
    }

    public ProdutoPublicoResponse produto(String codigo, String produtoCodigo) {
        UUID restauranteId = parse(codigo, "Cardápio não encontrado");
        UUID produtoId = parse(produtoCodigo, "Produto não encontrado");
        restaurantes.buscarAtivoPublico(restauranteId); // 404 se o restaurante estiver inativo
        return cardapio.produto(restauranteId, produtoId);
    }

    private static UUID parse(String valor, String mensagem) {
        try {
            return UUID.fromString(valor);
        } catch (IllegalArgumentException e) {
            throw new NaoEncontradoException(mensagem);
        }
    }
}
