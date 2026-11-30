import Link from 'next/link'
import Nav from '@/components/Nav'

export default function SiteLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <header className="site"><div className="bar"><Link href="/" className="logo" aria-label="Auren Lab, página inicial" /><Nav /></div></header>
      <main>{children}</main>
      <footer className="site"><div className="wrap">
        <div><span className="logo" /><p style={{ color: '#9a9a9a', fontSize: '.9rem' }}>Creator &amp; Tech Agency. Baseada no Brasil.</p></div>
        <div><Link href="/marcas">Para marcas</Link><Link href="/criadores">Para criadores</Link><Link href="/servicos">Serviços</Link></div>
        <div><Link href="/sobre">Sobre</Link><Link href="/contato">Contato</Link><Link href="/login">Entrar</Link></div>
      </div></footer>
    </>
  )
}
