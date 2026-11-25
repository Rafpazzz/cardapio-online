package br.com.cardapioonline.cardapio.controller;

import br.com.cardapioonline.cardapio.dto.request.CategoriaRequest;
import br.com.cardapioonline.cardapio.dto.response.CategoriaResponse;
import br.com.cardapioonline.cardapio.service.CategoriaService;
import br.com.cardapioonline.common.AcessoRestaurante;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Categorias de um cardápio de um restaurante do gestor. */
@RestController
@RequestMapping("/api/gestor/restaurantes/{restauranteId}/cardapios/{cardapioId}/categorias")
public class CategoriaController {

    private final CategoriaService service;
    private final AcessoRestaurante acesso;

    public CategoriaController(CategoriaService service, AcessoRestaurante acesso) {
        this.service = service;
        this.acesso = acesso;
    }

    @GetMapping
    public List<CategoriaResponse> listar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID cardapioId) {
        acesso.exigir(jwt, restauranteId);
        return service.listar(restauranteId, cardapioId);
    }

    @GetMapping("/{id}")
    public CategoriaResponse buscar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID cardapioId, @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        return service.buscar(restauranteId, cardapioId, id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CategoriaResponse criar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID cardapioId, @Valid @RequestBody CategoriaRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.criar(restauranteId, cardapioId, req);
    }

    @PutMapping("/{id}")
    public CategoriaResponse atualizar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID cardapioId, @PathVariable UUID id, @Valid @RequestBody CategoriaRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.atualizar(restauranteId, cardapioId, id, req);
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remover(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID cardapioId, @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        service.remover(restauranteId, cardapioId, id);
    }
}
