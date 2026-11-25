import { useState, type FormEvent } from 'react'
import type { Cardapio, CardapioInput } from '../../types'
import { traduzirErro } from '../../utils/erros'
import { vazioParaNulo } from '../../utils/texto'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import TextAreaField from '../ui/TextAreaField'
import TextField from '../ui/TextField'

interface CardapioFormProps {
  /** presente ao editar; ausente ao criar */
  inicial?: Cardapio
  aoSalvar: (dados: CardapioInput) => Promise<void>
  aoCancelar: () => void
}

/**
 * Formulário de cardápio. Não valida nada: a API decide (nome repetido, só um cardápio ativo por vez...)
 * e cada erro aparece no campo que ela indicar.
 */
export default function CardapioForm({ inicial, aoSalvar, aoCancelar }: CardapioFormProps) {
  const editando = !!inicial
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [descricao, setDescricao] = useState(inicial?.descricao ?? '')
  const [ativo, setAtivo] = useState(inicial?.ativo ?? false)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroGeral('')
    setErros({})
    setEnviando(true)
    try {
      await aoSalvar({ nome, descricao: vazioParaNulo(descricao), ativo })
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
        rotulo="Nome do cardápio"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        erro={erros.nome}
        placeholder="Ex.: Almoço, Jantar, Brunch"
        maxLength={120}
        autoFocus
      />
      <TextAreaField
        rotulo="Descrição (opcional)"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        erro={erros.descricao}
        maxLength={500}
      />

      <div className="campo">
        <label className="checkbox">
          <input type="checkbox" checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
          <span>Cardápio ativo (é o que o cliente vê no QR code)</span>
        </label>
        {erros.ativo && <span className="campo__erro">{erros.ativo}</span>}
      </div>

      <div className="modal__acoes">
        <Button variante="secundario" onClick={aoCancelar} disabled={enviando}>
          Cancelar
        </Button>
        <Button type="submit" carregando={enviando}>
          {editando ? 'Salvar alterações' : 'Criar cardápio'}
        </Button>
      </div>
    </form>
  )
}
