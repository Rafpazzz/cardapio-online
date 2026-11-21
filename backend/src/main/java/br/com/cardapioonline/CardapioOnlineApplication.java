package br.com.cardapioonline;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;
import org.springframework.boot.context.properties.ConfigurationPropertiesScan;

@SpringBootApplication
@ConfigurationPropertiesScan
public class CardapioOnlineApplication {

    public static void main(String[] args) {
        SpringApplication.run(CardapioOnlineApplication.class, args);
    }
}
