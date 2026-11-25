import type { ReactNode } from 'react'

interface AlertProps {
  tipo?: 'erro' | 'info'
  children: ReactNode
}

export default function Alert({ tipo = 'erro', children }: AlertProps) {
  return (
    <div className={`alerta alerta--${tipo}`} role={tipo === 'erro' ? 'alert' : 'status'}>
      {children}
    </div>
  )
}
