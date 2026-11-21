package br.com.cardapioonline;

import static com.tngtech.archunit.base.DescribedPredicate.not;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.resideInAPackage;
import static com.tngtech.archunit.core.domain.JavaClass.Predicates.simpleNameEndingWith;
import static com.tngtech.archunit.lang.syntax.ArchRuleDefinition.noClasses;
import static com.tngtech.archunit.library.dependencies.SlicesRuleDefinition.slices;

import com.tngtech.archunit.core.importer.ImportOption;
import com.tngtech.archunit.junit.AnalyzeClasses;
import com.tngtech.archunit.junit.ArchTest;
import com.tngtech.archunit.lang.ArchRule;

/**
 * Guarda as fronteiras do monolito modular. Módulos: restaurante, usuario, auth, cardapio
 * (mais "common" = kernel compartilhado e "config" = infraestrutura).
 *
 * Convenções de cada módulo:
 *  - o pacote base tem entidades, repositórios, serviços e controllers;
 *  - o subpacote "dto" tem os objetos de entrada/saída (contrato público);
 *  - outro módulo só pode usar as classes "*Service" e o pacote "dto" de um módulo
 *    (nunca entidades, repositórios ou controllers).
 *
 * Direção das dependências:  auth -> usuario -> restaurante;  cardapio -> (só common).
 */
@AnalyzeClasses(packages = "br.com.cardapioonline", importOptions = ImportOption.DoNotIncludeTests.class)
class ArquiteturaModularTest {

    @ArchTest
    static final ArchRule modulos_nao_tem_dependencia_circular =
            slices().matching("br.com.cardapioonline.(*)..").should().beFreeOfCycles();

    // ----- direção das dependências -----

    @ArchTest
    static final ArchRule common_e_independente = noClasses().that().resideInAPackage("..common..")
            .should().dependOnClassesThat().resideInAnyPackage("..restaurante..", "..usuario..", "..auth..",
                    "..cardapio..", "..config..");

    @ArchTest
    static final ArchRule config_nao_conhece_modulos = noClasses().that().resideInAPackage("..config..")
            .should().dependOnClassesThat().resideInAnyPackage("..restaurante..", "..usuario..", "..auth..",
                    "..cardapio..");

    @ArchTest
    static final ArchRule restaurante_so_depende_de_common = noClasses().that().resideInAPackage("..restaurante..")
            .should().dependOnClassesThat().resideInAnyPackage("..usuario..", "..auth..", "..cardapio..", "..config..");

    @ArchTest
    static final ArchRule usuario_so_depende_de_restaurante_e_common = noClasses().that().resideInAPackage("..usuario..")
            .should().dependOnClassesThat().resideInAnyPackage("..auth..", "..cardapio..", "..config..");

    @ArchTest
    static final ArchRule auth_so_depende_de_usuario_e_common = noClasses().that().resideInAPackage("..auth..")
            .should().dependOnClassesThat().resideInAnyPackage("..restaurante..", "..cardapio..", "..config..");

    @ArchTest
    static final ArchRule cardapio_so_depende_de_common = noClasses().that().resideInAPackage("..cardapio..")
            .should().dependOnClassesThat().resideInAnyPackage("..restaurante..", "..usuario..", "..auth..", "..config..");

    // ----- encapsulamento: só Service e dto são públicos para os outros módulos -----

    @ArchTest
    static final ArchRule restaurante_encapsulado = encapsulado("restaurante");

    @ArchTest
    static final ArchRule usuario_encapsulado = encapsulado("usuario");

    @ArchTest
    static final ArchRule auth_encapsulado = encapsulado("auth");

    @ArchTest
    static final ArchRule cardapio_encapsulado = encapsulado("cardapio");

    private static ArchRule encapsulado(String modulo) {
        String pacote = "..%s..".formatted(modulo);
        String pacoteDto = "..%s.dto..".formatted(modulo);
        return noClasses().that().resideOutsideOfPackage(pacote)
                .should().dependOnClassesThat(resideInAPackage(pacote)
                        .and(not(resideInAPackage(pacoteDto)))
                        .and(not(simpleNameEndingWith("Service"))))
                .because("fora do módulo '%s' só podem ser usados seus *Service e o pacote dto".formatted(modulo));
    }
}
