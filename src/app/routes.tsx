import { Outlet, type RouteObject } from 'react-router-dom'
import RootLayout from '../components/RootLayout'
import AboutPage from '../pages/AboutPage'
import CasePage from '../pages/CasePage'
import CasesPage from '../pages/CasesPage'
import ContactsPage from '../pages/ContactsPage'
import CookiesPage from '../pages/CookiesPage'
import DesignPage from '../pages/DesignPage'
import DocsPage from '../pages/DocsPage'
import HirePage from '../pages/HirePage'
import HomePage from '../pages/HomePage'
import NotFoundPage from '../pages/NotFoundPage'
import PricingPage from '../pages/PricingPage'
import PrivacyPage from '../pages/PrivacyPage'
import ReportPage from '../pages/ReportPage'
import ServicePage from '../pages/ServicePage'
import ServicesPage from '../pages/ServicesPage'
import SitemapPage from '../pages/SitemapPage'
import { BASE_PATH, hire } from '../content'
import { services } from '../content/site'

const layout = (
  <RootLayout>
    <Outlet />
  </RootLayout>
)

export const routes: RouteObject[] = [
  {
    path: BASE_PATH || '/',
    element: layout,
    children: [
      { index: true, element: <HomePage /> },
      { path: 'services', element: <ServicesPage /> },
      ...services.map((service) => ({
        path: `services/${service.slug}`,
        element: <ServicePage slug={service.slug} />,
      })),
      { path: 'cases', element: <CasesPage /> },
      { path: 'cases/:slug', element: <CasePage /> },
      { path: 'about', element: <AboutPage /> },
      ...(hire ? [{ path: 'hire', element: <HirePage /> }] : []),
      { path: 'pricing', element: <PricingPage /> },
      { path: 'contacts', element: <ContactsPage /> },
      { path: 'docs', element: <DocsPage /> },
      { path: 'report', element: <ReportPage /> },
      { path: 'privacy', element: <PrivacyPage /> },
      { path: 'cookies', element: <CookiesPage /> },
      { path: 'design', element: <DesignPage /> },
      { path: 'sitemap', element: <SitemapPage /> },
      { path: '*', element: <NotFoundPage /> },
    ],
  },
]
