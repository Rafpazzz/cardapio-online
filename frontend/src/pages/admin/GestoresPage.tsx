import { useState } from 'react'
import { ApiError } from '../../api/http'
import GestorForm, { type GestorFormValores } from '../../components/gestores/GestorForm'
import GestorTable from '../../components/gestores/GestorTable'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import EmptyState from '../../components/ui/EmptyState'
import Modal from '../../components/ui/Modal'
import PageHeader from '../../components/ui/PageHeader'
import SearchInput from '../../components/ui/SearchInput'
import Spinner from '../../components/ui/Spinner'
import { useBusca } from '../../composables/useBusca'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useGestores } from '../../composables/useGestores'
import { useRestaurantes } from '../../composables/useRestaurantes'
import { useToast } from '../../composables/useToast'
import type { Gestor } from '../../types'

type Janela = { tipo: 'novo' } | { tipo: 'editar'; gestor: Gestor } | null

const camposDeBusca = (g: Gestor) => [g.nome, g.email, ...g.restaurantes.map((r) => r.nome)]

/** Gestão de gestores: listar, cadastrar, editar (senha e vínculos) e ativar/desativar. */
export default function GestoresPage() {
  useDocumentTitle('Gestores')
  const { gestores, carregando, erro, criar, atualizar, desativar, reativar } = useGestores()
  const { restaurantes } = useRestaurantes()
  const { termo, setTermo, filtrados } = useBusca(gestores, camposDeBusca)
  const toast = useToast()
  const [janela, setJanela] = useState<Janela>(null)
  const [aDesativar, setADesativar] = useState<Gestor | null>(null)

  async function salvar(valores: GestorFormValores) {
    if (janela?.tipo === 'editar') {
      await atualizar(janela.gestor.id, {
        nome: valores.nome,
        email: valores.email,
        senha: valores.senha || undefined,
        ativo: valores.ativo,
        restauranteIds: valores.restauranteIds,
      })
      toast.sucesso('Gestor atualizado.')
    } else {
      await criar({
        nome: valores.nome,
        email: valores.email,
        senha: valores.senha,
        restauranteIds: valores.restauranteIds,
      })
      toast.sucesso('Gestor cadastrado.')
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

  async function alterarStatus(g: Gestor) {
    if (g.ativo) {
      setADesativar(g)
      return
    }
    try {
      await reativar(g)
      toast.sucesso(`"${g.nome}" foi reativado.`)
    } catch (e) {
      toast.erro(e instanceof ApiError ? e.message : 'Não foi possível reativar.')
    }
  }

  return (
    <div className="pagina">
      <PageHeader
        titulo="Gestores"
        descricao="Usuários que administram o cardápio de um ou mais restaurantes. O vínculo é definido aqui."
        acoes={<Button onClick={() => setJanela({ tipo: 'novo' })}>Novo gestor</Button>}
      />

      {erro && <Alert>{erro}</Alert>}
      {carregando ? (
        <Spinner />
      ) : gestores.length === 0 ? (
        <EmptyState
          titulo="Nenhum gestor cadastrado"
          descricao="Gestores também podem se cadastrar sozinhos na tela de login; depois você vincula o restaurante a eles."
          acao={<Button onClick={() => setJanela({ tipo: 'novo' })}>Cadastrar gestor</Button>}
        />
      ) : (
        <>
          <div className="barra-lista">
            <SearchInput valor={termo} aoMudar={setTermo} placeholder="Buscar por nome, e-mail ou restaurante" />
            <span className="texto-suave">
              {filtrados.length} de {gestores.length}
            </span>
          </div>
          {filtrados.length === 0 ? (
            <EmptyState titulo="Nenhum resultado" descricao="Nenhum gestor corresponde à busca." />
          ) : (
            <GestorTable
              gestores={filtrados}
              aoEditar={(gestor) => setJanela({ tipo: 'editar', gestor })}
              aoAlterarStatus={alterarStatus}
            />
          )}
        </>
      )}

      <Modal
        aberto={janela !== null}
        titulo={janela?.tipo === 'editar' ? 'Editar gestor' : 'Novo gestor'}
        aoFechar={() => setJanela(null)}
      >
        <GestorForm
          inicial={janela?.tipo === 'editar' ? janela.gestor : undefined}
          restaurantes={restaurantes}
          aoSalvar={salvar}
          aoCancelar={() => setJanela(null)}
        />
      </Modal>

      <ConfirmDialog
        aberto={aDesativar !== null}
        titulo="Desativar gestor"
        mensagem={`Desativar "${aDesativar?.nome ?? ''}"? Ele não conseguirá mais fazer login nem acessar os restaurantes. Você pode reativar depois.`}
        textoConfirmar="Desativar"
        aoConfirmar={confirmarDesativacao}
        aoCancelar={() => setADesativar(null)}
      />
    </div>
  )
}
