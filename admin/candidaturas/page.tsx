import { requireRole } from '@/lib/auth'
import { approveApplication, rejectApplication } from '@/app/actions/admin'

export default async function Candidaturas() {
  const { supabase } = await requireRole('admin')
  const { data } = await supabase.from('creator_applications').select('*').order('created_at', { ascending: false }).limit(100)
  const pending = (data ?? []).filter((a: any) => a.status === 'pending')
  const rest = (data ?? []).filter((a: any) => a.status !== 'pending')
  const Row = ({ a }: { a: any }) => (
    <div className="item">
      <div><h3>{a.full_name}</h3><p>{a.email} · {a.whatsapp} · {a.country_city}</p>
        <p>Nicho: {a.niche}{a.tiktok ? ` · TikTok: ${a.tiktok}` : ''}{a.instagram ? ` · Instagram: ${a.instagram}` : ''}</p>
        {a.portfolio_url && <p><a href={a.portfolio_url} target="_blank" rel="noopener noreferrer">Portfólio</a></p>}
        {a.motivation && <p>{a.motivation}</p>}</div>
      {a.status === 'pending' ? (
        <div>
          <form action={approveApplication}><input type="hidden" name="id" value={a.id} /><button className="btn sm" type="submit">Aprovar e convidar</button></form>
          <form action={rejectApplication} style={{ marginTop: 10 }}><input type="hidden" name="id" value={a.id} /><input name="notes" placeholder="Nota interna" /><button className="btn sm" type="submit" style={{ background: 'transparent', color: 'var(--ink)' }}>Rejeitar</button></form>
        </div>
      ) : <span className="tag">{a.status}</span>}
    </div>
  )
  return (
    <>
      <h2 style={{ marginTop: 0 }}>Pendentes ({pending.length})</h2>
      {pending.length ? pending.map((a: any) => <Row key={a.id} a={a} />) : <div className="empty">Nenhuma candidatura pendente.</div>}
      <h2>Já analisadas</h2>
      {rest.length ? rest.map((a: any) => <Row key={a.id} a={a} />) : <div className="empty">Nada por aqui ainda.</div>}
    </>
  )
}
