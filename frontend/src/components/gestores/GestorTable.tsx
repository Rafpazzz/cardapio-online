import type { Gestor } from '../../types'
import { BadgeStatus } from '../ui/Badge'
import Button from '../ui/Button'

interface GestorTableProps {
  gestores: Gestor[]
  aoEditar: (gestor: Gestor) => void
  aoAlterarStatus: (gestor: Gestor) => void
}

export default function GestorTable({ gestores, aoEditar, aoAlterarStatus }: GestorTableProps) {
  return (
    <div className="tabela__rolagem">
      <table className="tabela">
        <thead>
          <tr>
            <th>Gestor</th>
            <th>E-mail</th>
            <th>Restaurantes</th>
            <th>Status</th>
            <th className="tabela__acoes-coluna">Ações</th>
          </tr>
        </thead>
        <tbody>
          {gestores.map((g) => (
            <tr key={g.id} className={g.ativo ? '' : 'tabela__linha--inativa'}>
              <td>
                <strong>{g.nome}</strong>
              </td>
              <td>{g.email}</td>
              <td>
                {g.restaurantes.length === 0 ? (
                  <span className="texto-suave">Nenhum vinculado</span>
                ) : (
                  <span className="chips">
                    {g.restaurantes.map((r) => (
                      <span key={r.id} className="chip">
                        {r.nome}
                      </span>
                    ))}
                  </span>
                )}
              </td>
              <td>
                <BadgeStatus ativo={g.ativo} />
              </td>
              <td className="tabela__acoes">
                <Button variante="secundario" tamanho="pequeno" onClick={() => aoEditar(g)}>
                  Editar
                </Button>
                <Button
                  variante={g.ativo ? 'perigo' : 'secundario'}
                  tamanho="pequeno"
                  onClick={() => aoAlterarStatus(g)}
                >
                  {g.ativo ? 'Desativar' : 'Reativar'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
