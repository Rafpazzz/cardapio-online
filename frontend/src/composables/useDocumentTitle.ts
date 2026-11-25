import { useEffect } from 'react'

const NOME = 'Cardápio Online'

/** Define o título da aba do navegador: "Restaurantes | Cardápio Online". */
export function useDocumentTitle(titulo: string) {
  useEffect(() => {
    document.title = `${titulo} | ${NOME}`
  }, [titulo])
}
