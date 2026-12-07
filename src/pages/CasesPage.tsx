import CtaSection from '../components/CtaSection'
import { Link } from '../components/LocaleLink'
import { ArrowRight } from '../components/icons'
import { CaseRow } from '../components/Rows'
import { cases, ui } from '../content'

export default function CasesPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.casesPage.h1}</h1>
            <div className="page-lead">
              <p>{ui.casesPage.lead.replace('{count}', String(cases.length))}</p>
              <p className="meta-line">
                <span>{ui.casesPage.metaDates}</span>
                <span>{ui.casesPage.metaKinds}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="cases-list-title">
        <div className="wrap">
          <h2 id="cases-list-title" className="visually-hidden">
            {ui.casesPage.h1}
          </h2>
          <div className="case-list">
            {cases.map((study, index) => (
              <CaseRow key={study.slug} study={study} priority={index === 0} />
            ))}
          </div>
          <p className="section-note">
            {ui.casesPage.note}{' '}
            <Link className="link-arrow" to="/contacts">
              {ui.casesPage.contactLink}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <CtaSection title={ui.casesPage.ctaTitle} text={ui.casesPage.ctaText} />
    </>
  )
}
