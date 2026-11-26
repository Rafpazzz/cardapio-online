export type Perfil = 'ADMIN' | 'GESTOR'

export interface Usuario {
  id: string
  nome: string
  email: string
  perfil: Perfil
  /** ids (UUID) dos restaurantes vinculados */
  restaurantes: string[]
}

/** Resposta de /api/auth/login e /api/auth/cadastro */
export interface LoginResponse {
  token: string
  tipo: string
  expiraEmSegundos: number
  usuario: Usuario
}

/** Sessão guardada no navegador (localStorage). */
export interface Sessao {
  token: string
  usuario: Usuario
  /** instante de expiração, em milissegundos desde 1970 */
  expiraEm: number
}

// ---------- restaurantes ----------

export interface Restaurante {
  /** UUID; também é o código público usado no QR code */
  id: string
  nome: string
  slug: string
  descricao: string | null
  telefone: string | null
  logoUrl: string | null
  corPrimaria: string | null
  ativo: boolean
}

export interface RestauranteInput {
  nome: string
  slug: string
  descricao?: string | null
  telefone?: string | null
  logoUrl?: string | null
  corPrimaria?: string | null
  ativo?: boolean
}

// ---------- gestores ----------

export interface RestauranteResumo {
  id: string
  nome: string
  slug: string
}

export interface Gestor {
  id: string
  nome: string
  email: string
  ativo: boolean
  restaurantes: RestauranteResumo[]
}

export interface GestorCriarInput {
  nome: string
  email: string
  senha: string
  restauranteIds: string[]
}

export interface GestorAtualizarInput {
  nome: string
  email: string
  /** opcional: se ausente, a senha atual é mantida */
  senha?: string
  ativo?: boolean
  /** se ausente, os vínculos atuais são mantidos */
  restauranteIds?: string[]
}

// ---------- restaurantes do gestor ----------

/** Dados que o gestor informa ao criar/editar o próprio restaurante (o slug é gerado pela API). */
export interface RestauranteGestorInput {
  nome: string
  descricao?: string | null
  telefone?: string | null
  logoUrl?: string | null
  corPrimaria?: string | null
}

// ---------- cardápios ----------

export interface Cardapio {
  id: string
  nome: string
  descricao: string | null
  /** só um cardápio por restaurante pode estar ativo; é o que o cliente vê no QR code */
  ativo: boolean
  totalCategorias: number
  totalProdutos: number
}

export interface CardapioInput {
  nome: string
  descricao?: string | null
  /** ausente: ao criar não ativa, ao editar mantém */
  ativo?: boolean
}

// ---------- cardápio público (cliente final) ----------

export type TipoMidia = 'IMAGEM' | 'MODELO_GLB' | 'MODELO_USDZ'

export interface MidiaPublica {
  tipo: TipoMidia
  url: string
  tamanhoBytes: number | null
  principal: boolean
}

export interface ProdutoPublico {
  id: string
  nome: string
  descricao: string | null
  preco: number
  /** false = produto em falta */
  disponivel: boolean
  /** a mídia principal de cada tipo vem primeiro */
  midias: MidiaPublica[]
}

export interface CategoriaPublica {
  id: string
  nome: string
  descricao: string | null
  produtos: ProdutoPublico[]
}

export interface RestaurantePublico {
  nome: string
  descricao: string | null
  telefone: string | null
  logoUrl: string | null
  corPrimaria: string | null
}

/** Resposta de GET /api/publico/{codigo}/cardapio: o restaurante e o seu cardápio ATIVO. */
export interface CardapioPublicoResponse {
  restaurante: RestaurantePublico
  cardapio: {
    nome: string
    descricao: string | null
    categorias: CategoriaPublica[]
  }
}
