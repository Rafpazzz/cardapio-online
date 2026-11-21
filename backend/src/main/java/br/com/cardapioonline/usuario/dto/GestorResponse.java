package br.com.cardapioonline.usuario.dto;

import br.com.cardapioonline.restaurante.dto.RestauranteResumo;
import java.util.List;

public record GestorResponse(Long id, String nome, String email, boolean ativo, List<RestauranteResumo> restaurantes) {
}
