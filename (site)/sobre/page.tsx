import type { Metadata } from 'next'
export const metadata: Metadata = { title: 'Sobre', description: 'A história, a missão e os valores da Auren Lab.' }
export default function Sobre() {
  return (
    <>
      <div className="hero sm"><div className="wrap"><h1>Acreditamos que o futuro do marketing é construído por criadores.</h1></div></div>
      <div className="blk first"><div className="wrap split"><h2>Nossa história</h2>
        <p>A Auren Lab nasceu para conectar o crescente ecossistema de criadores brasileiros a oportunidades internacionais em tecnologia, marketing digital e Creator Economy. Nossa missão é tornar o crescimento impulsionado por criadores mais acessível, estratégico e escalável. Nossa visão é ser referência global em UGC Tech, começando pelo Brasil.</p></div></div>
      <div className="blk"><div className="wrap split"><h2>Nossos valores</h2>
        <p>Criatividade. Transparência. Pensamento estratégico. Inovação. Visão global. Colaboração. Performance.</p></div></div>
    </>
  )
}
