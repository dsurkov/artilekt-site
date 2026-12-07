import { hire, services, site, ui } from '../content'
import BrandIcon from './BrandIcons'
import { Link } from './LocaleLink'

const getColumns = () => [
  {
    title: ui.footer.servicesTitle,
    links: services.map((service) => ({ to: `/services/${service.slug}`, label: service.name })),
  },
  {
    title: ui.footer.siteTitle,
    links: [
      { to: '/cases', label: ui.nav.cases },
      { to: '/pricing', label: ui.nav.pricing },
      { to: '/about', label: ui.nav.about },
      ...(hire ? [{ to: '/hire', label: hire.navLabel }] : []),
      { to: '/docs', label: ui.footer.documents },
      { to: '/report', label: ui.footer.report },
      { to: '/contacts', label: ui.nav.contacts },
    ],
  },
]

export default function Footer() {
  const columns = getColumns()

  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="footer-grid">
          <div className="footer-brand">
            <Link to="/" className="brand" aria-label={ui.toHome}>
              {site.name}
            </Link>
            <p>{ui.footer.tagline}</p>
            <p>{site.location}</p>
          </div>

          {columns.map((column) => (
            <div key={column.title}>
              <p className="footer-title">{column.title}</p>
              <ul className="footer-nav">
                {column.links.map((link) => (
                  <li key={link.to}>
                    <Link to={link.to}>{link.label}</Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}

          <div className="footer-contact" id="contact">
            <p className="footer-title">{ui.footer.contactTitle}</p>
            <div className="footer-contact-grid">
              <a className="contact-chip" href={site.telegram.url} target="_blank" rel="noreferrer">
                <BrandIcon name="telegram" />
                <span>
                  <strong>{ui.footer.writeTelegram}</strong>
                  <small>{site.telegram.label}</small>
                </span>
              </a>
              {site.whatsapp ? (
                <a className="contact-chip" href={site.whatsapp.url} target="_blank" rel="noreferrer">
                  <BrandIcon name="whatsapp" />
                  <span>
                    <strong>{ui.footer.writeWhatsapp}</strong>
                    <small>{site.whatsapp.label}</small>
                  </span>
                </a>
              ) : null}
              <a className="contact-chip" href={`tel:${site.phone.tel}`}>
                <BrandIcon name="phone" />
                <span>
                  <strong>{ui.footer.call}</strong>
                  <small>{site.phone.label}</small>
                </span>
              </a>
              {site.messenger ? (
                <a className="contact-chip" href={site.messenger.url} target="_blank" rel="noreferrer">
                  <BrandIcon name="messenger" />
                  <span>
                    <strong>{ui.footer.writeMessenger}</strong>
                    <small>{site.messenger.label}</small>
                  </span>
                </a>
              ) : null}
              {site.max ? (
                <a className="contact-chip" href={site.max.url} target="_blank" rel="noreferrer">
                  <BrandIcon name="max" />
                  <span>
                    <strong>{ui.footer.writeMax}</strong>
                    <small>{site.max.label}</small>
                  </span>
                </a>
              ) : null}
              <a className="contact-chip" href={`mailto:${site.email}`}>
                <BrandIcon name="email" />
                <span>
                  <strong>{ui.footer.email}</strong>
                  <small>{site.email}</small>
                </span>
              </a>
            </div>
            <p className="footer-hours">{site.hours}</p>
            {site.profiles.length > 0 ? (
              <div className="footer-profiles">
                <p className="footer-title">{ui.footer.profilesTitle}</p>
                <ul className="footer-nav">
                  {site.profiles.map((profile) => (
                    <li key={profile.url}>
                      <a href={profile.url} target="_blank" rel="noopener noreferrer">
                        {profile.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>
            ) : null}
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © {new Date().getFullYear()} Artilekt · {site.owner}
          </span>
          <span>{ui.footer.remote}</span>
          <span className="footer-legal">
            <Link to="/privacy">{ui.footer.privacy}</Link>
            <Link to="/cookies">{ui.footer.cookies}</Link>
            <Link to="/design">{ui.footer.design}</Link>
            <Link to="/sitemap">{ui.footer.sitemap}</Link>
          </span>
        </div>

        {site.hosting ? (
          <p className="footer-hosting">
            <BrandIcon name="hosting" />
            <span>
              {ui.footer.hostingNote}{' '}
              <a href={site.hosting.url} target="_blank" rel="noreferrer">
                {site.hosting.label}
              </a>
            </span>
          </p>
        ) : null}

        <p className="footer-signature">
          <Link to="/">{ui.footer.madeBy}</Link>
          <span className="footer-square" aria-hidden="true" />
        </p>
      </div>
    </footer>
  )
}
