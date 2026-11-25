import type { Restaurante } from '../../types'
import { BadgeStatus } from '../ui/Badge'
import Button from '../ui/Button'
import { IconeCopiar } from '../ui/icons'

interface RestauranteTableProps {
  restaurantes: Restaurante[]
  aoEditar: (restaurante: Restaurante) => void
  aoAlterarStatus: (restaurante: Restaurante) => void
  aoCopiarCodigo: (restaurante: Restaurante) => void
}

export default function RestauranteTable({
  restaurantes,
  aoEditar,
  aoAlterarStatus,
  aoCopiarCodigo,
}: RestauranteTableProps) {
  return (
    <div className="tabela__rolagem">
      <table className="tabela">
        <thead>
          <tr>
            <th>Restaurante</th>
            <th>Slug</th>
            <th>Telefone</th>
            <th>Status</th>
            <th>Código público</th>
            <th className="tabela__acoes-coluna">Ações</th>
          </tr>
        </thead>
        <tbody>
          {restaurantes.map((r) => (
            <tr key={r.id} className={r.ativo ? '' : 'tabela__linha--inativa'}>
              <td>
                <span className="tabela__nome">
                  <span
                    className="tabela__cor"
                    style={{ background: r.corPrimaria ?? 'var(--cor-borda)' }}
                    aria-hidden="true"
                  />
                  <strong>{r.nome}</strong>
                </span>
              </td>
              <td>{r.slug}</td>
              <td>{r.telefone ?? '—'}</td>
              <td>
                <BadgeStatus ativo={r.ativo} />
              </td>
              <td>
                <button
                  type="button"
                  className="codigo"
                  onClick={() => aoCopiarCodigo(r)}
                  title="Copiar o código público (UUID) usado no QR code"
                >
                  <code>{r.id.slice(0, 8)}…</code>
                  <IconeCopiar width={16} height={16} />
                  <span className="sr-only">Copiar código público de {r.nome}</span>
                </button>
              </td>
              <td className="tabela__acoes">
                <Button variante="secundario" tamanho="pequeno" onClick={() => aoEditar(r)}>
                  Editar
                </Button>
                <Button
                  variante={r.ativo ? 'perigo' : 'secundario'}
                  tamanho="pequeno"
                  onClick={() => aoAlterarStatus(r)}
                >
                  {r.ativo ? 'Desativar' : 'Reativar'}
                </Button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}
