package br.com.cardapioonline.restaurante.dto.response;

import java.util.UUID;

/** Visão enxuta do restaurante, usada por outros módulos (ex.: lista de restaurantes de um gestor). */
public record RestauranteResumo(UUID id, String nome, String slug) {
}
