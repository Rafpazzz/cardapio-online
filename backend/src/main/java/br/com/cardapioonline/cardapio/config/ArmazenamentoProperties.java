package br.com.cardapioonline.cardapio.config;

import org.springframework.boot.context.properties.ConfigurationProperties;

/** Onde os arquivos enviados (fotos e modelos 3D dos produtos) ficam gravados no servidor. */
@ConfigurationProperties("app.armazenamento")
public record ArmazenamentoProperties(String diretorio) {
}
