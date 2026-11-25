interface BadgeProps {
  tipo: 'sucesso' | 'neutro'
  children: string
}

export default function Badge({ tipo, children }: BadgeProps) {
  return <span className={`badge badge--${tipo}`}>{children}</span>
}

/** Selo padrão de status ativo/inativo. */
export function BadgeStatus({ ativo }: { ativo: boolean }) {
  return <Badge tipo={ativo ? 'sucesso' : 'neutro'}>{ativo ? 'Ativo' : 'Inativo'}</Badge>
}
