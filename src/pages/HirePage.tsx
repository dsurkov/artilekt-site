import { Link } from '../components/LocaleLink'
import { ArrowRight } from '../components/icons'
import { hire, withBase } from '../content'
import { hireUrls } from '../content/hire'

export default function HirePage() {
  if (!hire) return null

  const cvHref = withBase(hireUrls.cvFile)

  return (
    <>
      <section className="page-head" aria-labelledby="hire-title">
        <div className="wrap">
          <div className="page-head-grid">
            <h1 id="hire-title">{hire.h1}</h1>
            <div className="page-lead">
              <p>{hire.lead}</p>
              <p className="hire-actions">
                <a className="btn" href={cvHref} download>
                  {hire.cvLabel}
                  <ArrowRight />
                </a>
                <a className="btn btn--ghost" href={hireUrls.github} target="_blank" rel="noopener noreferrer">
                  GitHub
                </a>
                <a className="btn btn--ghost" href={hireUrls.linkedin} target="_blank" rel="noopener noreferrer">
                  LinkedIn
                </a>
                <a className="btn btn--ghost" href={`mailto:${hireUrls.email}`}>
                  {hireUrls.email}
                </a>
              </p>
            </div>
          </div>

          <dl className="fact-table hire-facts">
            {hire.facts.map((fact) => (
              <div key={fact.label}>
                <dt>{fact.label}</dt>
                <dd>{fact.value}</dd>
              </div>
            ))}
          </dl>
          <p className="meta-line">{hire.trust}</p>
        </div>
      </section>

      <section className="section" aria-labelledby="hire-proof-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hire-proof-title">{hire.proofTitle}</h2>
            <p>{hire.proofLead}</p>
          </div>
          <div className="story-cards">
            {hire.proof.map((item) => (
              <article className="story-card hire-card" key={item.title}>
                <span className="story-card__tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
                <p className="hire-links">
                  {item.links.map((link) =>
                    link.href.startsWith('/') ? (
                      <Link key={link.href} to={link.href}>
                        {link.label} →
                      </Link>
                    ) : (
                      <a key={link.href} href={link.href} target="_blank" rel="noopener noreferrer">
                        {link.label} ↗
                      </a>
                    ),
                  )}
                </p>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="hire-approach-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hire-approach-title">{hire.approachTitle}</h2>
            <p>{hire.approachLead}</p>
          </div>
          <ul className="principles">
            {hire.approach.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section" aria-labelledby="hire-oss-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hire-oss-title">{hire.openSourceTitle}</h2>
            <p>{hire.openSourceLead}</p>
          </div>
          <dl className="fact-table hire-repos">
            {hire.repos.map((repo) => (
              <div key={repo.name}>
                <dt>
                  <a href={repo.href} target="_blank" rel="noopener noreferrer">
                    {repo.name}
                  </a>
                </dt>
                <dd>{repo.text}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="hire-experience-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hire-experience-title">{hire.experienceTitle}</h2>
            <p>{hire.experienceLead}</p>
          </div>
          <dl className="timeline">
            {hire.timeline.map((item) => (
              <div key={item.years}>
                <dt>{item.years}</dt>
                <dd>{item.role}</dd>
                <dd>{item.place}</dd>
              </div>
            ))}
          </dl>
          <p className="section-note">
            <strong>{hire.educationLabel}:</strong> {hire.education}
          </p>
        </div>
      </section>

      <section className="section" aria-labelledby="hire-languages-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="hire-languages-title">{hire.languagesTitle}</h2>
            <p>{hire.languagesLead}</p>
          </div>
          <dl className="fact-table">
            {hire.languages.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
            <div>
              <dt>{hire.teamLabel}</dt>
              <dd>{hire.team}</dd>
            </div>
          </dl>
        </div>
      </section>

      <section className="cta" aria-labelledby="hire-cta-title">
        <div className="wrap cta-grid">
          <h2 id="hire-cta-title">{hire.ctaTitle}</h2>
          <div className="cta-actions">
            <p className="cta-contacts">{hire.ctaText}</p>
            <a className="btn" href={`mailto:${hireUrls.email}`}>
              {hire.ctaEmail}
              <ArrowRight />
            </a>
            <a className="btn btn--ghost" href={cvHref} download>
              {hire.ctaCv}
            </a>
            <p className="cta-contacts">{hire.cvNote}</p>
          </div>
        </div>
      </section>
    </>
  )
}
