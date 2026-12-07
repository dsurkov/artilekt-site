import type { CaseStudy } from '../content'
import { ui } from '../content'
import { Link } from './LocaleLink'
import { ArrowRight } from './icons'

type CaseActionsProps = {
  study: CaseStudy
  label?: string
}

export default function CaseActions({ study, label = ui.cta.contact }: CaseActionsProps) {
  return (
    <div className="case-actions">
      {study.url ? (
        <a className="btn btn--ghost" href={study.url} target="_blank" rel="noopener noreferrer">
          {ui.casePage.visitSite}
        </a>
      ) : null}
      <Link className="btn" to="/contacts">
        {label}
        <ArrowRight />
      </Link>
    </div>
  )
}
