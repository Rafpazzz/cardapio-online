export interface OpcaoCheckbox {
  valor: string
  rotulo: string
  /** texto secundário (ex.: "inativo") */
  detalhe?: string
}

interface CheckboxGroupProps {
  legenda: string
  opcoes: OpcaoCheckbox[]
  selecionados: string[]
  aoMudar: (selecionados: string[]) => void
  vazio?: string
}

/** Lista de caixas de seleção para escolher vários itens (ex.: restaurantes de um gestor). */
export default function CheckboxGroup({ legenda, opcoes, selecionados, aoMudar, vazio }: CheckboxGroupProps) {
  function alternar(valor: string) {
    aoMudar(selecionados.includes(valor) ? selecionados.filter((v) => v !== valor) : [...selecionados, valor])
  }

  return (
    <fieldset className="checkgroup">
      <legend>{legenda}</legend>
      {opcoes.length === 0 ? (
        <p className="checkgroup__vazio">{vazio ?? 'Nenhuma opção disponível.'}</p>
      ) : (
        <div className="checkgroup__lista">
          {opcoes.map((o) => (
            <label key={o.valor} className="checkgroup__item">
              <input type="checkbox" checked={selecionados.includes(o.valor)} onChange={() => alternar(o.valor)} />
              <span>{o.rotulo}</span>
              {o.detalhe && <small>{o.detalhe}</small>}
            </label>
          ))}
        </div>
      )}
    </fieldset>
  )
}
