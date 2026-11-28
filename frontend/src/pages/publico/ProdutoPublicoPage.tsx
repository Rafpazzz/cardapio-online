import { lazy, Suspense, useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import Spinner from '../../components/ui/Spinner'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useProdutoPublico } from '../../composables/usePublico'
import { formatarPreco, midiaDoTipo } from '../../utils/publico'

// a biblioteca do 3D é pesada: só é baixada quando o cliente toca em "3D / AR"
const Visualizador3D = lazy(() => import('../../components/publico/Visualizador3D'))

type Modo = '2d' | '3d'

/** Página do produto: foto (2D) e modelo 3D/AR, quando existirem. */
export default function ProdutoPublicoPage() {
  const { codigo = '', produtoId = '' } = useParams()
  const { dados: produto, carregando, erro } = useProdutoPublico(codigo, produtoId)
  const [modo, setModo] = useState<Modo>('2d')
  useDocumentTitle(produto?.nome ?? 'Produto')

  const voltar = (
    <Link to={`/r/${codigo}`} className="publico__voltar">
      ← Voltar ao cardápio
    </Link>
  )

  if (carregando) {
    return (
      <main className="publico publico--centro">
        <Spinner />
      </main>
    )
  }

  if (erro || !produto) {
    return (
      <main className="publico publico--centro">
        <div className="publico__aviso" role="alert">
          <h1>Produto indisponível</h1>
          <p>{erro || 'Não foi possível abrir este produto.'}</p>
          {voltar}
        </div>
      </main>
    )
  }

  const imagem = midiaDoTipo(produto, 'IMAGEM')
  const modelo = midiaDoTipo(produto, 'MODELO_GLB')
  const modeloIos = midiaDoTipo(produto, 'MODELO_USDZ')
  const mostrar3d = modo === '3d' && !!modelo

  return (
    <main className="publico">
      <div className="publico__conteudo publico__conteudo--produto">
        {voltar}

        <div className="produto-midia">
          {mostrar3d && modelo ? (
            <Suspense fallback={<Spinner texto="Carregando o modelo 3D..." />}>
              <Visualizador3D src={modelo.url} iosSrc={modeloIos?.url} alt={`Modelo 3D de ${produto.nome}`} />
            </Suspense>
          ) : imagem ? (
            <img className="produto-midia__imagem" src={imagem.url} alt={produto.nome} />
          ) : (
            <div className="produto-midia__vazia">Sem foto</div>
          )}
        </div>

        {modelo && (
          <div className="alternador" role="group" aria-label="Forma de visualização">
            <button type="button" aria-pressed={modo === '2d'} onClick={() => setModo('2d')}>
              Foto
            </button>
            <button type="button" aria-pressed={modo === '3d'} onClick={() => setModo('3d')}>
              3D / AR
            </button>
          </div>
        )}

        <h1 className="produto-detalhe__nome">{produto.nome}</h1>
        <p className="produto-detalhe__preco">{formatarPreco(produto.preco)}</p>
        {!produto.disponivel && <p className="selo selo--falta">Em falta no momento</p>}
        {produto.descricao && <p className="produto-detalhe__descricao">{produto.descricao}</p>}
        {modelo && modo === '3d' && (
          <p className="texto-suave">Arraste para girar. No celular, toque em "Ver na minha mesa" para apoiar o prato em uma superfície, no tamanho real.</p>
        )}
      </div>
    </main>
  )
}
