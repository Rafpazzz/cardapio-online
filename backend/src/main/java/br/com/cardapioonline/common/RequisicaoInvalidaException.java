package br.com.cardapioonline.common;

/** Dado válido no formato, mas inválido para a regra de negócio -> HTTP 400. */
public class RequisicaoInvalidaException extends RuntimeException {

    public RequisicaoInvalidaException(String mensagem) {
        super(mensagem);
    }
}
