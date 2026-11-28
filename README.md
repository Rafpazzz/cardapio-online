# Cardápio Online

Plataforma de cardápio digital para restaurantes. O cliente final escaneia um **QR code**, abre o cardápio no
celular e vê cada produto em **2D (foto) e 3D/AR**. Cada restaurante gerencia o próprio cardápio em um painel, e a
plataforma é administrada por um painel de admin.

> Projeto em fase de **MVP**. O backend está pronto; o front-end já tem login, cadastro, painel do admin e painel do gestor (restaurantes e cardápios).

## Checklist da entrega de Empreendedorismo e Inovação

**Equipe** — João, Rafael, Luan e Felipe. **Prazo** — 04/12/2026, pela atividade da disciplina.

### Já concluído

- [x] Revisar o [Canvas](docs/business_model_canvas_cardapio_digital_web.md) e reunir a [análise da proposta de valor](<docs/DOCUMENTO 02 — ANÁLISE DA PROPOSTA DE VALOR.pdf>).
- [x] Implementar o MVP, realizar cinco entrevistas e cinco testes com estabelecimentos e documentar o piloto no [relatório do MVP](docs/MVP.md).
- [x] Atualizar o pitch deck com o produto atual, os resultados do piloto e as contribuições da equipe. [PDF](<docs/Cardápio Online - Pitch Deck.pdf>) · [PowerPoint editável](<docs/Cardápio Online - Pitch Deck.pptx>)

### Pendências

- [ ] **Fechar os quatro dossiês individuais** — um de João, Rafael, Luan e Felipe. Cada dossiê deve trazer função, tarefas, evidências de autoria, análise própria do Canvas e da viabilidade, reflexão, próximo experimento e declaração sobre a participação dos colegas.
- [ ] **Gravar o pitch coletivo** — dividir as falas entre os quatro, demonstrar o MVP, disponibilizar o vídeo por link e verificar se o professor consegue abrir. Confirmar com ele o formato da defesa individual de 3 a 5 minutos por pessoa.
- [ ] **Montar o PDF coletivo** — reunir Canvas, proposta de valor, viabilidade, relatório do MVP, resultados do experimento, pitch deck e link do vídeo.
- [ ] **Montar o anexo de evidências** — incluir os registros anonimizados das entrevistas e testes, versões e materiais que documentem as contribuições, fontes e créditos.
- [ ] **Enviar a entrega em ZIP até 04/12/2026** — incluir o PDF coletivo, os quatro dossiês e o anexo de evidências. Enviar pela atividade da disciplina.

**Resultado comercial do piloto** — houve duas respostas positivas com condições ao preço de R$ 29,90/mês. A meta interna de três aceites segue em aberto, com o resultado documentado no relatório e no pitch.

## Áreas do sistema

| Área | Quem usa | O que faz | Status |
|---|---|---|---|
| **Admin** | Dono da plataforma | Cadastra restaurantes e gestores, define os vínculos | API pronta |
| **Gestor** | Cliente do dono (restaurante) | Cria seus restaurantes e os cardápios de cada um (só um ativo por vez); depois, categorias, produtos, fotos e modelos 3D | API pronta; painel com restaurantes e cardápios |
| **Cliente final** | Quem lê o QR code | Vê o cardápio e abre o produto em 2D/3D (sem login) | API pronta |
| Pedidos | Cliente final e gestor | Pedido com observações (ex.: "sem cebola") | Planejado |

## Stack

| Parte | Tecnologia | Status |
|---|---|---|
| Backend | Java 21, Spring Boot 4.1, API REST, monolito modular | Pronto |
| Banco de dados | PostgreSQL 18 + Flyway (migrations) | Pronto |
| Autenticação | JWT stateless (Spring Security), perfis ADMIN e GESTOR | Pronto |
| Documentação da API | Swagger UI (springdoc-openapi) | Pronto |
| Front-end | React 19 + TypeScript + Vite | Em andamento: login, painel do admin e painel do gestor |
| Visualização 2D/3D | `<model-viewer>` (Google): rotação, zoom e AR no celular, a partir de arquivos `.glb`/`.usdz` | Planejado |

Os detalhes de cada parte (versões, módulos, segurança, telas) estão no README dela.

## Onde está cada documentação

| Documento | Conteúdo |
|---|---|
| [backend/README.md](backend/README.md) | Backend: stack, como rodar, organização em módulos, segurança, endpoints, modelagem do banco (DER) e diagramas UML (casos de uso, classes, estados) |
| [docs/estrutura-modulos.md](docs/estrutura-modulos.md) | Decisões da estrutura de pacotes do backend (já aplicadas) |
| `.env.example` (raiz) | Variáveis do Docker Compose (senhas do banco, JWT, ADMIN inicial) |
| `backend/.env.example` | Variáveis do backend quando roda **fora** do Docker |
| Swagger UI | Documentação interativa da API, com o backend rodando: <http://localhost:8080/swagger-ui.html> |
| [frontend/README.md](frontend/README.md) | Front-end: stack, como rodar, telas e sessão |
| [imagens-teste/LEIA-ME.md](imagens-teste/LEIA-ME.md) | Fotos e modelos 3D de demonstração, créditos e como aplicá-los no banco |

## Estrutura do repositório

```
cardapio-online/
├── backend/     API REST em Java (Spring Boot)
├── frontend/    Front-end (React + TypeScript + Vite)
├── docs/        Documentação geral do projeto
├── imagens-teste/   Fotos e modelos 3D de demonstração (separados do código; veja o LEIA-ME dela)
├── docker-compose.yml   Sobe banco + backend + front-end
├── .env.example         Modelo do .env usado pelo Docker Compose
└── README.md    Este arquivo
```

## Como rodar tudo com Docker (recomendado para testar)

Pré-requisito: Docker Desktop. O `docker-compose.yml` sobe **PostgreSQL + backend + front-end** de uma vez.

```powershell
Copy-Item .env.example .env          # uma vez: defina as senhas e o segredo do JWT
docker compose up --build            # sobe tudo
docker compose up --build --watch    # idem, e atualiza sozinho quando você edita o código
```

| O quê | Endereço |
|---|---|
| Front-end | <http://localhost:5173> |
| Backend / Swagger | <http://localhost:8080/swagger-ui.html> |
| Banco (DBeaver, pgAdmin...) | `localhost:5433`, banco `cardapio_online`, usuário e senha do `.env` |

Login do admin: o `ADMIN_EMAIL` e o `ADMIN_PASSWORD` do `.env` (criado na primeira subida).

- **Editando o front-end:** com `--watch`, o que você salva em `frontend/src` e `frontend/public` é copiado para o
  container e o Vite atualiza o navegador na hora.
- **Editando o backend:** com `--watch`, mudar `backend/src` ou o `pom.xml` reconstrói a imagem e reinicia o
  backend (leva alguns segundos). Sem `--watch`, use `docker compose up -d --build backend`.
- **Parar:** `docker compose down`. Para também **apagar os dados** do banco: `docker compose down -v`.
- **Ver logs:** `docker compose logs -f backend` (ou `frontend`, `db`).

O banco do Docker é separado do seu PostgreSQL local (que continua livre na porta 5432).

**Escanear o QR code com o celular:** o QR abre o endereço em que você acessou o painel, e `localhost` não existe no celular.
Abra o painel pelo IP do computador na rede Wi-Fi (ex.: `http://192.168.0.10:5173`) ou defina `VITE_PUBLIC_BASE_URL` no `.env`
(com o celular na mesma rede).

## Como começar sem Docker (backend)

Pré-requisitos: JDK 21 e PostgreSQL com o banco `cardapio_online` criado.

```powershell
cd backend
Copy-Item .env.example .env     # ajuste as senhas e o segredo do JWT
.\mvnw spring-boot:run
```

A API sobe em <http://localhost:8080>. Mais detalhes em [backend/README.md](backend/README.md).

## Como começar sem Docker (front-end)

Pré-requisito: Node.js 20.19+ e o backend rodando.

```powershell
cd frontend
npm install
npm run dev      # http://localhost:5173
```

Mais detalhes em [frontend/README.md](frontend/README.md).

## Próximos passos

1. Armazenamento definitivo dos arquivos enviados (hoje ficam em disco no servidor/volume do Docker).
2. Módulo de pedidos, com campo de observações.
