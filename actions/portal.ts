'use server'
import { revalidatePath } from 'next/cache'
import { requireRole } from '@/lib/auth'
import type { FormState } from '@/components/ActionForm'

const s = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim()
const list = (v: string) => v.split(',').map((x) => x.trim()).filter(Boolean)
const num = (v: string) => (v && !isNaN(Number(v)) ? Number(v) : null)

export async function updateCreatorProfile(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase, user } = await requireRole('creator')
  const { error } = await supabase.from('creator_profiles').update({
    whatsapp: s(fd, 'whatsapp') || null, country: s(fd, 'country') || null, city: s(fd, 'city') || null,
    languages: list(s(fd, 'languages')), niches: list(s(fd, 'niches')), formats: list(s(fd, 'formats')),
    bio: s(fd, 'bio') || null, portfolio_url: s(fd, 'portfolio_url') || null,
    tiktok_url: s(fd, 'tiktok_url') || null, tiktok_followers: num(s(fd, 'tiktok_followers')),
    instagram_url: s(fd, 'instagram_url') || null, instagram_followers: num(s(fd, 'instagram_followers')),
    youtube_url: s(fd, 'youtube_url') || null, ugc_experience: s(fd, 'ugc_experience') || null,
    paid_experience: s(fd, 'paid_experience') || null, rate_notes: s(fd, 'rate_notes') || null,
    show_in_directory: fd.get('show_in_directory') === 'on', updated_at: new Date().toISOString(),
  }).eq('user_id', user.id)
  revalidatePath('/portal/criador')
  return error ? { ok: false, message: 'Não foi possível salvar o perfil.' } : { ok: true, message: 'Perfil salvo.' }
}

export async function applyCampaign(fd: FormData) {
  const { supabase, user } = await requireRole('creator')
  await supabase.from('campaign_creators').insert({ campaign_id: s(fd, 'campaign_id'), creator_id: user.id, status: 'applied' })
  revalidatePath('/portal/criador')
}
export async function respondInvite(fd: FormData) {
  const { supabase, user } = await requireRole('creator')
  const status = s(fd, 'status') === 'declined' ? 'declined' : 'applied'
  await supabase.from('campaign_creators').update({ status }).eq('id', s(fd, 'id')).eq('creator_id', user.id)
  revalidatePath('/portal/criador')
}
export async function markRead(fd: FormData) {
  const { supabase, user } = await requireRole('creator')
  await supabase.from('notifications').update({ read: true }).eq('id', s(fd, 'id')).eq('user_id', user.id)
  revalidatePath('/portal/criador')
}

export async function requestCampaign(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase, user } = await requireRole('brand')
  const name = s(fd, 'name'); const objective = s(fd, 'objective')
  if (name.length < 2 || objective.length < 5) return { ok: false, message: 'Informe ao menos o nome e o objetivo da campanha.' }
  const { error } = await supabase.from('campaigns').insert({
    brand_id: user.id, name, product: s(fd, 'product') || null, objective, target_audience: s(fd, 'target_audience') || null,
    target_countries: list(s(fd, 'target_countries')), niches: list(s(fd, 'niches')), creators_needed: num(s(fd, 'creators_needed')),
    requested_budget: s(fd, 'requested_budget') || null, model: s(fd, 'model') || null, deliverables: s(fd, 'deliverables') || null,
    requirements: s(fd, 'requirements') || null, timeline: s(fd, 'timeline') || null, instructions: s(fd, 'instructions') || null,
    status: 'requested',
  })
  revalidatePath('/portal/marca')
  return error ? { ok: false, message: 'Não foi possível enviar o pedido.' } : { ok: true, message: 'Pedido enviado. A equipe da Auren Lab vai analisar e responder.' }
}
