import type { ReactNode } from 'react'

interface CampoProps {
  id: string
  rotulo: string
  erro?: string
  dica?: string
  className?: string
  children: ReactNode
}

/** Estrutura comum dos campos: rótulo, controle (children), dica e mensagem de erro. */
export default function Campo({ id, rotulo, erro, dica, className = '', children }: CampoProps) {
  return (
    <div className={`campo ${className}`.trim()}>
      <label htmlFor={id}>{rotulo}</label>
      {children}
      {dica && !erro && (
        <span className="campo__dica" id={`${id}-dica`}>
          {dica}
        </span>
      )}
      {erro && (
        <span className="campo__erro" id={`${id}-erro`}>
          {erro}
        </span>
      )}
    </div>
  )
}

/** Valor de aria-describedby coerente com o que o Campo renderiza. */
export function descricaoDoCampo(id: string, erro?: string, dica?: string) {
  if (erro) return `${id}-erro`
  if (dica) return `${id}-dica`
  return undefined
}
