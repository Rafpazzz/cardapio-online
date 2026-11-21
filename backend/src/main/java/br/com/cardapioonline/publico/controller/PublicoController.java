package br.com.cardapioonline.publico.controller;

import br.com.cardapioonline.cardapio.dto.response.ProdutoPublicoResponse;
import br.com.cardapioonline.publico.dto.response.CardapioPublicoResponse;
import br.com.cardapioonline.publico.service.PublicoService;
import java.time.Duration;
import org.springframework.http.CacheControl;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Área do cliente final (sem login). Acesso só por código (UUID) do restaurante, vindo do QR code.
 * Propositalmente NÃO existe listagem de restaurantes.
 */
@RestController
@RequestMapping("/api/publico/{codigo}")
public class PublicoController {

    private static final CacheControl CACHE = CacheControl.maxAge(Duration.ofSeconds(60)).cachePublic();

    private final PublicoService service;

    public PublicoController(PublicoService service) {
        this.service = service;
    }

    @GetMapping("/cardapio")
    public ResponseEntity<CardapioPublicoResponse> cardapio(@PathVariable String codigo) {
        return ResponseEntity.ok().cacheControl(CACHE).body(service.cardapio(codigo));
    }

    @GetMapping("/produtos/{produtoId}")
    public ResponseEntity<ProdutoPublicoResponse> produto(@PathVariable String codigo,
            @PathVariable String produtoId) {
        return ResponseEntity.ok().cacheControl(CACHE).body(service.produto(codigo, produtoId));
    }
}
