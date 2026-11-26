import type { Categoria, Produto } from '../../types'
import ProdutoLinha from '../produtos/ProdutoLinha'
import Badge from '../ui/Badge'
import Button from '../ui/Button'

interface CategoriaSecaoProps {
  categoria: Categoria
  produtos: Produto[]
  aoEditarCategoria: (categoria: Categoria) => void
  aoExcluirCategoria: (categoria: Categoria) => void
  aoNovoProduto: (categoria: Categoria) => void
  aoEditarProduto: (produto: Produto) => void
  aoAlterarEmFalta: (produto: Produto) => void
  aoExcluirProduto: (produto: Produto) => void
}

/** Uma categoria do cardápio com os seus produtos e as ações de cada um. */
export default function CategoriaSecao({
  categoria,
  produtos,
  aoEditarCategoria,
  aoExcluirCategoria,
  aoNovoProduto,
  aoEditarProduto,
  aoAlterarEmFalta,
  aoExcluirProduto,
}: CategoriaSecaoProps) {
  return (
    <section className="cat-secao" aria-label={`Categoria ${categoria.nome}`}>
      <header className="cat-secao__topo">
        <div className="cat-secao__titulo">
          <h3>{categoria.nome}</h3>
          {!categoria.ativo && <Badge tipo="neutro">Oculta</Badge>}
          <span className="texto-suave">{produtos.length} produto(s)</span>
        </div>
        <div className="cat-secao__acoes">
          <Button tamanho="pequeno" onClick={() => aoNovoProduto(categoria)}>
            Novo produto
          </Button>
          <Button variante="secundario" tamanho="pequeno" onClick={() => aoEditarCategoria(categoria)}>
            Editar categoria
          </Button>
          <Button variante="perigo" tamanho="pequeno" onClick={() => aoExcluirCategoria(categoria)}>
            Excluir
          </Button>
        </div>
      </header>
      {categoria.descricao && <p className="cat-secao__descricao">{categoria.descricao}</p>}

      {produtos.length === 0 ? (
        <p className="cat-secao__vazia">Nenhum produto nesta categoria ainda.</p>
      ) : (
        <ul className="cat-secao__lista">
          {produtos.map((p) => (
            <ProdutoLinha
              key={p.id}
              produto={p}
              aoEditar={aoEditarProduto}
              aoAlterarEmFalta={aoAlterarEmFalta}
              aoExcluir={aoExcluirProduto}
            />
          ))}
        </ul>
      )}
    </section>
  )
}
