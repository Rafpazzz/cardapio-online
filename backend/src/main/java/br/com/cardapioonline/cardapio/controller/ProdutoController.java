package br.com.cardapioonline.cardapio.controller;

import br.com.cardapioonline.cardapio.dto.request.DisponibilidadeRequest;
import br.com.cardapioonline.cardapio.dto.request.MidiaRequest;
import br.com.cardapioonline.cardapio.dto.request.ProdutoRequest;
import br.com.cardapioonline.cardapio.dto.response.ProdutoResponse;
import br.com.cardapioonline.cardapio.enums.TipoMidia;
import br.com.cardapioonline.cardapio.service.ProdutoService;
import br.com.cardapioonline.common.AcessoRestaurante;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.http.MediaType;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.DeleteMapping;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PatchMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.PutMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RequestParam;
import org.springframework.web.bind.annotation.RequestPart;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;
import org.springframework.web.multipart.MultipartFile;

@RestController
@RequestMapping("/api/gestor/restaurantes/{restauranteId}/produtos")
public class ProdutoController {

    private final ProdutoService service;
    private final AcessoRestaurante acesso;

    public ProdutoController(ProdutoService service, AcessoRestaurante acesso) {
        this.service = service;
        this.acesso = acesso;
    }

    @GetMapping
    public List<ProdutoResponse> listar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @RequestParam(required = false) UUID categoriaId) {
        acesso.exigir(jwt, restauranteId);
        return service.listar(restauranteId, categoriaId);
    }

    @GetMapping("/{id}")
    public ProdutoResponse buscar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        return service.buscar(restauranteId, id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public ProdutoResponse criar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @Valid @RequestBody ProdutoRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.criar(restauranteId, req);
    }

    @PutMapping("/{id}")
    public ProdutoResponse atualizar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @Valid @RequestBody ProdutoRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.atualizar(restauranteId, id, req);
    }

    /** Marca rapidamente um produto como em falta / disponível. */
    @PatchMapping("/{id}/disponibilidade")
    public ProdutoResponse disponibilidade(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @Valid @RequestBody DisponibilidadeRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.alterarDisponibilidade(restauranteId, id, req.disponivel());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remover(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId, @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        service.remover(restauranteId, id);
    }

    @PostMapping("/{id}/midias")
    @ResponseStatus(HttpStatus.CREATED)
    public ProdutoResponse adicionarMidia(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @Valid @RequestBody MidiaRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.adicionarMidia(restauranteId, id, req);
    }

    /** Envio de foto ou modelo 3D do dispositivo (multipart): a API guarda o arquivo e cria a mídia. */
    @PostMapping(path = "/{id}/midias/arquivo", consumes = MediaType.MULTIPART_FORM_DATA_VALUE)
    @ResponseStatus(HttpStatus.CREATED)
    public ProdutoResponse enviarMidia(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @RequestParam TipoMidia tipo,
            @RequestParam(required = false) Boolean principal,
            @RequestPart(name = "arquivo", required = false) MultipartFile arquivo) {
        acesso.exigir(jwt, restauranteId);
        return service.adicionarMidiaArquivo(restauranteId, id, tipo, principal, arquivo);
    }

    @DeleteMapping("/{id}/midias/{midiaId}")
    public ProdutoResponse removerMidia(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @PathVariable UUID midiaId) {
        acesso.exigir(jwt, restauranteId);
        return service.removerMidia(restauranteId, id, midiaId);
    }
}
