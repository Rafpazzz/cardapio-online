package br.com.cardapioonline.auth.dto.request;

import jakarta.validation.constraints.Email;
import jakarta.validation.constraints.NotBlank;
import jakarta.validation.constraints.Size;

/**
 * Cadastro público de GESTOR. De propósito NÃO existe campo de perfil: quem se cadastra
 * por aqui é sempre GESTOR (o ADMIN só nasce do ADMIN inicial configurado no .env).
 */
public record CadastroRequest(
        @NotBlank @Size(max = 120) String nome,
        @NotBlank @Email @Size(max = 180) String email,
        @NotBlank @Size(min = 8, max = 72, message = "a senha deve ter entre 8 e 72 caracteres") String senha) {
}
