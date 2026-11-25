package br.com.cardapioonline.cardapio.dto.response;

import java.util.List;

/** O cardápio ativo de um restaurante, como o cliente final vê. */
public record CardapioAtivoPublicoResponse(String nome, String descricao, List<CategoriaPublicaResponse> categorias) {
}
