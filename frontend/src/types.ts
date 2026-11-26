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

// ---------- categorias e produtos do cardápio (gestor) ----------

export interface Categoria {
  id: string
  cardapioId: string
  nome: string
  descricao: string | null
  ordem: number
  ativo: boolean
}

export interface CategoriaInput {
  nome: string
  descricao?: string | null
  ordem?: number | null
  ativo?: boolean
}

export interface Midia {
  id: string
  tipo: TipoMidia
  url: string
  tamanhoBytes: number | null
  principal: boolean
  ordem: number
}

export interface MidiaInput {
  tipo: TipoMidia
  url: string
  principal?: boolean
}

/** Foto ou modelo 3D escolhido no dispositivo do gestor. */
export interface MidiaArquivoInput {
  tipo: TipoMidia
  arquivo: File
  principal?: boolean
}

export interface Produto {
  id: string
  categoriaId: string
  nome: string
  descricao: string | null
  preco: number
  ordem: number
  /** false = oculto (não aparece para o cliente) */
  ativo: boolean
  /** false = em falta (aparece marcado) */
  disponivel: boolean
  midias: Midia[]
}

export interface ProdutoInput {
  categoriaId: string
  nome: string
  descricao?: string | null
  /** texto digitado (ex.: "38,90"); a API converte e valida */
  preco: string | null
  ordem?: number | null
  ativo?: boolean
  disponivel?: boolean
}
