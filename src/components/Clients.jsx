import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { clients } from '../data'
import { Label } from './Reveal'

gsap.registerPlugin(ScrollTrigger)

/** Infinite marquee whose speed + direction react to scroll velocity. */
export function Marquee({ children, speed = 40, className = '' }) {
  const root = useRef()
  useGSAP(
    () => {
      const track = root.current.querySelector('.marquee-track')
      const tween = gsap.to(track, { xPercent: -50, ease: 'none', duration: speed, repeat: -1 })
      let dir = 1
      const st = ScrollTrigger.create({
        onUpdate: (self) => {
          const v = self.getVelocity()
          if (self.direction !== dir) dir = self.direction
          gsap.to(tween, { timeScale: dir * (1 + Math.min(Math.abs(v) / 400, 4)), duration: 0.2, overwrite: true })
          gsap.to(tween, { timeScale: dir, duration: 1, delay: 0.25 })
        },
      })
      return () => st.kill()
    },
    { scope: root }
  )
  return (
    <div className={`marquee ${className}`} ref={root}>
      <div className="marquee-track">
        <div className="marquee-group">{children}</div>
        <div className="marquee-group" aria-hidden>
          {children}
        </div>
      </div>
    </div>
  )
}

export default function Clients() {
  return (
    <section className="clients">
      <div className="container">
        <Label>Moving forward together</Label>
      </div>
      <Marquee speed={35}>
        {clients.map((c) => (
          <span className="client" key={c}>
            <Glyph seed={c.length} /> {c}
          </span>
        ))}
      </Marquee>
    </section>
  )
}

function Glyph({ seed }) {
  const shapes = [
    <circle cx="12" cy="12" r="9" />,
    <rect x="3" y="3" width="18" height="18" rx="4" />,
    <path d="M12 2L22 20H2Z" />,
    <path d="M2 12h20M12 2v20" strokeWidth="4" />,
  ]
  return (
    <svg width="26" height="26" viewBox="0 0 24 24" fill="currentColor" stroke="currentColor" aria-hidden>
      {shapes[seed % shapes.length]}
    </svg>
  )
}
