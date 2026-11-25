import { useState } from 'react'
import RestauranteCard from '../../components/gestor/RestauranteCard'
import RestauranteForm from '../../components/restaurantes/RestauranteForm'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import EmptyState from '../../components/ui/EmptyState'
import Modal from '../../components/ui/Modal'
import PageHeader from '../../components/ui/PageHeader'
import Spinner from '../../components/ui/Spinner'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useMeusRestaurantes } from '../../composables/useMeusRestaurantes'
import { useToast } from '../../composables/useToast'
import type { Restaurante, RestauranteInput } from '../../types'

type Janela = { tipo: 'novo' } | { tipo: 'editar'; restaurante: Restaurante } | null

/** Restaurantes do gestor: cadastrar um novo, editar os dados e abrir os cardápios de cada um. */
export default function GestorRestaurantesPage() {
  useDocumentTitle('Meus restaurantes')
  const { restaurantes, carregando, erro, criar, atualizar } = useMeusRestaurantes()
  const toast = useToast()
  const [janela, setJanela] = useState<Janela>(null)

  async function salvar(dados: RestauranteInput) {
    // o slug e o status não são do gestor: a API gera o slug e mantém o status
    const { nome, descricao, telefone, logoUrl, corPrimaria } = dados
    const campos = { nome, descricao, telefone, logoUrl, corPrimaria }
    if (janela?.tipo === 'editar') {
      await atualizar(janela.restaurante.id, campos)
      toast.sucesso('Restaurante atualizado.')
    } else {
      await criar(campos)
      toast.sucesso('Restaurante cadastrado.')
    }
    setJanela(null)
  }

  return (
    <div className="pagina">
      <PageHeader
        titulo="Meus restaurantes"
        descricao="Os restaurantes que você administra. Dentro de cada um ficam os cardápios."
        acoes={<Button onClick={() => setJanela({ tipo: 'novo' })}>Novo restaurante</Button>}
      />

      {erro && <Alert>{erro}</Alert>}
      {carregando ? (
        <Spinner />
      ) : restaurantes.length === 0 ? (
        <EmptyState
          titulo="Você ainda não tem restaurantes"
          descricao="Cadastre o seu primeiro restaurante para começar a criar cardápios."
          acao={<Button onClick={() => setJanela({ tipo: 'novo' })}>Cadastrar restaurante</Button>}
        />
      ) : (
        <div className="grade">
          {restaurantes.map((r) => (
            <RestauranteCard
              key={r.id}
              restaurante={r}
              aoEditar={(restaurante) => setJanela({ tipo: 'editar', restaurante })}
            />
          ))}
        </div>
      )}

      <Modal
        aberto={janela !== null}
        titulo={janela?.tipo === 'editar' ? 'Editar restaurante' : 'Novo restaurante'}
        aoFechar={() => setJanela(null)}
      >
        <RestauranteForm
          modo="gestor"
          inicial={janela?.tipo === 'editar' ? janela.restaurante : undefined}
          aoSalvar={salvar}
          aoCancelar={() => setJanela(null)}
        />
      </Modal>
    </div>
  )
}
