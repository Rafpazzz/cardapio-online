import type { CSSProperties } from 'react'
import { useParams } from 'react-router-dom'
import ProdutoCard from '../../components/publico/ProdutoCard'
import Spinner from '../../components/ui/Spinner'
import { useCardapioPublico } from '../../composables/usePublico'
import { useDocumentTitle } from '../../composables/useDocumentTitle'

const COR_PADRAO = '#e63946'

/** Tela aberta pelo QR code: o cardápio ativo do restaurante, para o cliente final (sem login). */
export default function CardapioPublicoPage() {
  const { codigo = '' } = useParams()
  const { dados, carregando, erro } = useCardapioPublico(codigo)
  useDocumentTitle(dados?.restaurante.nome ?? 'Cardápio')

  if (carregando) {
    return (
      <main className="publico publico--centro">
        <Spinner texto="Carregando o cardápio..." />
      </main>
    )
  }

  if (erro || !dados) {
    return (
      <main className="publico publico--centro">
        <div className="publico__aviso" role="alert">
          <h1>Cardápio indisponível</h1>
          <p>{erro || 'Não foi possível abrir este cardápio.'}</p>
        </div>
      </main>
    )
  }

  const { restaurante, cardapio } = dados
  const estilo = { '--cor-restaurante': restaurante.corPrimaria ?? COR_PADRAO } as CSSProperties

  return (
    <main className="publico" style={estilo}>
      <header className="publico__topo">
        <div className="publico__topo-conteudo">
          {restaurante.logoUrl && <img className="publico__logo" src={restaurante.logoUrl} alt="" />}
          <div>
            <h1 className="publico__nome">{restaurante.nome}</h1>
            {restaurante.descricao && <p className="publico__descricao">{restaurante.descricao}</p>}
            <p className="publico__cardapio">
              {cardapio.nome}
              {restaurante.telefone && <span> · {restaurante.telefone}</span>}
            </p>
          </div>
        </div>
      </header>

      <div className="publico__conteudo">
        {cardapio.descricao && <p className="publico__intro">{cardapio.descricao}</p>}

        {cardapio.categorias.length === 0 ? (
          <p className="publico__vazio">Este cardápio ainda não tem produtos.</p>
        ) : (
          cardapio.categorias.map((categoria) => (
            <section key={categoria.id} className="publico__categoria" aria-labelledby={`cat-${categoria.id}`}>
              <h2 id={`cat-${categoria.id}`}>{categoria.nome}</h2>
              {categoria.descricao && <p className="publico__categoria-descricao">{categoria.descricao}</p>}
              <div className="produto-lista">
                {categoria.produtos.map((produto) => (
                  <ProdutoCard key={produto.id} codigo={codigo} produto={produto} />
                ))}
              </div>
            </section>
          ))
        )}
      </div>
    </main>
  )
}
