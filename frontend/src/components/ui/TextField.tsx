import { useId, type InputHTMLAttributes } from 'react'
import Campo, { descricaoDoCampo } from './Campo'

interface TextFieldProps extends InputHTMLAttributes<HTMLInputElement> {
  rotulo: string
  erro?: string
  dica?: string
}

/** Campo de texto de uma linha com rótulo, dica e erro. */
export default function TextField({ rotulo, erro, dica, className, ...input }: TextFieldProps) {
  const id = useId()
  return (
    <Campo id={id} rotulo={rotulo} erro={erro} dica={dica} className={className}>
      <input id={id} aria-invalid={!!erro} aria-describedby={descricaoDoCampo(id, erro, dica)} {...input} />
    </Campo>
  )
}
