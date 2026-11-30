import PortalShell from '@/components/PortalShell'
import { requireRole } from '@/lib/auth'

export const metadata = { title: 'Painel Auren Lab', robots: { index: false } }
export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  await requireRole('admin')
  return (
    <PortalShell title="Painel administrativo" links={[['/admin', 'Resumo'], ['/admin/candidaturas', 'Candidaturas'], ['/admin/criadores', 'Criadores'], ['/admin/marcas', 'Marcas'], ['/admin/campanhas', 'Campanhas'], ['/admin/financeiro', 'Financeiro']]}>
      {children}
    </PortalShell>
  )
}
