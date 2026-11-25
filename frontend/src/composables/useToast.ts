import { useContext } from 'react'
import { ToastContext, type ToastContextValue } from '../context/ToastContext'

/** Mostra avisos rápidos: toast.sucesso('Salvo!') / toast.erro('Falhou'). */
export function useToast(): ToastContextValue {
  const contexto = useContext(ToastContext)
  if (!contexto) throw new Error('useToast precisa estar dentro de <ToastProvider>')
  return contexto
}
