package br.com.cardapioonline.common;

/**
 * Dado válido no formato, mas inválido para a regra de negócio -> HTTP 400.
 * Pode apontar o campo do formulário onde o erro deve aparecer (vai em "erros" na resposta).
 */
public class RequisicaoInvalidaException extends RuntimeException {

    private final String campo;

    public RequisicaoInvalidaException(String mensagem) {
        this(null, mensagem);
    }

    public RequisicaoInvalidaException(String campo, String mensagem) {
        super(mensagem);
        this.campo = campo;
    }

    /** Campo ao qual o erro se refere (pode ser null). */
    public String getCampo() {
        return campo;
    }
}
