# Cardápio Online: Front-end

Front-end do projeto. Já existem: **login/cadastro**, o **painel do admin**, o **painel do gestor** (restaurantes,
cardápios com QR code e, dentro de cada cardápio, categorias e produtos com foto e modelo 3D) e o **cardápio público**
do cliente final (foto 2D e modelo 3D/AR).

## Stack

| | |
|---|---|
| Linguagem | TypeScript 5.9 |
| UI | React 19 |
| Rotas | React Router 7 |
| Build / dev server | Vite 8 |
| Estilo | CSS puro, dividido por assunto (`src/styles/`), sem biblioteca de componentes |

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
| `/gestor` | **Início**: boas-vindas e os restaurantes do gestor, cada um com seus cardápios | GESTOR |
| `/gestor/restaurantes` | Cadastrar um restaurante (o slug é gerado pela API) e editar os dados | GESTOR |
| `/gestor/restaurantes/:id` | Detalhe do restaurante e **seus cardápios**: criar, editar, ativar/desativar, excluir | GESTOR |
| `/gestor/restaurantes/:id/cardapios/:cardapioId` | **Edição do cardápio** (abre pelo botão "Editar cardápio"): editar dados, ativar/desativar, e gerenciar **categorias** e **produtos** (preço, em falta, visibilidade, fotos e modelos 3D enviados do dispositivo ou por URL) | GESTOR |
| `/gestor/perfil` | Dados da conta | GESTOR |
| `/r/:codigo` | **Cardápio público** (aberto pelo QR code): o cardápio ativo do restaurante, para o cliente final | Público |
| `/r/:codigo/produtos/:id` | Página do produto: foto (2D) e modelo 3D/AR (`<model-viewer>`), com alternador | Público |

- **Login:** cada perfil vai para o seu painel (ADMIN para `/admin`, GESTOR para `/gestor`). Quem já está logado não
  vê o formulário de novo.
- **Cadastro:** somente de gestor. A tela não envia perfil, e o backend nunca cria ADMIN por esse caminho.
- **Painéis:** cabeçalho com a logo e o nome da plataforma à esquerda e, à direita, a bolinha com as iniciais do usuário
  (menu com "Meu perfil" e "Sair"); menu lateral por perfil (em telas pequenas vira uma gaveta).
- **Proteção das rotas:** `/admin/**` exige perfil ADMIN e `/gestor/**` exige GESTOR; sem isso, volta para o login. Se
  a API devolver 401 (token expirado), a sessão é encerrada e o login é aberto.
- **Cardápios:** um restaurante tem vários cardápios, mas só um fica ativo (é o que o cliente vê no QR code).
- **QR code:** na página do restaurante, o gestor vê o QR code (um por restaurante, aponta para `/r/{codigo}`), pode
  baixar o PNG para imprimir e copiar o link. Trocar o cardápio ativo troca o que o mesmo QR mostra.
- **Escanear com o celular:** o QR usa o endereço em que o painel foi aberto. `localhost` não funciona no celular; abra o
  painel pelo IP do computador na rede (ex.: `http://192.168.0.10:5173`) ou defina `VITE_PUBLIC_BASE_URL` no `.env` da raiz.
  O servidor de desenvolvimento já aceita acesso pelo IP (`allowedHosts`). O celular precisa estar na mesma rede Wi-Fi.

### O front não cria regras nem erros

Validações e regras de negócio são **da API** (formato dos campos, nome repetido, "só um cardápio ativo por vez"...).
Os formulários não validam: enviam e mostram o que a API respondeu, **no campo que ela indicou** (`erros` por campo) ou
como aviso (toast) quando o erro não é de um campo. A única checagem local é a "confirmação da senha" do cadastro,
porque a API nem conhece esse campo. A tradução do erro está em `utils/erros.ts`.

## Arquitetura: composables e componentes

A lógica fica em **composables** (hooks `useXxx` em `src/composables/`) e a interface em **componentes** pequenos e
reutilizáveis. As páginas só juntam os dois.

```
src/
├── main.tsx, App.tsx          entrada e rotas
├── routes.ts                  caminhos dos painéis (ROTAS_ADMIN, ROTAS_GESTOR)
├── types.ts                   tipos da API (Restaurante, Gestor, Cardapio, Usuario...)
├── session.ts                 sessão no localStorage
│
├── api/                       chamadas HTTP (uma função por endpoint)
│   ├── http.ts                cliente único: token, erros (ApiError), 401 -> login
│   └── auth, restaurantes, gestores, meusRestaurantes, cardapios, categorias, produtos, publico
│
├── context/                   estado global
│   ├── AuthContext.tsx        sessão do usuário
│   └── ToastContext.tsx       avisos rápidos
│
├── composables/               lógica reutilizável (hooks)
│   ├── useAuth, useToast      acesso aos contextos
│   ├── useAsyncData           carrega dados (carregando / erro / recarregar)
│   ├── useRestaurantes        (admin) lista + criar/atualizar/desativar/reativar
│   ├── useGestores            (admin) lista + criar/atualizar/desativar/reativar
│   ├── useMeusRestaurantes    (gestor) seus restaurantes + criar/atualizar
│   ├── useRestauranteDetalhe  (gestor) dados de um restaurante
│   ├── useCardapios           (gestor) cardápios de um restaurante + criar/atualizar/ativar/excluir
│   ├── useCardapio            (gestor) um cardápio (dados, editar, ativar/desativar)
│   ├── useCategorias          (gestor) categorias de um cardápio + criar/atualizar/excluir
│   ├── useProdutos            (gestor) produtos de um cardápio + criar/atualizar/em falta/excluir + mídias
│   ├── useRestaurantesComCardapios   (gestor) restaurantes com seus cardápios, para o início
│   ├── useBusca, useDisclosure, useClickOutside, useCopiar, useDocumentTitle
│
├── components/
│   ├── ui/                    base: Button, TextField, TextAreaField, CheckboxGroup, Modal, ConfirmDialog,
│   │                          Badge, Avatar, Alert, Spinner, EmptyState, PageHeader, SearchInput, Logo, ícones
│   ├── layout/                PainelLayout (base), AdminLayout, GestorLayout, Header, UserMenu, SideMenu
│   ├── auth/                  RequirePerfil (proteção de rotas por perfil)
│   ├── restaurantes/          RestauranteForm (modo admin ou gestor), RestauranteTable
│   ├── gestores/              GestorForm, GestorTable
│   ├── cardapios/             CardapioForm, CardapioCard
│   ├── categorias/            CategoriaForm, CategoriaSecao
│   ├── produtos/              ProdutoForm, ProdutoLinha, ProdutoMidias
│   ├── gestor/                RestauranteCard, QrCodeCard
│   └── publico/               ProdutoCard, Visualizador3D
│
├── pages/
│   ├── auth/AuthPage.tsx      login e cadastro
│   ├── admin/                 HomePage, RestaurantesPage, GestoresPage
│   ├── gestor/                GestorHomePage, GestorRestaurantesPage, RestauranteDetalhePage, CardapioEdicaoPage
│   ├── publico/               CardapioPublicoPage, ProdutoPublicoPage (cliente final, sem login)
│   └── comum/PerfilPage.tsx   perfil (usado pelos dois painéis)
│
├── utils/                     funções puras (iniciais, slug, tradução de erros da API)
└── styles/                    base.css (variáveis), auth.css, ui.css, admin.css, gestor.css, publico.css
```

Para criar uma nova tela: crie a função em `api/`, o composable em `composables/`, os componentes específicos em
`components/<assunto>/` e monte tudo em uma página de `pages/`.

## Sessão

Após login/cadastro, a resposta da API (token JWT, dados do usuário e validade) é guardada no `localStorage`, na chave
`cardapio.sessao` (`src/session.ts`). Para o MVP isso basta; se o front passar a exibir conteúdo de terceiros, vale
reavaliar (um XSS poderia ler o token).

## Realidade aumentada (ver o prato na mesa)

Na página do produto, o botão **Ver na minha mesa** abre a câmera do celular e apoia o modelo 3D em uma superfície plana,
no tamanho real (`ar-placement="floor"` e `ar-scale="fixed"`). Usa o `<model-viewer>`, que escolhe o modo do aparelho:
WebXR (Chrome no Android), Scene Viewer (Android) ou Quick Look (iPhone; o .usdz é gerado a partir do .glb se não houver um).
Em aparelhos sem suporte (computador, por exemplo) o botão não aparece e a página avisa para abrir no celular.

Dois cuidados:

- **O modelo precisa estar em metros.** O glTF usa metros e o AR mostra o objeto no tamanho do arquivo. Um prato modelado
  com 2 unidades de largura apareceria com 2 m. Os modelos de `imagens-teste` já são gerados em tamanho real (prato de
  22 a 27 cm, copo de 15 cm); modelos de terceiros ou escaneados devem ser exportados nessa escala.
- **O AR exige HTTPS.** O navegador do celular só libera a câmera/AR em endereço seguro; `http://192.168...` não serve.
  Para testar no celular sem hospedar, use um túnel HTTPS para o front-end, por exemplo
  `cloudflared tunnel --url http://localhost:5173` (ou ngrok), e abra o endereço https que ele mostrar. Para o QR code
  apontar para esse endereço, defina `VITE_PUBLIC_BASE_URL` no `.env` da raiz.

## Fotos e modelos 3D de demonstração

A pasta [`imagens-teste/`](../imagens-teste/LEIA-ME.md) (na raiz do repositório, fora do front-end) guarda fotos e modelos 3D
de teste. Em desenvolvimento, o Vite as serve em `/imagens-teste/...` (plugin em `vite.config.ts`, com a pasta vinda de
`IMAGENS_TESTE_DIR`; o Docker Compose a monta em `/imagens-teste`). Só entrega arquivos de imagem/modelo dessa pasta.

## Logo

`public/logo.svg` é uma logo **provisória**. Troque pelo arquivo final mantendo o nome (ela aparece em fundo colorido, no
login e no cabeçalho).

> `public/sucesso.html` (tela de sucesso em HTML puro, da primeira versão) não é mais usada pelo fluxo de login, já que
> o gestor agora tem o seu painel. Pode ser removida quando você quiser.
