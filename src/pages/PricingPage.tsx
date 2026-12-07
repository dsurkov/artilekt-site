import { Link } from '../components/LocaleLink'
import CtaSection from '../components/CtaSection'
import { ArrowRight } from '../components/icons'
import { conditions, developmentPricing, faq, supportPlans, ui } from '../content'

export default function PricingPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.pricingPage.h1}</h1>
            <div className="page-lead">
              <p>{ui.pricingPage.lead}</p>
              <p className="meta-line">
                {ui.pricingPage.meta.map((item) => (
                  <span key={item}>{item}</span>
                ))}
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="dev-prices-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="dev-prices-title">{ui.pricingPage.devTitle}</h2>
            <p>{ui.pricingPage.devLead}</p>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <caption>{ui.pricingPage.devCaption}</caption>
              <thead>
                <tr>
                  <th scope="col">{ui.labels.work}</th>
                  <th scope="col">{ui.labels.from}</th>
                  <th scope="col">{ui.labels.term}</th>
                </tr>
              </thead>
              <tbody>
                {developmentPricing.map((row) => (
                  <tr key={row.service}>
                    <td>{row.service}</td>
                    <td className="price">{row.from}</td>
                    <td>{row.term}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="support-prices-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="support-prices-title">{ui.pricingPage.supportTitle}</h2>
            <p>{ui.pricingPage.supportLead}</p>
          </div>
          <div className="plans">
            {supportPlans.map((plan, index) => (
              <div className={`plan${index === 1 ? ' plan--accent' : ''}`} key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="plan-price">{plan.price}</p>
                <p>{plan.text}</p>
              </div>
            ))}
          </div>
          <p className="section-note">
            <Link className="link-arrow" to="/services/support">
              {ui.pricingPage.supportLink}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="conditions-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="conditions-title">{ui.pricingPage.termsTitle}</h2>
            <p>{ui.pricingPage.termsLead}</p>
          </div>
          <ul className="check-list">
            {conditions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="pricing-faq-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="pricing-faq-title">{ui.pricingPage.faqTitle}</h2>
            <p>{ui.pricingPage.faqLead}</p>
          </div>
          <div className="faq">
            {faq.map((item) => (
              <details key={item.q}>
                <summary>
                  {item.q}
                  <span className="faq-icon" aria-hidden="true" />
                </summary>
                <p>{item.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <CtaSection title={ui.pricingPage.ctaTitle} text={ui.pricingPage.ctaText} />
    </>
  )
}
