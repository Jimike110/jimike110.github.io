import type { ReactNode } from 'react'

interface SectionHeadProps {
  n: string
  label: string
  title: ReactNode
  aside?: ReactNode
}

export function SectionHead({ n, label, title, aside }: SectionHeadProps) {
  return (
    <div className="section-head">
      <div>
        <div className="section-head__meta">
          <span className="section-num">{n}</span>
          <span className="label muted">{label}</span>
        </div>
        <h2 className="section-head__title">{title}</h2>
      </div>
      {aside ? <div className="section-head__aside">{aside}</div> : null}
    </div>
  )
}
