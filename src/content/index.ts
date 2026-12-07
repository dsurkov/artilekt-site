import * as ruData from './site'
import * as enData from './site.en'
import * as ptData from './site.pt'
import { en, ru, type UI } from './ui'
import { pt } from './ui.pt'
import { hireEn, hirePt, type HireContent } from './hire'
import type { CaseStudy, Service, Site } from './site'

export type {
  CaseStudy,
  CaseSlug,
  CaseStory,
  CaseStoryBlock,
  Profile,
  Service,
  ServiceSlug,
  Site,
} from './site'
export type { HireContent, HireLink, HireProof, HireTimelineItem } from './hire'

export type Locale = 'ru' | 'en' | 'pt'

export const LOCALE: Locale =
  import.meta.env.VITE_LOCALE === 'pt' ? 'pt' : import.meta.env.VITE_LOCALE === 'en' ? 'en' : 'ru'

export const BASE_PATH = LOCALE === 'pt' ? '/pt' : ''
export const HOME_PATH = BASE_PATH || '/'

const data = LOCALE === 'pt' ? ptData : LOCALE === 'en' ? enData : ruData

export const site: Site = data.site
export const services: Service[] = data.services
export const cases: CaseStudy[] = data.cases
export const processSteps = data.processSteps
export const developmentPricing = data.developmentPricing
export const supportPlans = data.supportPlans
export const conditions = data.conditions
export const faq = data.faq
export const principles = data.principles
export const stackGroups = data.stackGroups
export const ui: UI = LOCALE === 'pt' ? pt : LOCALE === 'en' ? en : ru

// RU and EU are different public stories: no Russian hire route.
export const hire: HireContent | null = LOCALE === 'pt' ? hirePt : LOCALE === 'en' ? hireEn : null

export function withBase(to: string): string {
  if (!BASE_PATH || !to.startsWith('/')) return to
  return `${BASE_PATH}${to}`
}

export function stripBase(pathname: string): string {
  if (!BASE_PATH) return pathname
  if (pathname === BASE_PATH) return '/'
  return pathname.startsWith(`${BASE_PATH}/`) ? pathname.slice(BASE_PATH.length) : pathname
}

export function getService(slug: string): Service | undefined {
  return services.find((item) => item.slug === slug)
}

export function getCase(slug: string): CaseStudy | undefined {
  return cases.find((item) => item.slug === slug)
}
