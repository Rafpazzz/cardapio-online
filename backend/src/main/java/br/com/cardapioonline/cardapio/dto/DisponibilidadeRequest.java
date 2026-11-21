package br.com.cardapioonline.cardapio.dto;

import jakarta.validation.constraints.NotNull;

public record DisponibilidadeRequest(@NotNull Boolean disponivel) {
}
