import { useState } from 'react'
import type { Midia, MidiaInput, TipoMidia } from '../../types'
import { traduzirErro } from '../../utils/erros'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import SelectField from '../ui/SelectField'
import TextField from '../ui/TextField'

const ROTULO_TIPO: Record<TipoMidia, string> = {
  IMAGEM: 'Foto (2D)',
  MODELO_GLB: 'Modelo 3D (.glb)',
  MODELO_USDZ: 'Modelo para iPhone (.usdz)',
}

const OPCOES_TIPO = (Object.keys(ROTULO_TIPO) as TipoMidia[]).map((valor) => ({ valor, rotulo: ROTULO_TIPO[valor] }))

interface ProdutoMidiasProps {
  midias: Midia[]
  aoAdicionar: (dados: MidiaInput) => Promise<void>
  aoRemover: (midia: Midia) => Promise<void>
}

/**
 * Fotos e modelos 3D de um produto, registrados por URL. A primeira de cada tipo vira a principal
 * (regra da API). Não é um <form> porque fica dentro do formulário do produto.
 */
export default function ProdutoMidias({ midias, aoAdicionar, aoRemover }: ProdutoMidiasProps) {
  const [tipo, setTipo] = useState<TipoMidia>('IMAGEM')
  const [url, setUrl] = useState('')
  const [principal, setPrincipal] = useState(false)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [ocupado, setOcupado] = useState(false)

  async function adicionar() {
    setErroGeral('')
    setErros({})
    setOcupado(true)
    try {
      await aoAdicionar({ tipo, url, principal })
      setUrl('')
      setPrincipal(false)
    } catch (e) {
      const { geral, campos } = traduzirErro(e)
      setErroGeral(geral)
      setErros(campos)
    } finally {
      setOcupado(false)
    }
  }

  async function remover(midia: Midia) {
    setErroGeral('')
    setOcupado(true)
    try {
      await aoRemover(midia)
    } catch (e) {
      setErroGeral(traduzirErro(e).geral)
    } finally {
      setOcupado(false)
    }
  }

  return (
    <fieldset className="midias">
      <legend>Fotos e modelos 3D</legend>

      {midias.length === 0 ? (
        <p className="texto-suave">Nenhuma mídia ainda. Adicione a foto e, se tiver, o modelo 3D.</p>
      ) : (
        <ul className="midias__lista">
          {midias.map((m) => (
            <li key={m.id} className="midias__item">
              <span className="midias__tipo">{ROTULO_TIPO[m.tipo]}</span>
              <span className="midias__url" title={m.url}>
                {m.url}
              </span>
              {m.principal && <span className="badge badge--sucesso">Principal</span>}
              <Button variante="perigo" tamanho="pequeno" onClick={() => remover(m)} disabled={ocupado}>
                Remover
              </Button>
            </li>
          ))}
        </ul>
      )}

      {erroGeral && <Alert>{erroGeral}</Alert>}

      <div className="midias__nova">
        <SelectField
          rotulo="Tipo"
          value={tipo}
          onChange={(e) => setTipo(e.target.value as TipoMidia)}
          opcoes={OPCOES_TIPO}
          erro={erros.tipo}
        />
        <TextField
          rotulo="URL do arquivo"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          erro={erros.url}
          placeholder="https://... ou /modelos/prato.glb"
          maxLength={500}
          inputMode="url"
        />
      </div>
      <label className="checkbox">
        <input type="checkbox" checked={principal} onChange={(e) => setPrincipal(e.target.checked)} />
        <span>Tornar principal deste tipo</span>
      </label>
      <div>
        <Button variante="secundario" tamanho="pequeno" onClick={adicionar} carregando={ocupado}>
          Adicionar mídia
        </Button>
      </div>
    </fieldset>
  )
}
