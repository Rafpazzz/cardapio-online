import { useId, useState } from 'react'
import type { Midia, MidiaArquivoInput, MidiaInput, TipoMidia } from '../../types'
import { traduzirErro } from '../../utils/erros'
import Alert from '../ui/Alert'
import Button from '../ui/Button'
import Campo, { descricaoDoCampo } from '../ui/Campo'
import SelectField from '../ui/SelectField'
import TextField from '../ui/TextField'

const ROTULO_TIPO: Record<TipoMidia, string> = {
  IMAGEM: 'Foto (2D)',
  MODELO_GLB: 'Modelo 3D (.glb)',
  MODELO_USDZ: 'Modelo para iPhone (.usdz)',
}

const OPCOES_TIPO = (Object.keys(ROTULO_TIPO) as TipoMidia[]).map((valor) => ({ valor, rotulo: ROTULO_TIPO[valor] }))

/** Tipos de arquivo que o seletor do dispositivo mostra (a API confere o conteúdo de novo). */
const ACEITA: Record<TipoMidia, string> = {
  IMAGEM: 'image/jpeg,image/png,image/webp,.jpg,.jpeg,.png,.webp',
  MODELO_GLB: '.glb,model/gltf-binary',
  MODELO_USDZ: '.usdz,model/vnd.usdz+zip',
}

type Origem = 'arquivo' | 'url'

interface ProdutoMidiasProps {
  midias: Midia[]
  aoAdicionar: (dados: MidiaInput) => Promise<void>
  aoEnviar: (dados: MidiaArquivoInput) => Promise<void>
  aoRemover: (midia: Midia) => Promise<void>
}

function tamanhoLegivel(bytes: number) {
  return bytes >= 1024 * 1024 ? `${(bytes / (1024 * 1024)).toFixed(1)} MB` : `${Math.max(1, Math.round(bytes / 1024))} KB`
}

/**
 * Fotos e modelos 3D de um produto: enviados do dispositivo do gestor ou registrados por URL. A primeira de
 * cada tipo vira a principal (regra da API). Não é um <form> porque fica dentro do formulário do produto.
 */
export default function ProdutoMidias({ midias, aoAdicionar, aoEnviar, aoRemover }: ProdutoMidiasProps) {
  const idArquivo = useId()
  const [origem, setOrigem] = useState<Origem>('arquivo')
  const [tipo, setTipo] = useState<TipoMidia>('IMAGEM')
  const [url, setUrl] = useState('')
  const [arquivo, setArquivo] = useState<File | null>(null)
  const [versaoInput, setVersaoInput] = useState(0) // remonta o <input type="file"> para limpar a escolha
  const [principal, setPrincipal] = useState(false)
  const [erros, setErros] = useState<Record<string, string>>({})
  const [erroGeral, setErroGeral] = useState('')
  const [ocupado, setOcupado] = useState(false)

  async function adicionar() {
    setErroGeral('')
    setErros({})
    setOcupado(true)
    try {
      if (origem === 'arquivo') {
        // sem arquivo escolhido a API responde com o erro do campo "arquivo"
        await aoEnviar({ tipo, arquivo: arquivo as File, principal })
        setArquivo(null)
        setVersaoInput((v) => v + 1)
      } else {
        await aoAdicionar({ tipo, url, principal })
        setUrl('')
      }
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
          onChange={(e) => {
            setTipo(e.target.value as TipoMidia)
            setArquivo(null)
            setVersaoInput((v) => v + 1)
          }}
          opcoes={OPCOES_TIPO}
          erro={erros.tipo}
        />
        <div className="midias__origem" role="radiogroup" aria-label="De onde vem o arquivo">
          <label className="checkbox">
            <input type="radio" name="origem-midia" checked={origem === 'arquivo'} onChange={() => setOrigem('arquivo')} />
            <span>Enviar do meu dispositivo</span>
          </label>
          <label className="checkbox">
            <input type="radio" name="origem-midia" checked={origem === 'url'} onChange={() => setOrigem('url')} />
            <span>Usar um link (URL)</span>
          </label>
        </div>
      </div>

      {origem === 'arquivo' ? (
        <Campo
          id={idArquivo}
          rotulo={ROTULO_TIPO[tipo]}
          erro={erros.arquivo}
          dica={arquivo ? `${arquivo.name} (${tamanhoLegivel(arquivo.size)})` : 'Escolha o arquivo no celular ou no computador.'}
        >
          <input
            key={versaoInput}
            id={idArquivo}
            type="file"
            className="midias__arquivo"
            accept={ACEITA[tipo]}
            onChange={(e) => setArquivo(e.target.files?.[0] ?? null)}
            aria-invalid={!!erros.arquivo}
            aria-describedby={descricaoDoCampo(idArquivo, erros.arquivo, 'dica')}
          />
        </Campo>
      ) : (
        <TextField
          rotulo="URL do arquivo"
          value={url}
          onChange={(e) => setUrl(e.target.value)}
          erro={erros.url}
          placeholder="https://... ou /modelos/prato.glb"
          maxLength={500}
          inputMode="url"
        />
      )}
      <label className="checkbox">
        <input type="checkbox" checked={principal} onChange={(e) => setPrincipal(e.target.checked)} />
        <span>Tornar principal deste tipo</span>
      </label>
      <div>
        <Button variante="secundario" tamanho="pequeno" onClick={adicionar} carregando={ocupado}>
          {origem === 'arquivo' ? 'Enviar arquivo' : 'Adicionar mídia'}
        </Button>
      </div>
    </fieldset>
  )
}
