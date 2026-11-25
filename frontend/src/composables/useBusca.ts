import { useMemo, useState } from 'react'

function normalizar(texto: string) {
  return texto
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .toLowerCase()
}

/** Filtro de texto (sem diferenciar maiúsculas/acentos) sobre uma lista, usando os campos escolhidos. */
export function useBusca<T>(itens: T[], campos: (item: T) => string[]) {
  const [termo, setTermo] = useState('')

  const filtrados = useMemo(() => {
    const procurado = normalizar(termo.trim())
    if (!procurado) return itens
    return itens.filter((item) => campos(item).some((c) => normalizar(c ?? '').includes(procurado)))
  }, [itens, termo, campos])

  return { termo, setTermo, filtrados }
}
