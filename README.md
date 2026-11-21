# Cardápio Online

Plataforma de cardápio digital para restaurantes. O cliente final escaneia um **QR code**, abre o cardápio no
celular e vê cada produto em **2D (foto) e 3D/AR**. Cada restaurante gerencia o próprio cardápio em um painel, e a
plataforma é administrada por um painel de admin.

> Projeto em fase de **MVP**. O backend está pronto; o front-end ainda não foi iniciado.

## Áreas do sistema

| Área | Quem usa | O que faz | Status |
|---|---|---|---|
| **Admin** | Dono da plataforma | Cadastra restaurantes e gestores, define os vínculos | API pronta |
| **Gestor** | Cliente do dono (restaurante) | Gerencia categorias, produtos, fotos e modelos 3D | API pronta |
| **Cliente final** | Quem lê o QR code | Vê o cardápio e abre o produto em 2D/3D (sem login) | API pronta |
| Pedidos | Cliente final e gestor | Pedido com observações (ex.: "sem cebola") | Planejado |

## Stack

| Parte | Tecnologia | Status |
|---|---|---|
| Backend | Java 21, Spring Boot 4.1, API REST, monolito modular | Pronto |
| Banco de dados | PostgreSQL 18 + Flyway (migrations) | Pronto |
| Autenticação | JWT stateless (Spring Security), perfis ADMIN e GESTOR | Pronto |
| Documentação da API | Swagger UI (springdoc-openapi) | Pronto |
| Front-end | React + TypeScript, com as 3 áreas acima | Planejado |
| Visualização 2D/3D | `<model-viewer>` (Google): rotação, zoom e AR no celular, a partir de arquivos `.glb`/`.usdz` | Planejado |

Os detalhes do backend (versões, módulos, segurança) estão no README dele. A stack do front será detalhada no
README do front quando ele for criado.

## Onde está cada documentação

| Documento | Conteúdo |
|---|---|
| [backend/README.md](backend/README.md) | Backend: stack, como rodar, organização em módulos, segurança, endpoints, modelagem do banco (DER) e diagramas UML (casos de uso, classes, estados) |
| [docs/estrutura-modulos.md](docs/estrutura-modulos.md) | Decisões da estrutura de pacotes do backend (já aplicadas) |
| `backend/.env.example` | Modelo das variáveis de ambiente do backend |
| Swagger UI | Documentação interativa da API, com o backend rodando: <http://localhost:8080/swagger-ui.html> |
| `frontend/README.md` | Front-end (ainda não existe) |

## Estrutura do repositório

```
cardapio-online/
├── backend/     API REST em Java (Spring Boot)
├── docs/        Documentação geral do projeto
└── README.md    Este arquivo
```

O front-end ficará na pasta `frontend/`.

## Como começar (backend)

Pré-requisitos: JDK 21 e PostgreSQL com o banco `cardapio_online` criado.

```powershell
cd backend
Copy-Item .env.example .env     # ajuste as senhas e o segredo do JWT
.\mvnw spring-boot:run
```

A API sobe em <http://localhost:8080>. Mais detalhes em [backend/README.md](backend/README.md).

## Próximos passos

1. Front-end React: login, painel do admin, painel do gestor e cardápio do cliente (2D/3D).
2. Módulo de pedidos, com campo de observações.
3. Upload de fotos e modelos 3D, e geração do QR code pelo gestor.
