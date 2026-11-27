import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'

/** Blend-mode cursor that grows over [data-cursor] / links / buttons and can show a label. */
export default function Cursor() {
  const dot = useRef()
  const [label, setLabel] = useState('')
  const [active, setActive] = useState(false)
  // Decided before first render so the element exists when the effect attaches GSAP to it.
  const [enabled] = useState(() => window.matchMedia('(pointer: fine)').matches)

  useEffect(() => {
    if (!enabled || !dot.current) return
    gsap.set(dot.current, { x: window.innerWidth / 2, y: window.innerHeight / 2 })
    document.documentElement.classList.add('has-cursor')
    const xTo = gsap.quickTo(dot.current, 'x', { duration: 0.35, ease: 'power3' })
    const yTo = gsap.quickTo(dot.current, 'y', { duration: 0.35, ease: 'power3' })
    // Walk up from the element under the pointer to the first opaque background, return its luminance (0-1).
    const luminanceAt = (x, y) => {
      let el = document.elementFromPoint(x, y)
      while (el) {
        const m = getComputedStyle(el).backgroundColor.match(/[\d.]+/g)
        if (m && (m.length < 4 || parseFloat(m[3]) > 0.5)) {
          const [r, g, b] = m.slice(0, 3).map((v) => {
            const c = v / 255
            return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4
          })
          return 0.2126 * r + 0.7152 * g + 0.0722 * b
        }
        el = el.parentElement
      }
      return 0
    }
    let raf = 0
    let last = { x: 0, y: 0 }
    const sample = () => {
      raf = 0
      dot.current?.setAttribute('data-tone', luminanceAt(last.x, last.y) > 0.35 ? 'dark' : 'light')
    }
    const move = (e) => {
      xTo(e.clientX)
      yTo(e.clientY)
      last = { x: e.clientX, y: e.clientY }
      if (!raf) raf = requestAnimationFrame(sample)
    }
    const over = (e) => {
      const el = e.target.closest('a, button, [data-cursor]')
      setActive(!!el)
      setLabel(el?.dataset.cursor || '')
    }
    window.addEventListener('pointermove', move)
    window.addEventListener('pointerover', over)
    return () => {
      window.removeEventListener('pointermove', move)
      window.removeEventListener('pointerover', over)
      cancelAnimationFrame(raf)
      document.documentElement.classList.remove('has-cursor')
    }
  }, [enabled])

  if (!enabled) return null
  return (
    <div ref={dot} data-tone="light" className={`cursor ${active ? 'is-active' : ''} ${label ? 'has-label' : ''}`} aria-hidden>
      <span>{label}</span>
    </div>
  )
}
