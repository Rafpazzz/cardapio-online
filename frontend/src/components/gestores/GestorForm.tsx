import { useState, type FormEvent } from 'react'
import type { Gestor, Restaurante } from '../../types'
import { traduzirErro } from '../../utils/erros'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import CheckboxGroup from '../ui/CheckboxGroup'
import TextField from '../ui/TextField'

export interface GestorFormValores {
  nome: string
  email: string
  /** vazio ao editar significa "manter a senha atual" */
  senha: string
  ativo: boolean
  restauranteIds: string[]
}

interface GestorFormProps {
  /** presente ao editar; ausente ao criar */
  inicial?: Gestor
  restaurantes: Restaurante[]
  aoSalvar: (valores: GestorFormValores) => Promise<void>
  aoCancelar: () => void
}

/** Formulário de gestor. Os erros exibidos vêm da API, no campo que ela indicou (o front não valida). */
export default function GestorForm({ inicial, restaurantes, aoSalvar, aoCancelar }: GestorFormProps) {
  const editando = !!inicial
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [email, setEmail] = useState(inicial?.email ?? '')
  const [senha, setSenha] = useState('')
  const [ativo, setAtivo] = useState(inicial?.ativo ?? true)
  const [vinculos, setVinculos] = useState<string[]>(inicial?.restaurantes.map((r) => r.id) ?? [])
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroGeral('')
    setErros({})
    setEnviando(true)
    try {
      await aoSalvar({ nome, email, senha, ativo, restauranteIds: vinculos })
    } catch (e) {
      const { geral, campos } = traduzirErro(e)
      setErroGeral(geral)
      setErros(campos)
      setEnviando(false)
    }
  }

  const opcoes = restaurantes.map((r) => ({
    valor: r.id,
    rotulo: r.nome,
    detalhe: r.ativo ? undefined : 'inativo',
  }))

  return (
    <form className="formulario" onSubmit={enviar} noValidate>
      {erroGeral && <Alert>{erroGeral}</Alert>}

      <TextField
        rotulo="Nome"
        value={nome}
        onChange={(e) => setNome(e.target.value)}
        erro={erros.nome}
        maxLength={120}
        autoComplete="off"
        autoFocus
      />
      <TextField
        rotulo="E-mail"
        type="email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        erro={erros.email}
        maxLength={180}
        autoComplete="off"
      />
      <TextField
        rotulo={editando ? 'Nova senha (opcional)' : 'Senha'}
        type="password"
        value={senha}
        onChange={(e) => setSenha(e.target.value)}
        erro={erros.senha}
        dica={editando ? 'Deixe em branco para manter a senha atual.' : undefined}
        maxLength={72}
        autoComplete="new-password"
      />

      <CheckboxGroup
        legenda="Restaurantes que este gestor administra"
        opcoes={opcoes}
        selecionados={vinculos}
        aoMudar={setVinculos}
        vazio="Nenhum restaurante cadastrado ainda."
      />
      {erros.restauranteIds && <span className="campo__erro">{erros.restauranteIds}</span>}

      {editando && (
        <label className="checkbox">
          <input type="checkbox" checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
          <span>Gestor ativo (pode fazer login)</span>
        </label>
      )}

      <div className="modal__acoes">
        <Button variante="secundario" onClick={aoCancelar} disabled={enviando}>
          Cancelar
        </Button>
        <Button type="submit" carregando={enviando}>
          {editando ? 'Salvar alterações' : 'Cadastrar gestor'}
        </Button>
      </div>
    </form>
  )
}
