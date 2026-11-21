package br.com.cardapioonline.usuario.controller;

import br.com.cardapioonline.usuario.dto.request.GestorCreateRequest;
import br.com.cardapioonline.usuario.dto.request.GestorUpdateRequest;
import br.com.cardapioonline.usuario.dto.response.GestorResponse;
import br.com.cardapioonline.usuario.service.GestorService;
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

/** Área ADMIN: gestores dos restaurantes. */
@RestController
@RequestMapping("/api/admin/gestores")
public class GestorAdminController {

    private final GestorService service;

    public GestorAdminController(GestorService service) {
        this.service = service;
    }

    @GetMapping
    public List<GestorResponse> listar() {
        return service.listar();
    }

    @GetMapping("/{id}")
    public GestorResponse buscar(@PathVariable UUID id) {
        return service.buscar(id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public GestorResponse criar(@Valid @RequestBody GestorCreateRequest req) {
        return service.criar(req);
    }

    @PutMapping("/{id}")
    public GestorResponse atualizar(@PathVariable UUID id, @Valid @RequestBody GestorUpdateRequest req) {
        return service.atualizar(id, req);
    }

    /** Desativa o gestor (não apaga). */
    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void desativar(@PathVariable UUID id) {
        service.desativar(id);
    }
}
