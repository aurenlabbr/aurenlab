import Link from 'next/link'
import { requireRole } from '@/lib/auth'

const CS: Record<string, string> = { requested: 'Em análise', draft: 'Rascunho', open: 'Aberta', in_progress: 'Em andamento', completed: 'Concluída', cancelled: 'Cancelada' }
export default async function Marca() {
  const { supabase, user } = await requireRole('brand')
  const { data: camps } = await supabase.from('campaigns').select('*').eq('brand_id', user.id).order('created_at', { ascending: false })
  const { data: parts } = await supabase.from('campaign_creators').select('campaign_id,status,creator_id').in('status', ['selected', 'in_progress', 'awaiting_approval', 'completed'])
  const ids = Array.from(new Set((parts ?? []).map((p: any) => p.creator_id)))
  const { data: dir } = ids.length ? await supabase.from('creator_directory').select('user_id,full_name').in('user_id', ids) : { data: [] as any[] }
  const names = new Map((dir ?? []).map((d: any) => [d.user_id, d.full_name]))
  const n = (st: string[]) => (camps ?? []).filter((c: any) => st.includes(c.status)).length
  const { data: reps } = await supabase.from('performance_reports').select('*')
  return (
    <>
      <div className="cards">
        <div><b>{n(['open', 'in_progress'])}</b><span>Campanhas ativas</span></div><div><b>{n(['requested', 'draft'])}</b><span>Campanhas pendentes</span></div>
        <div><b>{new Set((parts ?? []).map((p: any) => p.creator_id)).size}</b><span>Criadores designados</span></div><div><b>{n(['completed'])}</b><span>Concluídas</span></div>
      </div>
      <h2>Suas campanhas</h2>
      {camps?.length ? camps.map((c: any) => (
        <div className="item" key={c.id} style={{ display: 'block' }}>
          <h3>{c.name} <span className="tag">{CS[c.status]}</span></h3><p>{c.objective}</p>
          <p>Criadores: {(parts ?? []).filter((p: any) => p.campaign_id === c.id).map((p: any) => names.get(p.creator_id) ?? 'Criador').join(', ') || 'nenhum designado ainda'}</p>
          {(reps ?? []).filter((r: any) => r.campaign_id === c.id).map((r: any) => (
            <p key={r.id}>Relatório de {r.reported_at}: {r.creators_count ?? 0} criadores · {r.videos_count ?? 0} vídeos · {Number(r.views ?? 0).toLocaleString('pt-BR')} visualizações · {Number(r.impressions ?? 0).toLocaleString('pt-BR')} impressões{r.cpm ? ` · CPM ${r.cpm}` : ''}</p>))}
        </div>)) : <div className="empty">Você ainda não solicitou campanhas. <Link href="/portal/marca/campanhas/nova"><u>Solicite a primeira</u></Link>.</div>}
    </>
  )
}
