import PortalShell from '@/components/PortalShell'
import { requireRole } from '@/lib/auth'

export const metadata = { title: 'Portal da marca', robots: { index: false } }
export default async function MarcaLayout({ children }: { children: React.ReactNode }) {
  await requireRole('brand')
  return <PortalShell title="Portal da marca" links={[['/portal/marca', 'Visão geral'], ['/portal/marca/campanhas/nova', 'Nova campanha'], ['/portal/marca/criadores', 'Criadores']]}>{children}</PortalShell>
}
