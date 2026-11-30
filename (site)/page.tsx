import Link from 'next/link'

export default function Home() {
  return (
    <>
      <div className="hero">
        <svg className="mark" viewBox="0 0 600 400" fill="none" stroke="#fff" strokeWidth="1" aria-hidden="true">
          <path d="M30 380 L300 30 L570 380" strokeOpacity=".5" /><path d="M110 380 L300 134 L490 380" strokeOpacity=".25" /><path d="M190 380 L300 238 L410 380" strokeOpacity=".12" />
        </svg>
        <div className="wrap">
          <h1>Onde criadores encontram tecnologia.</h1>
          <p>Conectamos marcas a uma nova geração de criadores, transformando conteúdo autêntico em crescimento escalável.</p>
          <div className="row"><Link className="btn" href="/marcas">Sou uma marca</Link><Link className="btn ghost" href="/criadores">Sou um criador</Link></div>
        </div>
      </div>
      <div className="blk first"><div className="wrap split"><h2>Construindo o futuro da Creator Economy.</h2>
        <p>A Auren Lab conecta marcas, tecnologia e criadores por meio de campanhas estratégicas, produção criativa e parcerias orientadas a performance. Entendemos os dois lados do mercado: o criativo e o de negócio.</p></div></div>
      <div className="blk"><div className="wrap"><h2>O que fazemos</h2><div className="rows">
        <div className="rw"><h3>Aquisição e gestão de criadores</h3><p>Encontramos, recrutamos, integramos e gerenciamos criadores para campanhas de marcas.</p></div>
        <div className="rw"><h3>Produção de UGC</h3><p>Conteúdo autêntico para redes sociais, anúncios e plataformas digitais.</p></div>
        <div className="rw"><h3>Campanhas de performance</h3><p>Campanhas escaláveis com modelos por performance, estruturas de CPM e resultados mensuráveis.</p></div>
        <div className="rw"><h3>Campanhas gerenciadas</h3><p>Da seleção de criadores e briefing à entrega do conteúdo e aos relatórios.</p></div></div></div></div>
      <div className="blk"><div className="wrap split"><h2>Por que o Brasil?</h2><div className="rows" style={{ margin: 0 }}>
        <div className="rw" style={{ gridTemplateColumns: '1fr' }}><p>Forte cultura de criadores e alto engajamento nas redes sociais.</p></div>
        <div className="rw" style={{ gridTemplateColumns: '1fr' }}><p>Comunidades diversas e talento criativo.</p></div>
        <div className="rw" style={{ gridTemplateColumns: '1fr' }}><p>Mercado estratégico para empresas de tecnologia e marcas de consumo que querem se expandir.</p></div></div></div></div>
      <div className="blk dark"><div className="wrap"><h2>Como funciona</h2><div className="steps">
        <div><h3>Descobrir</h3><p>Identificamos os criadores e as oportunidades certas.</p></div>
        <div><h3>Conectar</h3><p>Unimos marcas e criadores alinhados aos seus objetivos.</p></div>
        <div><h3>Criar</h3><p>Gerenciamos o processo criativo e a execução da campanha.</p></div>
        <div><h3>Escalar</h3><p>Analisamos resultados e otimizamos a campanha para crescer.</p></div></div></div></div>
      <div className="blk"><div className="wrap split"><h2>Como nos comprometemos.</h2><div className="rows" style={{ margin: 0 }}>
        <div className="rw" style={{ gridTemplateColumns: '1fr 2fr' }}><h3>Transparência</h3><p>Orçamento do cliente, pagamento a criadores e receita da agência são tratados separadamente.</p></div>
        <div className="rw" style={{ gridTemplateColumns: '1fr 2fr' }}><h3>Sem promessas vazias</h3><p>Não garantimos resultados nem ganhos. Trabalhamos com metas acordadas e dados reais.</p></div>
        <div className="rw" style={{ gridTemplateColumns: '1fr 2fr' }}><h3>Privacidade</h3><p>Dados de criadores e marcas tratados conforme a LGPD.</p></div></div></div></div>
      <div className="blk"><div className="wrap"><h2>Vamos construir algo juntos.</h2>
        <div className="row" style={{ marginTop: 36 }}><Link className="btn" href="/marcas">Fale conosco</Link><Link className="btn" style={{ background: 'transparent', color: 'var(--ink)' }} href="/criadores">Entre na rede de criadores</Link></div></div></div>
    </>
  )
}
