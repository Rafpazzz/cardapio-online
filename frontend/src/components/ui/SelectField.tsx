import { useId, type SelectHTMLAttributes } from 'react'
import Campo, { descricaoDoCampo } from './Campo'

export interface OpcaoSelect {
  valor: string
  rotulo: string
}

interface SelectFieldProps extends SelectHTMLAttributes<HTMLSelectElement> {
  rotulo: string
  opcoes: OpcaoSelect[]
  erro?: string
  dica?: string
}

/** Lista de seleção com rótulo, dica e erro. */
export default function SelectField({ rotulo, opcoes, erro, dica, className, ...select }: SelectFieldProps) {
  const id = useId()
  return (
    <Campo id={id} rotulo={rotulo} erro={erro} dica={dica} className={className}>
      <select id={id} aria-invalid={!!erro} aria-describedby={descricaoDoCampo(id, erro, dica)} {...select}>
        {opcoes.map((o) => (
          <option key={o.valor} value={o.valor}>
            {o.rotulo}
          </option>
        ))}
      </select>
    </Campo>
  )
}
