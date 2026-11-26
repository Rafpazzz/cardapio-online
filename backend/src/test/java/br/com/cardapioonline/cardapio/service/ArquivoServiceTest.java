package br.com.cardapioonline.cardapio.service;

import static org.assertj.core.api.Assertions.assertThat;
import static org.assertj.core.api.Assertions.assertThatThrownBy;

import br.com.cardapioonline.cardapio.config.ArmazenamentoProperties;
import br.com.cardapioonline.cardapio.enums.TipoMidia;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.common.RequisicaoInvalidaException;
import java.nio.file.Files;
import java.nio.file.Path;
import org.junit.jupiter.api.Test;
import org.junit.jupiter.api.io.TempDir;
import org.springframework.mock.web.MockMultipartFile;

/** Envio de fotos e modelos 3D: formato conferido pelo conteúdo, nome gerado pelo sistema, sem path traversal. */
class ArquivoServiceTest {

    private static final byte[] JPEG = {(byte) 0xFF, (byte) 0xD8, (byte) 0xFF, (byte) 0xE0, 0, 16, 'J', 'F', 'I', 'F'};
    private static final byte[] GLB = {'g', 'l', 'T', 'F', 2, 0, 0, 0, 12, 0, 0, 0};

    @TempDir
    Path pasta;

    private ArquivoService service() {
        return new ArquivoService(new ArmazenamentoProperties(pasta.toString()));
    }

    private static MockMultipartFile arquivo(String nome, byte[] bytes) {
        return new MockMultipartFile("arquivo", nome, "application/octet-stream", bytes);
    }

    @Test
    void guardaFotoComNomeGeradoEDevolveUrlPublica() throws Exception {
        ArquivoService service = service();

        ArquivoService.ArquivoSalvo salvo = service.salvar(arquivo("../../minha foto.JPG", JPEG), TipoMidia.IMAGEM);

        assertThat(salvo.url()).startsWith("/api/publico/arquivos/").endsWith(".jpg");
        assertThat(salvo.tamanhoBytes()).isEqualTo(JPEG.length);
        String nome = salvo.url().substring(ArquivoService.PREFIXO_URL.length());
        assertThat(Files.readAllBytes(pasta.resolve(nome))).isEqualTo(JPEG);
        assertThat(service.carregar(nome).exists()).isTrue();
        assertThat(service.contentTypeDe(nome)).isEqualTo("image/jpeg");
    }

    @Test
    void guardaModeloGlb() {
        ArquivoService.ArquivoSalvo salvo = service().salvar(arquivo("prato.glb", GLB), TipoMidia.MODELO_GLB);

        assertThat(salvo.url()).endsWith(".glb");
    }

    @Test
    void recusaArquivoCujoConteudoNaoCombinaComOTipo() {
        // um .glb enviado como foto
        assertThatThrownBy(() -> service().salvar(arquivo("prato.glb", GLB), TipoMidia.IMAGEM))
                .isInstanceOf(RequisicaoInvalidaException.class);
        // uma foto enviada como modelo 3D
        assertThatThrownBy(() -> service().salvar(arquivo("foto.jpg", JPEG), TipoMidia.MODELO_GLB))
                .isInstanceOf(RequisicaoInvalidaException.class);
    }

    @Test
    void recusaExecutavelRenomeadoParaJpg() {
        byte[] exe = {'M', 'Z', (byte) 0x90, 0, 3, 0, 0, 0, 4, 0, 0, 0};

        assertThatThrownBy(() -> service().salvar(arquivo("foto.jpg", exe), TipoMidia.IMAGEM))
                .isInstanceOf(RequisicaoInvalidaException.class);
    }

    @Test
    void recusaExtensaoDiferenteDoConteudo() {
        assertThatThrownBy(() -> service().salvar(arquivo("foto.png", JPEG), TipoMidia.IMAGEM))
                .isInstanceOf(RequisicaoInvalidaException.class);
    }

    @Test
    void recusaArquivoVazioOuAusente() {
        assertThatThrownBy(() -> service().salvar(arquivo("foto.jpg", new byte[0]), TipoMidia.IMAGEM))
                .isInstanceOf(RequisicaoInvalidaException.class);
        assertThatThrownBy(() -> service().salvar(null, TipoMidia.IMAGEM))
                .isInstanceOf(RequisicaoInvalidaException.class);
    }

    @Test
    void recusaFotoMaiorQue10Mb() {
        byte[] grande = new byte[10 * 1024 * 1024 + 1];
        System.arraycopy(JPEG, 0, grande, 0, JPEG.length);

        assertThatThrownBy(() -> service().salvar(arquivo("foto.jpg", grande), TipoMidia.IMAGEM))
                .isInstanceOf(RequisicaoInvalidaException.class);
    }

    @Test
    void naoEntregaNomesForaDoPadrao() throws Exception {
        Files.writeString(pasta.resolve("segredo.txt"), "x");
        ArquivoService service = service();

        assertThatThrownBy(() -> service.carregar("segredo.txt")).isInstanceOf(NaoEncontradoException.class);
        assertThatThrownBy(() -> service.carregar("../pom.xml")).isInstanceOf(NaoEncontradoException.class);
        assertThatThrownBy(() -> service.carregar("00000000-0000-0000-0000-000000000000.jpg"))
                .isInstanceOf(NaoEncontradoException.class);
    }

    @Test
    void excluirApagaSoArquivosGuardadosAquiEIgnoraOutrasUrls() {
        ArquivoService service = service();
        String url = service.salvar(arquivo("foto.jpg", JPEG), TipoMidia.IMAGEM).url();
        String nome = url.substring(ArquivoService.PREFIXO_URL.length());

        service.excluirPelaUrl("https://exemplo.com/foto.jpg");
        service.excluirPelaUrl("/imagens-teste/imagens/fritas.jpg");
        service.excluirPelaUrl("/api/publico/arquivos/../../etc/passwd");
        assertThat(Files.exists(pasta.resolve(nome))).isTrue();

        service.excluirPelaUrl(url);
        assertThat(Files.exists(pasta.resolve(nome))).isFalse();
    }
}
