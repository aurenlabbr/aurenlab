import Link from 'next/link'
import ActionForm from '@/components/ActionForm'
import { signIn } from '@/app/actions/auth'

export const metadata = { title: 'Entrar', robots: { index: false } }
const MSG: Record<string, string> = { acesso: 'Você não tem acesso a essa área. Entre com uma conta autorizada.', link: 'Esse link expirou ou já foi usado. Peça um novo.' }

export default function Login({ searchParams }: { searchParams: { erro?: string } }) {
  return (
    <>
      <header className="site"><div className="bar"><Link href="/" className="logo" aria-label="Auren Lab" /></div></header>
      <div className="login">
        <h1>Entrar</h1>
        <p>Acesso para criadores aprovados, marcas e equipe da Auren Lab.</p>
        {searchParams.erro && MSG[searchParams.erro] && <p className="err" style={{ marginTop: 16 }}>{MSG[searchParams.erro]}</p>}
        <ActionForm action={signIn} label="Entrar">
          <div><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" autoComplete="email" required /></div>
          <div style={{ marginTop: 24 }}><label htmlFor="password">Senha</label><input id="password" name="password" type="password" autoComplete="current-password" required /></div>
        </ActionForm>
        <p style={{ marginTop: 28, fontSize: '.9rem' }}><Link href="/recuperar-senha">Esqueci minha senha</Link></p>
        <p style={{ marginTop: 12, fontSize: '.9rem', color: 'var(--mute)' }}>Ainda não tem conta? Criadores se candidatam em <Link href="/criadores">Para criadores</Link>. Marcas começam por <Link href="/marcas">Para marcas</Link>.</p>
      </div>
    </>
  )
}
