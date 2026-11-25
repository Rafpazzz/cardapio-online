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

type Erros = Partial<Record<'nome' | 'email' | 'senha', string>>

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

export default function GestorForm({ inicial, restaurantes, aoSalvar, aoCancelar }: GestorFormProps) {
  const editando = !!inicial
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [email, setEmail] = useState(inicial?.email ?? '')
  const [senha, setSenha] = useState('')
  const [ativo, setAtivo] = useState(inicial?.ativo ?? true)
  const [vinculos, setVinculos] = useState<string[]>(inicial?.restaurantes.map((r) => r.id) ?? [])
  const [erros, setErros] = useState<Erros>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  function validar(): Erros {
    const e: Erros = {}
    if (!nome.trim()) e.nome = 'Informe o nome.'
    if (!EMAIL_VALIDO.test(email.trim())) e.email = 'Informe um e-mail válido.'
    if (!editando && senha.length < 8) e.senha = 'A senha deve ter pelo menos 8 caracteres.'
    else if (editando && senha && senha.length < 8) e.senha = 'A nova senha deve ter pelo menos 8 caracteres.'
    else if (senha.length > 72) e.senha = 'A senha deve ter no máximo 72 caracteres.'
    return e
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroGeral('')
    const encontrados = validar()
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return

    setEnviando(true)
    try {
      await aoSalvar({ nome: nome.trim(), email: email.trim(), senha, ativo, restauranteIds: vinculos })
    } catch (e) {
      const { geral, campos } = traduzirErro(e, { email: 'Este e-mail já está em uso por outro usuário.' })
      setErroGeral(geral)
      setErros(campos as Erros)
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
        dica={editando ? 'Deixe em branco para manter a senha atual.' : 'Mínimo de 8 caracteres.'}
        maxLength={72}
        autoComplete="new-password"
      />

      <CheckboxGroup
        legenda="Restaurantes que este gestor administra"
        opcoes={opcoes}
        selecionados={vinculos}
        aoMudar={setVinculos}
        vazio="Nenhum restaurante cadastrado ainda. Cadastre um restaurante primeiro para vincular."
      />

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
