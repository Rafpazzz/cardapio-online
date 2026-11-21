package br.com.cardapioonline.common;

/** Login recusado (e-mail/senha inválidos ou usuário inativo) -> HTTP 401. */
public class CredenciaisInvalidasException extends RuntimeException {

    public CredenciaisInvalidasException() {
        super("E-mail ou senha inválidos");
    }
}
