import { ui, type CaseStudy, type Service } from '../content'
import CaseImage from './CaseImage'
import { ServiceIcon } from './BrandIcons'
import { Link } from './LocaleLink'
import { ArrowRight } from './icons'

export function ServiceRow({ service }: { service: Service }) {
  return (
    <Link className="service-row" to={`/services/${service.slug}`}>
      <ServiceIcon slug={service.slug} animated />
      <h3>{service.name}</h3>
      <div className="service-body">
        <p>{service.short}</p>
        <p className="service-fit">
          <span>{ui.labels.features}</span>
          {service.features.join(' · ')}
        </p>
        <p className="service-fit">
          <span>{ui.labels.integrations}</span>
          {service.integrations.join(' · ')}
        </p>
      </div>
      <span className="from">{service.from}</span>
      <ArrowRight />
    </Link>
  )
}

export function CaseRow({ study, priority = false }: { study: CaseStudy; priority?: boolean }) {
  return (
    <Link className="case-row" to={`/cases/${study.slug}`}>
      <div className="plate">
        <CaseImage
          study={study}
          priority={priority}
          sizes="(max-width: 600px) 300px, (max-width: 900px) 600px, 33vw"
        />
      </div>
      <div className="case-body">
        <span className="case-sector">{study.sector}</span>
        <h3>{study.title}</h3>
        <p>{study.summary}</p>
        <dl className="case-fit">
          <div>
            <dt>{ui.labels.pages}</dt>
            <dd>{study.pages}</dd>
          </div>
          <div>
            <dt>{ui.labels.features}</dt>
            <dd>{study.features.join(' · ')}</dd>
          </div>
          <div>
            <dt>{ui.labels.integrations}</dt>
            <dd>{study.integrations.join(' · ')}</dd>
          </div>
        </dl>
        <span className="case-stack">{study.stack.join(' · ')}</span>
      </div>
    </Link>
  )
}
