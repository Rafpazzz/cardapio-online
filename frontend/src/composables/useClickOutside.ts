import { useEffect, type RefObject } from 'react'

/** Chama {@code aoClicarFora} ao clicar fora do elemento ou apertar Esc (menus e dropdowns). */
export function useClickOutside(ref: RefObject<HTMLElement | null>, ativo: boolean, aoClicarFora: () => void) {
  useEffect(() => {
    if (!ativo) return

    const aoClicar = (evento: MouseEvent) => {
      if (ref.current && !ref.current.contains(evento.target as Node)) aoClicarFora()
    }
    const aoTeclar = (evento: KeyboardEvent) => {
      if (evento.key === 'Escape') aoClicarFora()
    }

    document.addEventListener('mousedown', aoClicar)
    document.addEventListener('keydown', aoTeclar)
    return () => {
      document.removeEventListener('mousedown', aoClicar)
      document.removeEventListener('keydown', aoTeclar)
    }
  }, [ref, ativo, aoClicarFora])
}
