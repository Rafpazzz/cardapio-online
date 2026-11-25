import Avatar from '../../components/ui/Avatar'
import PageHeader from '../../components/ui/PageHeader'
import { useAuth } from '../../composables/useAuth'
import { useDocumentTitle } from '../../composables/useDocumentTitle'

const ROTULO_PERFIL = { ADMIN: 'Administrador', GESTOR: 'Gestor de restaurante' } as const

/** Dados da conta do usuário logado (somente leitura por enquanto). */
export default function PerfilPage() {
  useDocumentTitle('Meu perfil')
  const { usuario } = useAuth()
  if (!usuario) return null

  return (
    <div className="pagina">
      <PageHeader titulo="Meu perfil" descricao="Dados da sua conta." />

      <section className="cartao perfil">
        <Avatar nome={usuario.nome} tamanho="grande" />
        <dl className="perfil__dados">
          <div>
            <dt>Nome</dt>
            <dd>{usuario.nome}</dd>
          </div>
          <div>
            <dt>E-mail</dt>
            <dd>{usuario.email}</dd>
          </div>
          <div>
            <dt>Perfil de acesso</dt>
            <dd>{ROTULO_PERFIL[usuario.perfil]}</dd>
          </div>
          <div>
            <dt>Identificador</dt>
            <dd>
              <code>{usuario.id}</code>
            </dd>
          </div>
        </dl>
      </section>

      <p className="texto-suave">A edição dos dados do perfil e a troca de senha serão adicionadas em uma próxima etapa.</p>
    </div>
  )
}
