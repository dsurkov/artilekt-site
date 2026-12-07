import { useLocation } from 'react-router-dom'
import { LOCALE, stripBase, ui } from '../content'

export default function LanguageSwitch() {
  const { pathname, search, hash } = useLocation()

  if (LOCALE === 'ru') return null

  const path = stripBase(pathname)
  const enHref = `${path === '/' ? '/' : path}${search}${hash}`
  const ptHref = `${path === '/' ? '/pt/' : `/pt${path}`}${search}${hash}`

  return (
    <nav className="lang-switch" aria-label={ui.header.language}>
      {LOCALE === 'pt' ? (
        <span className="lang-switch__active" aria-current="page">
          PT
        </span>
      ) : (
        <a href={ptHref} hrefLang="pt" lang="pt">
          PT
        </a>
      )}
      <span aria-hidden="true">/</span>
      {LOCALE === 'en' ? (
        <span className="lang-switch__active" aria-current="page">
          EN
        </span>
      ) : (
        <a href={enHref} hrefLang="en" lang="en">
          EN
        </a>
      )}
    </nav>
  )
}
