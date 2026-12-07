import { Link } from '../components/LocaleLink'
import CtaSection from '../components/CtaSection'
import { ArrowRight } from '../components/icons'
import { CaseRow } from '../components/Rows'
import { cases, developmentPricing, getService, supportPlans, ui } from '../content'
import type { ServiceSlug } from '../content'

type ServicePageProps = { slug: ServiceSlug }

export default function ServicePage({ slug }: ServicePageProps) {
  const service = getService(slug)
  if (!service) return null

  const related = cases.filter((study) => service.cases.includes(study.slug))

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="meta-line">
            <Link to="/services">{ui.servicePage.crumb}</Link>
            <span>/</span>
            <span>{service.name}</span>
          </p>
          <div className="page-head-grid">
            <h1>{service.name}</h1>
            <div className="page-lead">
              <p>{service.lead}</p>
              <p className="meta-line">
                <span className="price">{service.from}</span>
                <span>
                  {ui.labels.term}: {service.term}
                </span>
              </p>
              <Link className="btn" to="/contacts">
                {ui.cta.contact}
                <ArrowRight />
              </Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="outcomes-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="outcomes-title">{ui.servicePage.outcomesTitle}</h2>
            <p>{ui.servicePage.outcomesLead}</p>
          </div>
          <div className="outcomes">
            {service.outcomes.map((item) => (
              <div className="outcome" key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </div>
            ))}
          </div>
          <div className="capability-grid">
            <div className="capability-col">
              <h3>{ui.labels.features}</h3>
              <ul className="capability-list">
                {service.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="capability-col">
              <h3>{ui.labels.integrations}</h3>
              <ul className="capability-list">
                {service.integrations.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="includes-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="includes-title">{ui.servicePage.includesTitle}</h2>
            <p>{ui.servicePage.includesLead}</p>
          </div>
          <div className="split">
            <div className="split-main">
              <ul className="check-list">
                {service.includes.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="split-aside">
              <dl className="fact-table">
                <div>
                  <dt>{ui.servicePage.facts.startLabel}</dt>
                  <dd>{ui.servicePage.facts.startValue}</dd>
                </div>
                <div>
                  <dt>{ui.servicePage.facts.estimateLabel}</dt>
                  <dd>{ui.servicePage.facts.estimateValue(service.from)}</dd>
                </div>
                <div>
                  <dt>{ui.servicePage.facts.paymentLabel}</dt>
                  <dd>{ui.servicePage.facts.paymentValue}</dd>
                </div>
                <div>
                  <dt>{ui.servicePage.facts.ownershipLabel}</dt>
                  <dd>{ui.servicePage.facts.ownershipValue}</dd>
                </div>
                <div>
                  <dt>{ui.servicePage.facts.revisionsLabel}</dt>
                  <dd>{ui.servicePage.facts.revisionsValue}</dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      {service.slug === 'support' ? (
        <section className="section" aria-labelledby="tariffs-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="tariffs-title">{ui.servicePage.tariffsTitle}</h2>
              <p>{ui.servicePage.tariffsLead}</p>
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
          </div>
        </section>
      ) : (
        <section className="section" aria-labelledby="prices-title">
          <div className="wrap">
            <div className="section-head">
              <h2 id="prices-title">{ui.servicePage.pricesTitle}</h2>
              <p>{ui.servicePage.pricesLead}</p>
            </div>
            <div className="table-wrap">
              <table className="data-table">
                <caption>{ui.servicePage.priceCaption}</caption>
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
            <p className="section-note">
              <Link className="link-arrow" to="/pricing">
                {ui.servicePage.conditionsLink}
                <ArrowRight />
              </Link>
            </p>
          </div>
        </section>
      )}

      <section className="section section--wash" aria-labelledby="related-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="related-title">{ui.servicePage.relatedTitle}</h2>
            <Link className="link-arrow head-action" to="/cases">
              {ui.servicePage.allCases}
              <ArrowRight />
            </Link>
          </div>
          <div className="case-list">
            {related.map((study) => (
              <CaseRow key={study.slug} study={study} />
            ))}
          </div>
        </div>
      </section>

      <CtaSection title={ui.servicePage.ctaTitle} text={ui.servicePage.ctaText} />
    </>
  )
}
