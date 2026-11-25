interface LogoProps {
  /** mostra o nome da plataforma ao lado da logo */
  comNome?: boolean
}

export const NOME_PLATAFORMA = 'Cardápio Online'

/** Logo (public/logo.svg) e, opcionalmente, o nome da plataforma. */
export default function Logo({ comNome = true }: LogoProps) {
  return (
    <span className="logo">
      <img className="logo__imagem" src="/logo.svg" alt={comNome ? '' : NOME_PLATAFORMA} />
      {comNome && <span className="logo__nome">{NOME_PLATAFORMA}</span>}
    </span>
  )
}
