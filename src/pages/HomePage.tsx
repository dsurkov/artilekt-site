import { Link } from '../components/LocaleLink'
import CtaSection from '../components/CtaSection'
import { KpiGrid } from '../components/Charts'
import LegalSection from '../components/LegalSection'
import SystemMap from '../components/SystemMap'
import { ArrowRight } from '../components/icons'
import { CaseRow, ServiceRow } from '../components/Rows'
import { cases, developmentPricing, faq, hire, principles, processSteps, services, supportPlans, ui } from '../content'

export default function HomePage() {
  return (
    <>
      <section className="hero" aria-labelledby="hero-title">
        <div className="wrap hero-grid">
          <div className="hero-copy">
            <h1 className="hero-title" id="hero-title">
              {ui.home.heroLead}
              <span className="accent">{ui.home.heroAccent}</span>
            </h1>
            <p className="hero-sub">{ui.home.heroSub}</p>
            <div className="hero-actions">
              <Link className="btn" to="/contacts">
                {ui.cta.contact}
                <ArrowRight />
              </Link>
              <Link className="btn btn--ghost" to="/cases">
                {ui.home.viewCases}
                <ArrowRight />
              </Link>
            </div>
            {hire ? (
              <p className="hire-teaser">
                <Link to="/hire">{hire.homeLink} →</Link>
              </p>
            ) : null}
          </div>

          <SystemMap />

          <dl className="hero-stats">
            {ui.home.stats.map((stat) => (
              <div className="hero-stat" key={stat.label}>
                <dt>{stat.label}</dt>
                <dd>{stat.value}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="problems-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="problems-title">{ui.home.problemsTitle}</h2>
            <p>{ui.home.problemsLead}</p>
          </div>

          <div className="problem-list">
            {ui.home.problems.map((item) => (
              <div className="problem-row" key={item.problem}>
                <strong>{item.problem}</strong>
                <p>{item.cost}</p>
                <Link to={item.to}>{item.label} →</Link>
              </div>
            ))}
          </div>
          <p className="section-note">{ui.home.problemsNote}</p>
        </div>
      </section>

      <section className="section section--wash" id="services" aria-labelledby="services-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="services-title">{ui.home.servicesTitle}</h2>
            <Link className="link-arrow head-action" to="/services">
              {ui.home.allServices}
              <ArrowRight />
            </Link>
          </div>

          <div className="services-list">
            {services.map((service) => (
              <ServiceRow key={service.slug} service={service} />
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="cases" aria-labelledby="cases-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="cases-title">{ui.home.casesTitle}</h2>
            <p>{ui.home.casesLead}</p>
          </div>

          <div className="case-list">
            {cases.slice(0, 3).map((study) => (
              <CaseRow key={study.slug} study={study} />
            ))}
          </div>

          <p className="section-note">
            <Link className="link-arrow" to="/cases">
              {ui.home.allCases.replace('{count}', String(cases.length))}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="quality-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="quality-title">{ui.home.qualityTitle}</h2>
            <p>{ui.home.qualityLead}</p>
          </div>

          <ul className="quality-scores">
            {ui.home.qualityScores.map((score) => (
              <li className="quality-score" key={score.label}>
                <strong className="quality-value">{score.value}</strong>
                <span className="quality-label">{score.label}</span>
                <span className="quality-what">{score.what}</span>
              </li>
            ))}
          </ul>

          <p className="section-note">
            {ui.home.qualityNote}{' '}
            <Link className="link-arrow" to="/services/sites">
              {ui.home.qualityLink}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="report-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="report-title">{ui.report.h1}</h2>
            <p>{ui.report.lead}</p>
          </div>

          <KpiGrid items={ui.report.kpis} />

          <p className="section-note">
            {ui.report.updated}{' '}
            <Link className="link-arrow" to="/report">
              {ui.footer.report}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <LegalSection />

      <section className="section section--wash" aria-labelledby="process-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="process-title">{ui.home.processTitle}</h2>
            <p>{ui.home.processLead}</p>
          </div>

          <ol className="process">
            {processSteps.map((step, index) => (
              <li key={step.title}>
                <span className="process-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <section className="section" id="pricing" aria-labelledby="pricing-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="pricing-title">{ui.home.pricingTitle}</h2>
            <p>{ui.home.pricingLead}</p>
          </div>

          <div className="table-wrap">
            <table className="data-table">
              <caption>{ui.home.devCaption}</caption>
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
            <Link className="link-arrow" to="/pricing">
              {ui.home.conditionsLink}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="about-title">
        <div className="wrap">
          <div className="split">
            <div className="split-main prose">
              <h2 id="about-title">{ui.home.aboutTitle}</h2>
              <p>{ui.home.aboutP1}</p>
              <p>{ui.home.aboutP2}</p>
              <p>
                <Link className="link-arrow" to="/about">
                  {ui.home.aboutLink}
                  <ArrowRight />
                </Link>
              </p>
            </div>

            <div className="split-aside">
              <ul className="principles">
                {principles.slice(0, 3).map((item) => (
                  <li key={item.title}>
                    <h3>{item.title}</h3>
                    <p>{item.text}</p>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="faq-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="faq-title">{ui.home.faqTitle}</h2>
            <p>{ui.home.faqLead}</p>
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

      <CtaSection />
    </>
  )
}
