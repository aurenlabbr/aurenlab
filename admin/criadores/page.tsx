import { requireRole } from '@/lib/auth'
import { updateCreator } from '@/app/actions/admin'

export default async function Criadores({ searchParams }: { searchParams: { q?: string } }) {
  const { supabase } = await requireRole('admin')
  let q = supabase.from('creator_profiles').select('*').order('full_name')
  if (searchParams.q) q = q.or(`full_name.ilike.%${searchParams.q.replace(/[%,]/g, '')}%,email.ilike.%${searchParams.q.replace(/[%,]/g, '')}%`)
  const { data } = await q
  return (
    <>
      <form style={{ display: 'flex', gap: 12, marginBottom: 24 }}><input name="q" defaultValue={searchParams.q} placeholder="Buscar por nome ou e-mail" /><button className="btn sm" type="submit">Buscar</button></form>
      {data?.length ? data.map((c: any) => (
        <div className="item" key={c.user_id}>
          <div><h3>{c.full_name}</h3><p>{c.email} · {c.whatsapp ?? 'sem WhatsApp'}</p><p>Nichos: {(c.niches ?? []).join(', ') || '—'} · {c.tiktok_url ?? ''} {c.instagram_url ?? ''}</p>
            {c.portfolio_url && <p><a href={c.portfolio_url} target="_blank" rel="noopener noreferrer">Portfólio</a></p>}</div>
          <form action={updateCreator}><input type="hidden" name="user_id" value={c.user_id} />
            <input name="category" defaultValue={c.category ?? ''} placeholder="Categoria" />
            <select name="status" defaultValue={c.status}><option value="approved">Aprovado</option><option value="pending">Pendente</option><option value="waitlist">Lista de espera</option><option value="rejected">Inativo</option></select>
            <button className="btn sm" type="submit">Salvar</button></form>
        </div>)) : <div className="empty">Nenhum criador encontrado. Aprove candidaturas para que apareçam aqui.</div>}
    </>
  )
}
