import ActionForm from '@/components/ActionForm'
import { requestCampaign } from '@/app/actions/portal'

export default function Nova() {
  return (
    <ActionForm action={requestCampaign} label="Enviar pedido de campanha" className="g">
      <div><label htmlFor="name">Nome da campanha</label><input id="name" name="name" required /></div>
      <div><label htmlFor="product">Produto ou aplicativo</label><input id="product" name="product" /></div>
      <div className="f"><label htmlFor="objective">Objetivo</label><textarea id="objective" name="objective" rows={3} required /></div>
      <div><label htmlFor="target_audience">Público-alvo</label><input id="target_audience" name="target_audience" /></div>
      <div><label htmlFor="target_countries">Países-alvo (separados por vírgula)</label><input id="target_countries" name="target_countries" /></div>
      <div><label htmlFor="niches">Nichos de criadores (separados por vírgula)</label><input id="niches" name="niches" /></div>
      <div><label htmlFor="creators_needed">Número de criadores</label><input id="creators_needed" name="creators_needed" type="number" min={1} /></div>
      <div><label htmlFor="requested_budget">Orçamento</label><input id="requested_budget" name="requested_budget" /></div>
      <div><label htmlFor="model">Modelo preferido</label><select id="model" name="model"><option>Performance / CPM</option><option>Gerenciada</option><option>Ainda não sei</option></select></div>
      <div className="f"><label htmlFor="deliverables">Entregas</label><input id="deliverables" name="deliverables" /></div>
      <div className="f"><label htmlFor="requirements">Requisitos de conteúdo</label><textarea id="requirements" name="requirements" rows={3} /></div>
      <div><label htmlFor="timeline">Cronograma</label><input id="timeline" name="timeline" /></div>
      <div><label htmlFor="instructions">Instruções adicionais</label><input id="instructions" name="instructions" /></div>
    </ActionForm>
  )
}
