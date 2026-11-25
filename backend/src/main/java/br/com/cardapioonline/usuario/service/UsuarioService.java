package br.com.cardapioonline.usuario.service;

import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import br.com.cardapioonline.usuario.entity.Usuario;
import br.com.cardapioonline.usuario.enums.Perfil;
import br.com.cardapioonline.usuario.mapper.UsuarioMapper;
import br.com.cardapioonline.usuario.repository.UsuarioRepository;
import java.util.Optional;
import java.util.UUID;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

/** API pública do módulo usuario para autenticação (usada pelo módulo auth). */
@Service
public class UsuarioService {

    private final UsuarioRepository usuarios;
    private final PasswordEncoder passwordEncoder;
    // hash fictício para gastar o mesmo tempo de BCrypt quando o e-mail não existe
    private final String hashFalso;

    public UsuarioService(UsuarioRepository usuarios, PasswordEncoder passwordEncoder) {
        this.usuarios = usuarios;
        this.passwordEncoder = passwordEncoder;
        this.hashFalso = passwordEncoder.encode("senha-fantasma");
    }

    /** Vazio se e-mail inexistente, senha errada ou usuário inativo (sem distinguir o motivo). */
    @Transactional(readOnly = true)
    public Optional<UsuarioResponse> autenticar(String email, String senha) {
        Usuario usuario = usuarios.findByEmailIgnoreCase(email.trim()).orElse(null);

        String hash = usuario != null ? usuario.getSenhaHash() : hashFalso;
        boolean senhaOk = passwordEncoder.matches(senha, hash);
        if (usuario == null || !senhaOk || !usuario.isAtivo()) {
            return Optional.empty();
        }
        return Optional.of(UsuarioMapper.paraResponse(usuario));
    }

    /**
     * Cadastro público: cria SEMPRE um usuário de perfil GESTOR, sem restaurantes vinculados
     * (o vínculo é feito depois). Não existe caminho público para criar ADMIN.
     */
    @Transactional
    public UsuarioResponse cadastrarGestor(String nome, String email, String senha) {
        String emailNormalizado = email.trim().toLowerCase();
        if (usuarios.existsByEmailIgnoreCase(emailNormalizado)) {
            throw new ConflitoException("email", "Já existe um usuário com o e-mail '" + emailNormalizado + "'");
        }
        Usuario gestor = new Usuario(nome.trim(), emailNormalizado, passwordEncoder.encode(senha), Perfil.GESTOR);
        return UsuarioMapper.paraResponse(usuarios.save(gestor));
    }

    @Transactional(readOnly = true)
    public Optional<UsuarioResponse> buscarAtivo(UUID id) {
        return usuarios.findByIdAndAtivoTrue(id).map(UsuarioMapper::paraResponse);
    }
}
