import { useEffect, useRef, type ReactNode } from 'react'

interface ModalProps {
  aberto: boolean
  titulo: string
  aoFechar: () => void
  /** Janela retangular (mais larga), para conteúdos em duas colunas. */
  larga?: boolean
  children: ReactNode
}

/**
 * Janela modal usando o elemento nativo <dialog> (foco preso, Esc fecha, fundo bloqueado).
 * O conteúdo só é montado enquanto aberto, então formulários começam limpos a cada abertura.
 */
export default function Modal({ aberto, titulo, aoFechar, larga, children }: ModalProps) {
  const ref = useRef<HTMLDialogElement>(null)

  useEffect(() => {
    const dialogo = ref.current
    if (!dialogo) return
    if (aberto && !dialogo.open) dialogo.showModal()
    if (!aberto && dialogo.open) dialogo.close()
  }, [aberto])

  return (
    <dialog
      ref={ref}
      className={larga ? 'modal modal--larga' : 'modal'}
      aria-label={titulo}
      onCancel={(e) => {
        e.preventDefault()
        aoFechar()
      }}
      onMouseDown={(e) => {
        // clique no fundo escurecido (o próprio <dialog>) fecha
        if (e.target === ref.current) aoFechar()
      }}
    >
      {aberto && (
        <div className="modal__conteudo">
          <h2 className="modal__titulo">{titulo}</h2>
          {children}
        </div>
      )}
    </dialog>
  )
}
