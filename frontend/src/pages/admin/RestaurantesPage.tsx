import { useState } from 'react'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import EmptyState from '../../components/ui/EmptyState'
import Modal from '../../components/ui/Modal'
import PageHeader from '../../components/ui/PageHeader'
import SearchInput from '../../components/ui/SearchInput'
import Spinner from '../../components/ui/Spinner'
import RestauranteForm from '../../components/restaurantes/RestauranteForm'
import RestauranteTable from '../../components/restaurantes/RestauranteTable'
import { useBusca } from '../../composables/useBusca'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useRestaurantes } from '../../composables/useRestaurantes'
import { useToast } from '../../composables/useToast'
import { ApiError } from '../../api/http'
import type { Restaurante, RestauranteInput } from '../../types'

type Janela = { tipo: 'novo' } | { tipo: 'editar'; restaurante: Restaurante } | null

const camposDeBusca = (r: Restaurante) => [r.nome, r.slug, r.telefone ?? '']

/** Gestão de restaurantes: listar, cadastrar, editar e ativar/desativar. */
export default function RestaurantesPage() {
  useDocumentTitle('Restaurantes')
  const { restaurantes, carregando, erro, criar, atualizar, desativar, reativar } = useRestaurantes()
  const { termo, setTermo, filtrados } = useBusca(restaurantes, camposDeBusca)
  const toast = useToast()
  const [janela, setJanela] = useState<Janela>(null)
  const [aDesativar, setADesativar] = useState<Restaurante | null>(null)

  async function salvar(dados: RestauranteInput) {
    if (janela?.tipo === 'editar') {
      await atualizar(janela.restaurante.id, dados)
      toast.sucesso('Restaurante atualizado.')
    } else {
      await criar(dados)
      toast.sucesso('Restaurante cadastrado.')
    }
    setJanela(null)
  }

  async function confirmarDesativacao() {
    if (!aDesativar) return
    try {
      await desativar(aDesativar.id)
      toast.sucesso(`"${aDesativar.nome}" foi desativado.`)
    } catch (e) {
      toast.erro(e instanceof ApiError ? e.message : 'Não foi possível desativar.')
    }
    setADesativar(null)
  }

  async function alterarStatus(r: Restaurante) {
    if (r.ativo) {
      setADesativar(r)
      return
    }
    try {
      await reativar(r)
      toast.sucesso(`"${r.nome}" foi reativado.`)
    } catch (e) {
      toast.erro(e instanceof ApiError ? e.message : 'Não foi possível reativar.')
    }
  }

  async function copiarCodigo(r: Restaurante) {
    try {
      await navigator.clipboard.writeText(r.id)
      toast.sucesso('Código público copiado.')
    } catch {
      toast.erro('Não foi possível copiar. Código: ' + r.id)
    }
  }

  return (
    <div className="pagina">
      <PageHeader
        titulo="Restaurantes"
        descricao="Clientes da plataforma. Cada restaurante tem um código público (UUID) usado no QR code do cardápio."
        acoes={<Button onClick={() => setJanela({ tipo: 'novo' })}>Novo restaurante</Button>}
      />

      {erro && <Alert>{erro}</Alert>}
      {carregando ? (
        <Spinner />
      ) : restaurantes.length === 0 ? (
        <EmptyState
          titulo="Nenhum restaurante cadastrado"
          descricao="Cadastre o primeiro restaurante para depois vincular um gestor a ele."
          acao={<Button onClick={() => setJanela({ tipo: 'novo' })}>Cadastrar restaurante</Button>}
        />
      ) : (
        <>
          <div className="barra-lista">
            <SearchInput valor={termo} aoMudar={setTermo} placeholder="Buscar por nome, slug ou telefone" />
            <span className="texto-suave">
              {filtrados.length} de {restaurantes.length}
            </span>
          </div>
          {filtrados.length === 0 ? (
            <EmptyState titulo="Nenhum resultado" descricao="Nenhum restaurante corresponde à busca." />
          ) : (
            <RestauranteTable
              restaurantes={filtrados}
              aoEditar={(restaurante) => setJanela({ tipo: 'editar', restaurante })}
              aoAlterarStatus={alterarStatus}
              aoCopiarCodigo={copiarCodigo}
            />
          )}
        </>
      )}

      <Modal
        aberto={janela !== null}
        titulo={janela?.tipo === 'editar' ? 'Editar restaurante' : 'Novo restaurante'}
        aoFechar={() => setJanela(null)}
      >
        <RestauranteForm
          modo="admin"
          inicial={janela?.tipo === 'editar' ? janela.restaurante : undefined}
          aoSalvar={salvar}
          aoCancelar={() => setJanela(null)}
        />
      </Modal>

      <ConfirmDialog
        aberto={aDesativar !== null}
        titulo="Desativar restaurante"
        mensagem={`Desativar "${aDesativar?.nome ?? ''}"? O cardápio público dele deixará de aparecer. Os dados são mantidos e você pode reativar depois.`}
        textoConfirmar="Desativar"
        aoConfirmar={confirmarDesativacao}
        aoCancelar={() => setADesativar(null)}
      />
    </div>
  )
}
