import '@google/model-viewer'

interface Visualizador3DProps {
  /** modelo .glb (web e Android) */
  src: string
  /** modelo .usdz opcional, usado pelo AR do iPhone */
  iosSrc?: string
  alt: string
}

/**
 * Modelo 3D interativo: gira com o dedo/mouse, dá zoom e, no celular, abre em realidade aumentada
 * (botão do próprio componente). Usa o <model-viewer> do Google.
 */
export default function Visualizador3D({ src, iosSrc, alt }: Visualizador3DProps) {
  return (
    <div className="visualizador">
      <model-viewer
        src={src}
        ios-src={iosSrc}
        alt={alt}
        camera-controls
        auto-rotate
        ar
        ar-modes="webxr scene-viewer quick-look"
        shadow-intensity="1"
      />
    </div>
  )
}
