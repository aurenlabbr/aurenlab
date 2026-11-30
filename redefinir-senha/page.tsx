import Link from 'next/link'
import ActionForm from '@/components/ActionForm'
import { updatePassword } from '@/app/actions/auth'

export const metadata = { title: 'Definir senha', robots: { index: false } }
export default function Redefinir() {
  return (
    <>
      <header className="site"><div className="bar"><Link href="/" className="logo" aria-label="Auren Lab" /></div></header>
      <div className="login"><h1>Definir senha</h1><p>Escolha uma senha com pelo menos 8 caracteres.</p>
        <ActionForm action={updatePassword} label="Salvar senha"><div><label htmlFor="password">Nova senha</label><input id="password" name="password" type="password" minLength={8} autoComplete="new-password" required /></div></ActionForm>
        <p style={{ marginTop: 24, fontSize: '.9rem' }}><Link href="/login">Ir para entrar</Link></p></div>
    </>
  )
}
