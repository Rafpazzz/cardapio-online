/** Indicador de carregamento simples. */
export default function Spinner({ texto = 'Carregando...' }: { texto?: string }) {
  return (
    <div className="spinner" role="status">
      <span className="spinner__roda" aria-hidden="true" />
      <span>{texto}</span>
    </div>
  )
}
