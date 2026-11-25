import type { ReactNode } from 'react'

interface EmptyStateProps {
  titulo: string
  descricao?: string
  acao?: ReactNode
}

/** Mensagem para listas vazias. */
export default function EmptyState({ titulo, descricao, acao }: EmptyStateProps) {
  return (
    <div className="vazio">
      <p className="vazio__titulo">{titulo}</p>
      {descricao && <p className="vazio__descricao">{descricao}</p>}
      {acao}
    </div>
  )
}
