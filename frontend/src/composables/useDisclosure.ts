import { useCallback, useState } from 'react'

/** Estado aberto/fechado (modais, menus). */
export function useDisclosure(inicial = false) {
  const [aberto, setAberto] = useState(inicial)
  const abrir = useCallback(() => setAberto(true), [])
  const fechar = useCallback(() => setAberto(false), [])
  const alternar = useCallback(() => setAberto((a) => !a), [])
  return { aberto, abrir, fechar, alternar }
}
