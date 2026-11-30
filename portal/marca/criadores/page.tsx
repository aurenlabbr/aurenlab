import { requireRole } from '@/lib/auth'

export default async function Criadores({ searchParams }: { searchParams: { niche?: string; country?: string; language?: string; min?: string } }) {
  const { supabase } = await requireRole('brand')
  let q: any = supabase.from('creator_directory').select('*').limit(60)
  const clean = (v?: string) => (v ?? '').trim().replace(/[%,()]/g, '')
  if (clean(searchParams.niche)) q = q.contains('niches', [clean(searchParams.niche)])
  if (clean(searchParams.language)) q = q.contains('languages', [clean(searchParams.language)])
  if (clean(searchParams.country)) q = q.ilike('country', `%${clean(searchParams.country)}%`)
  if (Number(searchParams.min) > 0) q = q.or(`tiktok_followers.gte.${Number(searchParams.min)},instagram_followers.gte.${Number(searchParams.min)}`)
  const { data } = await q
  return (
    <>
      <form style={{ display: 'flex', gap: 14, flexWrap: 'wrap', alignItems: 'end', marginBottom: 28 }}>
        <div><label htmlFor="niche">Nicho (nome exato)</label><input id="niche" name="niche" defaultValue={searchParams.niche} /></div>
        <div><label htmlFor="country">País</label><input id="country" name="country" defaultValue={searchParams.country} /></div>
        <div><label htmlFor="language">Idioma (nome exato)</label><input id="language" name="language" defaultValue={searchParams.language} /></div>
        <div><label htmlFor="min">Seguidores mínimos</label><input id="min" name="min" type="number" min={0} defaultValue={searchParams.min} /></div>
        <button className="btn sm" type="submit">Filtrar</button>
      </form>
      {data?.length ? data.map((c: any) => (
        <div className="item" key={c.user_id}><div><h3>{c.full_name}</h3>
          <p>{[c.city, c.country].filter(Boolean).join(', ')} · Nichos: {(c.niches ?? []).join(', ') || '—'} · Idiomas: {(c.languages ?? []).join(', ') || '—'}</p>
          <p>TikTok: {c.tiktok_followers?.toLocaleString('pt-BR') ?? '—'} · Instagram: {c.instagram_followers?.toLocaleString('pt-BR') ?? '—'}</p>
          {c.bio && <p>{c.bio}</p>}{c.portfolio_url && <p><a href={c.portfolio_url} target="_blank" rel="noopener noreferrer">Portfólio</a></p>}</div></div>
      )) : <div className="empty">Nenhum criador encontrado com esses filtros. Remova algum filtro ou peça uma curadoria à equipe.</div>}
    </>
  )
}
