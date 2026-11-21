package br.com.cardapioonline.auth.service;

import br.com.cardapioonline.auth.config.JwtProperties;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import java.time.Duration;
import java.time.Instant;
import java.util.List;
import java.util.UUID;
import org.springframework.security.oauth2.jose.jws.MacAlgorithm;
import org.springframework.security.oauth2.jwt.JwsHeader;
import org.springframework.security.oauth2.jwt.JwtClaimsSet;
import org.springframework.security.oauth2.jwt.JwtEncoder;
import org.springframework.security.oauth2.jwt.JwtEncoderParameters;
import org.springframework.stereotype.Service;

@Service
public class JwtService {

    private final JwtEncoder encoder;
    private final JwtProperties props;

    public JwtService(JwtEncoder encoder, JwtProperties props) {
        this.encoder = encoder;
        this.props = props;
    }

    /**
     * Claims: sub = id do usuário; roles = [perfil]; restaurantes = ids que o
     * gestor pode administrar (vazio para ADMIN).
     */
    public TokenGerado gerar(UsuarioResponse usuario) {
        Instant agora = Instant.now();
        Instant expiraEm = agora.plus(Duration.ofMinutes(props.expirationMinutes()));

        JwtClaimsSet claims = JwtClaimsSet.builder()
                .issuer(props.issuer())
                .subject(String.valueOf(usuario.id()))
                .issuedAt(agora)
                .expiresAt(expiraEm)
                .claim("email", usuario.email())
                .claim("roles", List.of(usuario.perfil().name()))
                .claim("restaurantes", usuario.restaurantes().stream().map(UUID::toString).toList())
                .build();

        String token = encoder
                .encode(JwtEncoderParameters.from(JwsHeader.with(MacAlgorithm.HS256).build(), claims))
                .getTokenValue();
        return new TokenGerado(token, expiraEm);
    }

    public record TokenGerado(String token, Instant expiraEm) {
    }
}
