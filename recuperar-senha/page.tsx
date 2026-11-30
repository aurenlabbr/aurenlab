import Link from 'next/link'
import ActionForm from '@/components/ActionForm'
import { requestReset } from '@/app/actions/auth'

export const metadata = { title: 'Recuperar senha', robots: { index: false } }
export default function Recuperar() {
  return (
    <>
      <header className="site"><div className="bar"><Link href="/" className="logo" aria-label="Auren Lab" /></div></header>
      <div className="login"><h1>Recuperar senha</h1><p>Informe o e-mail da sua conta para receber um link de redefinição.</p>
        <ActionForm action={requestReset} label="Enviar link"><div><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" required /></div></ActionForm>
        <p style={{ marginTop: 24, fontSize: '.9rem' }}><Link href="/login">Voltar para entrar</Link></p></div>
    </>
  )
}
