import { ArrowLink } from '../components/ui/ArrowLink'
import { usePageMeta } from '../hooks/usePageMeta'

export function NotFound() {
  usePageMeta('Page not found — Michael Oladoye', 'That page does not exist.')

  return (
    <main id="main" className="page-main">
      <div className="shell notfound">
        <span className="notfound__code">404</span>
        <h1>This page is a blank leaf.</h1>
        <p>
          The address does not match anything in the book. It may have moved, or it may never have existed.
        </p>
        <ArrowLink href="/">Return to the cover</ArrowLink>
      </div>
    </main>
  )
}
