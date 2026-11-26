package br.com.cardapioonline.cardapio.controller;

import br.com.cardapioonline.cardapio.dto.request.AtivoRequest;
import br.com.cardapioonline.cardapio.dto.request.CardapioRequest;
import br.com.cardapioonline.cardapio.dto.response.CardapioResponse;
import br.com.cardapioonline.cardapio.dto.response.ProdutoResponse;
import br.com.cardapioonline.cardapio.service.CardapioService;
import br.com.cardapioonline.cardapio.service.ProdutoService;
import br.com.cardapioonline.common.AcessoRestaurante;
import jakarta.validation.Valid;
import java.util.List;
import java.util.UUID;
import org.springframework.http.HttpStatus;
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
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

/** Cardápios dos restaurantes do gestor. Um restaurante tem vários, mas só um ativo por vez. */
@RestController
@RequestMapping("/api/gestor/restaurantes/{restauranteId}/cardapios")
public class CardapioController {

    private final CardapioService service;
    private final ProdutoService produtos;
    private final AcessoRestaurante acesso;

    public CardapioController(CardapioService service, ProdutoService produtos, AcessoRestaurante acesso) {
        this.service = service;
        this.produtos = produtos;
        this.acesso = acesso;
    }

    @GetMapping
    public List<CardapioResponse> listar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId) {
        acesso.exigir(jwt, restauranteId);
        return service.listar(restauranteId);
    }

    @GetMapping("/{id}")
    public CardapioResponse buscar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        return service.buscar(restauranteId, id);
    }

    /** Todos os produtos do cardápio (de todas as categorias), para a tela de edição do cardápio. */
    @GetMapping("/{id}/produtos")
    public List<ProdutoResponse> produtos(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        return produtos.listarDoCardapio(restauranteId, id);
    }

    @PostMapping
    @ResponseStatus(HttpStatus.CREATED)
    public CardapioResponse criar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @Valid @RequestBody CardapioRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.criar(restauranteId, req);
    }

    @PutMapping("/{id}")
    public CardapioResponse atualizar(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @Valid @RequestBody CardapioRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.atualizar(restauranteId, id, req);
    }

    /** Ativa ou desativa. Ativar falha com 409 se o restaurante já tiver outro cardápio ativo. */
    @PatchMapping("/{id}/ativo")
    public CardapioResponse alterarAtivo(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId,
            @PathVariable UUID id, @Valid @RequestBody AtivoRequest req) {
        acesso.exigir(jwt, restauranteId);
        return service.alterarAtivo(restauranteId, id, req.ativo());
    }

    @DeleteMapping("/{id}")
    @ResponseStatus(HttpStatus.NO_CONTENT)
    public void remover(@AuthenticationPrincipal Jwt jwt, @PathVariable UUID restauranteId, @PathVariable UUID id) {
        acesso.exigir(jwt, restauranteId);
        service.remover(restauranteId, id);
    }
}
