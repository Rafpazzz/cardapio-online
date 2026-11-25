import { useId, type TextareaHTMLAttributes } from 'react'
import Campo, { descricaoDoCampo } from './Campo'

interface TextAreaFieldProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  rotulo: string
  erro?: string
  dica?: string
}

/** Campo de texto de várias linhas com rótulo, dica e erro. */
export default function TextAreaField({ rotulo, erro, dica, className, ...textarea }: TextAreaFieldProps) {
  const id = useId()
  return (
    <Campo id={id} rotulo={rotulo} erro={erro} dica={dica} className={className}>
      <textarea
        id={id}
        rows={3}
        aria-invalid={!!erro}
        aria-describedby={descricaoDoCampo(id, erro, dica)}
        {...textarea}
      />
    </Campo>
  )
}
