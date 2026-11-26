import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '../../api/http'
import CardapioCard from '../../components/cardapios/CardapioCard'
import CardapioForm from '../../components/cardapios/CardapioForm'
import QrCodeCard from '../../components/gestor/QrCodeCard'
import RestauranteForm from '../../components/restaurantes/RestauranteForm'
import Alert from '../../components/ui/Alert'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import EmptyState from '../../components/ui/EmptyState'
import Modal from '../../components/ui/Modal'
import PageHeader from '../../components/ui/PageHeader'
import Spinner from '../../components/ui/Spinner'
import { BadgeStatus } from '../../components/ui/Badge'
import { IconeCopiar } from '../../components/ui/icons'
import { useCardapios } from '../../composables/useCardapios'
import { useCopiar } from '../../composables/useCopiar'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useRestauranteDetalhe } from '../../composables/useRestauranteDetalhe'
import { useToast } from '../../composables/useToast'
import { atualizarMeuRestaurante } from '../../api/meusRestaurantes'
import { ROTAS_GESTOR } from '../../routes'
import type { Cardapio, CardapioInput, RestauranteInput } from '../../types'

type Janela =
  | { tipo: 'novo-cardapio' }
  | { tipo: 'editar-cardapio'; cardapio: Cardapio }
  | { tipo: 'editar-restaurante' }
  | null

/** Um restaurante do gestor e os cardápios dele (criar, editar, ativar/desativar e excluir). */
export default function RestauranteDetalhePage() {
  const { restauranteId = '' } = useParams()
  const { restaurante, carregando, erro, recarregar } = useRestauranteDetalhe(restauranteId)
  const cardapios = useCardapios(restauranteId)
  const toast = useToast()
  const copiar = useCopiar()
  const [janela, setJanela] = useState<Janela>(null)
  const [aExcluir, setAExcluir] = useState<Cardapio | null>(null)

  useDocumentTitle(restaurante?.nome ?? 'Restaurante')

  if (carregando) return <Spinner />
  if (erro || !restaurante) {
    return (
      <div className="pagina">
        <Alert>{erro || 'Restaurante não encontrado.'}</Alert>
        <Link to={ROTAS_GESTOR.restaurantes}>← Voltar para meus restaurantes</Link>
      </div>
    )
  }

  async function salvarCardapio(dados: CardapioInput) {
    if (janela?.tipo === 'editar-cardapio') {
      await cardapios.atualizar(janela.cardapio.id, dados)
      toast.sucesso('Cardápio atualizado.')
    } else {
      await cardapios.criar(dados)
      toast.sucesso('Cardápio criado.')
    }
    setJanela(null)
  }

  async function salvarRestaurante(dados: RestauranteInput) {
    const { nome, descricao, telefone, logoUrl, corPrimaria } = dados
    await atualizarMeuRestaurante(restauranteId, { nome, descricao, telefone, logoUrl, corPrimaria })
    await recarregar()
    toast.sucesso('Restaurante atualizado.')
    setJanela(null)
  }

  /** Ativar/desativar: se a API recusar (ex.: já existe outro ativo), mostramos a mensagem dela. */
  async function alterarAtivo(cardapio: Cardapio) {
    try {
      await cardapios.alterarAtivo(cardapio.id, !cardapio.ativo)
      toast.sucesso(cardapio.ativo ? `"${cardapio.nome}" foi desativado.` : `"${cardapio.nome}" agora é o cardápio ativo.`)
    } catch (e) {
      toast.erro(e instanceof ApiError ? e.message : 'Não foi possível alterar o cardápio.')
    }
  }

  async function confirmarExclusao() {
    if (!aExcluir) return
    try {
      await cardapios.excluir(aExcluir.id)
      toast.sucesso(`"${aExcluir.nome}" foi excluído.`)
    } catch (e) {
      toast.erro(e instanceof ApiError ? e.message : 'Não foi possível excluir o cardápio.')
    }
    setAExcluir(null)
  }

  return (
    <div className="pagina">
      <Link to={ROTAS_GESTOR.restaurantes} className="voltar">
        ← Meus restaurantes
      </Link>

      <PageHeader
        titulo={restaurante.nome}
        descricao={restaurante.descricao ?? undefined}
        acoes={
          <>
            <Button variante="secundario" onClick={() => setJanela({ tipo: 'editar-restaurante' })}>
              Editar restaurante
            </Button>
            <Button onClick={() => setJanela({ tipo: 'novo-cardapio' })}>Novo cardápio</Button>
          </>
        }
      />

      <section className="cartao ficha">
        <div>
          <span className="ficha__rotulo">Status</span>
          <BadgeStatus ativo={restaurante.ativo} />
        </div>
        <div>
          <span className="ficha__rotulo">Telefone</span>
          <span>{restaurante.telefone ?? '—'}</span>
        </div>
        <div>
          <span className="ficha__rotulo">Código público (QR code)</span>
          <button
            type="button"
            className="codigo"
            onClick={() => copiar(restaurante.id, 'Código público copiado.')}
            title="Copiar o código usado no QR code do restaurante"
          >
            <code>{restaurante.id}</code>
            <IconeCopiar width={16} height={16} />
          </button>
        </div>
      </section>

      <QrCodeCard codigo={restaurante.id} nomeArquivo={restaurante.slug} />

      <section>
        <h2 className="secao__titulo">Cardápios</h2>
        <p className="texto-suave secao__ajuda">
          Um restaurante pode ter vários cardápios, mas só um fica ativo por vez. O ativo é o que o cliente vê.
        </p>

        {cardapios.erro && <Alert>{cardapios.erro}</Alert>}
        {cardapios.carregando ? (
          <Spinner />
        ) : cardapios.cardapios.length === 0 ? (
          <EmptyState
            titulo="Este restaurante ainda não tem cardápios"
            descricao="Crie o primeiro cardápio (ex.: Almoço) e ative-o para aparecer no QR code."
            acao={<Button onClick={() => setJanela({ tipo: 'novo-cardapio' })}>Criar cardápio</Button>}
          />
        ) : (
          <div className="grade">
            {cardapios.cardapios.map((c) => (
              <CardapioCard
                key={c.id}
                cardapio={c}
                aoEditar={(cardapio) => setJanela({ tipo: 'editar-cardapio', cardapio })}
                aoAlterarAtivo={alterarAtivo}
                aoExcluir={setAExcluir}
              />
            ))}
          </div>
        )}
      </section>

      <Modal
        aberto={janela?.tipo === 'novo-cardapio' || janela?.tipo === 'editar-cardapio'}
        titulo={janela?.tipo === 'editar-cardapio' ? 'Editar cardápio' : 'Novo cardápio'}
        aoFechar={() => setJanela(null)}
      >
        <CardapioForm
          inicial={janela?.tipo === 'editar-cardapio' ? janela.cardapio : undefined}
          aoSalvar={salvarCardapio}
          aoCancelar={() => setJanela(null)}
        />
      </Modal>

      <Modal aberto={janela?.tipo === 'editar-restaurante'} titulo="Editar restaurante" aoFechar={() => setJanela(null)}>
        <RestauranteForm modo="gestor" inicial={restaurante} aoSalvar={salvarRestaurante} aoCancelar={() => setJanela(null)} />
      </Modal>

      <ConfirmDialog
        aberto={aExcluir !== null}
        titulo="Excluir cardápio"
        mensagem={`Excluir o cardápio "${aExcluir?.nome ?? ''}"? Esta ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        aoConfirmar={confirmarExclusao}
        aoCancelar={() => setAExcluir(null)}
      />
    </div>
  )
}
