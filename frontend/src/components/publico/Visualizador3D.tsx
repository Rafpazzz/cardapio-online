import '@google/model-viewer'
import { useEffect, useRef, useState } from 'react'

interface Visualizador3DProps {
  /** modelo .glb (web e Android) */
  src: string
  /** modelo .usdz opcional, usado pelo AR do iPhone (sem ele, o próprio componente gera um a partir do .glb) */
  iosSrc?: string
  alt: string
}

/** O <model-viewer> expõe se o aparelho consegue abrir a realidade aumentada. */
type ModelViewerElement = HTMLElement & { canActivateAR?: boolean }

/**
 * Modelo 3D interativo: gira com o dedo/mouse, dá zoom e, no celular, o botão "Ver na minha mesa" abre a câmera em
 * realidade aumentada para apoiar o prato em uma superfície plana, no tamanho real. Usa o <model-viewer> do Google
 * (WebXR no Android/Chrome, Scene Viewer no Android e Quick Look no iPhone).
 */
export default function Visualizador3D({ src, iosSrc, alt }: Visualizador3DProps) {
  const ref = useRef<ModelViewerElement>(null)
  // null = ainda não sabemos (o modelo está carregando)
  const [temAr, setTemAr] = useState<boolean | null>(null)

  useEffect(() => {
    const elemento = ref.current
    if (!elemento) return
    const aoCarregar = () => setTemAr(!!elemento.canActivateAR)
    elemento.addEventListener('load', aoCarregar)
    if (elemento.canActivateAR !== undefined) aoCarregar()
    return () => elemento.removeEventListener('load', aoCarregar)
  }, [src])

  return (
    <>
      <div className="visualizador">
        <model-viewer
          ref={ref}
          src={src}
          ios-src={iosSrc}
          alt={alt}
          camera-controls
          auto-rotate
          ar
          ar-modes="webxr scene-viewer quick-look"
          ar-placement="floor"
          ar-scale="fixed"
          shadow-intensity="1"
        >
          <button slot="ar-button" type="button" className="visualizador__ar">
            <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <path d="M12 3 3 7.5v9L12 21l9-4.5v-9L12 3Z" />
              <path d="m3 7.5 9 4.5 9-4.5M12 12v9" />
            </svg>
            Ver na minha mesa
          </button>
        </model-viewer>
      </div>
      {temAr === false && (
        <p className="texto-suave visualizador__aviso">
          Este aparelho não abre a realidade aumentada. Abra o cardápio no celular (iPhone ou Android compatível) para ver o prato na sua mesa.
        </p>
      )}
    </>
  )
}
