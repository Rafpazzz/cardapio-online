package br.com.cardapioonline.usuario.config;

import br.com.cardapioonline.usuario.entity.Usuario;
import br.com.cardapioonline.usuario.enums.Perfil;
import br.com.cardapioonline.usuario.repository.UsuarioRepository;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.boot.ApplicationArguments;
import org.springframework.boot.ApplicationRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

/** Cria o primeiro ADMIN (dados do .env) caso ainda não exista nenhum. */
@Component
public class AdminInicialRunner implements ApplicationRunner {

    private static final Logger log = LoggerFactory.getLogger(AdminInicialRunner.class);

    private final AdminInicialProperties props;
    private final UsuarioRepository usuarios;
    private final PasswordEncoder passwordEncoder;

    public AdminInicialRunner(AdminInicialProperties props, UsuarioRepository usuarios, PasswordEncoder passwordEncoder) {
        this.props = props;
        this.usuarios = usuarios;
        this.passwordEncoder = passwordEncoder;
    }

    @Override
    public void run(ApplicationArguments args) {
        if (usuarios.existsByPerfil(Perfil.ADMIN)) {
            return;
        }
        if (isBlank(props.email()) || isBlank(props.senha())) {
            log.warn("Nenhum ADMIN cadastrado e ADMIN_EMAIL/ADMIN_PASSWORD não definidos no .env: nada foi criado.");
            return;
        }
        if (props.senha().length() < 8) {
            throw new IllegalStateException("ADMIN_PASSWORD precisa ter pelo menos 8 caracteres");
        }
        String nome = isBlank(props.nome()) ? "Administrador" : props.nome();
        usuarios.save(new Usuario(nome, props.email().trim(), passwordEncoder.encode(props.senha()), Perfil.ADMIN));
        log.info("ADMIN inicial criado: {}", props.email().trim().toLowerCase());
    }

    private static boolean isBlank(String s) {
        return s == null || s.isBlank();
    }
}
