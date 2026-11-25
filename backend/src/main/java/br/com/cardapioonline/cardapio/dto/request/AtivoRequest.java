package br.com.cardapioonline.cardapio.dto.request;

import jakarta.validation.constraints.NotNull;

public record AtivoRequest(@NotNull Boolean ativo) {
}
