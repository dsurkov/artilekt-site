import CtaSection from '../components/CtaSection'
import { ArrowRight } from '../components/icons'
import { Link } from '../components/LocaleLink'
import { principles, site, stackGroups, ui } from '../content'

export default function AboutPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.aboutPage.h1}</h1>
            <div className="page-lead">
              <p>{ui.aboutPage.lead}</p>
              <p className="meta-line">
                <span>{ui.aboutPage.metaLocation}</span>
                <span>{ui.aboutPage.metaRemote}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="story-title">
        <div className="wrap">
          <div className="split">
            <div className="split-main prose">
              <h2 id="story-title">{ui.aboutPage.storyTitle}</h2>
              <p>{ui.aboutPage.storyP1}</p>
              <p>{ui.aboutPage.storyP2}</p>
              <p>{ui.aboutPage.storyP3}</p>
              <p>{ui.aboutPage.storyP4}</p>
              <p>{ui.aboutPage.storyP5}</p>
            </div>
            <div className="split-aside">
              {site.avatar ? (
                <figure className="profile-plate">
                  <img src={site.avatar} alt={site.owner} width={320} height={320} loading="lazy" decoding="async" />
                  <figcaption>
                    {site.owner} · {site.location}
                  </figcaption>
                </figure>
              ) : null}
              <dl className="fact-table">
                <div>
                  <dt>{ui.aboutPage.facts.experienceLabel}</dt>
                  <dd>{ui.aboutPage.facts.experienceValue}</dd>
                </div>
                <div>
                  <dt>{ui.aboutPage.facts.focusLabel}</dt>
                  <dd>{ui.aboutPage.facts.focusValue}</dd>
                </div>
                <div>
                  <dt>{ui.aboutPage.facts.formatLabel}</dt>
                  <dd>{ui.aboutPage.facts.formatValue}</dd>
                </div>
                <div>
                  <dt>{ui.aboutPage.facts.contactLabel}</dt>
                  <dd>
                    <a href={site.telegram.url} target="_blank" rel="noreferrer">
                      Telegram {site.telegram.label}
                    </a>
                  </dd>
                </div>
              </dl>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="timeline-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="timeline-title">{ui.aboutPage.timelineTitle}</h2>
            <p>{ui.aboutPage.timelineLead}</p>
          </div>
          <dl className="timeline">
            {ui.aboutPage.timeline.map((item) => (
              <div key={item.years}>
                <dt>{item.years}</dt>
                <dd>{item.role}</dd>
                <dd>{item.place}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>

      <section className="section" aria-labelledby="principles-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="principles-title">{ui.aboutPage.principlesTitle}</h2>
            <p>{ui.aboutPage.principlesLead}</p>
          </div>
          <ul className="principles">
            {principles.map((item) => (
              <li key={item.title}>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="stack-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="stack-title">{ui.aboutPage.stackTitle}</h2>
            <p>{ui.aboutPage.stackLead}</p>
          </div>
          <div className="stack-grid">
            {stackGroups.map((group) => (
              <div className="stack-group" key={group.title}>
                <h3>{group.title}</h3>
                <ul>
                  {group.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
          <p className="section-note">
            <Link className="link-arrow" to="/cases">
              {ui.aboutPage.casesLink}
              <ArrowRight />
            </Link>
          </p>
        </div>
      </section>

      <CtaSection title={ui.aboutPage.ctaTitle} text={ui.aboutPage.ctaText} />
    </>
  )
}
