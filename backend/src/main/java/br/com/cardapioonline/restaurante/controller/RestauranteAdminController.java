package br.com.cardapioonline.restaurante.controller;

import br.com.cardapioonline.restaurante.dto.request.RestauranteAdminRequest;
import br.com.cardapioonline.restaurante.dto.response.RestauranteResponse;
import br.com.cardapioonline.restaurante.service.RestauranteService;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Área ADMIN: gestão dos restaurantes (clientes da plataforma). */
@RestController
@RequestMapping("/api/admin/restaurantes")
public class RestauranteAdminController {

    private final RestauranteService service;

    public RestauranteAdminController(RestauranteService service) {
        this.service = service;
    }

    @GetMapping
    public List<RestauranteResponse> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public RestauranteResponse buscar(@PathVariable UUID id) {
        return service.buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public RestauranteResponse criar(@Valid @RequestBody RestauranteAdminRequest req) {
        return service.criar(req);
    }

    @PutMapping("/{id}")
    public RestauranteResponse atualizar(@PathVariable UUID id, @Valid @RequestBody RestauranteAdminRequest req) {
        return service.atualizar(id, req);
    }

    /** Desativa o restaurante (não apaga os dados). */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void desativar(@PathVariable UUID id) {
        service.desativar(id);
    }
}
