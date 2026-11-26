import { useState, type FormEvent } from 'react'
import type { Categoria, Midia, MidiaArquivoInput, MidiaInput, Produto, ProdutoInput } from '../../types'
import { traduzirErro } from '../../utils/erros'
import { vazioParaNulo } from '../../utils/texto'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import SelectField from '../ui/SelectField'
import TextAreaField from '../ui/TextAreaField'
import TextField from '../ui/TextField'
import ProdutoMidias from './ProdutoMidias'

interface ProdutoFormProps {
  categorias: Categoria[]
  /** categoria selecionada ao criar um produto */
  categoriaInicialId?: string
  /** presente ao editar (versão atual do produto, com as mídias); ausente ao criar */
  produto?: Produto
  aoSalvar: (dados: ProdutoInput) => Promise<void>
  aoAdicionarMidia: (dados: MidiaInput) => Promise<void>
  aoEnviarMidia: (dados: MidiaArquivoInput) => Promise<void>
  aoRemoverMidia: (midia: Midia) => Promise<void>
  aoCancelar: () => void
}

/** "38.9" -> "38,90" (só para exibir; quem converte e valida o valor é a API). */
const precoParaTexto = (valor: number) => valor.toFixed(2).replace('.', ',')

/**
 * Formulário de produto. Não valida nada: os erros exibidos vêm da API, no campo que ela indicar.
 * As mídias (foto e 3D) só aparecem ao editar, pois dependem do produto já existir.
 */
export default function ProdutoForm({
  categorias,
  categoriaInicialId,
  produto,
  aoSalvar,
  aoAdicionarMidia,
  aoEnviarMidia,
  aoRemoverMidia,
  aoCancelar,
}: ProdutoFormProps) {
  const editando = !!produto
  const [categoriaId, setCategoriaId] = useState(produto?.categoriaId ?? categoriaInicialId ?? categorias[0]?.id ?? '')
  const [nome, setNome] = useState(produto?.nome ?? '')
  const [descricao, setDescricao] = useState(produto?.descricao ?? '')
  const [preco, setPreco] = useState(produto ? precoParaTexto(produto.preco) : '')
  const [ordem, setOrdem] = useState(produto ? String(produto.ordem) : '')
  const [ativo, setAtivo] = useState(produto?.ativo ?? true)
  const [disponivel, setDisponivel] = useState(produto?.disponivel ?? true)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroGeral('')
    setErros({})
    setEnviando(true)
    try {
      await aoSalvar({
        categoriaId,
        nome,
        descricao: vazioParaNulo(descricao),
        preco: vazioParaNulo(preco)?.replace(',', '.') ?? null,
        ordem: ordem.trim() === '' ? null : Number(ordem),
        ativo,
        disponivel,
      })
    } catch (e) {
      const { geral, campos } = traduzirErro(e)
      setErroGeral(geral)
      setErros(campos)
    } finally {
      setEnviando(false)
    }
  }

  return (
    <div className={produto ? 'produto-form produto-form--duas-colunas' : 'produto-form'}>
      <form className="formulario" onSubmit={enviar} noValidate>
        {erroGeral && <Alert>{erroGeral}</Alert>}

        <TextField
          rotulo="Nome do produto"
          value={nome}
          onChange={(e) => setNome(e.target.value)}
          erro={erros.nome}
          maxLength={120}
          autoFocus={!editando}
        />
        <SelectField
          rotulo="Categoria"
          value={categoriaId}
          onChange={(e) => setCategoriaId(e.target.value)}
          opcoes={categorias.map((c) => ({ valor: c.id, rotulo: c.nome }))}
          erro={erros.categoriaId}
        />
        <TextAreaField
          rotulo="Descrição (opcional)"
          value={descricao}
          onChange={(e) => setDescricao(e.target.value)}
          erro={erros.descricao}
          maxLength={1000}
          rows={3}
        />
        <div className="formulario__linha">
          <TextField
            rotulo="Preço (R$)"
            value={preco}
            onChange={(e) => setPreco(e.target.value)}
            erro={erros.preco}
            inputMode="decimal"
            placeholder="0,00"
          />
          <TextField
            rotulo="Ordem (opcional)"
            type="number"
            min={0}
            value={ordem}
            onChange={(e) => setOrdem(e.target.value)}
            erro={erros.ordem}
          />
        </div>
        <label className="checkbox">
          <input type="checkbox" checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
          <span>Produto visível para o cliente</span>
        </label>
        <label className="checkbox">
          <input type="checkbox" checked={disponivel} onChange={(e) => setDisponivel(e.target.checked)} />
          <span>Disponível (desmarque para marcar como &quot;em falta&quot;)</span>
        </label>

        <div className="modal__acoes">
          <Button variante="secundario" onClick={aoCancelar} disabled={enviando}>
            {editando ? 'Fechar' : 'Cancelar'}
          </Button>
          <Button type="submit" carregando={enviando}>
            {editando ? 'Salvar alterações' : 'Criar produto'}
          </Button>
        </div>
      </form>

      {produto && (
        <ProdutoMidias
          midias={produto.midias}
          aoAdicionar={aoAdicionarMidia}
          aoEnviar={aoEnviarMidia}
          aoRemover={aoRemoverMidia}
        />
      )}
    </div>
  )
}
