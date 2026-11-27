import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { studio } from '../data'
import Magnetic from './Magnetic'
import { scrollToTarget } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

const CYBORG = '/assets/images/Cyberpunk%20Android%20Executive%20Portrait.png'
const [lineOne, lineTwo] = studio.tagline.split('. ').map((s) => s.replace(/\.$/, ''))

export default function Hero({ ready }) {
  const root = useRef()

  useGSAP(
    () => {
      const st = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true }
      gsap.to('.hero-cyborg', { yPercent: 12, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-title', { yPercent: -30, opacity: 0, ease: 'none', scrollTrigger: st })
      gsap.to('.hero-intro', { y: -60, opacity: 0, ease: 'none', scrollTrigger: st })

      if (ready) {
        const tl = gsap.timeline({ delay: 0.3 })
        tl.from('.hero-title .line', { yPercent: 60, opacity: 0, duration: 1.2, ease: 'power3.out', stagger: 0.12 })
          .from('.hero-cyborg', { y: 80, opacity: 0, duration: 1.4, ease: 'power3.out' }, 0.25)
          .from('.hero-fade', { y: 24, opacity: 0, duration: 1, ease: 'power3.out', stagger: 0.08 }, 0.7)
      }
    },
    { scope: root, dependencies: [ready] }
  )

  return (
    <section className="hero" id="top" ref={root}>
      <div className="hero-hex" aria-hidden="true" />
      <div className="hero-glow" aria-hidden="true" />

      <div className="hero-head">
        <h1 className="hero-title">
          <span className="line">{lineOne},</span>
          <span className="line line-2">{lineTwo}</span>
        </h1>
        <div className="hero-intro">
          <p className="hero-blurb hero-fade">
            Software, websites &amp; AI that make your business smarter, faster and more personal.
          </p>
          <Magnetic>
            <a
              href="#work"
              className="hero-start hero-fade"
              data-cursor="View"
              onClick={(e) => (e.preventDefault(), scrollToTarget('#work'))}
            >
              Get started
              <span className="chev" aria-hidden="true"><b>›</b><b>›</b><b>›</b></span>
            </a>
          </Magnetic>
        </div>
      </div>

      <div className="hero-cyborg">
        <img src={CYBORG} alt="Cyborg executive in a black suit and orange tie" draggable="false" />
      </div>
    </section>
  )
}

export const Arrow = () => (
  <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden>
    <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1.6" />
  </svg>
)
