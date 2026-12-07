import CtaSection from '../components/CtaSection'
import { KpiGrid, LcpBars, ScoreColumns } from '../components/Charts'
import { ui } from '../content'

export default function ReportPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.report.h1}</h1>
            <div className="page-lead">
              <p>{ui.report.lead}</p>
              <p className="meta-line">
                <span>{ui.report.updated}</span>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="report-kpi-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="report-kpi-title">{ui.report.kpiTitle}</h2>
            <p>{ui.report.scoresLead}</p>
          </div>
          <KpiGrid items={ui.report.kpis} />
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="report-charts-title">
        <div className="wrap">
          <h2 id="report-charts-title" className="visually-hidden">
            {ui.report.chartTitle}
          </h2>
          <div className="report-grid">
            <LcpBars title={ui.report.chartTitle} lead={ui.report.chartLead} pages={ui.report.pages} />
            <ScoreColumns title={ui.report.scoresTitle} lead={ui.report.scoresLead} scores={ui.report.scores} />
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="report-findings-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="report-findings-title">{ui.report.findingsTitle}</h2>
            <p>{ui.report.updated}</p>
          </div>
          <dl className="report-findings">
            {ui.report.findings.map((item) => (
              <div key={item.label}>
                <dt>{item.label}</dt>
                <dd>{item.value}</dd>
              </div>
            ))}
          </dl>
          <ul className="report-notes">
            {ui.report.notes.map((note) => (
              <li key={note}>{note}</li>
            ))}
          </ul>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="report-reproduce-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="report-reproduce-title">{ui.report.reproduceTitle}</h2>
            <p>{ui.report.reproduceLead}</p>
          </div>
          <ul className="report-notes">
            {ui.report.reproduceLinks.map((link) => (
              <li key={link.href}>
                <a href={link.href} target="_blank" rel="noopener noreferrer">
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
          <div className="split">
            <div className="split-main prose">
              <h3>{ui.report.labTitle}</h3>
              <p>{ui.report.labText}</p>
            </div>
            <div className="split-aside">
              <dl className="fact-table">
                {ui.report.thresholds.map((item) => (
                  <div key={item.label}>
                    <dt>{item.label}</dt>
                    <dd>{item.value}</dd>
                  </div>
                ))}
              </dl>
              <p className="section-note">{ui.report.thresholdsNote}</p>
            </div>
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
