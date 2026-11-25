import { Link } from 'react-router-dom'
import { ROTAS_GESTOR } from '../../routes'
import type { Cardapio, Restaurante } from '../../types'
import { BadgeStatus } from '../ui/Badge'
import Button from '../ui/Button'

interface RestauranteCardProps {
  restaurante: Restaurante
  /** cardápios do restaurante, quando já carregados (mostra o ativo e a lista) */
  cardapios?: Cardapio[]
  aoEditar?: (restaurante: Restaurante) => void
}

/** Cartão de um restaurante do gestor, com o cardápio ativo e um link para gerenciar. */
export default function RestauranteCard({ restaurante, cardapios, aoEditar }: RestauranteCardProps) {
  const ativo = cardapios?.find((c) => c.ativo)

  return (
    <article className="restaurante-card">
      <header className="restaurante-card__topo">
        <span
          className="restaurante-card__cor"
          style={{ background: restaurante.corPrimaria ?? 'var(--cor-borda)' }}
          aria-hidden="true"
        />
        <div className="restaurante-card__titulo">
          <h3>{restaurante.nome}</h3>
          {restaurante.telefone && <span className="texto-suave">{restaurante.telefone}</span>}
        </div>
        <BadgeStatus ativo={restaurante.ativo} />
      </header>

      {restaurante.descricao && <p className="restaurante-card__descricao">{restaurante.descricao}</p>}

      {cardapios && (
        <div className="restaurante-card__cardapios">
          <p className="restaurante-card__rotulo">
            Cardápios ({cardapios.length}) · ativo: <strong>{ativo ? ativo.nome : 'nenhum'}</strong>
          </p>
          {cardapios.length === 0 ? (
            <span className="texto-suave">Ainda não há cardápios.</span>
          ) : (
            <ul className="restaurante-card__lista">
              {cardapios.map((c) => (
                <li key={c.id}>
                  <span>{c.nome}</span>
                  <BadgeStatus ativo={c.ativo} />
                </li>
              ))}
            </ul>
          )}
        </div>
      )}

      <footer className="restaurante-card__acoes">
        <Link to={ROTAS_GESTOR.restaurante(restaurante.id)} className="btn btn--primario btn--pequeno">
          Gerenciar cardápios
        </Link>
        {aoEditar && (
          <Button variante="secundario" tamanho="pequeno" onClick={() => aoEditar(restaurante)}>
            Editar
          </Button>
        )}
      </footer>
    </article>
  )
}
