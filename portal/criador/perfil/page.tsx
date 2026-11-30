import ActionForm from '@/components/ActionForm'
import { requireRole } from '@/lib/auth'
import { updateCreatorProfile } from '@/app/actions/portal'

export default async function Perfil() {
  const { supabase, user } = await requireRole('creator')
  const { data: p } = await supabase.from('creator_profiles').select('*').eq('user_id', user.id).single()
  const j = (a?: string[]) => (a ?? []).join(', ')
  return (
    <ActionForm action={updateCreatorProfile} label="Salvar perfil" className="g">
      <div><label>Nome</label><input value={p?.full_name ?? ''} disabled readOnly /></div>
      <div><label>E-mail</label><input value={p?.email ?? ''} disabled readOnly /></div>
      <div><label htmlFor="whatsapp">WhatsApp</label><input id="whatsapp" name="whatsapp" defaultValue={p?.whatsapp ?? ''} /></div>
      <div><label htmlFor="country">País</label><input id="country" name="country" defaultValue={p?.country ?? ''} /></div>
      <div><label htmlFor="city">Cidade</label><input id="city" name="city" defaultValue={p?.city ?? ''} /></div>
      <div><label htmlFor="languages">Idiomas (separados por vírgula)</label><input id="languages" name="languages" defaultValue={j(p?.languages)} /></div>
      <div><label htmlFor="niches">Nichos (separados por vírgula)</label><input id="niches" name="niches" defaultValue={j(p?.niches)} /></div>
      <div><label htmlFor="formats">Formatos (separados por vírgula)</label><input id="formats" name="formats" defaultValue={j(p?.formats)} /></div>
      <div><label htmlFor="tiktok_url">TikTok</label><input id="tiktok_url" name="tiktok_url" defaultValue={p?.tiktok_url ?? ''} /></div>
      <div><label htmlFor="tiktok_followers">Seguidores no TikTok</label><input id="tiktok_followers" name="tiktok_followers" type="number" min={0} defaultValue={p?.tiktok_followers ?? ''} /></div>
      <div><label htmlFor="instagram_url">Instagram</label><input id="instagram_url" name="instagram_url" defaultValue={p?.instagram_url ?? ''} /></div>
      <div><label htmlFor="instagram_followers">Seguidores no Instagram</label><input id="instagram_followers" name="instagram_followers" type="number" min={0} defaultValue={p?.instagram_followers ?? ''} /></div>
      <div><label htmlFor="youtube_url">YouTube</label><input id="youtube_url" name="youtube_url" defaultValue={p?.youtube_url ?? ''} /></div>
      <div><label htmlFor="portfolio_url">Portfólio</label><input id="portfolio_url" name="portfolio_url" defaultValue={p?.portfolio_url ?? ''} /></div>
      <div className="f"><label htmlFor="bio">Sobre você</label><textarea id="bio" name="bio" rows={3} defaultValue={p?.bio ?? ''} /></div>
      <div><label htmlFor="ugc_experience">Experiência com UGC</label><input id="ugc_experience" name="ugc_experience" defaultValue={p?.ugc_experience ?? ''} /></div>
      <div><label htmlFor="paid_experience">Experiência com campanhas pagas</label><input id="paid_experience" name="paid_experience" defaultValue={p?.paid_experience ?? ''} /></div>
      <div className="f"><label htmlFor="rate_notes">Remuneração preferida (opcional)</label><input id="rate_notes" name="rate_notes" defaultValue={p?.rate_notes ?? ''} /></div>
      <label className="ck f"><input type="checkbox" name="show_in_directory" defaultChecked={p?.show_in_directory ?? true} /> Permitir que marcas autorizadas vejam meu perfil (sem e-mail nem WhatsApp).</label>
    </ActionForm>
  )
}
