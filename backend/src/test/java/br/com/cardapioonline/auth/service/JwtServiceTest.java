package br.com.cardapioonline.auth.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import br.com.cardapioonline.auth.config.JwtConfig;
import br.com.cardapioonline.auth.config.JwtProperties;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import br.com.cardapioonline.usuario.enums.Perfil;
import java.util.List;
import java.util.UUID;
import javax.crypto.SecretKey;
import org.junit.jupiter.api.Test;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.security.oauth2.jwt.JwtDecoder;
import org.springframework.security.oauth2.jwt.JwtException;

class JwtServiceTest {

    private static final String SEGREDO = "um-segredo-de-teste-com-mais-de-32-caracteres!!";
    private static final UUID USUARIO_ID = UUID.fromString("11111111-1111-4111-8111-111111111111");
    private static final UUID RESTAURANTE_ID = UUID.fromString("22222222-2222-4222-8222-222222222222");

    private JwtService serviceCom(JwtProperties props) {
        JwtConfig config = new JwtConfig();
        SecretKey key = config.jwtSecretKey(props);
        return new JwtService(config.jwtEncoder(key), props);
    }

    private JwtDecoder decoderCom(JwtProperties props) {
        JwtConfig config = new JwtConfig();
        return config.jwtDecoder(config.jwtSecretKey(props), props);
    }

    private static UsuarioResponse usuario(Perfil perfil, List<UUID> restaurantes) {
        return new UsuarioResponse(USUARIO_ID, "Maria", "maria@teste.com", perfil, restaurantes);
    }

    @Test
    void tokenGeradoPodeSerValidadoEContemOsClaims() {
        JwtProperties props = new JwtProperties(SEGREDO, 60, "cardapio-online");

        String token = serviceCom(props).gerar(usuario(Perfil.GESTOR, List.of(RESTAURANTE_ID))).token();
        Jwt jwt = decoderCom(props).decode(token);

        assertThat(jwt.getSubject()).isEqualTo(USUARIO_ID.toString());
        assertThat(jwt.getClaimAsStringList("roles")).containsExactly("GESTOR");
        assertThat(jwt.getClaimAsString("email")).isEqualTo("maria@teste.com");
        assertThat(jwt.getClaimAsStringList("restaurantes")).containsExactly(RESTAURANTE_ID.toString());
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
