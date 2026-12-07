import type { CaseStoryBlock, CaseStudy } from '../content'
import { ui } from '../content'
import CaseActions from '../components/CaseActions'
import CaseImage from '../components/CaseImage'
import CtaSection from '../components/CtaSection'
import { Link } from '../components/LocaleLink'
import { ArrowRight } from '../components/icons'

type CaseStoryPageProps = {
  study: CaseStudy
  next: CaseStudy
}

function WireArt({ art }: { art: 'hero' | 'proof' | 'process' }) {
  if (art === 'hero') {
    return (
      <svg viewBox="0 0 320 220" aria-hidden="true" focusable="false">
        <rect width="320" height="220" fill="var(--wash)" />
        <rect x="14" y="16" width="292" height="150" fill="var(--paper)" stroke="var(--ink)" />
        <rect x="28" y="30" width="122" height="11" fill="var(--ink)" />
        <rect x="28" y="45" width="174" height="11" fill="var(--ink)" />
        <rect x="28" y="64" width="4" height="32" fill="var(--red)" />
        <rect x="40" y="64" width="112" height="4" fill="var(--ink-2)" opacity="0.35" />
        <rect x="40" y="74" width="132" height="4" fill="var(--ink-2)" opacity="0.35" />
        <rect x="40" y="84" width="94" height="4" fill="var(--ink-2)" opacity="0.35" />
        <rect x="28" y="108" width="72" height="22" fill="var(--red)" />
        <rect x="108" y="108" width="86" height="22" fill="none" stroke="var(--ink)" />
        <rect x="216" y="30" width="76" height="100" fill="var(--wash)" stroke="var(--ink)" />
        <path d="M216 130 292 30M216 92 254 30M240 130 292 62" stroke="var(--rule)" />
        <rect x="14" y="176" width="292" height="28" fill="var(--ink)" />
        <path d="M14 190h292" stroke="var(--rule)" />
        <circle cx="248" cy="186" r="3" fill="var(--red)" />
      </svg>
    )
  }

  if (art === 'proof') {
    return (
      <svg viewBox="0 0 320 220" aria-hidden="true" focusable="false">
        <rect width="320" height="220" fill="var(--wash)" />
        <rect x="14" y="16" width="292" height="188" fill="var(--paper)" stroke="var(--ink)" />
        <rect x="28" y="30" width="112" height="10" fill="var(--ink)" />
        <rect x="28" y="52" width="126" height="22" fill="none" stroke="var(--ink)" />
        <rect x="28" y="84" width="126" height="22" fill="none" stroke="var(--ink)" />
        <rect x="28" y="116" width="126" height="22" fill="none" stroke="var(--ink)" />
        <rect x="28" y="150" width="126" height="1" fill="var(--rule)" />
        <rect x="28" y="164" width="88" height="4" fill="var(--ink-2)" opacity="0.3" />
        <rect x="28" y="176" width="112" height="4" fill="var(--ink-2)" opacity="0.3" />
        <rect x="174" y="30" width="116" height="36" fill="none" stroke="var(--rule)" />
        <rect x="174" y="76" width="116" height="36" fill="none" stroke="var(--rule)" />
        <rect x="174" y="122" width="116" height="36" fill="none" stroke="var(--rule)" />
        <rect x="186" y="42" width="48" height="5" fill="var(--ink)" />
        <rect x="186" y="88" width="62" height="5" fill="var(--ink)" />
        <rect x="186" y="134" width="40" height="5" fill="var(--ink)" />
        <rect x="260" y="38" width="18" height="10" fill="var(--red)" />
        <rect x="260" y="84" width="18" height="10" fill="var(--red)" />
        <rect x="260" y="130" width="18" height="10" fill="var(--red)" />
        <rect x="174" y="170" width="116" height="18" fill="var(--ink)" />
      </svg>
    )
  }

  return (
    <svg viewBox="0 0 320 220" aria-hidden="true" focusable="false">
      <rect width="320" height="220" fill="var(--wash)" />
      <rect x="14" y="16" width="292" height="188" fill="var(--paper)" stroke="var(--ink)" />
      <rect x="28" y="30" width="104" height="10" fill="var(--ink)" />
      <rect x="28" y="45" width="88" height="10" fill="var(--ink)" />
      <rect x="28" y="60" width="112" height="10" fill="var(--ink)" />
      <rect x="28" y="84" width="112" height="4" fill="var(--ink-2)" opacity="0.3" />
      <rect x="28" y="94" width="96" height="4" fill="var(--ink-2)" opacity="0.3" />
      <rect x="156" y="30" width="1" height="160" fill="var(--red)" />
      {Array.from({ length: 7 }).map((_, index) => {
        const y = 34 + index * 23
        return (
          <g key={index}>
            <rect x="168" y={y} width="18" height="12" fill="none" stroke="var(--ink)" />
            <rect x="194" y={y + 2} width="72" height="5" fill="var(--ink)" />
            <rect x="194" y={y + 11} width="104" height="3" fill="var(--ink-2)" opacity="0.28" />
          </g>
        )
      })}
    </svg>
  )
}

function StoryBlock({ block, index }: { block: CaseStoryBlock; index: number }) {
  const id = `story-block-${index}`
  const wash = index % 2 === 1 ? ' section--wash' : ''

  if (block.kind === 'quote') {
    return (
      <section className={`section story-block${wash}`} aria-label={block.source}>
        <div className="wrap">
          <figure className="story-quote">
            <blockquote>{block.text}</blockquote>
            <figcaption>{block.source}</figcaption>
          </figure>
        </div>
      </section>
    )
  }

  return (
    <section className={`section story-block${wash}`} aria-labelledby={id}>
      <div className="wrap">
        <div className="story-block__head">
          <h2 id={id}>{block.title}</h2>
          {block.lead ? <p>{block.lead}</p> : null}
        </div>

        {block.kind === 'text' ? (
          <div className="story-text">
            <div className="story-text__main">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            {block.aside ? (
              <aside className="story-aside">
                <h3>{block.aside.title}</h3>
                <ul>
                  {block.aside.items.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </aside>
            ) : null}
          </div>
        ) : null}

        {block.kind === 'table' ? (
          <div className="story-table-wrap">
            <table className="story-table">
              <thead>
                <tr>
                  {block.columns.map((column) => (
                    <th key={column} scope="col">
                      {column}
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody>
                {block.rows.map((row) => (
                  <tr key={row.join('|')}>
                    {row.map((cell, cellIndex) =>
                      cellIndex === 0 ? (
                        <th key={`${cell}-${cellIndex}`} scope="row">
                          {cell}
                        </th>
                      ) : (
                        <td key={`${cell}-${cellIndex}`}>{cell}</td>
                      ),
                    )}
                  </tr>
                ))}
              </tbody>
            </table>
            {block.note ? <p className="story-note">{block.note}</p> : null}
          </div>
        ) : null}

        {block.kind === 'figures' ? (
          <div className="story-figures">
            {block.items.map((item) => {
              const phone = item.size === 'phone'
              const full = item.size === 'full'
              const proof = item.size === 'proof'
              return (
                <figure
                  className={`story-figure${phone ? ' story-figure--phone' : ''}${
                    full ? ' story-figure--full' : ''
                  }${proof ? ' story-figure--proof' : ''}${
                    !phone && !full && !proof ? ' story-figure--wide' : ''
                  }`}
                  key={item.src}
                >
                  <img
                    src={item.src}
                    srcSet={item.src2x ? `${item.src} 1x, ${item.src2x} 2x` : undefined}
                    alt={item.alt}
                    width={item.width ?? (phone ? 390 : 1200)}
                    height={item.height ?? (phone ? 844 : 750)}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{item.caption}</figcaption>
                  {proof ? (
                    <a
                      className="story-figure__zoom"
                      href={item.src2x ?? item.src}
                      target="_blank"
                      rel="noopener"
                    >
                      {ui.casePage.openFullSize} <span aria-hidden="true">↗</span>
                    </a>
                  ) : null}
                </figure>
              )
            })}
          </div>
        ) : null}

        {block.kind === 'compare' ? (
          <>
            <div className="story-compare">
              {block.items.map((item) => (
                <figure className="story-compare__item" key={item.label}>
                  <span className="story-compare__label">{item.label}</span>
                  <img
                    src={item.src}
                    srcSet={item.src2x ? `${item.src} 1x, ${item.src2x} 2x` : undefined}
                    alt={item.alt}
                    width={item.width ?? 1200}
                    height={item.height ?? 750}
                    loading="lazy"
                    decoding="async"
                  />
                  <figcaption>{item.caption}</figcaption>
                </figure>
              ))}
            </div>
            {block.note ? <p className="story-note">{block.note}</p> : null}
          </>
        ) : null}

        {block.kind === 'wireframes' ? (
          <div className="story-wireframes">
            {block.items.map((item) => (
              <figure className="story-wireframe" key={item.title}>
                <div className="story-wireframe__art">
                  <WireArt art={item.art} />
                </div>
                <figcaption>
                  <strong>{item.title}</strong>
                  <span>{item.caption}</span>
                </figcaption>
              </figure>
            ))}
          </div>
        ) : null}

        {block.kind === 'palette' ? (
          <ul className="story-palette">
            {block.items.map((item) => (
              <li className="story-swatch" key={item.hex}>
                <span className="story-swatch__chip" style={{ background: item.hex }} />
                <span className="story-swatch__meta">
                  <strong>{item.name}</strong>
                  <code>{item.hex}</code>
                  <span>{item.role}</span>
                </span>
              </li>
            ))}
          </ul>
        ) : null}

        {block.kind === 'brand' ? (
          <div className="story-brand">
            <div className="story-brand__mark">
              <img src={block.logo} alt={block.logoAlt} width={128} height={128} loading="lazy" />
              <div className="story-brand__type">
                <span className="story-type-display">{block.type.display}</span>
                <span className="story-type-body">{block.type.text}</span>
                <p>{block.type.note}</p>
              </div>
            </div>
            <div className="story-text__main">
              {block.paragraphs.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
          </div>
        ) : null}

        {block.kind === 'cards' ? (
          <div className="story-cards">
            {block.items.map((item) => (
              <article className="story-card" key={item.title}>
                <span className="story-card__tag">{item.tag}</span>
                <h3>{item.title}</h3>
                <p>{item.text}</p>
              </article>
            ))}
          </div>
        ) : null}

        {block.kind === 'bars' ? (
          <div className="story-bars">
            <p className="story-bars__unit">{block.unit}</p>
            {block.items.map((item) => {
              const max = Math.max(...block.items.map((entry) => entry.value))
              return (
                <div className="story-bar" key={item.label}>
                  <span className="story-bar__label">{item.label}</span>
                  <span className="story-bar__track" aria-hidden="true">
                    <span className="story-bar__fill" style={{ width: `${(item.value / max) * 100}%` }} />
                  </span>
                  <span className="story-bar__value">{item.display}</span>
                </div>
              )
            })}
            {block.note ? <p className="story-note">{block.note}</p> : null}
          </div>
        ) : null}

        {block.kind === 'flow' ? (
          <ol className="story-flow">
            {block.steps.map((step) => (
              <li key={step.label}>
                <span className="story-flow__label">{step.label}</span>
                <span>{step.text}</span>
              </li>
            ))}
          </ol>
        ) : null}
      </div>
    </section>
  )
}

export default function CaseStoryPage({ study, next }: CaseStoryPageProps) {
  const story = study.story
  if (!story) return null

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
              <CaseImage study={study} priority sizes="(max-width: 600px) 300px, (max-width: 1100px) 600px, 58vw" />
            </div>
            <div className="case-hero-side">
              <dl className="fact-table">
                {story.facts.map((fact) => (
                  <div key={fact.label}>
                    <dt>{fact.label}</dt>
                    <dd>{fact.value}</dd>
                  </div>
                ))}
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
              <CaseActions study={study} label={ui.casePage.discuss} />
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash case-story-intro" aria-label={story.kicker}>
        <div className="wrap">
          <p className="story-kicker">{story.kicker}</p>
          <div className="story-intro">
            <div className="story-lead">
              {story.lead.map((paragraph) => (
                <p key={paragraph}>{paragraph}</p>
              ))}
            </div>
            <dl className="story-metrics">
              {story.metrics.map((metric) => (
                <div className="story-metric" key={metric.label}>
                  <dt>{metric.label}</dt>
                  <dd className="story-metric__value">{metric.value}</dd>
                  {metric.note ? <dd className="story-metric__note">{metric.note}</dd> : null}
                </div>
              ))}
            </dl>
          </div>
        </div>
      </section>

      {story.blocks.map((block, index) => (
        <StoryBlock block={block} index={index} key={`${block.kind}-${index}`} />
      ))}

      <section className="section" aria-label={ui.casePage.nextAria}>
        <div className="wrap">
          <Link className="next-case" to={`/cases/${next.slug}`}>
            <span>{ui.casePage.nextLabel}</span>
            <strong>{next.title}</strong>
            <ArrowRight />
          </Link>
        </div>
      </section>

      <CtaSection title={story.closing.title} text={story.closing.text} />
    </>
  )
}
