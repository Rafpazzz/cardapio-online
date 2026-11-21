package br.com.cardapioonline.restaurante;

import br.com.cardapioonline.restaurante.dto.RestauranteResponse;
import br.com.cardapioonline.restaurante.dto.RestauranteResumo;

final class RestauranteMapper {

    private RestauranteMapper() {
    }

    static RestauranteResponse paraResponse(Restaurante r) {
        return new RestauranteResponse(r.getId(), r.getNome(), r.getSlug(), r.getDescricao(), r.getTelefone(),
                r.getLogoUrl(), r.getCorPrimaria(), r.isAtivo());
    }

    static RestauranteResumo paraResumo(Restaurante r) {
        return new RestauranteResumo(r.getId(), r.getNome(), r.getSlug());
    }
}
