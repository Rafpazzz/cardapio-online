import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'
import { IconeGestores, IconePerfil, IconeRestaurante } from '../../components/ui/icons'
import Spinner from '../../components/ui/Spinner'
import { useAuth } from '../../composables/useAuth'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useGestores } from '../../composables/useGestores'
import { useRestaurantes } from '../../composables/useRestaurantes'
import { ROTAS_ADMIN } from '../../routes'

interface CartaoProps {
  rota: string
  icone: ReactNode
  titulo: string
  itens: string[]
}

function CartaoAcao({ rota, icone, titulo, itens }: CartaoProps) {
  return (
    <Link to={rota} className="cartao cartao--acao">
      <span className="cartao__icone">{icone}</span>
      <h3 className="cartao__titulo">{titulo}</h3>
      <ul className="cartao__lista">
        {itens.map((item) => (
          <li key={item}>{item}</li>
        ))}
      </ul>
      <span className="cartao__link">Abrir →</span>
    </Link>
  )
}

interface ResumoProps {
  valor: number
  rotulo: string
  detalhe: string
}

function Resumo({ valor, rotulo, detalhe }: ResumoProps) {
  return (
    <div className="resumo">
      <span className="resumo__valor">{valor}</span>
      <span className="resumo__rotulo">{rotulo}</span>
      <span className="resumo__detalhe">{detalhe}</span>
    </div>
  )
}

/** Página inicial do admin: boas-vindas, números rápidos e o que ele pode fazer no sistema. */
export default function HomePage() {
  useDocumentTitle('Início')
  const { usuario } = useAuth()
  const { restaurantes, carregando: carregandoRestaurantes } = useRestaurantes()
  const { gestores, carregando: carregandoGestores } = useGestores()

  const primeiroNome = usuario?.nome.trim().split(/\s+/)[0] ?? ''
  const carregando = carregandoRestaurantes || carregandoGestores

  return (
    <div className="pagina">
      <section className="boas-vindas">
        <h1>Boas-vindas, {primeiroNome}!</h1>
        <p>
          Este é o painel de administração do Cardápio Online. Daqui você cadastra os restaurantes clientes e os
          gestores que cuidam de cada cardápio.
        </p>
      </section>

      {carregando ? (
        <Spinner />
      ) : (
        <section className="resumos" aria-label="Resumo do sistema">
          <Resumo
            valor={restaurantes.length}
            rotulo={restaurantes.length === 1 ? 'restaurante' : 'restaurantes'}
            detalhe={`${restaurantes.filter((r) => r.ativo).length} ativo(s)`}
          />
          <Resumo
            valor={gestores.length}
            rotulo={gestores.length === 1 ? 'gestor' : 'gestores'}
            detalhe={`${gestores.filter((g) => g.ativo).length} ativo(s)`}
          />
        </section>
      )}

      <section>
        <h2 className="secao__titulo">O que você pode fazer</h2>
        <div className="cartoes">
          <CartaoAcao
            rota={ROTAS_ADMIN.restaurantes}
            icone={<IconeRestaurante width={26} height={26} />}
            titulo="Restaurantes"
            itens={[
              'Cadastrar um novo restaurante cliente',
              'Editar nome, slug, telefone, logo e cor',
              'Ativar ou desativar um restaurante',
              'Copiar o código público usado no QR code',
            ]}
          />
          <CartaoAcao
            rota={ROTAS_ADMIN.gestores}
            icone={<IconeGestores width={26} height={26} />}
            titulo="Gestores"
            itens={[
              'Criar o login de um gestor',
              'Vincular o gestor aos restaurantes dele',
              'Redefinir a senha de um gestor',
              'Ativar ou desativar o acesso',
            ]}
          />
          <CartaoAcao
            rota={ROTAS_ADMIN.perfil}
            icone={<IconePerfil width={26} height={26} />}
            titulo="Meu perfil"
            itens={['Ver os dados da sua conta', 'Conferir seu perfil de acesso']}
          />
        </div>
      </section>
    </div>
  )
}
