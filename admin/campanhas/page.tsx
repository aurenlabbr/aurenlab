import { requireRole } from '@/lib/auth'
import { setCampaignStatus, assignCreator, setParticipation } from '@/app/actions/admin'

const CS = [['requested', 'Solicitada'], ['draft', 'Rascunho'], ['open', 'Aberta a criadores'], ['in_progress', 'Em andamento'], ['completed', 'Concluída'], ['cancelled', 'Cancelada']]
const PS = [['invited', 'Convidado'], ['applied', 'Candidatou-se'], ['selected', 'Selecionado'], ['in_progress', 'Em andamento'], ['awaiting_approval', 'Aguardando aprovação'], ['completed', 'Concluído'], ['declined', 'Recusou']]
export default async function Campanhas() {
  const { supabase } = await requireRole('admin')
  const { data: camps } = await supabase.from('campaigns').select('*, brand_profiles(company)').order('created_at', { ascending: false })
  const { data: creators } = await supabase.from('creator_profiles').select('user_id,full_name').eq('status', 'approved').order('full_name')
  const { data: parts } = await supabase.from('campaign_creators').select('id,campaign_id,status,creator_profiles(full_name)')
  return (
    <>
      {camps?.length ? camps.map((c: any) => (
        <div className="item" key={c.id} style={{ display: 'block' }}>
          <h3>{c.name} <span className="tag">{c.brand_profiles?.company}</span></h3>
          <p>{c.objective}</p><p>Produto: {c.product ?? '—'} · Público: {c.target_audience ?? '—'} · Criadores: {c.creators_needed ?? '—'} · Orçamento informado pela marca: {c.requested_budget ?? '—'} · Modelo: {c.model ?? '—'}</p>
          <form action={setCampaignStatus} style={{ margin: '14px 0' }}><input type="hidden" name="id" value={c.id} />
            <select name="status" defaultValue={c.status}>{CS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select>
            <input name="compensation_model" defaultValue={c.compensation_model ?? ''} placeholder="Modelo de remuneração" />
            <input name="deadline" type="date" defaultValue={c.deadline ?? ''} /><input name="brief_url" type="url" defaultValue={c.brief_url ?? ''} placeholder="Link do briefing" />
            <button className="btn sm" type="submit">Salvar</button></form>
          <form action={assignCreator} style={{ display: 'flex', gap: 10 }}><input type="hidden" name="campaign_id" value={c.id} />
            <select name="creator_id"><option value="">Convidar criador…</option>{(creators ?? []).map((cr: any) => <option key={cr.user_id} value={cr.user_id}>{cr.full_name}</option>)}</select>
            <button className="btn sm" type="submit">Convidar</button></form>
          {(parts ?? []).filter((p: any) => p.campaign_id === c.id).map((p: any) => (
            <form action={setParticipation} key={p.id} style={{ display: 'flex', gap: 10, marginTop: 8, alignItems: 'center' }}><input type="hidden" name="id" value={p.id} />
              <span>{p.creator_profiles?.full_name}</span>
              <select name="status" defaultValue={p.status}>{PS.map(([v, l]) => <option key={v} value={v}>{l}</option>)}</select><button className="btn sm" type="submit">Atualizar</button></form>))}
        </div>)) : <div className="empty">Nenhuma campanha ainda. Elas aparecem aqui quando uma marca envia um pedido pelo portal.</div>}
    </>
  )
}
