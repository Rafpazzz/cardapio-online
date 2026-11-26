import { Link } from 'react-router-dom'
import { ROTAS_GESTOR } from '../../routes'
import type { Cardapio } from '../../types'
import { BadgeStatus } from '../ui/Badge'
import Button from '../ui/Button'

interface CardapioCardProps {
  restauranteId: string
  cardapio: Cardapio
  aoAlterarAtivo: (cardapio: Cardapio) => void
  aoExcluir: (cardapio: Cardapio) => void
}

/**
 * Um cardápio do restaurante. "Editar" abre a página do cardápio (categorias e produtos).
 * O ativo é destacado (é o que o cliente vê).
 */
export default function CardapioCard({ restauranteId, cardapio, aoAlterarAtivo, aoExcluir }: CardapioCardProps) {
  return (
    <article className={`cardapio-card ${cardapio.ativo ? 'cardapio-card--ativo' : ''}`}>
      <header className="cardapio-card__topo">
        <h3 className="cardapio-card__nome">{cardapio.nome}</h3>
        <BadgeStatus ativo={cardapio.ativo} />
      </header>
      <p className="cardapio-card__descricao">{cardapio.descricao ?? 'Sem descrição.'}</p>
      <p className="cardapio-card__numeros">
        {cardapio.totalCategorias} categoria(s) · {cardapio.totalProdutos} produto(s)
      </p>
      {cardapio.ativo && <p className="cardapio-card__aviso">Este é o cardápio mostrado no QR code.</p>}
      <div className="cardapio-card__acoes">
        <Link
          to={ROTAS_GESTOR.cardapio(restauranteId, cardapio.id)}
          className="btn btn--primario btn--pequeno"
        >
          Editar cardápio
        </Link>
        <Button variante="secundario" tamanho="pequeno" onClick={() => aoAlterarAtivo(cardapio)}>
          {cardapio.ativo ? 'Desativar' : 'Ativar'}
        </Button>
        <Button variante="perigo" tamanho="pequeno" onClick={() => aoExcluir(cardapio)}>
          Excluir
        </Button>
      </div>
    </article>
  )
}
