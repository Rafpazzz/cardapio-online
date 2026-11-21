package br.com.cardapioonline.cardapio.dto.request;

import jakarta.validation.constraints.NotNull;

public record DisponibilidadeRequest(@NotNull Boolean disponivel) {
}
