package br.com.cardapioonline.cardapio.service;

import br.com.cardapioonline.cardapio.config.ArmazenamentoProperties;
import br.com.cardapioonline.cardapio.enums.TipoMidia;
import br.com.cardapioonline.common.NaoEncontradoException;
import br.com.cardapioonline.common.RequisicaoInvalidaException;
import java.io.IOException;
import java.io.InputStream;
import java.io.UncheckedIOException;
import java.nio.file.Files;
import java.nio.file.Path;
import java.nio.file.StandardCopyOption;
import java.util.Locale;
import java.util.Map;
import java.util.UUID;
import java.util.regex.Pattern;
import org.slf4j.Logger;
import org.slf4j.LoggerFactory;
import org.springframework.core.io.PathResource;
import org.springframework.core.io.Resource;
import org.springframework.stereotype.Service;
import org.springframework.web.multipart.MultipartFile;

/**
 * Guarda e entrega os arquivos enviados pelo gestor (foto 2D e modelos 3D).
 *
 * <p>O arquivo é conferido pelo conteúdo (primeiros bytes) e não só pelo nome, recebe um nome novo (UUID) e
 * nunca usa o nome enviado pelo usuário, o que impede acesso a outras pastas (path traversal).
 */
@Service
public class ArquivoService {

    /** Prefixo público dos arquivos guardados aqui; é também o que vai na URL da mídia. */
    public static final String PREFIXO_URL = "/api/publico/arquivos/";

    private static final Logger log = LoggerFactory.getLogger(ArquivoService.class);

    private static final long LIMITE_IMAGEM = 10L * 1024 * 1024;
    private static final long LIMITE_MODELO = 25L * 1024 * 1024;

    private static final Pattern NOME_VALIDO =
            Pattern.compile("^[0-9a-f]{8}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{4}-[0-9a-f]{12}\\.(jpg|png|webp|glb|usdz)$");

    private static final Map<String, String> CONTENT_TYPE = Map.of(
            "jpg", "image/jpeg",
            "png", "image/png",
            "webp", "image/webp",
            "glb", "model/gltf-binary",
            "usdz", "model/vnd.usdz+zip");

    private final Path raiz;

    public ArquivoService(ArmazenamentoProperties propriedades) {
        this.raiz = Path.of(propriedades.diretorio()).toAbsolutePath().normalize();
    }

    /** Arquivo guardado: a URL pública e o tamanho em bytes. */
    public record ArquivoSalvo(String url, long tamanhoBytes) {
    }

    public ArquivoSalvo salvar(MultipartFile arquivo, TipoMidia tipo) {
        if (arquivo == null || arquivo.isEmpty()) {
            throw new RequisicaoInvalidaException("arquivo", "Escolha um arquivo para enviar.");
        }
        long limite = tipo == TipoMidia.IMAGEM ? LIMITE_IMAGEM : LIMITE_MODELO;
        if (arquivo.getSize() > limite) {
            throw new RequisicaoInvalidaException("arquivo",
                    "O arquivo é grande demais. O máximo para este tipo é " + (limite / (1024 * 1024)) + " MB.");
        }

        String extensao = extensaoDe(arquivo.getOriginalFilename());
        String detectada = detectar(arquivo);
        if (detectada == null || !tipoAceita(tipo, detectada) || !extensaoCompativel(detectada, extensao)) {
            throw new RequisicaoInvalidaException("arquivo", mensagemFormato(tipo));
        }

        String nome = UUID.randomUUID() + "." + detectada;
        try {
            Files.createDirectories(raiz);
            try (InputStream in = arquivo.getInputStream()) {
                Files.copy(in, raiz.resolve(nome), StandardCopyOption.REPLACE_EXISTING);
            }
        } catch (IOException e) {
            throw new UncheckedIOException("Não foi possível gravar o arquivo enviado", e);
        }
        return new ArquivoSalvo(PREFIXO_URL + nome, arquivo.getSize());
    }

    /** Arquivo guardado, para a rota pública. Nome fora do padrão (ou inexistente) é "não encontrado". */
    public Resource carregar(String nome) {
        Path caminho = caminhoDe(nome);
        if (caminho == null || !Files.isRegularFile(caminho)) {
            throw new NaoEncontradoException("Arquivo não encontrado");
        }
        return new PathResource(caminho);
    }

    public String contentTypeDe(String nome) {
        return CONTENT_TYPE.getOrDefault(nome.substring(nome.lastIndexOf('.') + 1), "application/octet-stream");
    }

    /** Apaga o arquivo se a URL for de um arquivo guardado aqui; URLs externas ou de teste são ignoradas. */
    public void excluirPelaUrl(String url) {
        if (url == null || !url.startsWith(PREFIXO_URL)) {
            return;
        }
        Path caminho = caminhoDe(url.substring(PREFIXO_URL.length()));
        if (caminho == null) {
            return;
        }
        try {
            Files.deleteIfExists(caminho);
        } catch (IOException e) {
            log.warn("Não foi possível apagar o arquivo {}: {}", caminho.getFileName(), e.getMessage());
        }
    }

    // ---------- util ----------

    private Path caminhoDe(String nome) {
        if (nome == null || !NOME_VALIDO.matcher(nome).matches()) {
            return null;
        }
        Path caminho = raiz.resolve(nome).normalize();
        return caminho.startsWith(raiz) ? caminho : null;
    }

    private static String extensaoDe(String nomeOriginal) {
        if (nomeOriginal == null || !nomeOriginal.contains(".")) {
            return "";
        }
        return nomeOriginal.substring(nomeOriginal.lastIndexOf('.') + 1).toLowerCase(Locale.ROOT);
    }

    /** Descobre o formato pelos primeiros bytes. Devolve a extensão canônica ou null se não reconhecer. */
    private static String detectar(MultipartFile arquivo) {
        byte[] b = new byte[12];
        int lidos;
        try (InputStream in = arquivo.getInputStream()) {
            lidos = in.readNBytes(b, 0, b.length);
        } catch (IOException e) {
            throw new UncheckedIOException("Não foi possível ler o arquivo enviado", e);
        }
        if (lidos >= 3 && (b[0] & 0xFF) == 0xFF && (b[1] & 0xFF) == 0xD8 && (b[2] & 0xFF) == 0xFF) {
            return "jpg";
        }
        if (lidos >= 8 && (b[0] & 0xFF) == 0x89 && b[1] == 'P' && b[2] == 'N' && b[3] == 'G') {
            return "png";
        }
        if (lidos >= 12 && b[0] == 'R' && b[1] == 'I' && b[2] == 'F' && b[3] == 'F'
                && b[8] == 'W' && b[9] == 'E' && b[10] == 'B' && b[11] == 'P') {
            return "webp";
        }
        if (lidos >= 4 && b[0] == 'g' && b[1] == 'l' && b[2] == 'T' && b[3] == 'F') {
            return "glb";
        }
        if (lidos >= 4 && b[0] == 'P' && b[1] == 'K' && b[2] == 3 && b[3] == 4) {
            return "usdz";
        }
        return null;
    }

    private static boolean tipoAceita(TipoMidia tipo, String formato) {
        return switch (tipo) {
            case IMAGEM -> formato.equals("jpg") || formato.equals("png") || formato.equals("webp");
            case MODELO_GLB -> formato.equals("glb");
            case MODELO_USDZ -> formato.equals("usdz");
        };
    }

    /** O nome enviado também precisa combinar com o conteúdo (.jpeg vale como jpg). */
    private static boolean extensaoCompativel(String formato, String extensao) {
        return formato.equals(extensao) || (formato.equals("jpg") && extensao.equals("jpeg"));
    }

    private static String mensagemFormato(TipoMidia tipo) {
        return switch (tipo) {
            case IMAGEM -> "Envie uma foto nos formatos JPG, PNG ou WEBP.";
            case MODELO_GLB -> "Envie um modelo 3D no formato .glb.";
            case MODELO_USDZ -> "Envie um modelo para iPhone no formato .usdz.";
        };
    }
}
