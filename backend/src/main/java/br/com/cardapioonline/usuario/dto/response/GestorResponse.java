package br.com.cardapioonline.usuario.dto.response;

import br.com.cardapioonline.restaurante.dto.response.RestauranteResumo;
import java.util.List;
import java.util.UUID;

public record GestorResponse(UUID id, String nome, String email, boolean ativo, List<RestauranteResumo> restaurantes) {
}
