package br.com.cardapioonline.auth.service;

import br.com.cardapioonline.auth.dto.request.LoginRequest;
import br.com.cardapioonline.auth.dto.response.LoginResponse;
import br.com.cardapioonline.common.CredenciaisInvalidasException;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import br.com.cardapioonline.usuario.service.UsuarioService;
import java.time.Duration;
import java.time.Instant;
import java.util.UUID;
import org.springframework.stereotype.Service;

/** Emite o token. Quem valida credenciais e guarda a senha é o módulo {@code usuario}. */
@Service
public class AuthService {

    private final UsuarioService usuarios;
    private final JwtService jwtService;

    public AuthService(UsuarioService usuarios, JwtService jwtService) {
        this.usuarios = usuarios;
        this.jwtService = jwtService;
    }

    public LoginResponse login(LoginRequest request) {
        UsuarioResponse usuario = usuarios.autenticar(request.email(), request.senha())
                .orElseThrow(CredenciaisInvalidasException::new);

        JwtService.TokenGerado gerado = jwtService.gerar(usuario);
        long expiraEmSegundos = Duration.between(Instant.now(), gerado.expiraEm()).toSeconds();
        return new LoginResponse(gerado.token(), "Bearer", expiraEmSegundos, usuario);
    }

    public UsuarioResponse me(UUID usuarioId) {
        return usuarios.buscarAtivo(usuarioId).orElseThrow(CredenciaisInvalidasException::new);
    }
}
