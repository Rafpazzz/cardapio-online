package br.com.cardapioonline.publico.dto.response;

import br.com.cardapioonline.cardapio.dto.response.CardapioAtivoPublicoResponse;
import br.com.cardapioonline.restaurante.dto.response.RestaurantePublicoResponse;

/** Tudo que a tela do cliente precisa ao abrir o QR code: restaurante + cardápio ativo (categorias, produtos, mídias). */
public record CardapioPublicoResponse(RestaurantePublicoResponse restaurante, CardapioAtivoPublicoResponse cardapio) {
}
