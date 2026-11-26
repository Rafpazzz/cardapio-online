package br.com.cardapioonline.cardapio.controller;

import br.com.cardapioonline.cardapio.service.ArquivoService;
import java.time.Duration;
import org.springframework.core.io.Resource;
import org.springframework.http.CacheControl;
import org.springframework.http.MediaType;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PathVariable;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

/**
 * Entrega as fotos e os modelos 3D enviados pelos gestores. É pública (o cliente final abre o cardápio sem
 * login) e só serve nomes gerados pelo sistema (UUID + extensão), então não dá para listar nem adivinhar arquivos.
 */
@RestController
@RequestMapping("/api/publico/arquivos")
public class ArquivoController {

    private final ArquivoService arquivos;

    public ArquivoController(ArquivoService arquivos) {
        this.arquivos = arquivos;
    }

    @GetMapping("/{nome}")
    public ResponseEntity<Resource> baixar(@PathVariable String nome) {
        Resource arquivo = arquivos.carregar(nome);
        return ResponseEntity.ok()
                .contentType(MediaType.parseMediaType(arquivos.contentTypeDe(nome)))
                // o nome é único e o conteúdo nunca muda: pode ficar em cache por muito tempo
                .cacheControl(CacheControl.maxAge(Duration.ofDays(365)).cachePublic().immutable())
                .body(arquivo);
    }
}
