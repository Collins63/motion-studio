import { useRef } from 'react'
import gsap from 'gsap'
import { useGSAP } from '@gsap/react'
import { studio } from '../data'

export default function Preloader({ onDone }) {
  const root = useRef()
  const num = useRef()

  useGSAP(
    () => {
      const counter = { v: 0 }
      gsap
        .timeline({ onComplete: onDone })
        .to(counter, {
          v: 100,
          duration: 1.8,
          ease: 'power2.inOut',
          onUpdate: () => (num.current.textContent = String(Math.round(counter.v)).padStart(3, '0')),
        })
        .to('.pre-word span', { yPercent: -110, stagger: 0.03, duration: 0.5, ease: 'power3.in' }, '-=0.2')
        .to(root.current, { clipPath: 'inset(0 0 100% 0)', duration: 0.9, ease: 'expo.inOut' }, '-=0.1')
    },
    { scope: root }
  )

  return (
    <div className="preloader" ref={root}>
      <div className="pre-word" aria-hidden>
        {studio.name.split('').map((c, i) => (
          <span key={i}>{c}</span>
        ))}
      </div>
      <div className="pre-count mono" ref={num}>000</div>
    </div>
  )
}
