import { requireRole } from '@/lib/auth'

export default async function Admin() {
  const { supabase } = await requireRole('admin')
  const count = async (t: string, f?: (q: any) => any) => {
    let q: any = supabase.from(t).select('*', { count: 'exact', head: true })
    if (f) q = f(q)
    const { count: c } = await q
    return c ?? 0
  }
  const [creators, approved, pending, brands, active, done] = await Promise.all([
    count('creator_profiles'), count('creator_profiles', (q) => q.eq('status', 'approved')), count('creator_applications', (q) => q.eq('status', 'pending')),
    count('brand_profiles'), count('campaigns', (q) => q.in('status', ['open', 'in_progress'])), count('campaigns', (q) => q.eq('status', 'completed')),
  ])
  const { data: working } = await supabase.from('campaign_creators').select('creator_id').in('status', ['selected', 'in_progress', 'awaiting_approval'])
  const activeCreators = new Set((working ?? []).map((r: any) => r.creator_id)).size
  const { data: fin } = await supabase.from('financial_records').select('kind,amount,currency')
  const sums: Record<string, Record<string, number>> = {}
  for (const r of fin ?? []) { sums[r.currency] ??= {}; sums[r.currency][r.kind] = (sums[r.currency][r.kind] ?? 0) + Number(r.amount) }
  const { data: perf } = await supabase.from('performance_reports').select('views,impressions')
  const views = (perf ?? []).reduce((a: number, r: any) => a + Number(r.views ?? 0), 0)
  const money = (v = 0, c: string) => new Intl.NumberFormat('pt-BR', { style: 'currency', currency: c }).format(v)
  return (
    <>
      <div className="cards">
        <div><b>{pending}</b><span>Candidaturas pendentes</span></div><div><b>{creators}</b><span>Criadores cadastrados</span></div>
        <div><b>{approved}</b><span>Criadores aprovados</span></div><div><b>{activeCreators}</b><span>Criadores ativos em campanhas</span></div>
        <div><b>{brands}</b><span>Marcas com conta</span></div><div><b>{active}</b><span>Campanhas ativas</span></div>
        <div><b>{done}</b><span>Campanhas concluídas</span></div><div><b>{views.toLocaleString('pt-BR')}</b><span>Visualizações registradas</span></div>
      </div>
      <h2>Financeiro (registros lançados)</h2>
      {Object.keys(sums).length === 0 ? <div className="empty">Nenhum registro financeiro ainda. Lance valores em Financeiro.</div> :
        Object.entries(sums).map(([cur, s]) => (
          <div className="cards" key={cur} style={{ marginBottom: 16 }}>
            <div><b>{money(s.client_budget, cur)}</b><span>Orçamentos de clientes ({cur})</span></div>
            <div><b>{money(s.creator_payment, cur)}</b><span>Pagamentos a criadores</span></div>
            <div><b>{money(s.expense, cur)}</b><span>Despesas operacionais</span></div>
            <div><b>{money(s.agency_revenue, cur)}</b><span>Receita da agência</span></div>
          </div>))}
      <p style={{ marginTop: 12, color: 'var(--mute)', fontSize: '.85rem' }}>Todos os números vêm dos registros do banco. O orçamento do cliente não é receita da agência.</p>
    </>
  )
}
