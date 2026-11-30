'use server'
import { revalidatePath } from 'next/cache'
import { requireRole, SITE } from '@/lib/auth'
import { createAdminClient } from '@/lib/supabase/admin'
import type { FormState } from '@/components/ActionForm'

const s = (fd: FormData, k: string) => String(fd.get(k) ?? '').trim()
const list = (v: string) => v.split(',').map((x) => x.trim()).filter(Boolean)

async function invite(email: string, name: string, role: 'creator' | 'brand') {
  const admin = createAdminClient()
  const { data, error } = await admin.auth.admin.inviteUserByEmail(email, { data: { full_name: name }, redirectTo: `${SITE()}/auth/callback?next=/redefinir-senha` })
  if (error || !data.user) throw new Error('Falha ao convidar usuário: ' + (error?.message ?? ''))
  const { error: e2 } = await admin.from('profiles').update({ role, full_name: name }).eq('id', data.user.id)
  if (e2) throw new Error(e2.message)
  return data.user.id
}

export async function approveApplication(fd: FormData) {
  const { supabase, user } = await requireRole('admin')
  const { data: a } = await supabase.from('creator_applications').select('*').eq('id', s(fd, 'id')).single()
  if (!a || a.status === 'approved') return
  const uid = await invite(a.email, a.full_name, 'creator')
  const { error } = await supabase.from('creator_profiles').insert({
    user_id: uid, application_id: a.id, full_name: a.full_name, email: a.email, whatsapp: a.whatsapp, city: a.country_city,
    languages: a.language ? [a.language] : [], niches: [a.niche], formats: a.formats ? list(a.formats) : [],
    portfolio_url: a.portfolio_url, tiktok_url: a.tiktok, instagram_url: a.instagram, youtube_url: a.youtube, status: 'approved',
  })
  if (error) throw new Error(error.message)
  await supabase.from('creator_applications').update({ status: 'approved', reviewed_by: user.id }).eq('id', a.id)
  revalidatePath('/admin/candidaturas')
}
export async function rejectApplication(fd: FormData) {
  const { supabase, user } = await requireRole('admin')
  await supabase.from('creator_applications').update({ status: 'rejected', reviewed_by: user.id, admin_notes: s(fd, 'notes') || null }).eq('id', s(fd, 'id'))
  revalidatePath('/admin/candidaturas')
}

export async function setInquiryStatus(fd: FormData) {
  const { supabase } = await requireRole('admin')
  await supabase.from('brand_inquiries').update({ relationship_status: s(fd, 'status'), admin_notes: s(fd, 'notes') || null }).eq('id', s(fd, 'id'))
  revalidatePath('/admin/marcas')
}
export async function createBrandAccount(fd: FormData) {
  const { supabase } = await requireRole('admin')
  const { data: q } = await supabase.from('brand_inquiries').select('*').eq('id', s(fd, 'id')).single()
  if (!q) return
  const uid = await invite(q.email, q.contact_name, 'brand')
  const { error } = await supabase.from('brand_profiles').insert({ user_id: uid, inquiry_id: q.id, company: q.company, contact_name: q.contact_name, website: q.website, country: q.country, industry: q.industry })
  if (error) throw new Error(error.message)
  await supabase.from('brand_inquiries').update({ relationship_status: 'client' }).eq('id', q.id)
  revalidatePath('/admin/marcas')
}

export async function updateCreator(fd: FormData) {
  const { supabase } = await requireRole('admin')
  await supabase.from('creator_profiles').update({ category: s(fd, 'category') || null, status: s(fd, 'status') }).eq('user_id', s(fd, 'user_id'))
  revalidatePath('/admin/criadores')
}

export async function setCampaignStatus(fd: FormData) {
  const { supabase } = await requireRole('admin')
  await supabase.from('campaigns').update({ status: s(fd, 'status'), compensation_model: s(fd, 'compensation_model') || null, deadline: s(fd, 'deadline') || null, brief_url: s(fd, 'brief_url') || null }).eq('id', s(fd, 'id'))
  revalidatePath('/admin/campanhas')
}
export async function assignCreator(fd: FormData) {
  const { supabase } = await requireRole('admin')
  const campaign_id = s(fd, 'campaign_id'); const creator_id = s(fd, 'creator_id')
  if (!creator_id) return
  await supabase.from('campaign_creators').upsert({ campaign_id, creator_id, status: 'invited' }, { onConflict: 'campaign_id,creator_id', ignoreDuplicates: true })
  await supabase.from('notifications').insert({ user_id: creator_id, title: 'Você recebeu um convite de campanha', body: 'Abra o portal para ver os detalhes.' })
  revalidatePath('/admin/campanhas')
}
export async function setParticipation(fd: FormData) {
  const { supabase } = await requireRole('admin')
  await supabase.from('campaign_creators').update({ status: s(fd, 'status') }).eq('id', s(fd, 'id'))
  revalidatePath('/admin/campanhas')
}

export async function addFinancial(_: FormState, fd: FormData): Promise<FormState> {
  const { supabase } = await requireRole('admin')
  const amount = Number(s(fd, 'amount').replace(',', '.'))
  if (!amount || amount <= 0) return { ok: false, message: 'Informe um valor maior que zero.' }
  const { error } = await supabase.from('financial_records').insert({
    campaign_id: s(fd, 'campaign_id') || null, kind: s(fd, 'kind'), amount, currency: s(fd, 'currency') || 'BRL',
    creator_id: s(fd, 'creator_id') || null, note: s(fd, 'note') || null, occurred_on: s(fd, 'occurred_on') || undefined,
  })
  revalidatePath('/admin/financeiro')
  return error ? { ok: false, message: 'Não foi possível salvar o registro.' } : { ok: true, message: 'Registro salvo.' }
}
