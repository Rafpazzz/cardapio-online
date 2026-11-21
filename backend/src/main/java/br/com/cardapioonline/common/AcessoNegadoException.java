package br.com.cardapioonline.common;

/** Usuário autenticado tentando acessar dados de outro restaurante -> HTTP 403. */
public class AcessoNegadoException extends RuntimeException {

    public AcessoNegadoException(String mensagem) {
        super(mensagem);
    }
}
