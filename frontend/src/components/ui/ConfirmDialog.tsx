import { useState } from 'react'
import Button from './Button'
import Modal from './Modal'

interface ConfirmDialogProps {
  aberto: boolean
  titulo: string
  mensagem: string
  textoConfirmar: string
  aoConfirmar: () => Promise<void>
  aoCancelar: () => void
}

/** Pede confirmação antes de uma ação (ex.: desativar). Mostra "Aguarde..." enquanto a ação roda. */
export default function ConfirmDialog({
  aberto,
  titulo,
  mensagem,
  textoConfirmar,
  aoConfirmar,
  aoCancelar,
}: ConfirmDialogProps) {
  const [executando, setExecutando] = useState(false)

  async function confirmar() {
    setExecutando(true)
    try {
      await aoConfirmar()
    } finally {
      setExecutando(false)
    }
  }

  return (
    <Modal aberto={aberto} titulo={titulo} aoFechar={aoCancelar}>
      <p className="modal__mensagem">{mensagem}</p>
      <div className="modal__acoes">
        <Button variante="secundario" onClick={aoCancelar} disabled={executando}>
          Cancelar
        </Button>
        <Button variante="perigo" onClick={confirmar} carregando={executando}>
          {textoConfirmar}
        </Button>
      </div>
    </Modal>
  )
}
