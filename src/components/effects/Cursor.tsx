import { useEffect, useRef } from 'react'

export function Cursor() {
  const dotRef = useRef<HTMLDivElement>(null)
  const labelRef = useRef<HTMLSpanElement>(null)

  useEffect(() => {
    if (window.matchMedia('(pointer: coarse)').matches) return
    const dot = dotRef.current
    const label = labelRef.current
    if (!dot || !label) return

    let targetX = -100
    let targetY = -100
    let x = -100
    let y = -100
    let raf = 0

    const onMove = (event: PointerEvent) => {
      targetX = event.clientX
      targetY = event.clientY
    }

    const loop = () => {
      x += (targetX - x) * 0.22
      y += (targetY - y) * 0.22
      dot.style.transform = `translate3d(${x}px, ${y}px, 0) translate(-50%, -50%)`
      raf = requestAnimationFrame(loop)
    }

    const onOver = (event: MouseEvent) => {
      const el = (event.target as HTMLElement | null)?.closest<HTMLElement>('[data-cursor]')
      if (el) {
        dot.dataset.active = 'true'
        label.textContent = el.dataset.cursor ?? ''
      } else {
        dot.dataset.active = 'false'
        label.textContent = ''
      }
    }

    const onLeave = () => {
      dot.dataset.active = 'false'
      label.textContent = ''
    }

    window.addEventListener('pointermove', onMove, { passive: true })
    document.addEventListener('mouseover', onOver)
    document.documentElement.addEventListener('mouseleave', onLeave)
    raf = requestAnimationFrame(loop)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('pointermove', onMove)
      document.removeEventListener('mouseover', onOver)
      document.documentElement.removeEventListener('mouseleave', onLeave)
    }
  }, [])

  return (
    <div className="v-cursor" ref={dotRef} data-active="false" aria-hidden="true">
      <span className="v-cursor__label" ref={labelRef} />
    </div>
  )
}
