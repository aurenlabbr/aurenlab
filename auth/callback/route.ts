import { NextResponse, type NextRequest } from 'next/server'
import { createClient } from '@/lib/supabase/server'

export async function GET(req: NextRequest) {
  const sp = req.nextUrl.searchParams
  const next = sp.get('next') ?? '/'
  const safe = next.startsWith('/') && !next.startsWith('//') ? next : '/'
  const supabase = createClient()
  const token_hash = sp.get('token_hash'); const type = sp.get('type') as any; const code = sp.get('code')
  let ok = false
  if (token_hash && type) ok = !(await supabase.auth.verifyOtp({ type, token_hash })).error
  else if (code) ok = !(await supabase.auth.exchangeCodeForSession(code)).error
  return NextResponse.redirect(new URL(ok ? safe : '/login?erro=link', req.url))
}
