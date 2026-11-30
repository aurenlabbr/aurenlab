'use server'
import { z } from 'zod'
import { createClient } from '@/lib/supabase/server'
import type { FormState } from '@/components/ActionForm'

const pick = (fd: FormData, keys: string[]) => {
  const o: Record<string, any> = {}
  for (const k of keys) { const v = String(fd.get(k) ?? '').trim(); if (v) o[k] = v }
  return o
}
const flag = (fd: FormData, k: string) => fd.get(k) === 'on'
const BAD: FormState = { ok: false, message: 'Revise os campos obrigatórios e envie novamente.' }
const FAIL: FormState = { ok: false, message: 'Não foi possível enviar agora. Tente novamente em alguns minutos.' }
const OK = (m: string): FormState => ({ ok: true, message: m })
const isBot = (fd: FormData) => String(fd.get('company_site') ?? '').length > 0 // campo isca anti-spam

const creatorSchema = z.object({
  full_name: z.string().min(2), email: z.string().email(), whatsapp: z.string().min(8),
  country_city: z.string().min(2), niche: z.string().min(2),
  language: z.string().optional(), tiktok: z.string().optional(), instagram: z.string().optional(),
  youtube: z.string().url().optional(), portfolio_url: z.string().url().optional(),
  formats: z.string().optional(), motivation: z.string().optional(),
  confirmed_18: z.literal(true), consent_lgpd: z.literal(true), ack_no_guarantee: z.literal(true),
})
export async function submitCreator(_: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return OK('Candidatura recebida.')
  const parsed = creatorSchema.safeParse({
    ...pick(fd, ['full_name','email','whatsapp','country_city','niche','language','tiktok','instagram','youtube','portfolio_url','formats','motivation']),
    confirmed_18: flag(fd, 'confirmed_18'), consent_lgpd: flag(fd, 'consent_lgpd'), ack_no_guarantee: flag(fd, 'ack_no_guarantee'),
  })
  if (!parsed.success) return BAD
  const { error } = await createClient().from('creator_applications').insert(parsed.data)
  return error ? FAIL : OK('Candidatura recebida. Nossa equipe vai analisar e entrar em contato pelo e-mail informado.')
}

const brandSchema = z.object({
  company: z.string().min(2), contact_name: z.string().min(2), email: z.string().email(), country: z.string().min(2),
  objectives: z.string().min(5), website: z.string().url().optional(), industry: z.string().optional(),
  company_type: z.string().optional(), budget: z.string().optional(), campaign_model: z.string().optional(),
  target_market: z.string().optional(), creators_needed: z.coerce.number().int().positive().optional(),
  start_date: z.string().optional(),
})
export async function submitBrand(_: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return OK('Recebemos seu contato.')
  const parsed = brandSchema.safeParse(pick(fd, ['company','contact_name','email','country','objectives','website','industry','company_type','budget','campaign_model','target_market','creators_needed','start_date']))
  if (!parsed.success) return BAD
  const { error } = await createClient().from('brand_inquiries').insert(parsed.data)
  return error ? FAIL : OK('Recebemos seu contato. Nossa equipe responde em breve pelo e-mail informado.')
}

const contactSchema = z.object({ name: z.string().min(2), email: z.string().email(), message: z.string().min(5), topic: z.string().optional() })
export async function submitContact(_: FormState, fd: FormData): Promise<FormState> {
  if (isBot(fd)) return OK('Mensagem enviada.')
  const parsed = contactSchema.safeParse(pick(fd, ['name','email','message','topic']))
  if (!parsed.success) return BAD
  const { error } = await createClient().from('contact_messages').insert(parsed.data)
  return error ? FAIL : OK('Mensagem enviada. Responderemos pelo e-mail informado.')
}
