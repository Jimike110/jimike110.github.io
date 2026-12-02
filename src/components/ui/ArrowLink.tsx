import type { ReactNode } from 'react'
import { Link } from 'react-router-dom'

interface ArrowLinkProps {
  href: string
  children: ReactNode
  className?: string
  cursor?: string
}

function isExternal(href: string) {
  return /^(https?:|mailto:|tel:)/.test(href)
}

export function ArrowLink({ href, children, className = '', cursor }: ArrowLinkProps) {
  const classes = `arrow-link ${className}`.trim()
  const icon = (
    <svg viewBox="0 0 16 16" fill="none" aria-hidden="true">
      <path d="M3 13 13 3M5 3h8v8" stroke="currentColor" strokeWidth="1.4" />
    </svg>
  )

  if (isExternal(href)) {
    return (
      <a
        href={href}
        className={classes}
        target={href.startsWith('http') ? '_blank' : undefined}
        rel={href.startsWith('http') ? 'noreferrer noopener' : undefined}
        data-cursor={cursor}
      >
        {children}
        {icon}
      </a>
    )
  }

  return (
    <Link to={href} className={classes} data-cursor={cursor}>
      {children}
      {icon}
    </Link>
  )
}
