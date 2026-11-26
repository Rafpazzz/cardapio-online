import { Link } from 'react-router-dom'
import type { ProdutoPublico } from '../../types'
import { formatarPreco, midiaDoTipo } from '../../utils/publico'

interface ProdutoCardProps {
  codigo: string
  produto: ProdutoPublico
}

/** Produto na lista do cardápio: foto, nome, descrição e preço. Leva à página do produto (2D e 3D). */
export default function ProdutoCard({ codigo, produto }: ProdutoCardProps) {
  const imagem = midiaDoTipo(produto, 'IMAGEM')
  const tem3d = !!midiaDoTipo(produto, 'MODELO_GLB')

  return (
    <Link
      to={`/r/${codigo}/produtos/${produto.id}`}
      className={`produto-card ${produto.disponivel ? '' : 'produto-card--falta'}`}
    >
      {imagem ? (
        <img className="produto-card__imagem" src={imagem.url} alt="" loading="lazy" />
      ) : (
        <span className="produto-card__imagem produto-card__imagem--vazia" aria-hidden="true">
          {produto.nome[0]?.toUpperCase()}
        </span>
      )}
      <span className="produto-card__corpo">
        <span className="produto-card__nome">{produto.nome}</span>
        {produto.descricao && <span className="produto-card__descricao">{produto.descricao}</span>}
        <span className="produto-card__rodape">
          <span className="produto-card__preco">{formatarPreco(produto.preco)}</span>
          {!produto.disponivel && <span className="selo selo--falta">Em falta</span>}
          {tem3d && produto.disponivel && <span className="selo selo--3d">Ver em 3D</span>}
        </span>
      </span>
    </Link>
  )
}
