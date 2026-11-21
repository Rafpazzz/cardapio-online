package br.com.cardapioonline.restaurante.dto.response;

/** Visão enxuta do restaurante, usada por outros módulos (ex.: lista de restaurantes de um gestor). */
public record RestauranteResumo(Long id, String nome, String slug) {
}
