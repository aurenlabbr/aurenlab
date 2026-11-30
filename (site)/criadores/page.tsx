import type { Metadata } from 'next'
import ActionForm from '@/components/ActionForm'
import { submitCreator } from '@/app/actions/public'

export const metadata: Metadata = { title: 'Para criadores', description: 'Entre em uma rede de criadores que se conectam com marcas internacionais e oportunidades de UGC.' }

export default function Criadores() {
  return (
    <>
      <div className="hero sm"><div className="wrap"><h1>Sua criatividade merece oportunidades globais.</h1>
        <p>Entre em uma rede crescente de criadores que se conectam com marcas internacionais, empresas de tecnologia e oportunidades remuneradas de UGC.</p></div></div>
      <div className="blk first"><div className="wrap split"><h2>Ao entrar na rede</h2><div>
        <p>Acesso a campanhas de marcas internacionais, oportunidades de UGC e conteúdo pago, projetos com empresas de tecnologia e apps, briefings profissionais, comunidade de criadores e chance de construir parcerias de longo prazo.</p>
        <p style={{ marginTop: 18, color: 'var(--mute)' }}>Não garantimos campanhas nem ganhos. A seleção depende de cada projeto.</p></div></div></div>
      <div className="blk"><div className="wrap"><h2>Candidate-se</h2>
        <ActionForm action={submitCreator} label="Entrar na Auren Lab" className="g">
          <div className="hp" aria-hidden="true"><input name="company_site" tabIndex={-1} autoComplete="off" /></div>
          <div><label htmlFor="full_name">Nome completo</label><input id="full_name" name="full_name" required /></div>
          <div><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" required /></div>
          <div><label htmlFor="whatsapp">WhatsApp</label><input id="whatsapp" name="whatsapp" required /></div>
          <div><label htmlFor="country_city">País e cidade</label><input id="country_city" name="country_city" required /></div>
          <div><label htmlFor="language">Idioma preferido</label><select id="language" name="language"><option>Português</option><option>English</option><option>Español</option></select></div>
          <div><label htmlFor="niche">Nicho principal</label><input id="niche" name="niche" required /></div>
          <div><label htmlFor="tiktok">TikTok (usuário e seguidores)</label><input id="tiktok" name="tiktok" /></div>
          <div><label htmlFor="instagram">Instagram (usuário e seguidores)</label><input id="instagram" name="instagram" /></div>
          <div><label htmlFor="youtube">YouTube (opcional)</label><input id="youtube" name="youtube" type="url" /></div>
          <div><label htmlFor="portfolio_url">Portfólio</label><input id="portfolio_url" name="portfolio_url" type="url" /></div>
          <div className="f"><label htmlFor="formats">Formatos que você produz</label><input id="formats" name="formats" placeholder="Depoimento, demonstração de produto ou app, tutorial, unboxing, narração" /></div>
          <div className="f"><label htmlFor="motivation">Por que você quer entrar na Auren Lab?</label><textarea id="motivation" name="motivation" rows={3} /></div>
          <label className="ck f"><input type="checkbox" name="confirmed_18" required /> Confirmo que tenho 18 anos ou mais.</label>
          <label className="ck f"><input type="checkbox" name="consent_lgpd" required /> Autorizo o tratamento dos meus dados conforme a LGPD e aceito os termos e condições.</label>
          <label className="ck f"><input type="checkbox" name="ack_no_guarantee" required /> Entendo que enviar a candidatura não garante seleção em campanhas.</label>
        </ActionForm></div></div>
    </>
  )
}
