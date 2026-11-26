import { useState, type FormEvent } from 'react'
import type { Categoria, CategoriaInput } from '../../types'
import { traduzirErro } from '../../utils/erros'
import { vazioParaNulo } from '../../utils/texto'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import TextAreaField from '../ui/TextAreaField'
import TextField from '../ui/TextField'

interface CategoriaFormProps {
  /** presente ao editar; ausente ao criar */
  inicial?: Categoria
  aoSalvar: (dados: CategoriaInput) => Promise<void>
  aoCancelar: () => void
}

/** Formulário de categoria. Não valida: os erros exibidos vêm da API, no campo que ela indicar. */
export default function CategoriaForm({ inicial, aoSalvar, aoCancelar }: CategoriaFormProps) {
  const editando = !!inicial
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [descricao, setDescricao] = useState(inicial?.descricao ?? '')
  const [ordem, setOrdem] = useState(inicial ? String(inicial.ordem) : '')
  const [ativo, setAtivo] = useState(inicial?.ativo ?? true)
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
        nome,
        descricao: vazioParaNulo(descricao),
        ordem: ordem.trim() === '' ? null : Number(ordem),
        ativo,
      })
    } catch (e) {
      const { geral, campos } = traduzirErro(e)
      setErroGeral(geral)
      setErros(campos)
      setEnviando(false)
    }
  }

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {erroGeral && <Alert>{erroGeral}</Alert>}

      <TextField
        rotulo="Nome da categoria"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        erro={erros.nome}
        placeholder="Ex.: Massas, Bebidas, Sobremesas"
        maxLength={80}
        autoFocus
      />
      <TextAreaField
        rotulo="Descrição (opcional)"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        erro={erros.descricao}
        maxLength={300}
      />
      <TextField
        rotulo="Ordem de exibição (opcional)"
        type="number"
        min={0}
        value={ordem}
        onChange={(e) => setOrdem(e.target.value)}
        erro={erros.ordem}
        dica="Categorias com número menor aparecem primeiro."
      />
      <label className="checkbox">
        <input type="checkbox" checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
        <span>Categoria visível para o cliente</span>
      </label>

      <div className="modal__acoes">
        <Button variante="secundario" onClick={aoCancelar} disabled={enviando}>
          Cancelar
        </Button>
        <Button type="submit" carregando={enviando}>
          {editando ? 'Salvar alterações' : 'Criar categoria'}
        </Button>
      </div>
    </form>
  )
}
