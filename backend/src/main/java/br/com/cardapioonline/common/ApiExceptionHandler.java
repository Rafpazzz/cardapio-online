package br.com.cardapioonline.common;

import java.util.LinkedHashMap;
import java.util.Map;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.dao.DataIntegrityViolationException;
import org.springframework.http.HttpHeaders;
import org.springframework.http.HttpStatus;
import org.springframework.http.HttpStatusCode;
import org.springframework.http.ProblemDetail;
import org.springframework.http.ResponseEntity;
import org.springframework.validation.FieldError;
import org.springframework.web.bind.MethodArgumentNotValidException;
import org.springframework.web.bind.annotation.ExceptionHandler;
import org.springframework.web.bind.annotation.RestControllerAdvice;
import org.springframework.web.context.request.WebRequest;
import org.springframework.web.multipart.MaxUploadSizeExceededException;
import org.springframework.web.servlet.mvc.method.annotation.ResponseEntityExceptionHandler;

/** Erros em formato RFC 7807 (ProblemDetail). A validação (400) já é tratada pela classe base. */
@RestControllerAdvice
public class ApiExceptionHandler extends ResponseEntityExceptionHandler {

    private static final Logger log = LoggerFactory.getLogger(ApiExceptionHandler.class);

    /** 400 de validação com a mensagem de cada campo em "erros": {"email": "...", "senha": "..."}. */
    @Override
    protected ResponseEntity<Object> handleMethodArgumentNotValid(MethodArgumentNotValidException ex,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        Map<String, String> erros = new LinkedHashMap<>();
        for (FieldError erro : ex.getBindingResult().getFieldErrors()) {
            erros.putIfAbsent(erro.getField(), erro.getDefaultMessage());
        }
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(HttpStatus.BAD_REQUEST, "Dados inválidos");
        problema.setProperty("erros", erros);
        return handleExceptionInternal(ex, problema, headers, status, request);
    }

    /** Arquivo maior que o limite do servidor: 413 com a mensagem no campo "arquivo". */
    @Override
    protected ResponseEntity<Object> handleMaxUploadSizeExceededException(MaxUploadSizeExceededException ex,
            HttpHeaders headers, HttpStatusCode status, WebRequest request) {
        ProblemDetail problema = comCampo(HttpStatus.CONTENT_TOO_LARGE, "arquivo",
                "O arquivo é grande demais. Escolha um arquivo menor.");
        return handleExceptionInternal(ex, problema, headers, HttpStatus.CONTENT_TOO_LARGE, request);
    }

    @ExceptionHandler(CredenciaisInvalidasException.class)
    ProblemDetail credenciaisInvalidas(CredenciaisInvalidasException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.UNAUTHORIZED, ex.getMessage());
    }

    @ExceptionHandler(AcessoNegadoException.class)
    ProblemDetail acessoNegado(AcessoNegadoException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.FORBIDDEN, ex.getMessage());
    }

    @ExceptionHandler(NaoEncontradoException.class)
    ProblemDetail naoEncontrado(NaoEncontradoException ex) {
        return ProblemDetail.forStatusAndDetail(HttpStatus.NOT_FOUND, ex.getMessage());
    }

    @ExceptionHandler(ConflitoException.class)
    ProblemDetail conflito(ConflitoException ex) {
        return comCampo(HttpStatus.CONFLICT, ex.getCampo(), ex.getMessage());
    }

    @ExceptionHandler(RequisicaoInvalidaException.class)
    ProblemDetail requisicaoInvalida(RequisicaoInvalidaException ex) {
        return comCampo(HttpStatus.BAD_REQUEST, ex.getCampo(), ex.getMessage());
    }

    /**
     * Rede de segurança: unicidade/FK violada que a regra de negócio não antecipou (por exemplo, duas
     * requisições simultâneas). Constraints conhecidas viram mensagens e campos específicos.
     */
    @ExceptionHandler(DataIntegrityViolationException.class)
    ProblemDetail integridade(DataIntegrityViolationException ex) {
        String causa = String.valueOf(ex.getMostSpecificCause().getMessage());
        log.warn("Violação de integridade: {}", causa);
        if (causa.contains("uq_cardapio_ativo_por_restaurante")) {
            return comCampo(HttpStatus.CONFLICT, "ativo", "Este restaurante já tem um cardápio ativo.");
        }
        if (causa.contains("uq_cardapio_nome_por_restaurante")) {
            return comCampo(HttpStatus.CONFLICT, "nome", "Já existe um cardápio com este nome neste restaurante.");
        }
        if (causa.contains("restaurante_slug_key") || causa.contains("uq_restaurante_slug")) {
            return comCampo(HttpStatus.CONFLICT, "slug", "Já existe um restaurante com este slug.");
        }
        if (causa.contains("uq_usuario_email")) {
            return comCampo(HttpStatus.CONFLICT, "email", "Já existe um usuário com este e-mail.");
        }
        return ProblemDetail.forStatusAndDetail(HttpStatus.CONFLICT,
                "A operação viola uma regra de integridade dos dados (registro duplicado ou em uso).");
    }

    /** ProblemDetail com a mensagem também em "erros", quando o erro pertence a um campo do formulário. */
    private static ProblemDetail comCampo(HttpStatus status, String campo, String mensagem) {
        ProblemDetail problema = ProblemDetail.forStatusAndDetail(status, mensagem);
        if (campo != null) {
            problema.setProperty("erros", Map.of(campo, mensagem));
        }
        return problema;
    }
}
