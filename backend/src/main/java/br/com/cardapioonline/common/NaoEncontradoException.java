package br.com.cardapioonline.common;

/** Recurso inexistente (ou que não pertence ao restaurante informado) -> HTTP 404. */
public class NaoEncontradoException extends RuntimeException {

    public NaoEncontradoException(String mensagem) {
        super(mensagem);
    }
}
