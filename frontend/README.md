# Cardápio Online: Front-end

Front-end do projeto. Por enquanto existem apenas as telas de **login/cadastro** (React) e de **sucesso** (HTML
puro). Os painéis do admin, do gestor e o cardápio do cliente virão depois.

## Stack

| | |
|---|---|
| Linguagem | TypeScript 5.9 |
| UI | React 19 |
| Build / dev server | Vite 8 |
| Estilo | CSS simples (`src/styles.css`), sem biblioteca de componentes |
| Tela de sucesso | HTML + CSS + JS puros (`public/sucesso.html`) |

## Como rodar

Pré-requisitos: Node.js 20.19+ (ou 22.12+) e o backend rodando em `http://localhost:8080`.

```powershell
cd frontend
npm install
npm run dev        # http://localhost:5173
```

Outros comandos: `npm run build` (confere os tipos e gera `dist/`) e `npm run typecheck`.

Em desenvolvimento o Vite repassa `/api/*` para `http://localhost:8080` (ver `vite.config.ts`), então não há
problema de CORS.

## Telas

### Login e cadastro (`/`)
Uma tela só, dividida em duas metades: a **logo** à esquerda e o **formulário** à direita (no celular a marca vira um
cabeçalho). O link "Cadastre-se" / "Entrar" troca o modo, mudando os campos e a chamada do botão:

| Modo | Campos | Chama |
|---|---|---|
| Entrar | e-mail, senha | `POST /api/auth/login` |
| Criar conta de gestor | nome, e-mail, senha, confirmar senha | `POST /api/auth/cadastro` |

O cadastro é **somente de gestor**. A tela não envia perfil, e o backend ignora qualquer tentativa de criar ADMIN
(o ADMIN só existe pelo usuário inicial configurado no `.env` do backend). A conta nova ainda não tem restaurante:
o cadastro do restaurante será feito no painel do gestor (etapa futura).

Validação no navegador (e-mail válido, senha de 8 a 72 caracteres, confirmação igual) e exibição dos erros que a API
devolve (401 credenciais inválidas, 409 e-mail já cadastrado, 400 erros por campo).

### Sucesso (`/sucesso.html`)
HTML puro, sem React. Mostra nome, e-mail e perfil do usuário logado, e o botão **Sair**. Se não houver sessão
válida, volta para o login. O parâmetro `?acao=login|cadastro` só muda o título.

## Sessão

Após login/cadastro, a resposta da API (token JWT, dados do usuário e validade) é guardada no `localStorage`, na chave
`cardapio.sessao` (`src/session.ts`). A tela de sucesso lê a mesma chave. Para o MVP isso basta; se o front passar a
exibir conteúdo de terceiros, vale reavaliar (um XSS poderia ler o token).

## Estrutura

```
frontend/
├── index.html              entrada do Vite
├── vite.config.ts          porta 5173 e proxy /api -> backend
├── public/
│   ├── logo.svg            logo PROVISÓRIA do MVP (troque pelo arquivo final, mantendo o nome)
│   ├── favicon.svg
│   └── sucesso.html        tela de sucesso (HTML puro)
└── src/
    ├── main.tsx
    ├── pages/AuthPage.tsx  login e cadastro
    ├── api/auth.ts         chamadas à API e tratamento de erros
    ├── session.ts          sessão no localStorage
    ├── types.ts
    └── styles.css
```
