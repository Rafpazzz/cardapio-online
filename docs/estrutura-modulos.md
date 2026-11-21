# Estrutura proposta dos módulos (EDITE AQUI)

Pacote base: `br.com.cardapioonline`. Cada módulo passa a ter subpacotes por função.
**Status: APLICADO.** A estrutura final está documentada em `backend/README.md` (seção 3).

## 1. Exemplo completo: módulo `restaurante`

```
restaurante/
├── controller/
│   ├── RestauranteAdminController.java      (/api/admin/restaurantes)
│   └── RestauranteGestorController.java     (/api/gestor/restaurantes)
├── service/
│   └── RestauranteService.java
├── repository/
│   └── RestauranteRepository.java
├── entity/
│   └── Restaurante.java
├── mapper/
│   └── RestauranteMapper.java
└── dto/
    ├── RestauranteAdminRequest.java
    ├── RestauranteGestorRequest.java
    ├── RestauranteResponse.java
    └── RestauranteResumo.java
```

## 2. Os outros módulos na mesma lógica

```
usuario/
├── controller/   GestorAdminController
├── service/      UsuarioService, GestorService, AcessoRestauranteService
├── repository/   UsuarioRepository
├── entity/       Usuario
├── mapper/       UsuarioMapper
├── config/       AdminInicialProperties, AdminInicialRunner      <- pergunta 6
└── dto/          Perfil (enum), UsuarioResponse, GestorCreateRequest,
                  GestorUpdateRequest, GestorResponse

auth/
├── controller/   AuthController
├── service/      AuthService, JwtService
├── config/       JwtConfig, JwtProperties                         <- pergunta 6
└── dto/          LoginRequest, LoginResponse

cardapio/
├── controller/   CategoriaController, ProdutoController
├── service/      CategoriaService, ProdutoService
├── repository/   CategoriaRepository, ProdutoRepository
├── entity/       Categoria, Produto, ProdutoMidia
├── mapper/       CategoriaMapper, ProdutoMapper
└── dto/          CategoriaRequest/Response, ProdutoRequest/Response,
                  MidiaRequest, DisponibilidadeRequest, TipoMidia (enum)

common/           exceções, ApiExceptionHandler, AcessoRestaurante (interface)
config/           SecurityConfig, CorsProperties   (infraestrutura geral)
```

## 3. Regra entre módulos (hoje vs. proposta)

| | Hoje | Proposta |
|---|---|---|
| Outro módulo pode usar | classes `*Service` e pacote `dto` | pacotes `service` e `dto` do módulo |
| Outro módulo NÃO pode usar | entidades, repositórios, controllers | `entity`, `repository`, `controller`, `mapper`, `config` |

O teste ArchUnit será atualizado para essa regra. Os `Mapper` hoje são
privados ao pacote; ao irem para `mapper/` precisam ficar `public`, mas o
teste continua impedindo que outro módulo os use.

## 4. Perguntas (responda editando a linha "Minha escolha")

**1. Nome do pacote das entidades JPA**
Opções: `entity` | `model` | `domain`
- Minha sugestão: `entity`
- Minha escolha: `entity`

**2. Mapper (conversão entidade <-> DTO) em pacote próprio?**
Opções: `mapper/` | dentro de `service/` | sem mapper (o service converte)
- Minha sugestão: `mapper/`
- Minha escolha: `mapper/`

**3. Controllers de admin e gestor no mesmo pacote ou separados?**
Opções: (a) `controller/` com os dois | (b) `controller/admin/` e `controller/gestor/`
- Minha sugestão: (a) enquanto forem poucos; (b) se crescerem
- Minha escolha: pode deixar na mesma pacote.

**4. DTOs: um pacote só ou separar request/response?**
Opções: (a) `dto/` | (b) `dto/request/` e `dto/response/`
- Minha sugestão: (a)
- Minha escolha: separa, fica melhor assim.

**5. Enums (`Perfil`, `TipoMidia`)**
Opções: ficam em `dto/` (como hoje) | pacote `enums/` | junto da entidade
- Minha sugestão: `enums/` (fica público para outros módulos como o `dto`)
- Minha escolha: se um modulo necessitar de puxer um enum de outro lugar, deixe publico msm, no sentido dos pacotes poderem usar, nao com acesso total, nao sei se um protect resolve isso.

**6. Config/propriedades específicas de um módulo (JwtConfig, AdminInicialRunner...)**
Opções: subpacote `config/` dentro do módulo | tudo no `config/` global
- Minha sugestão: `config/` dentro do módulo (cada módulo continua autocontido)
- Minha escolha: pode ser config para um modulo especifico, ai para configurações globais coloca como infra o nome do pacote.

**7. Os testes seguem a mesma estrutura de pacotes do código?**
(ex.: `restaurante/service/RestauranteServiceTest`)
- Minha sugestão: sim
- Minha escolha: sim

## 5. Anotações livres
Quero que voce documente a estrutura dentro de um README.md dentro do pacote do back, onde ele vai faler exclusivamente do back, ai vai mostrar qual estrutura stack e como esta organzado o projeto. alem de mostrar tambem a modelagem do baco de dados alem do diagramas UML de caso de uso, o DER, de classes  e transição. Ai tambem vamos instalar o swagger no projeto, mas nao fique configurando muito, use a padrao dele acredito que seja o sufucinete.
