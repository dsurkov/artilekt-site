import { Link } from '../components/LocaleLink'
import CtaSection from '../components/CtaSection'
import { ArrowRight } from '../components/icons'
import { ServiceRow } from '../components/Rows'
import { developmentPricing, services, ui } from '../content'

export default function ServicesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.servicesPage.h1}</h1>
            <div className="page-lead">
              <p>{ui.servicesPage.lead}</p>
              <p className="meta-line">
                <span>{ui.labels.priceFrom}</span>
                <span className="price">{developmentPricing[0].from}</span>
                <span>{ui.labels.estimateNote}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="services-list-title">
        <div className="wrap">
          <h2 id="services-list-title" className="visually-hidden">
            {ui.nav.services}
          </h2>
          <div className="services-list">
            {services.map((service) => (
              <ServiceRow key={service.slug} service={service} />
            ))}
          </div>
          <p className="section-note">
            {ui.servicesPage.noteStart}{' '}
            <Link className="link-arrow" to="/contacts">
              {ui.servicesPage.discuss}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="how-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="how-title">{ui.servicesPage.howTitle}</h2>
            <p>{ui.servicesPage.howLead}</p>
          </div>
          <ul className="check-list">
            {ui.servicesPage.howList.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
          <p className="section-note">
            <Link className="link-arrow" to="/pricing">
              {ui.servicesPage.pricingLink}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
