import { useEffect } from 'react'
import { site } from '../content/site'

interface PageMetaOptions {
  /** Locale of the page; also sets `<html lang>` and hreflang alternates. */
  locale?: 'en' | 'ru'
  /** Path used for the canonical URL (defaults to the current pathname). */
  path?: string
}

const HREFLANG: [string, string][] = [
  ['en', '/resume'],
  ['ru', '/ru/resume'],
  ['x-default', '/resume'],
]

export function usePageMeta(title: string, description?: string, options?: PageMetaOptions) {
  const locale = options?.locale
  const path = options?.path

  useEffect(() => {
    document.title = title

    const pageDescription = description ?? site.description
    document.querySelector('meta[name="description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[property="og:title"]')?.setAttribute('content', title)
    document.querySelector('meta[property="og:description"]')?.setAttribute('content', pageDescription)
    document.querySelector('meta[name="twitter:title"]')?.setAttribute('content', title)
    document.querySelector('meta[name="twitter:description"]')?.setAttribute('content', pageDescription)
    document
      .querySelector('meta[property="og:locale"]')
      ?.setAttribute('content', locale === 'ru' ? 'ru_RU' : 'en_US')

    const canonical = document.querySelector('link[rel="canonical"]')
    if (canonical) canonical.setAttribute('href', `${site.url}${path ?? window.location.pathname}`)

    // hreflang alternates only exist on the localized résumé pair; they are
    // removed again when navigating to a page that has no Russian variant.
    const created: HTMLLinkElement[] = []
    if (locale) {
      for (const [code, href] of HREFLANG) {
        let link = document.querySelector<HTMLLinkElement>(`link[data-hreflang="${code}"]`)
        if (!link) {
          link = document.createElement('link')
          link.rel = 'alternate'
          link.dataset.hreflang = code
          document.head.appendChild(link)
          created.push(link)
        }
        link.href = `${site.url}${href}`
      }
    }

    const previousLang = document.documentElement.lang
    document.documentElement.lang = locale ?? 'en'

    return () => {
      document.documentElement.lang = previousLang
      created.forEach((link) => link.remove())
    }
  }, [title, description, locale, path])
}
