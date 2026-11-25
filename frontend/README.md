# Cardápio Online: Front-end

Front-end do projeto. Já existem: **login/cadastro**, o **painel do admin** (React) e a tela de **sucesso** do gestor
(HTML puro). O painel do gestor e o cardápio do cliente virão depois.

## Stack

| | |
|---|---|
| Linguagem | TypeScript 5.9 |
| UI | React 19 |
| Rotas | React Router 7 |
| Build / dev server | Vite 8 |
| Estilo | CSS puro, dividido por assunto (`src/styles/`), sem biblioteca de componentes |
| Tela de sucesso | HTML + CSS + JS puros (`public/sucesso.html`) |

## Como rodar

O jeito mais simples é o Docker Compose da raiz do repositório (sobe banco, backend e front-end). Veja o
[README da raiz](../README.md).

Sem Docker (precisa de Node.js 20.19+ e do backend em `http://localhost:8080`):

```powershell
cd frontend
npm install
npm run dev        # http://localhost:5173
```

Outros comandos: `npm run build` (confere os tipos e gera `dist/`) e `npm run typecheck`.

Em desenvolvimento o Vite repassa `/api/*` para o backend (`vite.config.ts`), então não há problema de CORS. O destino
é `http://localhost:8080`, ou o valor de `VITE_PROXY_TARGET` (o Docker Compose usa `http://backend:8080`).

## Telas e rotas

| Rota | Tela | Quem acessa |
|---|---|---|
| `/` | Login e cadastro (mesma tela, os campos e a chamada do botão mudam) | Público |
| `/admin` | **Início**: boas-vindas, números rápidos e o que o admin pode fazer | ADMIN |
| `/admin/restaurantes` | Listar, cadastrar, editar, ativar/desativar e copiar o código público (UUID) | ADMIN |
| `/admin/gestores` | Listar, cadastrar, editar (senha e vínculos com restaurantes) e ativar/desativar | ADMIN |
| `/admin/perfil` | Dados da conta (somente leitura por enquanto) | ADMIN |
| `/sucesso.html` | Tela de sucesso em HTML puro (por enquanto é o destino do gestor após entrar) | Logado |

- **Login:** o ADMIN vai para `/admin`; o GESTOR vai para `/sucesso.html` (o painel do gestor ainda não existe).
  Quem já está logado não vê o formulário de novo.
- **Cadastro:** somente de gestor. A tela não envia perfil, e o backend nunca cria ADMIN por esse caminho.
- **Painel do admin:** cabeçalho com a logo e o nome da plataforma à esquerda e, à direita, a bolinha com as iniciais do
  usuário (abre o menu com "Meu perfil" e "Sair"); menu lateral com Início, Restaurantes e Gestores (em telas pequenas
  vira uma gaveta aberta pelo botão do cabeçalho).
- **Proteção das rotas:** `/admin/**` exige sessão com perfil ADMIN; sem ela, volta para o login. Se a API devolver 401
  (token expirado), a sessão é encerrada e o login é aberto.

## Arquitetura: composables e componentes

A lógica fica em **composables** (hooks `useXxx` em `src/composables/`) e a interface em **componentes** pequenos e
reutilizáveis. As páginas só juntam os dois.

```
src/
├── main.tsx, App.tsx          entrada e rotas
├── routes.ts                  caminhos do painel do admin
├── types.ts                   tipos da API (Restaurante, Gestor, Usuario...)
├── session.ts                 sessão no localStorage
│
├── api/                       chamadas HTTP (uma função por endpoint)
│   ├── http.ts                cliente único: token, erros (ApiError), 401 -> login
│   └── auth.ts, restaurantes.ts, gestores.ts
│
├── context/                   estado global
│   ├── AuthContext.tsx        sessão do usuário
│   └── ToastContext.tsx       avisos rápidos
│
├── composables/               lógica reutilizável (hooks)
│   ├── useAuth, useToast      acesso aos contextos
│   ├── useAsyncData           carrega dados (carregando / erro / recarregar)
│   ├── useRestaurantes        lista + criar/atualizar/desativar/reativar
│   ├── useGestores            lista + criar/atualizar/desativar/reativar
│   ├── useBusca               filtro de texto em listas
│   ├── useDisclosure          estado aberto/fechado
│   ├── useClickOutside        fecha menus ao clicar fora ou apertar Esc
│   └── useDocumentTitle       título da aba
│
├── components/
│   ├── ui/                    base: Button, TextField, TextAreaField, CheckboxGroup, Modal, ConfirmDialog,
│   │                          Badge, Avatar, Alert, Spinner, EmptyState, PageHeader, SearchInput, Logo, ícones
│   ├── layout/                AdminLayout, Header, UserMenu, SideMenu
│   ├── auth/                  RequireAdmin (proteção de rotas)
│   ├── restaurantes/          RestauranteForm, RestauranteTable
│   └── gestores/              GestorForm, GestorTable
│
├── pages/
│   ├── auth/AuthPage.tsx      login e cadastro
│   └── admin/                 HomePage, RestaurantesPage, GestoresPage, PerfilPage
│
├── utils/                     funções puras (iniciais, slug, tradução de erros da API)
└── styles/                    base.css (variáveis), auth.css, ui.css, admin.css
```

Para criar uma nova tela: crie a função em `api/`, o composable em `composables/`, os componentes específicos em
`components/<assunto>/` e monte tudo em uma página de `pages/`.

## Sessão

Após login/cadastro, a resposta da API (token JWT, dados do usuário e validade) é guardada no `localStorage`, na chave
`cardapio.sessao` (`src/session.ts`). A tela de sucesso lê a mesma chave. Para o MVP isso basta; se o front passar a
exibir conteúdo de terceiros, vale reavaliar (um XSS poderia ler o token).

## Logo

`public/logo.svg` é uma logo **provisória**. Troque pelo arquivo final mantendo o nome (ela aparece em fundo colorido, no
login e no cabeçalho).
