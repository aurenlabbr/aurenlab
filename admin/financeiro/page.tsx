import ActionForm from '@/components/ActionForm'
import { requireRole } from '@/lib/auth'
import { addFinancial } from '@/app/actions/admin'

const K: Record<string, string> = { client_budget: 'Orçamento do cliente', creator_payment: 'Pagamento a criador', expense: 'Despesa operacional', agency_revenue: 'Receita da agência' }
export default async function Financeiro() {
  const { supabase } = await requireRole('admin')
  const { data: recs } = await supabase.from('financial_records').select('*, campaigns(name)').order('occurred_on', { ascending: false }).limit(100)
  const { data: camps } = await supabase.from('campaigns').select('id,name').order('name')
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Novo lançamento</h2>
      <ActionForm action={addFinancial} label="Salvar lançamento" className="g">
        <div><label htmlFor="kind">Tipo</label><select id="kind" name="kind">{Object.entries(K).map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select></div>
        <div><label htmlFor="campaign_id">Campanha</label><select id="campaign_id" name="campaign_id"><option value="">Sem campanha</option>{(camps ?? []).map((c: any) => <option key={c.id} value={c.id}>{c.name}</option>)}</select></div>
        <div><label htmlFor="amount">Valor</label><input id="amount" name="amount" inputMode="decimal" required /></div>
        <div><label htmlFor="currency">Moeda</label><select id="currency" name="currency"><option>BRL</option><option>USD</option><option>EUR</option></select></div>
        <div><label htmlFor="occurred_on">Data</label><input id="occurred_on" name="occurred_on" type="date" /></div>
        <div><label htmlFor="note">Observação</label><input id="note" name="note" /></div>
      </ActionForm>
      <h2>Lançamentos recentes</h2>
      {recs?.length ? recs.map((r: any) => (
        <div className="item" key={r.id}><div><h3>{K[r.kind]}</h3><p>{r.campaigns?.name ?? 'Sem campanha'} · {r.occurred_on}{r.note ? ` · ${r.note}` : ''}</p></div>
          <strong>{new Intl.NumberFormat('pt-BR', { style: 'currency', currency: r.currency }).format(Number(r.amount))}</strong></div>)) : <div className="empty">Nenhum lançamento ainda.</div>}
    </>
  )
}
