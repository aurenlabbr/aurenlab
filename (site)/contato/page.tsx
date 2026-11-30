import type { Metadata } from 'next'
import ActionForm from '@/components/ActionForm'
import { submitContact } from '@/app/actions/public'

export const metadata: Metadata = { title: 'Contato', description: 'Fale com a Auren Lab: marcas, criadores e outros assuntos.' }
export default function Contato() {
  return (
    <>
      <div className="hero sm"><div className="wrap"><h1>Fale com a Auren Lab.</h1>
        <p>Marcas: campanhas e parcerias. Criadores: dúvidas sobre a rede e a candidatura. Outros assuntos: use o formulário.</p></div></div>
      <div className="blk first"><div className="wrap">
        <ActionForm action={submitContact} label="Enviar mensagem" className="g">
          <div className="hp" aria-hidden="true"><input name="company_site" tabIndex={-1} autoComplete="off" /></div>
          <div><label htmlFor="name">Nome</label><input id="name" name="name" required /></div>
          <div><label htmlFor="email">E-mail</label><input id="email" name="email" type="email" required /></div>
          <div className="f"><label htmlFor="topic">Assunto</label><select id="topic" name="topic"><option>Marcas</option><option>Criadores</option><option>Geral</option></select></div>
          <div className="f"><label htmlFor="message">Mensagem</label><textarea id="message" name="message" rows={5} required /></div>
        </ActionForm></div></div>
      <div className="blk"><div className="wrap split"><h2>Perguntas frequentes</h2><div className="faq">
        <details><summary>A Auren Lab garante resultados ou campanhas?</summary><p>Não. Trabalhamos com metas acordadas e dados reais de cada campanha, sem promessa de resultado garantido nem de ganhos para criadores.</p></details>
        <details><summary>Quem pode se candidatar como criador?</summary><p>Criadores maiores de 18 anos. Analisamos cada candidatura, e enviar o formulário não garante seleção em campanhas.</p></details>
        <details><summary>Vocês divulgam preços?</summary><p>Não. Cada proposta depende do objetivo, do modelo de campanha e do mercado-alvo.</p></details>
        <details><summary>Como meus dados são tratados?</summary><p>Conforme a LGPD, com consentimento registrado no envio dos formulários.</p></details></div></div></div>
    </>
  )
}
