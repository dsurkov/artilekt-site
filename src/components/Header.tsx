import { useEffect, useState } from 'react'
import { useLocation } from 'react-router-dom'
import { hire, site, ui } from '../content'
import LanguageSwitch from './LanguageSwitch'
import { Link, NavLink } from './LocaleLink'
import { ArrowRight, MenuIcon } from './icons'

const getLinks = () => {
  const links = [
    { to: '/services', label: ui.nav.services },
    { to: '/cases', label: ui.nav.cases },
    { to: '/pricing', label: ui.nav.pricing },
    { to: '/about', label: ui.nav.about },
    { to: '/contacts', label: ui.nav.contacts },
  ]

  if (hire) links.splice(links.length - 1, 0, { to: '/hire', label: hire.navLabel })

  return links
}

export default function Header() {
  const [open, setOpen] = useState(false)
  const location = useLocation()
  const links = getLinks()

  useEffect(() => {
    setOpen(false)
  }, [location.pathname])

  useEffect(() => {
    if (!open) return
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setOpen(false)
    }
    document.addEventListener('keydown', onKeyDown)
    return () => document.removeEventListener('keydown', onKeyDown)
  }, [open])

  return (
    <header className="site-header">
      <div className="wrap header-inner">
        <Link to="/" className="brand" aria-label={ui.toHome}>
          {site.name}
        </Link>

        <nav className="nav" aria-label={ui.header.mainNav}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <LanguageSwitch />
          <Link className="btn btn--small" to="/contacts">
            {ui.cta.contact}
            <ArrowRight />
          </Link>
          <button
            className="menu-toggle"
            type="button"
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label={open ? ui.header.closeMenu : ui.header.openMenu}
            onClick={() => setOpen((value) => !value)}
          >
            <MenuIcon open={open} />
          </button>
        </div>
      </div>

      <div className="mobile-panel" id="mobile-menu" data-open={open}>
        <nav className="nav" aria-label={ui.header.mobileNav}>
          {links.map((link) => (
            <NavLink key={link.to} to={link.to}>
              {link.label}
            </NavLink>
          ))}
        </nav>
        <Link className="btn" to="/contacts" onClick={() => setOpen(false)}>
          {ui.cta.contact}
          <ArrowRight />
        </Link>
      </div>
    </header>
  )
}
