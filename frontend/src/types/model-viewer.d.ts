import type { DetailedHTMLProps, HTMLAttributes } from 'react'

/** Atributos do elemento <model-viewer> (Google) que usamos. */
interface ModelViewerAtributos {
  src?: string
  'ios-src'?: string
  alt?: string
  poster?: string
  'camera-controls'?: boolean
  'auto-rotate'?: boolean
  ar?: boolean
  'ar-modes'?: string
  'ar-placement'?: 'floor' | 'wall'
  'ar-scale'?: 'auto' | 'fixed'
  'shadow-intensity'?: string
  loading?: 'auto' | 'lazy' | 'eager'
}

declare module 'react' {
  // eslint-disable-next-line @typescript-eslint/no-namespace
  namespace JSX {
    interface IntrinsicElements {
      'model-viewer': DetailedHTMLProps<HTMLAttributes<HTMLElement> & ModelViewerAtributos, HTMLElement>
    }
  }
}
