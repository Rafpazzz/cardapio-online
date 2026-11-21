package br.com.cardapioonline.usuario;

import org.springframework.boot.context.properties.ConfigurationProperties;

@ConfigurationProperties("app.admin-inicial")
public record AdminInicialProperties(String nome, String email, String senha) {
}
