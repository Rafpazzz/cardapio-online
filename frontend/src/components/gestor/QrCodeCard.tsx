import QRCode from 'qrcode'
import { useEffect, useState } from 'react'
import { useCopiar } from '../../composables/useCopiar'
import { linkCardapioPublico } from '../../utils/publico'
import Alert from '../ui/Alert'
import Button from '../ui/Button'

interface QrCodeCardProps {
  /** código público do restaurante (o UUID) */
  codigo: string
  /** usado no nome do arquivo baixado */
  nomeArquivo: string
}

/**
 * QR code do restaurante: ao ser lido, abre o cardápio ativo (/r/{codigo}). O gestor pode baixar a imagem
 * (PNG, boa para imprimir) ou copiar o link. Cores escuras sobre fundo branco, para ler bem em qualquer celular.
 */
export default function QrCodeCard({ codigo, nomeArquivo }: QrCodeCardProps) {
  const link = linkCardapioPublico(codigo)
  const copiar = useCopiar()
  const [imagem, setImagem] = useState('')
  const [erro, setErro] = useState('')

  useEffect(() => {
    let cancelado = false
    QRCode.toDataURL(link, {
      width: 720,
      margin: 2,
      errorCorrectionLevel: 'M',
      color: { dark: '#111827', light: '#ffffff' },
    })
      .then((url) => {
        if (!cancelado) setImagem(url)
      })
      .catch(() => {
        if (!cancelado) setErro('Não foi possível gerar o QR code.')
      })
    return () => {
      cancelado = true
    }
  }, [link])

  return (
    <section className="cartao qrcode" aria-label="QR code do cardápio">
      {imagem ? (
        <img className="qrcode__imagem" src={imagem} alt={`QR code do cardápio: ${link}`} />
      ) : (
        <div className="qrcode__imagem" aria-hidden="true" />
      )}
      <div className="qrcode__texto">
        <h3>QR code do cardápio</h3>
        <p className="texto-suave">
          Quem escanear abre o <strong>cardápio ativo</strong> deste restaurante. Imprima e coloque nas mesas ou no
          balcão. Se você trocar o cardápio ativo, o mesmo QR passa a mostrar o novo.
        </p>
        {erro && <Alert>{erro}</Alert>}
        <p className="qrcode__link">
          <a href={link} target="_blank" rel="noreferrer">
            {link}
          </a>
        </p>
        <div className="qrcode__acoes">
          {imagem && (
            <a className="btn btn--primario btn--pequeno" href={imagem} download={`qrcode-${nomeArquivo}.png`}>
              Baixar QR code (PNG)
            </a>
          )}
          <Button variante="secundario" tamanho="pequeno" onClick={() => copiar(link, 'Link do cardápio copiado.')}>
            Copiar link
          </Button>
        </div>
      </div>
    </section>
  )
}
