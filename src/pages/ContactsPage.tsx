import { Link } from '../components/LocaleLink'
import { ArrowRight, ArrowUpRight } from '../components/icons'
import { site, ui } from '../content'

export default function ContactsPage() {
  return (
    <>
      <section className="page-head">
        <div className="wrap">
          <div className="page-head-grid">
            <h1>{ui.contactsPage.h1}</h1>
            <div className="page-lead">
              <p>{ui.contactsPage.lead}</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-labelledby="contact-title">
        <div className="wrap">
          <div className="contact-grid">
            <div className="contact-main">
              <h2 id="contact-title" className="footer-title">
                {ui.contactsPage.fastest}
              </h2>
              <a className="contact-big" href={site.telegram.url} target="_blank" rel="noreferrer">
                Telegram {site.telegram.label} <ArrowUpRight />
              </a>

              <ul className="contact-list">
                <li>
                  <span>{ui.contactsPage.listPhone}</span>
                  <a href={`tel:${site.phone.tel}`}>{site.phone.label}</a>
                </li>
                {site.whatsapp ? (
                  <li>
                    <span>{ui.contactsPage.listWhatsapp}</span>
                    <a href={site.whatsapp.url} target="_blank" rel="noreferrer">
                      {site.whatsapp.label}
                    </a>
                  </li>
                ) : null}
                {site.messenger ? (
                  <li>
                    <span>Messenger</span>
                    <a href={site.messenger.url} target="_blank" rel="noreferrer">
                      {site.messenger.label}
                    </a>
                  </li>
                ) : null}
                {site.max ? (
                  <li>
                    <span>MAX</span>
                    <a href={site.max.url} target="_blank" rel="noreferrer">
                      {ui.footer.writeMax}
                    </a>
                  </li>
                ) : null}
                <li>
                  <span>{ui.contactsPage.listEmail}</span>
                  <a href={`mailto:${site.email}`}>{site.email}</a>
                </li>
                <li>
                  <span>{ui.contactsPage.listLocation}</span>
                  <span>{site.location}</span>
                </li>
                <li>
                  <span>{ui.contactsPage.listHours}</span>
                  <span>{site.hours}</span>
                </li>
                {site.profiles.map((profile) => (
                  <li key={profile.url}>
                    <span>{profile.label}</span>
                    <a href={profile.url} target="_blank" rel="noreferrer">
                      {profile.url.replace(/^https?:\/\/(www\.)?/, '')}
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="contact-side">
              <h2 className="footer-title">{ui.contactsPage.whatTitle}</h2>
              <ul className="check-list">
                {ui.contactsPage.whatList.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
              <p className="section-note">{ui.contactsPage.note}</p>
              <p className="section-note">
                <Link className="link-arrow" to="/pricing">
                  {ui.contactsPage.pricingLink}
                  <ArrowRight />
                </Link>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section section--wash" aria-labelledby="format-title">
        <div className="wrap">
          <div className="section-head">
            <h2 id="format-title">{ui.contactsPage.formatTitle}</h2>
            <p>{ui.contactsPage.formatLead}</p>
          </div>
          <ol className="process">
            {ui.contactsPage.steps.map((step, index) => (
              <li key={step.title}>
                <span className="process-index">{String(index + 1).padStart(2, '0')}</span>
                <h3>{step.title}</h3>
                <p>{step.text}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>
    </>
  )
}
