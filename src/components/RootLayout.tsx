import type { ReactNode } from 'react'
import { ScrollRestoration } from 'react-router-dom'
import Backdrop from './Backdrop'
import Cursor from './Cursor'
import Footer from './Footer'
import Header from './Header'
import Motion from './Motion'
import Preloader from './Preloader'
import RouteMeta from './RouteMeta'
import { ui } from '../content'

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <>
      <Preloader />
      <Backdrop />
      <Cursor />
      <a className="skip-link" href="#main">
        {ui.skip}
      </a>
      <ScrollRestoration />
      <RouteMeta />
      <Motion />
      <Header />
      <main id="main" tabIndex={-1}>
        {children}
      </main>
      <Footer />
    </>
  )
}
