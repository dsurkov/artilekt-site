import { ui } from '../content'
import BrandIcon from './BrandIcons'

export default function LegalSection() {
  return (
    <section className="section section--wash" aria-labelledby="legal-title">
      <div className="wrap">
        <div className="section-head">
          <h2 id="legal-title">{ui.legal.contractTitle}</h2>
          <p>{ui.legal.contractLead}</p>
        </div>

        <div className="legal-grid">
          {ui.legal.contractPoints.map((point, index) => (
            <article className="legal-point" key={point.title}>
              <BrandIcon name={index === 1 ? 'document' : index === 2 ? 'check' : 'shield'} animated />
              <h3>{point.title}</h3>
              <p>{point.text}</p>
            </article>
          ))}
        </div>

        <div className="legal-compliance">
          <div className="legal-compliance__head">
            <h2>{ui.legal.complianceTitle}</h2>
            <p>{ui.legal.complianceLead}</p>
          </div>
          <div className="legal-compliance__grid">
            {ui.legal.compliancePoints.map((point) => (
              <div className="legal-compliance__point" key={point.title}>
                <h3>{point.title}</h3>
                <p>{point.text}</p>
              </div>
            ))}
          </div>
          <p className="section-note">{ui.legal.complianceNote}</p>
        </div>
      </div>
    </section>
  )
}
