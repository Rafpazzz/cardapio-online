import type { ReactNode } from 'react'

interface PageHeaderProps {
  titulo: string
  descricao?: string
  /** botões à direita (ex.: "Novo restaurante") */
  acoes?: ReactNode
}

/** Título de página com descrição e ações. */
export default function PageHeader({ titulo, descricao, acoes }: PageHeaderProps) {
  return (
    <header className="pagina__cabecalho">
      <div>
        <h1 className="pagina__titulo">{titulo}</h1>
        {descricao && <p className="pagina__descricao">{descricao}</p>}
      </div>
      {acoes && <div className="pagina__acoes">{acoes}</div>}
    </header>
  )
}
