import { requireRole } from '@/lib/auth'
import { setInquiryStatus, createBrandAccount } from '@/app/actions/admin'

const ST = [['new', 'Novo'], ['contacted', 'Contatado'], ['negotiating', 'Em negociação'], ['client', 'Cliente'], ['lost', 'Perdido']]
export default async function Marcas() {
  const { supabase } = await requireRole('admin')
  const { data } = await supabase.from('brand_inquiries').select('*').order('created_at', { ascending: false }).limit(100)
  const { data: accounts } = await supabase.from('brand_profiles').select('user_id,company')
  const has = new Set((accounts ?? []).map((a: any) => a.company))
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Consultas de marcas</h2>
      {data?.length ? data.map((q: any) => (
        <div className="item" key={q.id}>
          <div><h3>{q.company}</h3><p>{q.contact_name} · {q.email} · {q.country}{q.website ? ` · ${q.website}` : ''}</p>
            <p>{q.company_type ?? ''} · Orçamento: {q.budget ?? 'não informado'} · Criadores: {q.creators_needed ?? '—'} · Modelo: {q.campaign_model ?? '—'}</p><p>{q.objectives}</p></div>
          <div>
            <form action={setInquiryStatus}><input type="hidden" name="id" value={q.id} />
              <select name="status" defaultValue={q.relationship_status}>{ST.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
              <input name="notes" defaultValue={q.admin_notes ?? ''} placeholder="Nota interna" /><button className="btn sm" type="submit">Salvar</button></form>
            {!has.has(q.company) && <form action={createBrandAccount} style={{ marginTop: 10 }}><input type="hidden" name="id" value={q.id} /><button className="btn sm" type="submit">Criar conta e convidar</button></form>}
          </div>
        </div>)) : <div className="empty">Nenhuma consulta recebida ainda.</div>}
    </>
  )
}
