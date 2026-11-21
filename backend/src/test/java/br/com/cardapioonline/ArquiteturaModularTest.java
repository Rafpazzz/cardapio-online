package br.com.cardapioonline;

import static com.tngtech.archunit.base.DescribedPredicate.not;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.resideInAPackage;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.resideInAnyPackage;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;
import static com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;

/**
 * Guarda as fronteiras do monolito modular.
 *
 * Módulos: restaurante, usuario, auth, cardapio, publico.
 * Compartilhados: common (kernel: exceções, handler de erros, contratos) e infra (config global).
 *
 * Subpacotes de um módulo: controller, service, repository, entity, mapper, dto (request/response),
 * enums e config.
 *
 * Fora do módulo só podem ser usados: service, dto e enums.
 * Direção das dependências:  auth -> usuario -> restaurante;  publico -> restaurante, cardapio;
 * cardapio -> (só common).
 */
@AnalyzeClasses(packages = "br.com.cardapioonline", importOptions = ImportOption.DoNotIncludeTests.class)
class ArquiteturaModularTest {

    private static final String BASE = "br.com.cardapioonline.";

    // ----- módulos -----

    @ArchTest
    static final ArchRule modulos_nao_tem_dependencia_circular =
            slices().matching("br.com.cardapioonline.(*)..").should().beFreeOfCycles();

    @ArchTest
    static final ArchRule common_e_independente = naoDependeDe("common", "restaurante", "usuario", "auth",
            "cardapio", "publico", "infra");

    @ArchTest
    static final ArchRule infra_nao_conhece_modulos = naoDependeDe("infra", "restaurante", "usuario", "auth",
            "cardapio", "publico");

    @ArchTest
    static final ArchRule restaurante_so_depende_de_common = naoDependeDe("restaurante", "usuario", "auth",
            "cardapio", "publico", "infra");

    @ArchTest
    static final ArchRule usuario_so_depende_de_restaurante_e_common = naoDependeDe("usuario", "auth", "cardapio",
            "publico", "infra");

    @ArchTest
    static final ArchRule auth_so_depende_de_usuario_e_common = naoDependeDe("auth", "restaurante", "cardapio",
            "publico", "infra");

    @ArchTest
    static final ArchRule cardapio_so_depende_de_common = naoDependeDe("cardapio", "restaurante", "usuario", "auth",
            "publico", "infra");

    @ArchTest
    static final ArchRule publico_so_depende_de_restaurante_cardapio_e_common = naoDependeDe("publico", "usuario",
            "auth", "infra");

    // ----- encapsulamento: de fora só service, dto e enums -----

    @ArchTest
    static final ArchRule restaurante_encapsulado = encapsulado("restaurante");

    @ArchTest
    static final ArchRule usuario_encapsulado = encapsulado("usuario");

    @ArchTest
    static final ArchRule auth_encapsulado = encapsulado("auth");

    @ArchTest
    static final ArchRule cardapio_encapsulado = encapsulado("cardapio");

    @ArchTest
    static final ArchRule publico_encapsulado = encapsulado("publico");

    // ----- camadas dentro de cada módulo -----

    @ArchTest
    static final ArchRule controller_so_fala_com_service_e_dto = noClasses().that().resideInAPackage("..controller..")
            .should().dependOnClassesThat().resideInAnyPackage("..repository..", "..entity..", "..mapper..");

    @ArchTest
    static final ArchRule repository_nao_conhece_camadas_acima = noClasses().that().resideInAPackage("..repository..")
            .should().dependOnClassesThat().resideInAnyPackage("..service..", "..controller..", "..dto..");

    @ArchTest
    static final ArchRule entity_nao_conhece_outras_camadas = noClasses().that().resideInAPackage("..entity..")
            .should().dependOnClassesThat().resideInAnyPackage("..service..", "..controller..", "..repository..",
                    "..dto..", "..mapper..");

    @ArchTest
    static final ArchRule dto_nao_conhece_entity_nem_camadas = noClasses().that().resideInAPackage("..dto..")
            .should().dependOnClassesThat().resideInAnyPackage("..entity..", "..repository..", "..service..",
                    "..controller..", "..mapper..");

    // ----- helpers -----

    private static ArchRule naoDependeDe(String origem, String... destinos) {
        String[] pacotes = new String[destinos.length];
        for (int i = 0; i < destinos.length; i++) {
            pacotes[i] = BASE + destinos[i] + "..";
        }
        return noClasses().that().resideInAPackage(BASE + origem + "..")
                .should().dependOnClassesThat().resideInAnyPackage(pacotes);
    }

    private static ArchRule encapsulado(String modulo) {
        String pacote = BASE + modulo + "..";
        return noClasses().that().resideOutsideOfPackage(pacote)
                .should().dependOnClassesThat(resideInAPackage(pacote)
                        .and(not(resideInAnyPackage(BASE + modulo + ".service..", BASE + modulo + ".dto..",
                                BASE + modulo + ".enums.."))))
                .because("fora do módulo '%s' só podem ser usados service, dto e enums".formatted(modulo));
    }
}
