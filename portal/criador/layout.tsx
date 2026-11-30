import PortalShell from '@/components/PortalShell'
import { requireRole } from '@/lib/auth'

export const metadata = { title: 'Portal do criador', robots: { index: false } }
export default async function CriadorLayout({ children }: { children: React.ReactNode }) {
  await requireRole('creator')
  return <PortalShell title="Portal do criador" links={[['/portal/criador', 'Visão geral'], ['/portal/criador/perfil', 'Meu perfil']]}>{children}</PortalShell>
}
