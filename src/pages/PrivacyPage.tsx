import { ui } from '../content'

export default function PrivacyPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.privacy.h1}</h1>
            <div className="page-lead">
              <p>{ui.privacy.intro}</p>
              <p className="meta-line">
                <span>{ui.privacy.updated}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label={ui.privacy.h1}>
        <div className="wrap">
          <div className="prose">
            {ui.privacy.sections.map((section) => (
              <div key={section.heading}>
                <h2>{section.heading}</h2>
                {section.body.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
