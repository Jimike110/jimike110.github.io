import { useEffect, useState } from 'react'
import { applyTheme, getTheme, type Theme } from '../../lib/theme'

export function ThemeSwitch() {
  const [theme, setTheme] = useState<Theme>(() => getTheme())

  useEffect(() => {
    const onChange = (event: Event) => {
      setTheme((event as CustomEvent<Theme>).detail)
    }
    window.addEventListener('mo-theme-change', onChange)
    return () => window.removeEventListener('mo-theme-change', onChange)
  }, [])

  const toggle = () => {
    const next: Theme = theme === 'folia' ? 'forest' : 'folia'
    applyTheme(next)
    setTheme(next)
  }

  return (
    <button type="button" className="theme-switch" onClick={toggle} aria-label="Switch edition theme">
      <span className="theme-switch__swatch" aria-hidden="true" />
      <span>Edition: {theme === 'folia' ? 'Burgundy' : 'Forest'}</span>
    </button>
  )
}
