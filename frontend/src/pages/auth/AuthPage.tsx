import { useEffect, useState, type FormEvent } from 'react'
import { Navigate } from 'react-router-dom'
import { cadastrar, login } from '../../api/auth'
import { ApiError } from '../../api/http'
import { useAuth } from '../../composables/useAuth'
import { useDocumentTitle } from '../../composables/useDocumentTitle'
import { salvarSessao } from '../../session'
import { ROTAS_ADMIN } from '../../routes'
import type { Perfil } from '../../types'

/** Quem já está logado não vê o formulário: o admin vai para o painel, o gestor para a tela de sucesso. */
function JaLogado({ perfil }: { perfil: Perfil }) {
  useEffect(() => {
    if (perfil !== 'ADMIN') window.location.replace('/sucesso.html')
  }, [perfil])
  return perfil === 'ADMIN' ? <Navigate to={ROTAS_ADMIN.inicio} replace /> : null
}

type Modo = 'login' | 'cadastro'
type Campo = 'nome' | 'email' | 'senha' | 'confirmacao'
type Erros = Partial<Record<Campo, string>>

const EMAIL_VALIDO = /^[^\s@]+@[^\s@]+\.[^\s@]+$/

function validar(modo: Modo, nome: string, email: string, senha: string, confirmacao: string): Erros {
  const erros: Erros = {}
  if (modo === 'cadastro' && nome.trim().length < 2) erros.nome = 'Informe seu nome.'
  if (!EMAIL_VALIDO.test(email.trim())) erros.email = 'Informe um e-mail válido.'
  if (modo === 'login') {
    if (!senha) erros.senha = 'Informe sua senha.'
  } else {
    if (senha.length < 8) erros.senha = 'A senha deve ter pelo menos 8 caracteres.'
    else if (senha.length > 72) erros.senha = 'A senha deve ter no máximo 72 caracteres.'
    if (confirmacao !== senha) erros.confirmacao = 'As senhas não conferem.'
  }
  return erros
}

export default function AuthPage() {
  useDocumentTitle('Entrar')
  const { usuario, entrar } = useAuth()
  const [modo, setModo] = useState<Modo>('login')
  const [nome, setNome] = useState('')
  const [email, setEmail] = useState('')
  const [senha, setSenha] = useState('')
  const [confirmacao, setConfirmacao] = useState('')
  const [mostrarSenha, setMostrarSenha] = useState(false)
  const [erros, setErros] = useState<Erros>({})
  const [erroGeral, setErroGeral] = useState('')
  const [enviando, setEnviando] = useState(false)

  const ehCadastro = modo === 'cadastro'

  if (usuario) return <JaLogado perfil={usuario.perfil} />

  function alternarModo() {
    setModo(ehCadastro ? 'login' : 'cadastro')
    setErros({})
    setErroGeral('')
    setSenha('')
    setConfirmacao('')
  }

  async function enviar(evento: FormEvent) {
    evento.preventDefault()
    setErroGeral('')

    const encontrados = validar(modo, nome, email, senha, confirmacao)
    setErros(encontrados)
    if (Object.keys(encontrados).length > 0) return

    setEnviando(true)
    try {
      const resposta = ehCadastro
        ? await cadastrar(nome.trim(), email.trim(), senha)
        : await login(email.trim(), senha)
      if (resposta.usuario.perfil === 'ADMIN') {
        entrar(resposta) // a sessão muda e a tela redireciona para o painel do admin
      } else {
        // o painel do gestor ainda não existe: vai para a tela de sucesso (HTML puro)
        salvarSessao(resposta)
        window.location.assign(`/sucesso.html?acao=${modo}`)
      }
    } catch (erro) {
      if (erro instanceof ApiError) {
        if (erro.status === 409) setErros({ email: 'Este e-mail já está cadastrado.' })
        else if (erro.status === 400 && Object.keys(erro.fieldErrors).length > 0) {
          setErros({
            nome: erro.fieldErrors.nome,
            email: erro.fieldErrors.email,
            senha: erro.fieldErrors.senha,
          })
        } else setErroGeral(erro.message)
      } else {
        setErroGeral('Ocorreu um erro inesperado.')
      }
      setEnviando(false)
    }
  }

  return (
    <main className="auth">
      <section className="auth__marca" aria-label="Apresentação">
        <img className="auth__logo" src="/logo.svg" alt="Logo do Cardápio Online" />
        <h1 className="auth__titulo">Cardápio Online</h1>
        <p className="auth__lema">Seu cardápio em 2D e 3D, a um QR code de distância.</p>
      </section>

      <section className="auth__painel">
        <form className="form" onSubmit={enviar} noValidate>
          <h2 className="form__titulo">{ehCadastro ? 'Criar conta de gestor' : 'Entrar'}</h2>
          <p className="form__subtitulo">
            {ehCadastro
              ? 'Cadastre-se para gerenciar o cardápio do seu restaurante.'
              : 'Acesse sua conta para continuar.'}
          </p>

          {erroGeral && (
            <div className="alerta" role="alert">
              {erroGeral}
            </div>
          )}

          {ehCadastro && (
            <div className="campo">
              <label htmlFor="nome">Nome</label>
              <input
                id="nome"
                type="text"
                autoComplete="name"
                value={nome}
                onChange={(e) => setNome(e.target.value)}
                aria-invalid={!!erros.nome}
                aria-describedby={erros.nome ? 'erro-nome' : undefined}
                maxLength={120}
              />
              {erros.nome && (
                <span className="campo__erro" id="erro-nome">
                  {erros.nome}
                </span>
              )}
            </div>
          )}

          <div className="campo">
            <label htmlFor="email">E-mail</label>
            <input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              aria-invalid={!!erros.email}
              aria-describedby={erros.email ? 'erro-email' : undefined}
              maxLength={180}
            />
            {erros.email && (
              <span className="campo__erro" id="erro-email">
                {erros.email}
              </span>
            )}
          </div>

          <div className="campo">
            <label htmlFor="senha">Senha</label>
            <div className="campo__senha">
              <input
                id="senha"
                type={mostrarSenha ? 'text' : 'password'}
                autoComplete={ehCadastro ? 'new-password' : 'current-password'}
                value={senha}
                onChange={(e) => setSenha(e.target.value)}
                aria-invalid={!!erros.senha}
                aria-describedby={erros.senha ? 'erro-senha' : undefined}
                maxLength={72}
              />
              <button
                type="button"
                className="campo__mostrar"
                onClick={() => setMostrarSenha(!mostrarSenha)}
                aria-pressed={mostrarSenha}
              >
                {mostrarSenha ? 'Ocultar' : 'Mostrar'}
              </button>
            </div>
            {erros.senha && (
              <span className="campo__erro" id="erro-senha">
                {erros.senha}
              </span>
            )}
          </div>

          {ehCadastro && (
            <div className="campo">
              <label htmlFor="confirmacao">Confirmar senha</label>
              <input
                id="confirmacao"
                type={mostrarSenha ? 'text' : 'password'}
                autoComplete="new-password"
                value={confirmacao}
                onChange={(e) => setConfirmacao(e.target.value)}
                aria-invalid={!!erros.confirmacao}
                aria-describedby={erros.confirmacao ? 'erro-confirmacao' : undefined}
                maxLength={72}
              />
              {erros.confirmacao && (
                <span className="campo__erro" id="erro-confirmacao">
                  {erros.confirmacao}
                </span>
              )}
            </div>
          )}

          <button type="submit" className="botao" disabled={enviando}>
            {enviando ? 'Aguarde...' : ehCadastro ? 'Criar conta' : 'Entrar'}
          </button>

          <p className="form__alternar">
            {ehCadastro ? 'Já tem uma conta?' : 'Ainda não tem conta?'}{' '}
            <button type="button" className="link" onClick={alternarModo}>
              {ehCadastro ? 'Entrar' : 'Cadastre-se'}
            </button>
          </p>
        </form>
      </section>
    </main>
  )
}
