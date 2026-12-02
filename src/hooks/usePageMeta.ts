import { useEffect } from 'react'
import { site } from '../content/site'

export function usePageMeta(title: string, description?: string) {
  useEffect(() => {
    document.title = title

    const pageDescription = description ?? site.description
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', pageDescription)

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${site.url}${window.location.pathname}`)
  }, [title, description])
}
