package br.com.cardapioonline.publico.dto.response;

import br.com.cardapioonline.cardapio.dto.response.CategoriaPublicaResponse;
import br.com.cardapioonline.restaurante.dto.response.RestaurantePublicoResponse;
import java.util.List;

/** Tudo que a tela do cliente precisa ao abrir o QR code: restaurante + categorias + produtos + mídias. */
public record CardapioPublicoResponse(RestaurantePublicoResponse restaurante, List<CategoriaPublicaResponse> categorias) {
}
