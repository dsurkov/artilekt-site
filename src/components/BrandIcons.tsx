import type { ReactNode } from 'react'

export type BrandIconName =
  | 'sites'
  | 'apps'
  | 'automation'
  | 'support'
  | 'telegram'
  | 'whatsapp'
  | 'phone'
  | 'messenger'
  | 'email'
  | 'max'
  | 'shield'
  | 'chart'
  | 'document'
  | 'hosting'
  | 'cookie'
  | 'grid'
  | 'check'

type BrandIconProps = {
  name: BrandIconName
  className?: string
  animated?: boolean
}

const paths: Record<BrandIconName, ReactNode> = {
  sites: (
    <>
      <rect x="4.5" y="6.5" width="23" height="19" />
      <path d="M4.5 11.5h23M9 9h.01M12 9h.01" />
      <path className="brand-icon__accent" d="M9 15.5h8M9 19.5h5M20.5 15.5h2.5v6h-2.5z" />
    </>
  ),
  apps: (
    <>
      <rect x="4.5" y="6.5" width="23" height="19" />
      <path d="M4.5 11.5h23M9 9h.01M12 9h.01" />
      <circle cx="12" cy="19" r="2.5" />
      <circle cx="21" cy="16" r="1.5" />
      <path className="brand-icon__accent" d="M14.5 19h5M21 17.5v3" />
    </>
  ),
  automation: (
    <>
      <circle cx="16" cy="16" r="4" />
      <path d="M16 5v4M16 23v4M5 16h4M23 16h4M8.2 8.2l2.8 2.8M21 21l2.8 2.8M23.8 8.2 21 11M11 21l-2.8 2.8" />
      <path className="brand-icon__accent" d="m18.5 14-3 3h2l-1.5 3 3.5-3.5h-2z" />
    </>
  ),
  support: (
    <>
      <path d="M16 4.5 26 8v7.5c0 5.4-4.2 9.6-10 12-5.8-2.4-10-6.6-10-12V8z" />
      <path className="brand-icon__accent" d="m11 16 3.5 3.5L21 13" />
    </>
  ),
  telegram: (
    <>
      <path d="M27 6 5.5 14l6.5 2.5L15 25l4-5.5L26 23z" />
      <path d="m12 16.5 9-6.5-6 9.5" />
      <path className="brand-icon__accent" d="M21 10 15 25l1 4 4-7" />
    </>
  ),
  whatsapp: (
    <>
      <path d="M7 25.5 8.5 21A10.5 10.5 0 1 1 13 25z" />
      <path d="M12 12c0 5 3 8 8 8" />
      <path className="brand-icon__accent" d="M12 12c1.5 0 2.5 1 2.5 2.5S13.5 17 12 17M20 20c0-1.5-1-2.5-2.5-2.5S15 18.5 15 20" />
    </>
  ),
  phone: (
    <>
      <path d="M10 5.5 6.5 9c0 9 7.5 16.5 16.5 16.5l3.5-3.5-4-4-3 3c-3-1.5-6.5-5-8-8l3-3z" />
      <path className="brand-icon__accent" d="M20 6a6 6 0 0 1 6 6M20 10.5A2.5 2.5 0 0 1 22.5 13" />
    </>
  ),
  messenger: (
    <>
      <path d="M16 4.5C9.5 4.5 4.5 9 4.5 14.5c0 3 1.5 5.6 4 7.4V27l4-2.2c1.1.3 2.3.5 3.5.5 6.5 0 11.5-4.5 11.5-10S22.5 4.5 16 4.5z" />
      <path d="m9.5 12 4.5 5 3-2.5 5 3.5-5.5-7-3.5 3z" />
      <path className="brand-icon__accent" d="m14 17 3-2.5" />
    </>
  ),
  email: (
    <>
      <rect x="4" y="8" width="24" height="17" />
      <path d="m4.5 9 11.5 9L27.5 9" />
      <path className="brand-icon__accent" d="M4 8h7v3.5H4z" />
    </>
  ),
  max: (
    <>
      <rect x="4.5" y="6.5" width="23" height="19" />
      <path d="m8 21 3.5-10 4.5 7 4.5-7L23 21" />
      <path className="brand-icon__accent" d="M23 9.5h3v3" />
    </>
  ),
  shield: (
    <>
      <path d="M16 4.5 26 8v7.5c0 5.4-4.2 9.6-10 12-5.8-2.4-10-6.6-10-12V8z" />
      <path className="brand-icon__accent" d="M16 10v6M16 20v1" />
    </>
  ),
  chart: (
    <>
      <path d="M5 27V5M5 27h22" />
      <path className="brand-icon__accent" d="M9 21V16M14 21V11M19 21V7M24 21v-3" />
      <path d="M8 9.5 14 7l5 2.5L25 5" />
    </>
  ),
  document: (
    <>
      <path d="M8 4.5h11l5 5v18H8z" />
      <path d="M19 4.5v5h5M12 15h8M12 19h8M12 23h5" />
      <path className="brand-icon__accent" d="M19 4.5v5h5" />
    </>
  ),
  hosting: (
    <>
      <rect x="5.5" y="5" width="21" height="9" />
      <rect x="5.5" y="18" width="21" height="9" />
      <path d="M9 9.5h.01M9 22.5h.01M13 9.5h8M13 22.5h8" />
      <path className="brand-icon__accent" d="M23 9.5h1M23 22.5h1" />
    </>
  ),
  cookie: (
    <>
      <path d="M16 5a11 11 0 1 0 11 11 6.5 6.5 0 0 1-8-8 11 11 0 0 0-3-3z" />
      <path d="M11 12h.01M16 19h.01M21 13h.01" />
      <path className="brand-icon__accent" d="M8 19h4" />
    </>
  ),
  grid: (
    <>
      <path d="M5 11h22M5 21h22M11 5v22M21 5v22" />
      <path className="brand-icon__accent" d="M21 11h5v10h-5z" />
    </>
  ),
  check: (
    <>
      <rect x="5" y="5" width="22" height="22" />
      <path className="brand-icon__accent" d="m10 16 4.5 4.5L23 11" />
    </>
  ),
}

export default function BrandIcon({ name, className = '', animated = false }: BrandIconProps) {
  return (
    <svg
      className={`brand-icon${animated ? ' brand-icon--animated' : ''}${className ? ` ${className}` : ''}`}
      viewBox="0 0 32 32"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      strokeLinejoin="miter"
      aria-hidden="true"
      focusable="false"
    >
      {paths[name]}
    </svg>
  )
}

export function ServiceIcon({ slug, animated = false }: { slug: string; animated?: boolean }) {
  const map: Record<string, BrandIconName> = {
    sites: 'sites',
    apps: 'apps',
    automation: 'automation',
    support: 'support',
  }
  return <BrandIcon name={map[slug] ?? 'grid'} animated={animated} className="service-icon" />
}
