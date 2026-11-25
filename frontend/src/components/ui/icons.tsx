import type { ReactNode, SVGProps } from 'react'

type IconeProps = SVGProps<SVGSVGElement>

function Icone({ children, ...props }: IconeProps & { children: ReactNode }) {
  return (
    <svg
      viewBox="0 0 24 24"
      width="20"
      height="20"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
      {...props}
    >
      {children}
    </svg>
  )
}

export const IconeInicio = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M3 11.5 12 4l9 7.5" />
    <path d="M5.5 10v9.5h13V10" />
  </Icone>
)

export const IconeRestaurante = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 10h16l-1-5H5z" />
    <path d="M5 10v9h14v-9" />
    <path d="M10 19v-5h4v5" />
  </Icone>
)

export const IconeGestores = (p: IconeProps) => (
  <Icone {...p}>
    <circle cx="9" cy="8" r="3.2" />
    <path d="M3 19c0-3.2 2.7-5.5 6-5.5s6 2.3 6 5.5" />
    <path d="M16 5.2a3 3 0 0 1 0 5.6" />
    <path d="M18 14c1.8.6 3 2.2 3 5" />
  </Icone>
)

export const IconePerfil = (p: IconeProps) => (
  <Icone {...p}>
    <circle cx="12" cy="8" r="3.6" />
    <path d="M5 20c0-3.6 3.1-6 7-6s7 2.4 7 6" />
  </Icone>
)

export const IconeSair = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M10 4H5v16h5" />
    <path d="M15 8l4 4-4 4" />
    <path d="M19 12H9" />
  </Icone>
)

export const IconeMenu = (p: IconeProps) => (
  <Icone {...p}>
    <path d="M4 7h16M4 12h16M4 17h16" />
  </Icone>
)

export const IconeBusca = (p: IconeProps) => (
  <Icone {...p}>
    <circle cx="11" cy="11" r="6" />
    <path d="m20 20-4.2-4.2" />
  </Icone>
)

export const IconeCopiar = (p: IconeProps) => (
  <Icone {...p}>
    <rect x="8" y="8" width="11" height="12" rx="2" />
    <path d="M16 8V6a2 2 0 0 0-2-2H7a2 2 0 0 0-2 2v10a2 2 0 0 0 2 2h1" />
  </Icone>
)
