import { site, ui } from '../content'
import { Link } from './LocaleLink'
import { ArrowRight } from './icons'

type CtaSectionProps = {
  title?: string
  text?: string
}

export default function CtaSection({ title = ui.cta.defaultTitle, text = ui.cta.defaultText }: CtaSectionProps) {
  return (
    <section className="cta" aria-labelledby="cta-title">
      <div className="wrap cta-grid">
        <h2 id="cta-title">{title}</h2>
        <div className="cta-actions">
          <p className="cta-contacts">{text}</p>
          <Link className="btn" to="/contacts">
            {ui.cta.contact}
            <ArrowRight />
          </Link>
          <a className="btn btn--ghost" href={`tel:${site.phone.tel}`}>
            {site.phone.label}
          </a>
          <p className="cta-contacts">
            {ui.cta.or} <a href={`mailto:${site.email}`}>{site.email}</a>
          </p>
        </div>
      </div>
    </section>
  )
}
