import { Link } from '../components/LocaleLink'
import CtaSection from '../components/CtaSection'
import BrandIcon, { type BrandIconName } from '../components/BrandIcons'
import { CaseRow, ServiceRow } from '../components/Rows'
import { ArrowRight, ArrowUpRight } from '../components/icons'
import { cases, developmentPricing, faq, services, site, stackGroups, supportPlans, ui } from '../content'

const colors = [
  { name: '--paper', value: '#ffffff' },
  { name: '--wash', value: '#f2f1ec' },
  { name: '--ink', value: '#0b0b0b' },
  { name: '--ink-2', value: '#2f2f2b' },
  { name: '--muted', value: '#5f5f58' },
  { name: '--rule', value: '#d7d7d0' },
  { name: '--red', value: '#e1261c' },
  { name: '--red-ink', value: '#b81c14' },
]

const typeRoles = [
  { name: 'display', token: '--text-display', className: 'spec-display', sample: ui.design.samples.display },
  { name: 'page-title', token: '--text-page-title', className: 'spec-page-title', sample: ui.design.samples.title },
  { name: 'section', token: '--text-section', className: 'spec-section', sample: ui.design.samples.section },
  { name: 'subhead', token: '--text-subhead', className: 'spec-subhead', sample: ui.design.samples.subhead },
  { name: 'lead', token: '--text-lead', className: 'spec-lead', sample: ui.design.samples.lead },
  { name: 'body', token: '--text-body', className: 'spec-body', sample: ui.design.samples.body },
  { name: 'compact', token: '--text-compact', className: 'spec-compact', sample: ui.design.samples.compact },
  { name: 'small', token: '--text-small', className: 'spec-small', sample: ui.design.samples.small },
  { name: 'meta', token: '--text-meta', className: 'spec-meta', sample: ui.design.samples.meta },
  { name: 'nav', token: '--text-nav', className: 'spec-nav', sample: ui.design.samples.nav },
  { name: 'control', token: '--text-control', className: 'spec-control', sample: ui.design.samples.control },
  { name: 'price', token: '--text-price', className: 'spec-price', sample: ui.design.samples.price },
  { name: 'stat', token: '--text-stat', className: 'spec-stat', sample: ui.design.samples.stat },
  { name: 'contact', token: '--text-contact', className: 'spec-contact', sample: ui.design.samples.contact },
  { name: 'micro', token: '--text-micro', className: 'spec-micro', sample: ui.design.samples.micro },
]

const spaces = [
  { name: '--space-1', value: '4px', px: 4 },
  { name: '--space-2', value: '8px', px: 8 },
  { name: '--space-3', value: '16px', px: 16 },
  { name: '--space-4', value: '24px', px: 24 },
  { name: '--space-5', value: '32px', px: 32 },
  { name: '--space-6', value: '56px', px: 56 },
  { name: '--space-7', value: '104px', px: 104 },
]

const typeFoundationTokens = [
  { name: '--font-display', value: 'Unbounded Variable' },
  { name: '--font-body', value: 'Onest Variable' },
  { name: '--font-mono', value: 'ui-monospace' },
  { name: '--weight-regular', value: '400' },
  { name: '--weight-semibold', value: '600' },
  { name: '--weight-black', value: '800' },
  { name: '--leading-display', value: '0.92' },
  { name: '--leading-body', value: '1.55' },
  { name: '--tracking-display', value: '-0.04em' },
  { name: '--tracking-heading', value: '-0.03em' },
  { name: '--tracking-meta', value: '0.08em' },
]

const layoutTokens = [
  { name: '--radius', value: '0' },
  { name: '--max', value: '1440px' },
  { name: '--gutter', value: 'clamp(20px, 4vw, 56px)' },
  { name: '--grid-gap', value: 'clamp(14px, 1.8vw, 28px)' },
  { name: '--header-height', value: '64px' },
  { name: '--z-header', value: '50' },
  { name: '--z-menu', value: '45' },
  { name: '--z-skip', value: '100' },
]

const durations = [
  { name: '--dur-micro', value: '160ms' },
  { name: '--dur-ui', value: '240ms' },
  { name: '--dur-section', value: '700ms' },
  { name: '--dur-hero', value: '900ms' },
]

const eases = [
  { name: '--ease', value: 'cubic-bezier(0.16, 1, 0.3, 1)' },
  { name: '--ease-soft', value: 'cubic-bezier(0.22, 1, 0.36, 1)' },
  { name: '--ease-dramatic', value: 'cubic-bezier(0.77, 0, 0.175, 1)' },
]

const breakpoints = ['1100px', '900px', '600px']

const iconNames: BrandIconName[] = [
  'sites',
  'apps',
  'automation',
  'support',
  'telegram',
  'whatsapp',
  'phone',
  'messenger',
  'email',
  'shield',
  'chart',
  'document',
  'hosting',
  'max',
]

const illustrationPlates = [
  { src: '/images/plate-brand.svg', label: ui.design.illustrationLabels[0] },
  { src: '/images/plate-report.svg', label: ui.design.illustrationLabels[1] },
  { src: '/images/plate-compliance.svg', label: ui.design.illustrationLabels[2] },
  { src: '/images/plate-launch.svg', label: ui.design.illustrationLabels[3] },
]
const tokenCount =
  colors.length +
  typeRoles.length +
  typeFoundationTokens.length +
  spaces.length +
  layoutTokens.length +
  durations.length +
  eases.length +
  breakpoints.length

export default function DesignPage() {
  return (
    <>
      <section className="page-head" aria-labelledby="design-title">
        <div className="wrap">
          <div className="page-head-grid">
            <h1 id="design-title">{ui.design.h1}</h1>
            <div className="page-lead">
              <p>{ui.design.lead}</p>
              <p className="meta-line">
                <span>{ui.design.version}</span>
                <span>
                  {ui.design.tokenLabel}: {tokenCount}
                </span>
              </p>
            </div>
          </div>

          <nav className="ds-nav" aria-label={ui.design.h1}>
            <a href="#principles">{ui.design.nav.principles}</a>
            <a href="#color">{ui.design.nav.color}</a>
            <a href="#type">{ui.design.nav.type}</a>
            <a href="#space">{ui.design.nav.space}</a>
            <a href="#motion">{ui.design.nav.motion}</a>
            <a href="#icons">{ui.design.iconsTitle}</a>
            <a href="#components">{ui.design.nav.components}</a>
            <a href="#patterns">{ui.design.nav.patterns}</a>
          </nav>
        </div>
      </section>

      <section className="section" id="principles" aria-labelledby="principles-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="principles-title">{ui.design.principlesTitle}</h2>
            <p>{ui.design.principlesLead}</p>
          </div>
          <ul className="principles">
            {ui.design.rules.map((rule) => (
              <li key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--wash" id="color" aria-labelledby="color-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="color-title">{ui.design.colorTitle}</h2>
            <p>{ui.design.colorLead}</p>
          </div>
          <div className="token-grid">
            {colors.map((color) => (
              <div className="token-card" key={color.name}>
                <div className="swatch" style={{ background: `var(${color.name})` }} />
                <p className="token-name">{color.name}</p>
                <p className="token-value">{color.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="type" aria-labelledby="type-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="type-title">{ui.design.typeTitle}</h2>
            <p>{ui.design.typeLead}</p>
          </div>
          <dl className="type-list">
            {typeRoles.map((role) => (
              <div className="type-row" key={role.name}>
                <dt>
                  <span>{role.name}</span>
                  <span className="type-token">{role.token}</span>
                </dt>
                <dd className={role.className}>{role.sample}</dd>
              </div>
            ))}
          </dl>

          <div className="token-grid ds-block">
            {typeFoundationTokens.map((token) => (
              <div className="token-card" key={token.name}>
                <p className="token-name">{token.name}</p>
                <p className="token-value">{token.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--wash" id="space" aria-labelledby="space-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="space-title">{ui.design.spaceTitle}</h2>
            <p>{ui.design.spaceLead}</p>
          </div>

          <div className="ds-block">
            {spaces.map((space) => (
              <div className="space-row" key={space.name}>
                <span className="token-name">{space.name}</span>
                <span className="space-bar" style={{ width: `${space.px}px` }} />
                <span className="space-value">{space.value}</span>
              </div>
            ))}
          </div>

          <div className="token-grid ds-block">
            {layoutTokens.map((token) => (
              <div className="token-card" key={token.name}>
                <p className="token-name">{token.name}</p>
                <p className="token-value">{token.value}</p>
              </div>
            ))}
          </div>

          <p className="section-note">
            {ui.design.nav.space}: {breakpoints.join(' · ')}
          </p>
        </div>
      </section>

      <section className="section" id="motion" aria-labelledby="motion-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="motion-title">{ui.design.motionTitle}</h2>
            <p>{ui.design.motionLead}</p>
          </div>

          <div className="motion-grid">
            {durations.map((duration) => (
              <div className="motion-card" key={duration.name}>
                <p className="token-name">{duration.name}</p>
                <p className="token-value">{duration.value}</p>
                <div className="motion-track" aria-hidden="true">
                  <span className="motion-dot" />
                </div>
              </div>
            ))}
          </div>

          <div className="token-grid ds-block">
            {eases.map((ease) => (
              <div className="token-card" key={ease.name}>
                <p className="token-name">{ease.name}</p>
                <p className="token-value">{ease.value}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="section" id="icons" aria-labelledby="icons-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="icons-title">{ui.design.iconsTitle}</h2>
            <p>{ui.design.iconsLead}</p>
          </div>

          <div className="icon-grid">
            {iconNames.map((name, index) => (
              <div className="icon-card" key={name}>
                <BrandIcon name={name} animated />
                <span>{ui.design.iconLabels[index]}</span>
              </div>
            ))}
          </div>

          <ul className="principles ds-block">
            {ui.design.iconRules.map((rule) => (
              <li key={rule.title}>
                <h3>{rule.title}</h3>
                <p>{rule.text}</p>
              </li>
            ))}
          </ul>

          <div className="ds-block">
            <h3 className="spec-subhead">{ui.design.illustrationsTitle}</h3>
            <p className="spec-body ds-copy">{ui.design.illustrationsLead}</p>
            <div className="illustration-grid">
              {illustrationPlates.map((plate) => (
                <figure key={plate.src}>
                  <img src={plate.src} alt="" width={1200} height={800} loading="lazy" decoding="async" />
                  <figcaption>{plate.label}</figcaption>
                </figure>
              ))}
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash" id="components" aria-labelledby="components-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="components-title">{ui.design.componentsTitle}</h2>
            <p>{ui.design.componentsLead}</p>
          </div>

          <div className="component-grid">
            <div className="specimen">
              <p className="footer-title">{ui.design.labels.buttons}</p>
              <div className="specimen-row">
                <a className="btn" href={site.telegram.url} target="_blank" rel="noreferrer">
                  {ui.discuss}
                  <ArrowUpRight />
                </a>
                <a className="btn btn--ghost" href="#components">
                  {ui.design.labels.ghost}
                  <ArrowRight />
                </a>
                <a className="btn btn--small" href="#components">
                  {ui.design.labels.small}
                </a>
              </div>
            </div>

            <div className="specimen">
              <p className="footer-title">{ui.design.labels.links}</p>
              <div className="specimen-row">
                <a className="link-arrow" href="#components">
                  {ui.design.labels.link}
                  <ArrowRight />
                </a>
                <span className="tag">{ui.design.labels.tag}</span>
                <span className="tag tag--accent">{ui.design.labels.accent}</span>
              </div>
            </div>

            <div className="specimen">
              <p className="footer-title">{ui.design.labels.form}</p>
              <form className="form-grid" onSubmit={(event) => event.preventDefault()}>
                <div className="field">
                  <label htmlFor="ds-name">{ui.design.labels.name}</label>
                  <input className="input" id="ds-name" name="name" placeholder="Denis" />
                </div>
                <div className="field">
                  <label htmlFor="ds-email">{ui.design.labels.email}</label>
                  <input className="input" id="ds-email" name="email" type="email" placeholder="you@example.com" />
                </div>
                <div className="field field--wide">
                  <label htmlFor="ds-topic">{ui.design.labels.topic}</label>
                  <select className="select" id="ds-topic" name="topic">
                    {services.slice(0, 3).map((service) => (
                      <option key={service.slug}>{service.name}</option>
                    ))}
                  </select>
                </div>
                <div className="field field--wide">
                  <label htmlFor="ds-message">{ui.design.labels.message}</label>
                  <textarea className="textarea" id="ds-message" name="message" placeholder={ui.design.samples.lead} />
                </div>
                <label className="check-row field--wide">
                  <input type="checkbox" name="consent" />
                  <span>{ui.design.labels.consent}</span>
                </label>
                <div className="field field--wide">
                  <button className="btn" type="submit">
                    {ui.discuss}
                    <ArrowUpRight />
                  </button>
                </div>
              </form>
            </div>

            <div className="specimen">
              <p className="footer-title">{ui.design.labels.states}</p>
              <div className="specimen-row">
                <button className="btn" type="button">
                  {ui.design.labels.default}
                </button>
                <button className="btn" type="button" disabled>
                  {ui.design.labels.disabled}
                </button>
                <span className="tag tag--accent">{ui.design.labels.error}</span>
                <span className="tag">{ui.design.labels.success}</span>
              </div>
              <ul className="check-list ds-offset">
                {ui.design.rules.slice(0, 3).map((rule) => (
                  <li key={rule.title}>{rule.text}</li>
                ))}
              </ul>
            </div>
          </div>

          <div className="ds-block">
            <p className="footer-title">{ui.design.labels.serviceRow}</p>
            <div className="services-list">
              <ServiceRow service={services[0]} />
            </div>
          </div>

          <div className="ds-block">
            <p className="footer-title">{ui.design.labels.caseRow}</p>
            <div className="case-list">
              <CaseRow study={cases[0]} />
            </div>
          </div>

          <div className="ds-block">
            <p className="footer-title">{ui.design.labels.data}</p>
            <div className="split">
              <div className="split-main">
                <dl className="timeline">
                  {ui.aboutPage.timeline.slice(0, 3).map((item) => (
                    <div key={item.years}>
                      <dt>{item.years}</dt>
                      <dd>{item.role}</dd>
                      <dd>{item.place}</dd>
                    </div>
                  ))}
                </dl>
              </div>
              <div className="split-aside">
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
                </dl>
              </div>
            </div>

            <div className="stack-grid ds-block">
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

            <Link className="next-case ds-block" to="/cases">
              <span>{ui.aboutPage.casesLink}</span>
              <strong>{ui.nav.cases}</strong>
              <ArrowRight />
            </Link>
          </div>

          <div className="ds-block table-wrap">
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

          <div className="plans ds-block">
            {supportPlans.map((plan, index) => (
              <div className={`plan${index === 1 ? ' plan--accent' : ''}`} key={plan.name}>
                <h3>{plan.name}</h3>
                <p className="plan-price">{plan.price}</p>
                <p>{plan.text}</p>
              </div>
            ))}
          </div>

          <div className="faq ds-block">
            {faq.slice(0, 2).map((item) => (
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

      <section className="section" id="patterns" aria-labelledby="patterns-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="patterns-title">{ui.design.patternsTitle}</h2>
            <p>{ui.design.patternsLead}</p>
          </div>

          <div className="split">
            <div className="split-main">
              <h3 className="spec-subhead">{ui.design.samples.section}</h3>
              <p className="spec-body ds-copy">{ui.design.samples.body}</p>
              <div className="meta-line">
                <span>{ui.design.samples.meta}</span>
                <span className="price">{ui.design.samples.price}</span>
              </div>
            </div>
            <div className="split-aside">
              <p className="footer-title">{ui.design.patternsTitle}</p>
              <ul className="check-list">
                <li>{ui.design.rules[0].text}</li>
                <li>{ui.design.rules[1].text}</li>
                <li>{ui.design.rules[2].text}</li>
              </ul>
            </div>
          </div>

          <div className="ds-block">
            <a className="contact-big" href={site.telegram.url} target="_blank" rel="noreferrer">
              {ui.design.samples.contact} {site.telegram.label} <ArrowUpRight />
            </a>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
