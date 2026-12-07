type PageMetric = { label: string; lcp: number }
type ScoreMetric = { label: string; value: number }

export function LcpBars({
  title,
  lead,
  pages,
}: {
  title: string
  lead: string
  pages: PageMetric[]
}) {
  const max = 2.5
  return (
    <figure className="chart">
      <figcaption>
        <h3>{title}</h3>
        <p>{lead}</p>
      </figcaption>
      <ul className="chart-bars">
        {pages.map((page) => (
          <li key={page.label}>
            <span className="chart-label">{page.label}</span>
            <span className="chart-track" aria-hidden="true">
              <span className="chart-bar" style={{ width: `${Math.min(100, (page.lcp / max) * 100)}%` }} />
            </span>
            <span className="chart-value">{page.lcp.toFixed(2)} s</span>
          </li>
        ))}
      </ul>
      <p className="chart-scale" aria-hidden="true">
        <span>0</span>
        <span>2,5 s</span>
      </p>
    </figure>
  )
}

export function ScoreColumns({ title, lead, scores }: { title: string; lead: string; scores: ScoreMetric[] }) {
  return (
    <figure className="chart chart--columns">
      <figcaption>
        <h3>{title}</h3>
        <p>{lead}</p>
      </figcaption>
      <ul className="chart-columns">
        {scores.map((score) => (
          <li key={score.label}>
            <span className="chart-column-value">{score.value}</span>
            <span className="chart-column-track" aria-hidden="true">
              <span style={{ height: `${score.value}%` }} />
            </span>
            <span className="chart-column-label">{score.label}</span>
          </li>
        ))}
      </ul>
    </figure>
  )
}

export function KpiGrid({ items }: { items: { label: string; value: string; note: string }[] }) {
  return (
    <dl className="report-kpis">
      {items.map((item) => (
        <div className="report-kpi" key={item.label}>
          <dt>{item.label}</dt>
          <dd className="report-kpi__value">{item.value}</dd>
          <dd className="report-kpi__note">{item.note}</dd>
        </div>
      ))}
    </dl>
  )
}
