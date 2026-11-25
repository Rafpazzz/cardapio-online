import { useState, type FormEvent } from 'react'
import type { Restaurante, RestauranteInput } from '../../types'
import { traduzirErro } from '../../utils/erros'
import { gerarSlug, vazioParaNulo } from '../../utils/texto'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import TextAreaField from '../ui/TextAreaField'
import TextField from '../ui/TextField'

interface RestauranteFormProps {
  /** admin: edita slug e status; gestor: só os dados do restaurante (o slug é gerado pela API) */
  modo: 'admin' | 'gestor'
  /** presente ao editar; ausente ao criar */
  inicial?: Restaurante
  /** no modo gestor, slug e ativo são ignorados pela tela que salva */
  aoSalvar: (dados: RestauranteInput) => Promise<void>
  aoCancelar: () => void
}

const COR_VALIDA = /^#[0-9a-fA-F]{6}$/
const COR_PADRAO = '#e63946'

/**
 * Formulário de restaurante. Não valida nada por conta própria: os erros exibidos vêm da API,
 * cada um no campo que ela indicou.
 */
export default function RestauranteForm({ modo, inicial, aoSalvar, aoCancelar }: RestauranteFormProps) {
  const editando = !!inicial
  const admin = modo === 'admin'
  const [nome, setNome] = useState(inicial?.nome ?? '')
  const [slug, setSlug] = useState(inicial?.slug ?? '')
  const [slugManual, setSlugManual] = useState(editando) // ao criar (admin), o slug acompanha o nome até ser editado
  const [descricao, setDescricao] = useState(inicial?.descricao ?? '')
  const [telefone, setTelefone] = useState(inicial?.telefone ?? '')
  const [logoUrl, setLogoUrl] = useState(inicial?.logoUrl ?? '')
  const [cor, setCor] = useState(inicial?.corPrimaria ?? '')
  const [ativo, setAtivo] = useState(inicial?.ativo ?? true)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  function aoMudarNome(valor: string) {
    setNome(valor)
    if (admin && !slugManual) setSlug(gerarSlug(valor))
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroGeral('')
    setErros({})
    setEnviando(true)
    try {
      await aoSalvar({
        nome,
        slug,
        descricao: vazioParaNulo(descricao),
        telefone: vazioParaNulo(telefone),
        logoUrl: vazioParaNulo(logoUrl),
        corPrimaria: vazioParaNulo(cor),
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
        rotulo="Nome do restaurante"
        value={nome}
        onChange={(e) => aoMudarNome(e.target.value)}
        erro={erros.nome}
        maxLength={120}
        autoFocus
      />
      {admin && (
        <TextField
          rotulo="Slug"
          value={slug}
          onChange={(e) => {
            setSlugManual(true)
            setSlug(e.target.value)
          }}
          erro={erros.slug}
          dica="Identificação interna do restaurante (não é o endereço público)."
          maxLength={80}
        />
      )}
      <TextAreaField
        rotulo="Descrição (opcional)"
        value={descricao}
        onChange={(e) => setDescricao(e.target.value)}
        erro={erros.descricao}
        maxLength={500}
      />
      <div className="formulario__linha">
        <TextField
          rotulo="Telefone (opcional)"
          value={telefone}
          onChange={(e) => setTelefone(e.target.value)}
          erro={erros.telefone}
          maxLength={20}
          inputMode="tel"
        />
        <div className="campo">
          <label htmlFor="cor-restaurante">Cor principal (opcional)</label>
          <div className="campo__cor">
            <input
              type="color"
              aria-label="Escolher cor"
              value={COR_VALIDA.test(cor) ? cor : COR_PADRAO}
              onChange={(e) => setCor(e.target.value)}
            />
            <input
              id="cor-restaurante"
              value={cor}
              onChange={(e) => setCor(e.target.value)}
              placeholder="#e63946"
              maxLength={7}
              aria-invalid={!!erros.corPrimaria}
            />
          </div>
          {erros.corPrimaria && <span className="campo__erro">{erros.corPrimaria}</span>}
        </div>
      </div>
      <TextField
        rotulo="URL da logo (opcional)"
        value={logoUrl}
        onChange={(e) => setLogoUrl(e.target.value)}
        erro={erros.logoUrl}
        maxLength={500}
        inputMode="url"
      />

      {admin && editando && (
        <label className="checkbox">
          <input type="checkbox" checked={ativo} onChange={(e) => setAtivo(e.target.checked)} />
          <span>Restaurante ativo (aparece no cardápio público)</span>
        </label>
      )}

      <div className="modal__acoes">
        <Button variante="secundario" onClick={aoCancelar} disabled={enviando}>
          Cancelar
        </Button>
        <Button type="submit" carregando={enviando}>
          {editando ? 'Salvar alterações' : 'Cadastrar restaurante'}
        </Button>
      </div>
    </form>
  )
}
