package br.com.cardapioonline.auth.controller;

import br.com.cardapioonline.auth.dto.request.CadastroRequest;
import br.com.cardapioonline.auth.dto.request.LoginRequest;
import br.com.cardapioonline.auth.dto.response.LoginResponse;
import br.com.cardapioonline.auth.service.AuthService;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import jakarta.validation.Valid;
import java.util.UUID;
import org.springframework.http.HttpStatus;
import org.springframework.security.core.annotation.AuthenticationPrincipal;
import org.springframework.security.oauth2.jwt.Jwt;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.PostMapping;
import org.springframework.web.bind.annotation.RequestBody;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.ResponseStatus;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/auth")
public class AuthController {

    private final AuthService authService;

    public AuthController(AuthService authService) {
        this.authService = authService;
    }

    @PostMapping("/login")
    public LoginResponse login(@Valid @RequestBody LoginRequest request) {
        return authService.login(request);
    }

    /** Cadastro público de GESTOR (nunca cria ADMIN). Devolve o token, como o login. */
    @PostMapping("/cadastro")
    @ResponseStatus(HttpStatus.CREATED)
    public LoginResponse cadastro(@Valid @RequestBody CadastroRequest request) {
        return authService.cadastrar(request);
    }

    /** Dados do usuário logado (útil para o front ao recarregar a página). */
    @GetMapping("/me")
    public UsuarioResponse me(@AuthenticationPrincipal Jwt jwt) {
        return authService.me(UUID.fromString(jwt.getSubject()));
    }
}
