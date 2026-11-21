package br.com.cardapioonline.cardapio.dto.response;

import br.com.cardapioonline.cardapio.enums.TipoMidia;

public record MidiaPublicaResponse(TipoMidia tipo, String url, Long tamanhoBytes, boolean principal) {
}
