import { Link } from '../components/LocaleLink'
import { ArrowRight } from '../components/icons'
import { ui } from '../content'

export default function NotFoundPage() {
  return (
    <section className="page-head" aria-labelledby="notfound-title">
      <div className="wrap">
        <div className="page-head-grid">
          <h1 id="notfound-title">{ui.notFound.h1}</h1>
          <div className="page-lead">
            <p>{ui.notFound.text}</p>
            <p className="meta-line">
              <Link className="link-arrow" to="/">
                {ui.notFound.home}
                <ArrowRight />
              </Link>
              <Link className="link-arrow" to="/services">
                {ui.notFound.services}
                <ArrowRight />
              </Link>
              <Link className="link-arrow" to="/cases">
                {ui.notFound.cases}
                <ArrowRight />
              </Link>
            </p>
          </div>
        </div>
      </div>
    </section>
  )
}
