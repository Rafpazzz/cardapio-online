package br.com.cardapioonline.common;

/**
 * Violação de unicidade ou de regra de integridade -> HTTP 409.
 * Pode apontar o campo do formulário onde o erro deve aparecer (vai em "erros" na resposta).
 */
public class ConflitoException extends RuntimeException {

    private final String campo;

    public ConflitoException(String mensagem) {
        this(null, mensagem);
    }

    public ConflitoException(String campo, String mensagem) {
        super(mensagem);
        this.campo = campo;
    }

    /** Campo ao qual o erro se refere (pode ser null). */
    public String getCampo() {
        return campo;
    }
}
