import { IconeBusca } from './icons'

interface SearchInputProps {
  valor: string
  aoMudar: (valor: string) => void
  placeholder: string
}

/** Caixa de busca com ícone. */
export default function SearchInput({ valor, aoMudar, placeholder }: SearchInputProps) {
  return (
    <label className="busca">
      <IconeBusca />
      <span className="sr-only">Buscar</span>
      <input type="search" value={valor} onChange={(e) => aoMudar(e.target.value)} placeholder={placeholder} />
    </label>
  )
}
