package br.com.cardapioonline.auth.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import br.com.cardapioonline.auth.config.JwtConfig;
import br.com.cardapioonline.auth.config.JwtProperties;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import br.com.cardapioonline.usuario.enums.Perfil;
import java.util.List;
import javax.crypto.SecretKey;
import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;

class JwtServiceTest {

    private static final String SEGREDO = "um-segredo-de-teste-com-mais-de-32-caracteres!!";

    private JwtService serviceCom(JwtProperties props) {
        JwtConfig config = new JwtConfig();
        SecretKey key = config.jwtSecretKey(props);
        return new JwtService(config.jwtEncoder(key), props);
    }

    private JwtDecoder decoderCom(JwtProperties props) {
        JwtConfig config = new JwtConfig();
        return config.jwtDecoder(config.jwtSecretKey(props), props);
    }

    private static UsuarioResponse usuario(Perfil perfil, List<Long> restaurantes) {
        return new UsuarioResponse(1L, "Maria", "maria@teste.com", perfil, restaurantes);
    }

    @Test
    void tokenGeradoPodeSerValidadoEContemOsClaims() {
        JwtProperties props = new JwtProperties(SEGREDO, 60, "cardapio-online");

        String token = serviceCom(props).gerar(usuario(Perfil.GESTOR, List.of(7L))).token();
        Jwt jwt = decoderCom(props).decode(token);

        assertThat(jwt.getSubject()).isEqualTo("1");
        assertThat(jwt.getClaimAsStringList("roles")).containsExactly("GESTOR");
        assertThat(jwt.getClaimAsString("email")).isEqualTo("maria@teste.com");
        assertThat(jwt.getClaim("restaurantes").toString()).contains("7");
    }

    @Test
    void tokenAssinadoComOutroSegredoEhRejeitado() {
        JwtProperties props = new JwtProperties(SEGREDO, 60, "cardapio-online");
        JwtProperties outro = new JwtProperties("outro-segredo-totalmente-diferente-32-chars", 60, "cardapio-online");

        String token = serviceCom(outro).gerar(usuario(Perfil.ADMIN, List.of())).token();

        assertThatThrownBy(() -> decoderCom(props).decode(token)).isInstanceOf(JwtException.class);
    }

    @Test
    void tokenDeOutroIssuerEhRejeitado() {
        JwtProperties emissor = new JwtProperties(SEGREDO, 60, "outro-sistema");
        JwtProperties validador = new JwtProperties(SEGREDO, 60, "cardapio-online");

        String token = serviceCom(emissor).gerar(usuario(Perfil.ADMIN, List.of())).token();

        assertThatThrownBy(() -> decoderCom(validador).decode(token)).isInstanceOf(JwtException.class);
    }
}
