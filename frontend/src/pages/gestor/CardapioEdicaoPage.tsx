import { useState } from 'react'
import { Link, useParams } from 'react-router-dom'
import { ApiError } from '../../api/http'
import CardapioForm from '../../components/cardapios/CardapioForm'
import CategoriaForm from '../../components/categorias/CategoriaForm'
import CategoriaSecao from '../../components/categorias/CategoriaSecao'
import ProdutoForm from '../../components/produtos/ProdutoForm'
import Alert from '../../components/ui/Alert'
import { BadgeStatus } from '../../components/ui/Badge'
import Button from '../../components/ui/Button'
import ConfirmDialog from '../../components/ui/ConfirmDialog'
import EmptyState from '../../components/ui/EmptyState'
import Modal from '../../components/ui/Modal'
import PageHeader from '../../components/ui/PageHeader'
import Spinner from '../../components/ui/Spinner'
import { useCardapio } from '../../composables/useCardapio'
import { useCategorias } from '../../composables/useCategorias'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { useProdutos } from '../../composables/useProdutos'
import { useToast } from '../../composables/useToast'
import { ROTAS_GESTOR } from '../../routes'
import type {
  Categoria,
  CardapioInput,
  CategoriaInput,
  MidiaArquivoInput,
  MidiaInput,
  Midia,
  Produto,
  ProdutoInput,
} from '../../types'

type Janela =
  | { tipo: 'dados-cardapio' }
  | { tipo: 'nova-categoria' }
  | { tipo: 'editar-categoria'; categoria: Categoria }
  | { tipo: 'novo-produto'; categoriaId: string }
  | { tipo: 'editar-produto'; produtoId: string }
  | null

const mensagemDe = (e: unknown, padrao: string) => (e instanceof ApiError ? e.message : padrao)

/**
 * Edição de um cardápio: suas categorias e, dentro delas, os produtos (com foto e modelo 3D).
 * É aberta pelo botão "Editar" do cardápio. As regras e os erros vêm todos da API.
 */
export default function CardapioEdicaoPage() {
  const { restauranteId = '', cardapioId = '' } = useParams()
  const cardapio = useCardapio(restauranteId, cardapioId)
  const categorias = useCategorias(restauranteId, cardapioId)
  const produtos = useProdutos(restauranteId, cardapioId)
  const toast = useToast()
  const [janela, setJanela] = useState<Janela>(null)
  const [categoriaAExcluir, setCategoriaAExcluir] = useState<Categoria | null>(null)
  const [produtoAExcluir, setProdutoAExcluir] = useState<Produto | null>(null)

  useDocumentTitle(cardapio.cardapio?.nome ?? 'Cardápio')

  const voltar = (
    <Link to={ROTAS_GESTOR.restaurante(restauranteId)} className="voltar">
      ← Voltar ao restaurante
    </Link>
  )

  if (cardapio.carregando) return <Spinner />
  if (cardapio.erro || !cardapio.cardapio) {
    return (
      <div className="pagina">
        <Alert>{cardapio.erro || 'Cardápio não encontrado.'}</Alert>
        {voltar}
      </div>
    )
  }
  const atual = cardapio.cardapio
  const produtoEmEdicao =
    janela?.tipo === 'editar-produto' ? produtos.produtos.find((p) => p.id === janela.produtoId) : undefined

  // ---------- ações ----------

  async function salvarDadosDoCardapio(dados: CardapioInput) {
    await cardapio.atualizar(dados)
    toast.sucesso('Cardápio atualizado.')
    setJanela(null)
  }

  async function alternarAtivo() {
    try {
      await cardapio.alterarAtivo(!atual.ativo)
      toast.sucesso(atual.ativo ? 'Cardápio desativado.' : 'Este agora é o cardápio ativo.')
    } catch (e) {
      toast.erro(mensagemDe(e, 'Não foi possível alterar o cardápio.'))
    }
  }

  async function salvarCategoria(dados: CategoriaInput) {
    if (janela?.tipo === 'editar-categoria') {
      await categorias.atualizar(janela.categoria.id, dados)
      toast.sucesso('Categoria atualizada.')
    } else {
      await categorias.criar(dados)
      toast.sucesso('Categoria criada.')
    }
    setJanela(null)
  }

  async function excluirCategoria() {
    if (!categoriaAExcluir) return
    try {
      await categorias.excluir(categoriaAExcluir.id)
      toast.sucesso(`"${categoriaAExcluir.nome}" foi excluída.`)
    } catch (e) {
      toast.erro(mensagemDe(e, 'Não foi possível excluir a categoria.'))
    }
    setCategoriaAExcluir(null)
  }

  async function salvarProduto(dados: ProdutoInput) {
    if (janela?.tipo === 'editar-produto') {
      await produtos.atualizar(janela.produtoId, dados)
      toast.sucesso('Produto atualizado.')
      setJanela(null)
    } else {
      const criado = await produtos.criar(dados)
      toast.sucesso('Produto criado. Agora você pode adicionar a foto e o modelo 3D.')
      setJanela({ tipo: 'editar-produto', produtoId: criado.id }) // segue para a edição, onde ficam as mídias
    }
  }

  async function alterarEmFalta(produto: Produto) {
    try {
      await produtos.alterarEmFalta(produto.id, !produto.disponivel)
      toast.sucesso(produto.disponivel ? `"${produto.nome}" marcado em falta.` : `"${produto.nome}" voltou ao estoque.`)
    } catch (e) {
      toast.erro(mensagemDe(e, 'Não foi possível alterar o produto.'))
    }
  }

  async function excluirProduto() {
    if (!produtoAExcluir) return
    try {
      await produtos.excluir(produtoAExcluir.id)
      toast.sucesso(`"${produtoAExcluir.nome}" foi excluído.`)
    } catch (e) {
      toast.erro(mensagemDe(e, 'Não foi possível excluir o produto.'))
    }
    setProdutoAExcluir(null)
  }

  const adicionarMidia = async (dados: MidiaInput) => {
    if (janela?.tipo !== 'editar-produto') return
    await produtos.incluirMidia(janela.produtoId, dados)
    toast.sucesso('Mídia adicionada.')
  }

  const enviarMidia = async (dados: MidiaArquivoInput) => {
    if (janela?.tipo !== 'editar-produto') return
    await produtos.incluirMidiaArquivo(janela.produtoId, dados)
    toast.sucesso('Mídia adicionada.')
  }

  const removerMidia = async (midia: Midia) => {
    if (janela?.tipo !== 'editar-produto') return
    await produtos.excluirMidia(janela.produtoId, midia.id)
    toast.sucesso('Mídia removida.')
  }

  const carregando = categorias.carregando || produtos.carregando
  const erro = categorias.erro || produtos.erro

  return (
    <div className="pagina">
      {voltar}

      <PageHeader
        titulo={atual.nome}
        descricao={atual.descricao ?? undefined}
        acoes={
          <>
            <Button variante="secundario" onClick={() => setJanela({ tipo: 'dados-cardapio' })}>
              Editar dados
            </Button>
            <Button variante={atual.ativo ? 'secundario' : 'primario'} onClick={alternarAtivo}>
              {atual.ativo ? 'Desativar cardápio' : 'Ativar cardápio'}
            </Button>
          </>
        }
      />

      <section className="cartao ficha">
        <div>
          <span className="ficha__rotulo">Status</span>
          <BadgeStatus ativo={atual.ativo} />
        </div>
        <div>
          <span className="ficha__rotulo">Conteúdo</span>
          <span>
            {categorias.categorias.length} categoria(s) · {produtos.produtos.length} produto(s)
          </span>
        </div>
        {atual.ativo && (
          <div>
            <span className="ficha__rotulo">Como o cliente vê</span>
            <a href={`/r/${restauranteId}`} target="_blank" rel="noreferrer">
              Abrir o cardápio público
            </a>
          </div>
        )}
      </section>

      <div className="barra-lista">
        <h2 className="secao__titulo secao__titulo--sem-margem">Categorias e produtos</h2>
        <Button onClick={() => setJanela({ tipo: 'nova-categoria' })}>Nova categoria</Button>
      </div>

      {erro && <Alert>{erro}</Alert>}
      {carregando ? (
        <Spinner />
      ) : categorias.categorias.length === 0 ? (
        <EmptyState
          titulo="Este cardápio ainda não tem categorias"
          descricao="Crie uma categoria (ex.: Massas, Bebidas) e depois cadastre os produtos dentro dela."
          acao={<Button onClick={() => setJanela({ tipo: 'nova-categoria' })}>Criar categoria</Button>}
        />
      ) : (
        <div className="cat-lista">
          {categorias.categorias.map((categoria) => (
            <CategoriaSecao
              key={categoria.id}
              categoria={categoria}
              produtos={produtos.produtos.filter((p) => p.categoriaId === categoria.id)}
              aoEditarCategoria={(c) => setJanela({ tipo: 'editar-categoria', categoria: c })}
              aoExcluirCategoria={setCategoriaAExcluir}
              aoNovoProduto={(c) => setJanela({ tipo: 'novo-produto', categoriaId: c.id })}
              aoEditarProduto={(p) => setJanela({ tipo: 'editar-produto', produtoId: p.id })}
              aoAlterarEmFalta={alterarEmFalta}
              aoExcluirProduto={setProdutoAExcluir}
            />
          ))}
        </div>
      )}

      <Modal aberto={janela?.tipo === 'dados-cardapio'} titulo="Editar dados do cardápio" aoFechar={() => setJanela(null)}>
        <CardapioForm inicial={atual} aoSalvar={salvarDadosDoCardapio} aoCancelar={() => setJanela(null)} />
      </Modal>

      <Modal
        aberto={janela?.tipo === 'nova-categoria' || janela?.tipo === 'editar-categoria'}
        titulo={janela?.tipo === 'editar-categoria' ? 'Editar categoria' : 'Nova categoria'}
        aoFechar={() => setJanela(null)}
      >
        <CategoriaForm
          inicial={janela?.tipo === 'editar-categoria' ? janela.categoria : undefined}
          aoSalvar={salvarCategoria}
          aoCancelar={() => setJanela(null)}
        />
      </Modal>

      <Modal
        aberto={janela?.tipo === 'novo-produto' || (janela?.tipo === 'editar-produto' && !!produtoEmEdicao)}
        titulo={janela?.tipo === 'novo-produto' ? 'Novo produto' : 'Editar produto'}
        larga={janela?.tipo === 'editar-produto'}
        aoFechar={() => setJanela(null)}
      >
        <ProdutoForm
          key={janela?.tipo === 'editar-produto' ? janela.produtoId : 'novo'}
          categorias={categorias.categorias}
          categoriaInicialId={janela?.tipo === 'novo-produto' ? janela.categoriaId : undefined}
          produto={produtoEmEdicao}
          aoSalvar={salvarProduto}
          aoAdicionarMidia={adicionarMidia}
          aoEnviarMidia={enviarMidia}
          aoRemoverMidia={removerMidia}
          aoCancelar={() => setJanela(null)}
        />
      </Modal>

      <ConfirmDialog
        aberto={categoriaAExcluir !== null}
        titulo="Excluir categoria"
        mensagem={`Excluir a categoria "${categoriaAExcluir?.nome ?? ''}"? Esta ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        aoConfirmar={excluirCategoria}
        aoCancelar={() => setCategoriaAExcluir(null)}
      />
      <ConfirmDialog
        aberto={produtoAExcluir !== null}
        titulo="Excluir produto"
        mensagem={`Excluir o produto "${produtoAExcluir?.nome ?? ''}", com as suas fotos e modelos? Esta ação não pode ser desfeita.`}
        textoConfirmar="Excluir"
        aoConfirmar={excluirProduto}
        aoCancelar={() => setProdutoAExcluir(null)}
      />
    </div>
  )
}
