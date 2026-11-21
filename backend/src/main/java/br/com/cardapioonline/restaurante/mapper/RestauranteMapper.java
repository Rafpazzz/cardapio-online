package br.com.cardapioonline.restaurante.mapper;

import br.com.cardapioonline.restaurante.dto.response.RestaurantePublicoResponse;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResponse;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResumo;
import br.com.cardapioonline.restaurante.entity.Restaurante;

public final class RestauranteMapper {

    private RestauranteMapper() {
    }

    public static RestauranteResponse paraResponse(Restaurante r) {
        return new RestauranteResponse(r.getId(), r.getNome(), r.getSlug(), r.getDescricao(), r.getTelefone(),
                r.getLogoUrl(), r.getCorPrimaria(), r.isAtivo());
    }

    public static RestaurantePublicoResponse paraPublico(Restaurante r) {
        return new RestaurantePublicoResponse(r.getNome(), r.getDescricao(), r.getTelefone(), r.getLogoUrl(),
                r.getCorPrimaria());
    }

    public static RestauranteResumo paraResumo(Restaurante r) {
        return new RestauranteResumo(r.getId(), r.getNome(), r.getSlug());
    }
}
