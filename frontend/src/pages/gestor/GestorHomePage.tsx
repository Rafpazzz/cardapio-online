import { Link } from 'react-router-dom'
import RestauranteCard from '../../components/gestor/RestauranteCard'
import Alert from '../../components/ui/Alert'
import EmptyState from '../../components/ui/EmptyState'
import Spinner from '../../components/ui/Spinner'
import { useAuth } from '../../composables/useAuth'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useRestaurantesComCardapios } from '../../composables/useRestaurantesComCardapios'
import { ROTAS_GESTOR } from '../../routes'

/** Início do gestor: boas-vindas e os restaurantes dele, cada um com seus cardápios. */
export default function GestorHomePage() {
  useDocumentTitle('Início')
  const { usuario } = useAuth()
  const { itens, carregando, erro } = useRestaurantesComCardapios()

  const primeiroNome = usuario?.nome.trim().split(/\s+/)[0] ?? ''
  const totalCardapios = itens.reduce((soma, i) => soma + i.cardapios.length, 0)
  const totalAtivos = itens.filter((i) => i.cardapios.some((c) => c.ativo)).length

  return (
    <div className="pagina">
      <section className="boas-vindas">
        <h1>Boas-vindas, {primeiroNome}!</h1>
        <p>
          Aqui você cuida dos seus restaurantes e dos cardápios de cada um. O cardápio ativo de um restaurante é o que
          o cliente vê ao ler o QR code.
        </p>
      </section>

      {erro && <Alert>{erro}</Alert>}

      {carregando ? (
        <Spinner />
      ) : itens.length === 0 ? (
        <EmptyState
          titulo="Você ainda não tem restaurantes"
          descricao="Cadastre o seu primeiro restaurante para criar os cardápios dele."
          acao={
            <Link to={ROTAS_GESTOR.restaurantes} className="btn btn--primario btn--normal">
              Cadastrar meu restaurante
            </Link>
          }
        />
      ) : (
        <>
          <section className="resumos" aria-label="Resumo">
            <div className="resumo">
              <span className="resumo__valor">{itens.length}</span>
              <span className="resumo__rotulo">{itens.length === 1 ? 'restaurante' : 'restaurantes'}</span>
              <span className="resumo__detalhe">{totalAtivos} com cardápio ativo</span>
            </div>
            <div className="resumo">
              <span className="resumo__valor">{totalCardapios}</span>
              <span className="resumo__rotulo">{totalCardapios === 1 ? 'cardápio' : 'cardápios'}</span>
              <span className="resumo__detalhe">somando todos os restaurantes</span>
            </div>
          </section>

          <section>
            <h2 className="secao__titulo">Seus restaurantes e cardápios</h2>
            <div className="grade">
              {itens.map(({ restaurante, cardapios }) => (
                <RestauranteCard key={restaurante.id} restaurante={restaurante} cardapios={cardapios} />
              ))}
            </div>
          </section>
        </>
      )}
    </div>
  )
}
