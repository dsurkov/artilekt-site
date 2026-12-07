import { Link } from '../components/LocaleLink'
import { cases, hire, services, ui, withBase } from '../content'

type SitemapLink = { to: string; label: string; note?: string }

export default function SitemapPage() {
  const groups: { title: string; links: SitemapLink[] }[] = [
    {
      title: ui.sitemapPage.mainTitle,
      links: [
        { to: '/', label: ui.sitemapPage.home },
        { to: '/services', label: ui.nav.services },
        { to: '/cases', label: ui.nav.cases },
        { to: '/pricing', label: ui.nav.pricing },
        { to: '/about', label: ui.nav.about },
        ...(hire ? [{ to: '/hire', label: hire.navLabel }] : []),
        { to: '/contacts', label: ui.nav.contacts },
      ],
    },
    {
      title: ui.sitemapPage.servicesTitle,
      links: services.map((service) => ({
        to: `/services/${service.slug}`,
        label: service.name,
        note: service.from,
      })),
    },
    {
      title: ui.sitemapPage.casesTitle,
      links: cases.map((study) => ({
        to: `/cases/${study.slug}`,
        label: study.title,
        note: study.sector,
      })),
    },
    {
      title: ui.sitemapPage.utilityTitle,
      links: [
        { to: '/docs', label: ui.sitemapPage.documents },
        { to: '/report', label: ui.sitemapPage.report },
        { to: '/privacy', label: ui.sitemapPage.privacy },
        { to: '/cookies', label: ui.sitemapPage.cookies },
        { to: '/sitemap', label: ui.sitemapPage.h1 },
        { to: '/design', label: ui.sitemapPage.design },
      ],
    },
  ]

  return (
    <>
      <section className="page-head" aria-labelledby="sitemap-title">
        <div className="wrap">
          <div className="page-head-grid">
            <h1 id="sitemap-title">{ui.sitemapPage.h1}</h1>
            <div className="page-lead">
              <p>{ui.sitemapPage.lead}</p>
              <p className="meta-line">
                <a className="link-arrow" href={withBase('/sitemap.xml')}>
                  {ui.sitemapPage.xml}
                </a>
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="section" aria-label={ui.sitemapPage.h1}>
        <div className="wrap">
          <div className="sitemap-grid">
            {groups.map((group) => (
              <div className="sitemap-group" key={group.title}>
                <h2>{group.title}</h2>
                <ul className="sitemap-list">
                  {group.links.map((link) => (
                    <li key={link.to}>
                      <Link to={link.to}>
                        <span>{link.label}</span>
                        {link.note ? <span>{link.note}</span> : null}
                      </Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>
    </>
  )
}
