export type Theme = 'folia' | 'forest'

const KEY = 'mo-theme'

export function getTheme(): Theme {
  try {
    const stored = localStorage.getItem(KEY)
    if (stored === 'forest' || stored === 'folia') return stored
  } catch {
    /* ignore */
  }
  return 'folia'
}

export function applyTheme(theme: Theme) {
  document.documentElement.dataset.theme = theme
  try {
    localStorage.setItem(KEY, theme)
  } catch {
    /* ignore */
  }
  window.dispatchEvent(new CustomEvent<Theme>('mo-theme-change', { detail: theme }))
}
