import { requireRole } from '@/lib/auth'
import { applyCampaign, respondInvite, markRead } from '@/app/actions/portal'

const LBL: Record<string, string> = { invited: 'Convidado', applied: 'Candidatura enviada', selected: 'Selecionado', in_progress: 'Em andamento', awaiting_approval: 'Aguardando aprovação', completed: 'Concluído', declined: 'Recusado' }
const FIELDS = ['whatsapp', 'country', 'city', 'bio', 'portfolio_url', 'tiktok_url', 'instagram_url', 'ugc_experience']

export default async function Criador() {
  const { supabase, user } = await requireRole('creator')
  const { data: me } = await supabase.from('creator_profiles').select('*').eq('user_id', user.id).single()
  const filled = FIELDS.filter((f) => me?.[f]).length + ((me?.niches ?? []).length ? 1 : 0) + ((me?.languages ?? []).length ? 1 : 0)
  const completion = Math.round((filled / (FIELDS.length + 2)) * 100)
  const { data: mine } = await supabase.from('campaign_creators').select('id,campaign_id,status').eq('creator_id', user.id)
  const { data: camps } = await supabase.from('creator_campaigns').select('*')
  const byId = new Map((camps ?? []).map((c: any) => [c.id, c]))
  const joined = new Set((mine ?? []).map((m: any) => m.campaign_id))
  const open = (camps ?? []).filter((c: any) => c.status === 'open' && !joined.has(c.id))
  const { data: notes } = await supabase.from('notifications').select('*').eq('user_id', user.id).order('created_at', { ascending: false }).limit(10)
  const count = (st: string[]) => (mine ?? []).filter((m: any) => st.includes(m.status)).length
  return (
    <>
      <div className="cards">
        <div><b>{me?.status === 'approved' ? 'Aprovado' : me?.status ?? '—'}</b><span>Status da candidatura</span></div>
        <div><b>{completion}%</b><span>Perfil completo</span></div>
        <div><b>{open.length}</b><span>Campanhas disponíveis</span></div>
        <div><b>{count(['selected', 'in_progress', 'awaiting_approval'])}</b><span>Campanhas ativas</span></div>
        <div><b>{count(['completed'])}</b><span>Campanhas concluídas</span></div>
      </div>
      <h2>Campanhas disponíveis</h2>
      {open.length ? open.map((c: any) => (
        <div className="item" key={c.id}><div><h3>{c.name} <span className="tag">{c.brand_name}</span></h3><p>{c.objective}</p>
          <p>{c.product ? `Produto: ${c.product} · ` : ''}{c.deliverables ? `Entregas: ${c.deliverables} · ` : ''}{c.compensation_model ? `Remuneração: ${c.compensation_model} · ` : ''}{c.deadline ? `Prazo: ${c.deadline}` : ''}</p>
          {c.brief_url && <p><a href={c.brief_url} target="_blank" rel="noopener noreferrer">Ver briefing</a></p>}</div>
          <form action={applyCampaign}><input type="hidden" name="campaign_id" value={c.id} /><button className="btn sm" type="submit">Quero participar</button></form></div>
      )) : <div className="empty">Nenhuma campanha aberta no momento. Quando surgirem, elas aparecem aqui e você é avisado.</div>}
      <h2>Minhas campanhas</h2>
      {(mine ?? []).length ? mine!.map((m: any) => { const c: any = byId.get(m.campaign_id); return (
        <div className="item" key={m.id}><div><h3>{c?.name ?? 'Campanha'} {c && <span className="tag">{c.brand_name}</span>}</h3><p>{c?.objective}</p>
          {c?.brief_url && <p><a href={c.brief_url} target="_blank" rel="noopener noreferrer">Ver briefing</a></p>}</div>
          {m.status === 'invited' ? (
            <div style={{ display: 'flex', gap: 10 }}>
              <form action={respondInvite}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="status" value="applied" /><button className="btn sm" type="submit">Aceitar</button></form>
              <form action={respondInvite}><input type="hidden" name="id" value={m.id} /><input type="hidden" name="status" value="declined" /><button className="btn sm" style={{ background: 'transparent', color: 'var(--ink)' }} type="submit">Recusar</button></form>
            </div>) : <span className="tag">{LBL[m.status]}</span>}</div>) })
        : <div className="empty">Você ainda não participa de campanhas.</div>}
      <h2>Notificações</h2>
      {notes?.length ? notes.map((n: any) => (
        <div className="item" key={n.id}><div><h3 style={{ fontWeight: n.read ? 300 : 500 }}>{n.title}</h3>{n.body && <p>{n.body}</p>}</div>
          {!n.read && <form action={markRead}><input type="hidden" name="id" value={n.id} /><button className="btn sm" type="submit">Marcar como lida</button></form>}</div>
      )) : <div className="empty">Sem notificações por enquanto.</div>}
      <p style={{ marginTop: 40, fontSize: '.9rem', color: 'var(--mute)' }}>Dúvidas? Escreva para a equipe pela página de contato do site.</p>
    </>
  )
}
