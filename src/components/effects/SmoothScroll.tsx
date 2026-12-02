import { useEffect } from 'react'
import { initSmoothScroll } from '../../lib/scroll'

export function SmoothScroll() {
  useEffect(() => {
    initSmoothScroll()
  }, [])

  return null
}
