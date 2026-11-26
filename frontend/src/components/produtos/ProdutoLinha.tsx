import type { Produto } from '../../types'
import { formatarPreco } from '../../utils/publico'
import Button from '../ui/Button'

interface ProdutoLinhaProps {
  produto: Produto
  aoEditar: (produto: Produto) => void
  aoAlterarEmFalta: (produto: Produto) => void
  aoExcluir: (produto: Produto) => void
}

/** Um produto na lista da categoria, com foto, selos de status e ações. */
export default function ProdutoLinha({ produto, aoEditar, aoAlterarEmFalta, aoExcluir }: ProdutoLinhaProps) {
  const foto = produto.midias.find((m) => m.tipo === 'IMAGEM')
  const tem3d = produto.midias.some((m) => m.tipo === 'MODELO_GLB')

  return (
    <li className={`produto-linha ${produto.ativo ? '' : 'produto-linha--oculto'}`}>
      {foto ? (
        <img className="produto-linha__foto" src={foto.url} alt="" loading="lazy" />
      ) : (
        <span className="produto-linha__foto produto-linha__foto--vazia" aria-hidden="true">
          {produto.nome[0]?.toUpperCase()}
        </span>
      )}

      <div className="produto-linha__info">
        <strong className="produto-linha__nome">{produto.nome}</strong>
        {produto.descricao && <span className="produto-linha__descricao">{produto.descricao}</span>}
        <span className="produto-linha__selos">
          <span className="produto-linha__preco">{formatarPreco(produto.preco)}</span>
          {!produto.ativo && <span className="badge badge--neutro">Oculto</span>}
          {!produto.disponivel && <span className="selo selo--falta">Em falta</span>}
          {tem3d && <span className="selo selo--3d">3D</span>}
        </span>
      </div>

      <div className="produto-linha__acoes">
        <Button variante="secundario" tamanho="pequeno" onClick={() => aoEditar(produto)}>
          Editar
        </Button>
        <Button variante="secundario" tamanho="pequeno" onClick={() => aoAlterarEmFalta(produto)}>
          {produto.disponivel ? 'Marcar em falta' : 'Voltou ao estoque'}
        </Button>
        <Button variante="perigo" tamanho="pequeno" onClick={() => aoExcluir(produto)}>
          Excluir
        </Button>
      </div>
    </li>
  )
}
