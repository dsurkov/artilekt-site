import { useParams } from 'react-router-dom'
import { Link } from '../components/LocaleLink'
import CaseActions from '../components/CaseActions'
import CaseImage from '../components/CaseImage'
import CtaSection from '../components/CtaSection'
import { ArrowRight } from '../components/icons'
import { cases, getCase, ui } from '../content'
import CaseStoryPage from './CaseStoryPage'
import NotFoundPage from './NotFoundPage'

export default function CasePage() {
  const { slug } = useParams()
  const study = slug ? getCase(slug) : undefined

  if (!study) return <NotFoundPage />

  const index = cases.findIndex((item) => item.slug === study.slug)
  const next = cases[(index + 1) % cases.length]

  if (study.story) return <CaseStoryPage study={study} next={next} />

  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <p className="meta-line">
            <Link to="/cases">{ui.casePage.crumb}</Link>
            <span>/</span>
            <span>{study.sector}</span>
          </p>
          <div className="page-head-grid">
            <h1>{study.title}</h1>
            <div className="page-lead">
              <p>{study.summary}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label={ui.casePage.overviewAria}>
        <div className="wrap">
          <div className="case-hero">
            <div className="plate">
              <CaseImage
                study={study}
                priority
                sizes="(max-width: 600px) 300px, (max-width: 1100px) 600px, 58vw"
              />
            </div>
            <div className="case-hero-side">
              <dl className="fact-table">
                <div>
                  <dt>{ui.labels.sector}</dt>
                  <dd>{study.sector}</dd>
                </div>
                <div>
                  <dt>{ui.labels.role}</dt>
                  <dd>{ui.casePage.roleValue}</dd>
                </div>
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
                <div>
                  <dt>{ui.labels.stack}</dt>
                  <dd>{study.stack.join(', ')}</dd>
                </div>
              </dl>
              <CaseActions study={study} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="task-title">
        <div className="wrap">
          <div className="split">
            <div className="split-main prose">
              <h2 id="task-title">{ui.casePage.taskTitle}</h2>
              <p>{study.task}</p>
            </div>
            <div className="split-aside">
              <h3 className="footer-title">{ui.casePage.resultTitle}</h3>
              <ul className="check-list">
                {study.effect.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="solution-title">
        <div className="wrap">
          <div className="split">
            <div className="split-main">
              <h2 id="solution-title">{ui.casePage.solutionTitle}</h2>
              <ul className="check-list">
                {study.solution.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </div>
            <div className="split-aside prose">
              <h3 className="footer-title">{ui.casePage.businessTitle}</h3>
              <p>{ui.casePage.businessP1}</p>
              <p>
                <Link className="link-arrow" to="/services">
                  {ui.casePage.businessP2}
                  <ArrowRight />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label={ui.casePage.nextAria}>
        <div className="wrap">
          <Link className="next-case" to={`/cases/${next.slug}`}>
            <span>{ui.casePage.nextLabel}</span>
            <strong>{next.title}</strong>
            <ArrowRight />
          </Link>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
