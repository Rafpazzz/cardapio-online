package br.com.cardapioonline.restaurante.controller;

import br.com.cardapioonline.common.AcessoRestaurante;
import br.com.cardapioonline.restaurante.dto.request.RestauranteGestorRequest;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResponse;
import br.com.cardapioonline.restaurante.service.RestauranteService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Área GESTOR: os restaurantes do gestor logado. */
@RestController
@RequestMapping("/api/gestor/restaurantes")
public class RestauranteGestorController {

    private final RestauranteService service;
    private final AcessoRestaurante acesso;

    public RestauranteGestorController(RestauranteService service, AcessoRestaurante acesso) {
        this.service = service;
        this.acesso = acesso;
    }

    @GetMapping
    public List<RestauranteResponse> meusRestaurantes(@AuthenticationPrincipal Jwt jwt) {
        return service.listarPorIds(acesso.restauranteIdsDe(AcessoRestaurante.usuarioId(jwt)));
    }

    /** O gestor cadastra o próprio restaurante (ele já fica vinculado). O slug é gerado automaticamente. */
    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RestauranteResponse criar(@AuthenticationPrincipal Jwt jwt,
            @Valid @RequestBody RestauranteGestorRequest req) {
        return service.criarPeloGestor(AcessoRestaurante.usuarioId(jwt), req);
    }

    @GetMapping("/{restauranteId}")
    public RestauranteResponse buscar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId) {
        acesso.exigir(jwt, restauranteId);
        return service.buscar(restauranteId);
    }

    @PutMapping("/{restauranteId}")
    public RestauranteResponse atualizar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @Valid @RequestBody RestauranteGestorRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.atualizarPeloGestor(restauranteId, req);
    }
}
