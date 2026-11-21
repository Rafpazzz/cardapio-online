package br.com.cardapioonline.restaurante.dto.response;

/** Dados do restaurante expostos ao cliente final (sem ids internos nem campos de gestão). */
public record RestaurantePublicoResponse(
        String nome,
        String descricao,
        String telefone,
        String logoUrl,
        String corPrimaria) {
}
