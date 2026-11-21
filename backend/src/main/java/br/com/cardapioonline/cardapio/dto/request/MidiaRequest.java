package br.com.cardapioonline.cardapio.dto.request;

import br.com.cardapioonline.cardapio.enums.TipoMidia;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.NotNull;
import jakarta.validation.constraints.Pattern;
import jakarta.validation.constraints.PositiveOrZero;
import jakarta.validation.constraints.Size;

/**
 * Mídia registrada por URL (http/https ou caminho começando com "/").
 * O upload de arquivos fica para uma etapa futura.
 */
public record MidiaRequest(
        @NotNull TipoMidia tipo,
        @NotBlank @Size(max = 500)
        @Pattern(regexp = "^(https?://|/).+", message = "informe uma URL http(s) ou um caminho iniciado por /") String url,
        @PositiveOrZero Long tamanhoBytes,
        Boolean principal,
        @PositiveOrZero Integer ordem) {
}
