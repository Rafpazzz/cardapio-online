# Cardápio Online: Backend

API REST (monolito modular) do cardápio online. O restaurante cadastra seus produtos com fotos 2D e modelos 3D,
e o cliente final consulta o cardápio pelo celular.

> Este README trata **somente do backend**. O front-end (React) terá documentação própria.

- [1. Stack](#1-stack)
- [2. Como rodar](#2-como-rodar)
- [3. Organização do projeto](#3-organização-do-projeto)
- [4. Segurança](#4-segurança)
- [5. Endpoints](#5-endpoints)
- [6. Modelagem do banco de dados](#6-modelagem-do-banco-de-dados)
- [7. Diagramas UML](#7-diagramas-uml)
- [8. Testes](#8-testes)
- [9. Próximos passos](#9-próximos-passos)

---

## 1. Stack

| Camada | Tecnologia |
|---|---|
| Linguagem | Java 21 |
| Framework | Spring Boot 4.1.3 (Spring MVC, Spring Data JPA / Hibernate 7) |
| Banco de dados | PostgreSQL 18 (local) |
| Migrations | Flyway (`src/main/resources/db/migration`) |
| Segurança | Spring Security + JWT stateless (HS256, Nimbus), senhas com BCrypt |
| Validação | Bean Validation (Jakarta) |
| Documentação da API | springdoc-openapi 3.2.1 (Swagger UI, configuração padrão) |
| Build | Maven (via Maven Wrapper, não precisa instalar o Maven) |
| Testes | JUnit 5, AssertJ, ArchUnit |

Estilo da aplicação: **monolito modular**. Um único deploy, com módulos de negócio isolados por regras
verificadas em teste (ver [seção 3](#3-organização-do-projeto)).

---

## 2. Como rodar

### Pré-requisitos
- JDK 21
- PostgreSQL rodando em `localhost:5432` com o banco `cardapio_online` criado:
  ```sql
  CREATE DATABASE cardapio_online;
  ```

### Configuração (`backend/.env`)
Copie o modelo e ajuste os valores:

```powershell
cd backend
Copy-Item .env.example .env
```

| Variável | Para que serve |
|---|---|
| `DB_URL`, `DB_USER`, `DB_PASSWORD` | Conexão com o PostgreSQL |
| `JWT_SECRET` | Segredo de assinatura dos tokens (mínimo 32 caracteres) |
| `JWT_EXPIRATION_MINUTES` | Validade do token (padrão 120) |
| `UPLOAD_DIR` | Pasta dos arquivos enviados pelos gestores (padrão `./uploads`; no Docker, o volume `uploads`) |
| `CORS_ORIGINS` | Origens do front permitidas (padrão `http://localhost:5173`) |
| `ADMIN_NOME`, `ADMIN_EMAIL`, `ADMIN_PASSWORD` | ADMIN criado na 1ª subida, se não existir nenhum |

O `.env` **não** é versionado (está no `.gitignore`). Sempre rode a API a partir da pasta `backend/`.

### Comandos
```powershell
.\mvnw spring-boot:run     # sobe a API em http://localhost:8080
.\mvnw clean package       # compila e roda os testes
```

Na primeira subida o Flyway cria as tabelas e o ADMIN inicial é criado com os dados do `.env`.

### Documentação interativa (Swagger)
- Swagger UI: <http://localhost:8080/swagger-ui.html>
- OpenAPI (JSON): <http://localhost:8080/v3/api-docs>

As rotas protegidas exigem o header `Authorization: Bearer <token>` (token obtido em `POST /api/auth/login`).

---

## 3. Organização do projeto

Pacote base: `br.com.cardapioonline`.

```
src/main/java/br/com/cardapioonline/
├── CardapioOnlineApplication.java
│
├── restaurante/                  módulo: restaurantes (clientes da plataforma)
│   ├── controller/               endpoints REST (admin e gestor)
│   ├── service/                  regras de negócio  <- API pública do módulo
│   ├── repository/               acesso a dados (Spring Data)
│   ├── entity/                   entidades JPA
│   ├── mapper/                   entidade <-> DTO
│   └── dto/
│       ├── request/              dados de entrada
│       └── response/             dados de saída  <- públicos
│
├── usuario/                      módulo: usuários, gestores e vínculo com restaurantes
│   ├── controller/  service/  repository/  entity/  mapper/
│   ├── config/                   ADMIN inicial (propriedades + runner)
│   ├── dto/{request,response}/
│   └── enums/                    Perfil (ADMIN, GESTOR)
│
├── auth/                         módulo: login e emissão do JWT
│   ├── controller/  service/
│   ├── config/                   JwtConfig, JwtProperties
│   └── dto/{request,response}/
│
├── cardapio/                     módulo: cardápios, categorias, produtos e mídias 2D/3D
│   ├── controller/  service/  repository/  entity/  mapper/
│   ├── config/                   ArmazenamentoProperties (pasta dos uploads)
│   ├── dto/{request,response}/
│   └── enums/                    TipoMidia (IMAGEM, MODELO_GLB, MODELO_USDZ)
│
├── publico/                      módulo: cardápio para o cliente final (sem login, só leitura)
│   ├── controller/  service/     orquestra restaurante + cardapio; não tem entidades próprias
│   └── dto/response/
│
├── common/                       kernel compartilhado: exceções, ApiExceptionHandler (RFC 7807),
│                                 interface AcessoRestaurante
└── infra/                        configuração global: SecurityConfig, CorsProperties
```

### Regras entre módulos (verificadas por `ArquiteturaModularTest`)

1. **Dependência em um sentido só:** `auth → usuario → restaurante` e `publico → restaurante, cardapio`.
   O `cardapio` depende apenas do `common`. Dependência circular quebra o build.
2. **O que é público:** de fora de um módulo só podem ser usados `service`, `dto` e `enums`.
   Entidades, repositórios, controllers e mappers são internos.
3. **Ligação por id:** os módulos não compartilham entidades. `Usuario` guarda os ids dos restaurantes e
   `Categoria`/`Produto` guardam o `restauranteId`.
4. **Inversão de dependência:** `restaurante` e `cardapio` precisam saber "quem pode mexer em qual restaurante"
   mas não podem depender de `usuario`. Eles usam a interface `common.AcessoRestaurante`, implementada por
   `usuario.service.AcessoRestauranteService`.
5. **Camadas dentro do módulo:** controller não acessa repository/entity; dto não conhece entity;
   repository e entity não conhecem as camadas acima.

---

## 4. Segurança

- **Stateless:** sem sessão e sem CSRF. O token vai no header `Authorization: Bearer ...`.
- **Perfis:** `ADMIN` (dono da plataforma) e `GESTOR` (gestor de restaurante). O cliente final não tem login.
- **Token JWT (HS256):** `sub` = id do usuário, `roles` = `["ADMIN"]` ou `["GESTOR"]`, `email`,
  `restaurantes` = ids vinculados, mais `iss` e `exp`.
- **Isolamento entre restaurantes:** o gestor só acessa restaurantes vinculados a ele. O vínculo (e se o
  usuário está ativo) é conferido **no banco a cada requisição**, então desativar um gestor ou trocar seus
  vínculos vale imediatamente, sem esperar o token expirar. Acesso indevido retorna 403.
- **Login:** a resposta é a mesma para e-mail inexistente, senha errada ou usuário inativo (401).
- **Cadastro público só de GESTOR:** `POST /api/auth/cadastro` não aceita perfil. O serviço cria sempre `GESTOR`,
  sem restaurantes vinculados, e qualquer campo `perfil` enviado é ignorado. O ADMIN só nasce do ADMIN inicial do
  `.env`, e os endpoints de admin só criam GESTOR. Observação: o 409 de e-mail repetido revela que o e-mail existe
  (aceito no MVP) e ainda não há limite de tentativas.

| Rota | Quem acessa |
|---|---|
| `POST /api/auth/login`, `POST /api/auth/cadastro`, `GET /api/publico/**`, `/swagger-ui/**`, `/v3/api-docs/**` | Público |
| `GET /api/auth/me` | Qualquer usuário autenticado |
| `/api/admin/**` | `ADMIN` |
| `/api/gestor/**` | `GESTOR` |

Erros seguem o formato **ProblemDetail (RFC 7807)**: 400 validação/regra, 401 não autenticado,
403 sem permissão, 404 não encontrado, 409 conflito (duplicidade ou registro em uso).

**Os erros de campo vêm da API.** Quando o erro pertence a um campo do formulário (validação 400 ou conflito 409), a
resposta traz `"erros": {"campo": "mensagem"}`, por exemplo `{"erros": {"ativo": "O cardápio ... já está ativo..."}}`.
O front não cria mensagens nem regras: só exibe o que a API mandou, no campo indicado.

---

## 5. Endpoints

### Autenticação
| Método | Rota | Descrição |
|---|---|---|
| POST | `/api/auth/login` | Login; devolve token e dados do usuário |
| POST | `/api/auth/cadastro` | Cadastro público de **GESTOR** (nome, e-mail, senha); devolve token como o login. Nunca cria ADMIN |
| GET | `/api/auth/me` | Usuário logado |

### Área ADMIN (`/api/admin`)
| Método | Rota | Descrição |
|---|---|---|
| GET, POST | `/restaurantes` | Lista / cria restaurante |
| GET, PUT, DELETE | `/restaurantes/{id}` | Detalha / atualiza / **desativa** |
| GET, POST | `/gestores` | Lista / cria gestor (com vínculos a restaurantes) |
| GET, PUT, DELETE | `/gestores/{id}` | Detalha / atualiza (senha e vínculos opcionais) / **desativa** |

### Área pública do cliente (`/api/publico`, sem login)

O QR code aponta para o front com o **código do restaurante (UUID)**, ex.: `https://seusite/r/{uuid}`; o front
chama a API com esse código. **Não existe listagem de restaurantes**: só é possível abrir um cardápio conhecendo o
UUID. Código malformado, inexistente ou de restaurante inativo respondem o mesmo `404`.

| Método | Rota | Descrição |
|---|---|---|
| GET | `/api/publico/{codigo}/cardapio` | Restaurante + **cardápio ativo** (categorias, produtos e mídias 2D/3D). 404 se o restaurante não tiver cardápio ativo |
| GET | `/api/publico/{codigo}/produtos/{produtoId}` | Detalhe de um produto (para a tela com 2D/3D) |

Regras: o cliente vê só o **cardápio ativo** do restaurante (há no máximo um por vez); só aparece produto ativo em categoria ativa; categoria sem produto visível some; produto em falta aparece
com `disponivel: false`; mídia principal vem primeiro. A resposta não traz `ativo`, `slug` nem ids internos do
restaurante. As respostas levam `Cache-Control: public, max-age=60`.

### Área GESTOR (`/api/gestor/restaurantes`)
| Método | Rota | Descrição |
|---|---|---|
| GET | `/` | Restaurantes do gestor logado |
| POST | `/` | O gestor **cria o próprio restaurante** (já fica vinculado; o slug é gerado a partir do nome e é único) |
| GET, PUT | `/{restauranteId}` | Vê / edita dados do restaurante (sem slug e sem ativo) |
| GET, POST | `/{restauranteId}/cardapios` | Lista (ativo primeiro, com totais) / cria cardápio |
| GET, PUT, DELETE | `/{restauranteId}/cardapios/{id}` | Detalha / atualiza / exclui (409 se estiver ativo ou tiver categorias) |
| GET | `/{restauranteId}/cardapios/{id}/produtos` | Produtos de todas as categorias do cardápio (para a tela de edição do cardápio) |
| PATCH | `/{restauranteId}/cardapios/{id}/ativo` | Ativa ou desativa (**409** ao ativar se o restaurante já tem outro ativo) |
| GET, POST | `/{restauranteId}/cardapios/{cardapioId}/categorias` | Lista / cria categoria do cardápio |
| GET, PUT, DELETE | `/{restauranteId}/cardapios/{cardapioId}/categorias/{id}` | Detalha / atualiza / remove (409 se tiver produtos) |
| GET, POST | `/{restauranteId}/produtos` | Lista (filtro `?categoriaId=`) / cria produto (a categoria é de um cardápio do restaurante) |
| GET, PUT, DELETE | `/{restauranteId}/produtos/{id}` | Detalha / atualiza / remove |
| PATCH | `/{restauranteId}/produtos/{id}/disponibilidade` | Marca em falta / disponível |
| POST | `/{restauranteId}/produtos/{id}/midias` | Adiciona mídia (2D ou 3D) por URL |
| POST | `/{restauranteId}/produtos/{id}/midias/arquivo` | Envia foto ou modelo 3D do dispositivo (`multipart/form-data`: `tipo`, `arquivo`, `principal`). Foto até 10 MB (JPG/PNG/WEBP), modelo até 25 MB (`.glb`/`.usdz`); o formato é conferido pelo conteúdo do arquivo |
| DELETE | `/{restauranteId}/produtos/{id}/midias/{midiaId}` | Remove mídia (e apaga o arquivo, se foi enviado) |

Os arquivos enviados ficam na pasta `UPLOAD_DIR` com nome gerado (UUID) e são entregues, sem login, por
`GET /api/publico/arquivos/{nome}` (a URL da mídia aponta para essa rota).

**Regra dos cardápios:** um restaurante pode ter vários cardápios (ex.: Almoço, Jantar), mas **só um ativo por vez**.
Ativar (ao criar, editar ou pelo `PATCH .../ativo`) enquanto outro está ativo é recusado com 409, com o erro no campo
`ativo` e o nome do cardápio ativo na mensagem; é preciso desativar o atual antes. A regra é garantida em dois
lugares: no serviço (mensagem clara) e no banco (índice único parcial, que cobre requisições simultâneas). O nome do
cardápio é único por restaurante e o da categoria é único dentro do cardápio.

**Regra das mídias:** a primeira mídia de cada tipo vira a principal; marcar outra como principal desmarca a
anterior; ao remover a principal, outra do mesmo tipo é promovida.

---

## 6. Modelagem do banco de dados

Scripts: [`V1__schema_inicial.sql`](src/main/resources/db/migration/V1__schema_inicial.sql) (base) e
[`V2__cardapio.sql`](src/main/resources/db/migration/V2__cardapio.sql) (cardápios; move categorias já existentes para um
"Cardápio principal" ativo). Alterações futuras entram
como novas migrations (`V2__...`, `V3__...`); nunca edite uma migration já aplicada.

**Todos os ids são UUID** (v4 aleatório, `gen_random_uuid()`), então os endereços não podem ser chutados em
sequência. O UUID do restaurante é o código usado no QR code. O `slug` continua existindo só para identificação
no painel.

| Tabela | Descrição |
|---|---|
| `usuario` | Quem faz login (`perfil` ADMIN ou GESTOR). E-mail único sem diferenciar maiúsculas. Senha em BCrypt. |
| `restaurante` | O cliente da plataforma. `slug` único (URL pública), `cor_primaria` no formato `#RRGGBB`. |
| `restaurante_usuario` | Vínculo N:N entre gestor e restaurante (PK composta). |
| `cardapio` | Cardápio de um restaurante (ex.: Almoço). Nome único por restaurante; **no máximo um `ativo` por restaurante** (índice único parcial). |
| `categoria` | Agrupa os produtos dentro de um cardápio. Nome único por cardápio. |
| `produto` | Item do cardápio. `ativo` = existe no cardápio; `disponivel` = está em falta hoje. |
| `produto_midia` | Foto 2D e modelos 3D (`IMAGEM`, `MODELO_GLB`, `MODELO_USDZ`). No máximo uma principal por produto e tipo (índice único parcial). |

Pontos de integridade:
- **FK composta** `categoria (cardapio_id, restaurante_id) → cardapio (id, restaurante_id)`: categoria e cardápio são do
  mesmo restaurante.
- **FK composta** `produto (categoria_id, restaurante_id) → categoria (id, restaurante_id)`: o banco garante que
  produto e categoria são do mesmo restaurante.
- `CHECK` de formato em `slug`, `cor_primaria`, `perfil`, `tipo` e `preco >= 0`.
- Triggers mantêm `atualizado_em`.

### DER

```mermaid
erDiagram
    USUARIO ||--o{ RESTAURANTE_USUARIO : "vinculado a"
    RESTAURANTE ||--o{ RESTAURANTE_USUARIO : "tem gestores"
    RESTAURANTE ||--o{ CARDAPIO : "possui"
    RESTAURANTE ||--o{ PRODUTO : "possui"
    CARDAPIO ||--o{ CATEGORIA : "organiza"
    CATEGORIA ||--o{ PRODUTO : "agrupa"
    PRODUTO ||--o{ PRODUTO_MIDIA : "tem"

    USUARIO {
        uuid id PK
        varchar nome
        varchar email UK
        varchar senha_hash
        varchar perfil "ADMIN | GESTOR"
        boolean ativo
        timestamptz criado_em
        timestamptz atualizado_em
    }
    RESTAURANTE {
        uuid id PK
        varchar nome
        varchar slug UK
        varchar descricao
        varchar telefone
        varchar logo_url
        char cor_primaria "#RRGGBB"
        boolean ativo
        timestamptz criado_em
        timestamptz atualizado_em
    }
    RESTAURANTE_USUARIO {
        uuid restaurante_id PK, FK
        uuid usuario_id PK, FK
        timestamptz criado_em
    }
    CARDAPIO {
        uuid id PK
        uuid restaurante_id FK
        varchar nome "UK com restaurante_id"
        varchar descricao
        boolean ativo "1 ativo por restaurante"
        timestamptz criado_em
        timestamptz atualizado_em
    }
    CATEGORIA {
        uuid id PK
        uuid restaurante_id FK
        uuid cardapio_id FK "composta com restaurante_id"
        varchar nome "UK com cardapio_id"
        varchar descricao
        int ordem
        boolean ativo
    }
    PRODUTO {
        uuid id PK
        uuid restaurante_id FK
        uuid categoria_id FK "composta com restaurante_id"
        varchar nome
        varchar descricao
        numeric preco "maior ou igual a 0"
        int ordem
        boolean ativo
        boolean disponivel
    }
    PRODUTO_MIDIA {
        uuid id PK
        uuid produto_id FK
        varchar tipo "IMAGEM | MODELO_GLB | MODELO_USDZ"
        varchar url
        bigint tamanho_bytes
        boolean principal "1 por produto e tipo"
        int ordem
    }
```

---

## 7. Diagramas UML

### 7.1 Casos de uso

Atores: **Admin** (dono da plataforma), **Gestor** (do restaurante) e **Cliente** (consumidor final).
O Cliente usa os endpoints públicos (`/api/publico/{codigo}/...`), sem login.

```mermaid
flowchart LR
    admin(["Admin"])
    gestor(["Gestor"])
    cliente(["Cliente final"])

    subgraph SIS["Cardápio Online"]
        direction TB
        UC1(("Fazer login"))
        UC0(("Cadastrar-se<br/>como gestor"))
        UC2(("Gerenciar restaurantes"))
        UC3(("Gerenciar gestores<br/>e vínculos"))
        UC4(("Editar dados do<br/>próprio restaurante"))
        UC5(("Gerenciar categorias"))
        UC6(("Gerenciar produtos"))
        UC7(("Marcar produto<br/>em falta"))
        UC8(("Gerenciar mídias<br/>2D e 3D"))
        UC9(("Ver cardápio<br/>2D e 3D"))
    end

    admin --- UC1
    admin --- UC2
    admin --- UC3
    gestor --- UC1
    gestor --- UC0
    gestor --- UC4
    gestor --- UC5
    gestor --- UC6
    gestor --- UC7
    gestor --- UC8
    cliente --- UC9

    UC7 -. "extend" .-> UC6
    UC8 -. "extend" .-> UC6
```

### 7.2 Diagrama de classes (domínio e serviços)

```mermaid
classDiagram
    direction LR

    class Usuario {
        UUID id
        String nome
        String email
        String senhaHash
        Perfil perfil
        boolean ativo
        Set~UUID~ restauranteIds
    }
    class Perfil {
        <<enumeration>>
        ADMIN
        GESTOR
    }
    class Restaurante {
        UUID id
        String nome
        String slug
        String descricao
        String telefone
        String logoUrl
        String corPrimaria
        boolean ativo
    }
    class Cardapio {
        UUID id
        UUID restauranteId
        String nome
        String descricao
        boolean ativo
    }
    class Categoria {
        UUID id
        UUID restauranteId
        String nome
        String descricao
        int ordem
        boolean ativo
    }
    class Produto {
        UUID id
        UUID restauranteId
        String nome
        String descricao
        BigDecimal preco
        int ordem
        boolean ativo
        boolean disponivel
    }
    class ProdutoMidia {
        UUID id
        TipoMidia tipo
        String url
        Long tamanhoBytes
        boolean principal
        int ordem
    }
    class TipoMidia {
        <<enumeration>>
        IMAGEM
        MODELO_GLB
        MODELO_USDZ
    }

    Usuario --> Perfil
    Usuario ..> Restaurante : vínculo por id
    Cardapio ..> Restaurante : por id
    Categoria "n" --> "1" Cardapio
    Categoria ..> Restaurante : por id
    Produto ..> Restaurante : por id
    Produto "n" --> "1" Categoria
    Produto "1" *-- "0..*" ProdutoMidia
    ProdutoMidia --> TipoMidia

    class AuthService
    class JwtService
    class UsuarioService
    class GestorService
    class AcessoRestauranteService
    class RestauranteService
    class CategoriaService
    class CardapioService
    class ProdutoService
    class PublicoService
    class CardapioPublicoService
    class AcessoRestaurante {
        <<interface>>
    }

    PublicoService --> RestauranteService
    PublicoService --> CardapioPublicoService

    AuthService --> UsuarioService
    AuthService --> JwtService
    GestorService --> RestauranteService
    AcessoRestauranteService ..|> AcessoRestaurante
    CategoriaService ..> Categoria
    CardapioService ..> Cardapio
    ProdutoService ..> Produto
    RestauranteService ..> Restaurante
    UsuarioService ..> Usuario
```

Os controllers de `restaurante` e `cardapio` dependem apenas da interface `AcessoRestaurante`
(definida em `common`), não do módulo `usuario`.

### 7.3 Diagramas de transição de estados

**Cardápio** (só um ativo por restaurante)
```mermaid
stateDiagram-v2
    [*] --> Inativo : criar (padrão)
    [*] --> Ativo : criar com ativo = true
    Inativo --> Ativo : ativar (recusado se outro estiver ativo)
    Ativo --> Inativo : desativar
    Inativo --> [*] : excluir (sem categorias)
```

**Produto**
```mermaid
stateDiagram-v2
    [*] --> Disponivel : criar
    Disponivel --> EmFalta : PATCH disponibilidade = false
    EmFalta --> Disponivel : PATCH disponibilidade = true
    Disponivel --> Oculto : ativo = false
    EmFalta --> Oculto : ativo = false
    Oculto --> Disponivel : ativo = true
    Disponivel --> [*] : remover
    EmFalta --> [*] : remover
    Oculto --> [*] : remover
```

**Restaurante e Gestor (mesmo ciclo)**
```mermaid
stateDiagram-v2
    [*] --> Ativo : criar
    Ativo --> Inativo : DELETE (desativar)
    Inativo --> Ativo : PUT com ativo = true
    note right of Inativo
        Gestor inativo: login recusado
        e perde acesso aos restaurantes
        Restaurante inativo: sai do
        cardápio público
    end note
```

**Mídia principal de um produto (por tipo)**
```mermaid
stateDiagram-v2
    [*] --> Principal : 1ª mídia do tipo
    [*] --> Secundaria : demais mídias
    Secundaria --> Principal : marcada como principal
    Principal --> Secundaria : outra do tipo marcada como principal
    Principal --> [*] : remover (outra do tipo é promovida)
    Secundaria --> [*] : remover
```

**Token JWT**
```mermaid
stateDiagram-v2
    [*] --> Valido : login ok (POST /api/auth/login)
    Valido --> Expirado : passou JWT_EXPIRATION_MINUTES
    Expirado --> [*] : novo login
    Valido --> Valido : requisição (acesso reconferido no banco)
```

---

## 8. Testes

```powershell
.\mvnw clean package
```

| Teste | O que garante |
|---|---|
| `cardapio/service/ProdutoServiceCardapioTest` | Listar os produtos de um cardápio: 404 se o cardápio não for do restaurante, lista vazia se não houver produtos |
| `cardapio/service/CardapioServiceTest` | Só um cardápio ativo por restaurante (criar, editar e `PATCH`), erro no campo certo (`ativo`, `nome`), exclusão recusada se ativo ou com categorias |
| `restaurante/service/RestauranteServiceGestorTest` | O gestor cria o próprio restaurante: slug gerado sem acentos, único (sufixo numérico) e vínculo automático |
| `usuario/service/UsuarioServiceCadastroTest` | O cadastro público cria sempre GESTOR sem restaurantes, guarda a senha com BCrypt, recusa e-mail repetido, e o DTO não tem campo de perfil |
| `auth/service/JwtServiceTest` | Token gerado é válido e traz os claims; token com outro segredo ou outro emissor é rejeitado |
| `ArquiteturaModularTest` (ArchUnit) | Sem dependência circular, direção das dependências, módulos encapsulados e regras de camadas |

O fluxo completo da API (login, CRUDs, isolamento entre restaurantes, mídias) foi validado manualmente com curl
contra o PostgreSQL local. Ainda não há testes de integração automatizados.

---

## 9. Próximos passos

- Pedidos: o cliente abre o produto, escolhe e envia o pedido com observações (ex.: "sem cebola").
- Armazenamento dos uploads em um serviço de arquivos (S3 ou similar) em vez do disco do servidor.
- Troca de senha pelo próprio usuário e recuperação de senha.
- Testes de integração automatizados (Testcontainers).
- Limite de tentativas (login e cadastro público) e refresh token (se necessário).
