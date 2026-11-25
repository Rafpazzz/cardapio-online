import { createContext, useCallback, useMemo, useRef, useState, type ReactNode } from 'react'

export type TipoToast = 'sucesso' | 'erro'

interface Toast {
  id: number
  tipo: TipoToast
  mensagem: string
}

export interface ToastContextValue {
  sucesso: (mensagem: string) => void
  erro: (mensagem: string) => void
}

export const ToastContext = createContext<ToastContextValue | null>(null)

/** Avisos rápidos (canto da tela) que somem sozinhos. */
export function ToastProvider({ children }: { children: ReactNode }) {
  const [toasts, setToasts] = useState<Toast[]>([])
  const proximoId = useRef(1)

  const mostrar = useCallback((tipo: TipoToast, mensagem: string) => {
    const id = proximoId.current++
    setToasts((atuais) => [...atuais, { id, tipo, mensagem }])
    window.setTimeout(() => setToasts((atuais) => atuais.filter((t) => t.id !== id)), 4500)
  }, [])

  const valor = useMemo<ToastContextValue>(
    () => ({
      sucesso: (mensagem) => mostrar('sucesso', mensagem),
      erro: (mensagem) => mostrar('erro', mensagem),
    }),
    [mostrar],
  )

  return (
    <ToastContext.Provider value={valor}>
      {children}
      <div className="toasts" role="status" aria-live="polite">
        {toasts.map((t) => (
          <div key={t.id} className={`toast toast--${t.tipo}`}>
            {t.mensagem}
          </div>
        ))}
      </div>
    </ToastContext.Provider>
  )
}
