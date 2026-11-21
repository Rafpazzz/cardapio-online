package br.com.cardapioonline.common;

/** Violação de unicidade ou de regra de integridade -> HTTP 409. */
public class ConflitoException extends RuntimeException {

    public ConflitoException(String mensagem) {
        super(mensagem);
    }
}
