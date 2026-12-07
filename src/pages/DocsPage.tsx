import CtaSection from '../components/CtaSection'
import { Link } from '../components/LocaleLink'
import { ui } from '../content'

export default function DocsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.docs.h1}</h1>
            <div className="page-lead">
              <p>{ui.docs.lead}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label={ui.docs.h1}>
        <div className="wrap">
          <div className="doc-grid">
            {ui.docs.items.map((item) => (
              <Link className="doc-card" to={item.to} key={item.title}>
                <span className="doc-card__plate">
                  <img src={item.plate} alt="" width={1200} height={800} loading="lazy" decoding="async" />
                </span>
                <span className="doc-card__tag">{item.tag}</span>
                <strong>{item.title}</strong>
                <span>{item.text}</span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="deliverables-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="deliverables-title">{ui.docs.tableTitle}</h2>
            <p>{ui.docs.tableLead}</p>
          </div>
          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th scope="col">{ui.docs.tableTitle}</th>
                  <th scope="col">{ui.labels.work}</th>
                  <th scope="col">{ui.labels.term}</th>
                </tr>
              </thead>
              <tbody>
                {ui.docs.rows.map((row) => (
                  <tr key={row.doc}>
                    <td className="price">{row.doc}</td>
                    <td>{row.what}</td>
                    <td>{row.when}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
          <p className="section-note">{ui.docs.note}</p>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
