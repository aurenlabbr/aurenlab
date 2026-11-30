import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = { title: 'Serviços', description: 'Aquisição de criadores, UGC, performance, CPM, campanhas gerenciadas e expansão no Brasil.' }
const items: [string, string][] = [
  ['Aquisição e gestão de talentos', 'Recrutamento, curadoria e relacionamento com criadores. Para marcas e agências que precisam de oferta qualificada.'],
  ['Produção de UGC', 'Conteúdo autêntico para orgânico, mídia paga e apps. Para times de growth e marketing.'],
  ['Marketing de performance', 'Campanhas ligadas a métricas acordadas. Para empresas orientadas a resultado.'],
  ['Campanhas CPM', 'Estruturas de remuneração baseadas em alcance. Para marcas que buscam escala de visualizações.'],
  ['Campanhas gerenciadas', 'Operação ponta a ponta. Para equipes enxutas.'],
  ['Estratégia criativa', 'Ângulos, roteiros e briefings. Para marcas que querem criativos que convertem.'],
  ['Parcerias internacionais com criadores', 'Ponte entre criadores brasileiros e marcas globais.'],
  ['Expansão no mercado brasileiro', 'Entrada no Brasil com criadores locais. Para empresas estrangeiras.'],
]
export default function Servicos() {
  return (
    <>
      <div className="hero sm"><div className="wrap"><h1>Uma operação completa para crescer com criadores.</h1></div></div>
      <div className="blk first"><div className="wrap"><div className="rows" style={{ margin: 0 }}>
        {items.map(([t, d]) => <div className="rw" key={t}><h3>{t}</h3><p>{d}</p></div>)}</div>
        <div style={{ marginTop: 44 }}><Link className="btn" href="/marcas">Solicitar proposta</Link></div></div></div>
    </>
  )
}
