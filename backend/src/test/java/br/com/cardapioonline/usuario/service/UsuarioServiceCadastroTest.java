package br.com.cardapioonline.usuario.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;
import static org.mockito.ArgumentMatchers.any;
import static org.mockito.Mockito.mock;
import static org.mockito.Mockito.never;
import static org.mockito.Mockito.verify;
import static org.mockito.Mockito.when;

import br.com.cardapioonline.auth.dto.request.CadastroRequest;
import br.com.cardapioonline.common.ConflitoException;
import br.com.cardapioonline.usuario.dto.response.UsuarioResponse;
import br.com.cardapioonline.usuario.entity.Usuario;
import br.com.cardapioonline.usuario.enums.Perfil;
import br.com.cardapioonline.usuario.repository.UsuarioRepository;
import java.util.Arrays;
import org.junit.jupiter.api.Test;
import org.springframework.security.crypto.bcrypt.BCryptPasswordEncoder;
import org.springframework.security.crypto.password.PasswordEncoder;

/** Garante que o cadastro público nunca cria ADMIN. */
class UsuarioServiceCadastroTest {

    private final UsuarioRepository usuarios = mock(UsuarioRepository.class);
    private final PasswordEncoder encoder = new BCryptPasswordEncoder();
    private final UsuarioService service = new UsuarioService(usuarios, encoder);

    @Test
    void cadastroPublicoCriaSempreGestorSemRestaurantes() {
        when(usuarios.existsByEmailIgnoreCase("maria@teste.com")).thenReturn(false);
        when(usuarios.save(any(Usuario.class))).thenAnswer(inv -> inv.getArgument(0));

        UsuarioResponse resposta = service.cadastrarGestor("  Maria  ", "  Maria@Teste.COM ", "senha-forte-123");

        assertThat(resposta.perfil()).isEqualTo(Perfil.GESTOR);
        assertThat(resposta.email()).isEqualTo("maria@teste.com");
        assertThat(resposta.nome()).isEqualTo("Maria");
        assertThat(resposta.restaurantes()).isEmpty();
    }

    @Test
    void senhaEhGuardadaComHashBcrypt() {
        when(usuarios.save(any(Usuario.class))).thenAnswer(inv -> inv.getArgument(0));
        org.mockito.ArgumentCaptor<Usuario> captor = org.mockito.ArgumentCaptor.forClass(Usuario.class);

        service.cadastrarGestor("Maria", "maria@teste.com", "senha-forte-123");

        verify(usuarios).save(captor.capture());
        assertThat(captor.getValue().getSenhaHash()).isNotEqualTo("senha-forte-123");
        assertThat(encoder.matches("senha-forte-123", captor.getValue().getSenhaHash())).isTrue();
    }

    @Test
    void emailJaCadastradoEhRecusado() {
        when(usuarios.existsByEmailIgnoreCase("admin@cardapio.local")).thenReturn(true);

        assertThatThrownBy(() -> service.cadastrarGestor("Fulano", "Admin@Cardapio.local", "senha-forte-123"))
                .isInstanceOf(ConflitoException.class);
        verify(usuarios, never()).save(any());
    }

    @Test
    void requisicaoDeCadastroNaoTemCampoDePerfil() {
        // Se alguém adicionar "perfil" ao DTO público, este teste quebra e força a revisão.
        assertThat(Arrays.stream(CadastroRequest.class.getRecordComponents()).map(c -> c.getName()))
                .containsExactly("nome", "email", "senha");
    }
}
