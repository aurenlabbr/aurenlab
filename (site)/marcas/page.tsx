import type { Metadata } from 'next'
import ActionForm from '@/components/ActionForm'
import { submitBrand } from '@/app/actions/public'

export const metadata: Metadata = { title: 'Para marcas', description: 'Escale sua marca com criadores: UGC, campanhas de performance, CPM e campanhas gerenciadas.' }

export default function Marcas() {
  return (
    <>
      <div className="hero sm"><div className="wrap"><h1>Escale sua marca com criadores.</h1>
        <p>Ajudamos empresas, apps e startups a alcançar novos públicos com conteúdo autêntico e campanhas orientadas a performance.</p></div></div>
      <div className="blk first"><div className="wrap"><h2>Como trabalhamos</h2><div className="rows">
        <div className="rw"><h3>Seleção de criadores</h3><p>O criador certo para seu nicho, público e objetivo.</p></div>
        <div className="rw"><h3>Produção de UGC</h3><p>Conteúdo para redes orgânicas, anúncios pagos e divulgação de apps.</p></div>
        <div className="rw"><h3>Campanhas de performance e CPM</h3><p>A remuneração dos criadores pode ser alinhada às metas mensuráveis da campanha.</p></div>
        <div className="rw"><h3>Campanhas gerenciadas</h3><p>Recrutamento, integração, comunicação, briefing, acompanhamento de conteúdo e relatórios.</p></div>
        <div className="rw"><h3>Expansão de mercado</h3><p>Conectamos empresas internacionais ao ecossistema de criadores brasileiros.</p></div></div>
        <p style={{ marginTop: 24, color: 'var(--mute)' }}>Não divulgamos preços fixos nem prometemos resultados garantidos. Cada proposta nasce do seu objetivo.</p></div></div>
      <div className="blk"><div className="wrap"><h2>Modelos de campanha</h2><div className="rows">
        <div className="rw"><h3>Performance / CPM</h3><p>Estrutura em que a remuneração dos criadores e as métricas são definidas junto com os objetivos da campanha, com acompanhamento por dados reais.</p></div>
        <div className="rw"><h3>Gerenciada</h3><p>Cuidamos da operação inteira: seleção, briefing, comunicação com criadores, acompanhamento do conteúdo e relatórios.</p></div></div></div></div>
      <div className="blk"><div className="wrap"><h2>Conte sobre sua campanha</h2>
        <ActionForm action={submitBrand} label="Vamos trabalhar juntos" className="g">
          <div className="hp" aria-hidden="true"><input name="company_site" tabIndex={-1} autoComplete="off" /></div>
          <div><label htmlFor="company">Empresa</label><input id="company" name="company" required /></div>
          <div><label htmlFor="contact_name">Seu nome</label><input id="contact_name" name="contact_name" required /></div>
          <div><label htmlFor="email">E-mail corporativo</label><input id="email" name="email" type="email" required /></div>
          <div><label htmlFor="website">Site</label><input id="website" name="website" type="url" placeholder="https://" /></div>
          <div><label htmlFor="country">País</label><input id="country" name="country" required /></div>
          <div><label htmlFor="industry">Setor</label><input id="industry" name="industry" /></div>
          <div><label htmlFor="company_type">Tipo de empresa</label><select id="company_type" name="company_type"><option>App</option><option>Startup</option><option>Plataforma de tecnologia</option><option>Marca de consumo</option><option>Outro</option></select></div>
          <div><label htmlFor="budget">Orçamento mensal ou da campanha</label><input id="budget" name="budget" /></div>
          <div><label htmlFor="creators_needed">Criadores necessários (estimativa)</label><input id="creators_needed" name="creators_needed" type="number" min={1} /></div>
          <div><label htmlFor="campaign_model">Modelo de campanha</label><select id="campaign_model" name="campaign_model"><option>Performance / CPM</option><option>Gerenciada</option><option>Ainda não sei</option></select></div>
          <div><label htmlFor="target_market">Mercado-alvo</label><input id="target_market" name="target_market" /></div>
          <div><label htmlFor="start_date">Início previsto</label><input id="start_date" name="start_date" type="date" /></div>
          <div className="f"><label htmlFor="objectives">Objetivos e informações adicionais</label><textarea id="objectives" name="objectives" rows={4} required /></div>
        </ActionForm></div></div>
    </>
  )
}
