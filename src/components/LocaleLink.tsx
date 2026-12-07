import type { ReactNode } from 'react'
import {
  Link as RouterLink,
  NavLink as RouterNavLink,
  type LinkProps,
  type NavLinkProps,
} from 'react-router-dom'
import { withBase } from '../content'

function resolveTo(to: LinkProps['to'] | NavLinkProps['to']) {
  return typeof to === 'string' ? withBase(to) : to
}

export function Link({ to, ...props }: LinkProps) {
  return <RouterLink to={resolveTo(to)} {...props} />
}

export function NavLink({ to, ...props }: NavLinkProps) {
  return <RouterNavLink to={resolveTo(to)} {...props} />
}

export function HomeLink({ children, className, ariaLabel }: { children: ReactNode; className?: string; ariaLabel?: string }) {
  return (
    <RouterLink to={withBase('/')} className={className} aria-label={ariaLabel}>
      {children}
    </RouterLink>
  )
}
