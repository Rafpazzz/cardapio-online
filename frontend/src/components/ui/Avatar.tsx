import { iniciais } from '../../utils/texto'

interface AvatarProps {
  nome: string
  tamanho?: 'normal' | 'grande'
}

/** Bolinha com as iniciais do nome. */
export default function Avatar({ nome, tamanho = 'normal' }: AvatarProps) {
  return (
    <span className={`avatar avatar--${tamanho}`} aria-hidden="true">
      {iniciais(nome)}
    </span>
  )
}
