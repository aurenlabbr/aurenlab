'use server'
import { redirect } from 'next/navigation'
import { createClient } from '@/lib/supabase/server'
import { SITE } from '@/lib/auth'
import type { FormState } from '@/components/ActionForm'

export async function signIn(_: FormState, fd: FormData): Promise<FormState> {
  const supabase = createClient()
  const { data, error } = await supabase.auth.signInWithPassword({ email: String(fd.get('email') ?? ''), password: String(fd.get('password') ?? '') })
  if (error || !data.user) return { ok: false, message: 'E-mail ou senha incorretos.' }
  const { data: p } = await supabase.from('profiles').select('role').eq('id', data.user.id).single()
  const dest: Record<string, string> = { admin: '/admin', creator: '/portal/criador', brand: '/portal/marca' }
  if (!p || !dest[p.role]) { await supabase.auth.signOut(); return { ok: false, message: 'Sua conta ainda não foi liberada. Fale com a equipe da Auren Lab.' } }
  redirect(dest[p.role])
}

export async function signOut() {
  await createClient().auth.signOut()
  redirect('/')
}

export async function requestReset(_: FormState, fd: FormData): Promise<FormState> {
  await createClient().auth.resetPasswordForEmail(String(fd.get('email') ?? ''), { redirectTo: `${SITE()}/auth/callback?next=/redefinir-senha` })
  // Mesma resposta exista ou não a conta, para não revelar quem tem cadastro.
  return { ok: true, message: 'Se esse e-mail tiver conta, enviaremos um link para redefinir a senha.' }
}

export async function updatePassword(_: FormState, fd: FormData): Promise<FormState> {
  const pw = String(fd.get('password') ?? '')
  if (pw.length < 8) return { ok: false, message: 'Use ao menos 8 caracteres.' }
  const { error } = await createClient().auth.updateUser({ password: pw })
  return error ? { ok: false, message: 'Não foi possível salvar. Abra o link do e-mail novamente.' } : { ok: true, message: 'Senha salva. Já pode entrar.' }
}
