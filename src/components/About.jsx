import { useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { stats, studio, toolbox } from '../data'
import { FadeUp, Label } from './Reveal'
import { Marquee } from './Clients'
import { Arrow } from './Hero'
import { scrollToTarget } from '../hooks/useSmoothScroll'

gsap.registerPlugin(ScrollTrigger)

const portrait = '/assets/images/RoboticHand.png'

export default function About() {
  const root = useRef()

  useGSAP(
    () => {
      gsap.utils.toArray('.stat-num').forEach((el) => {
        const end = Number(el.dataset.value)
        const o = { v: 0 }
        gsap.to(o, {
          v: end,
          duration: 2,
          ease: 'power2.out',
          scrollTrigger: { trigger: el, start: 'top 90%' },
          onUpdate: () => (el.textContent = Math.round(o.v)),
        })
      })
      // Statement: words light up as you scroll through it
      gsap.fromTo(
        '.statement .sw',
        { opacity: 0.15 },
        { opacity: 1, stagger: 0.1, ease: 'none', scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true } }
      )
      // Portrait drifts up slightly against the giant wordmark
      gsap.fromTo(
        '.about-portrait',
        { yPercent: 6 },
        { yPercent: -4, ease: 'none', scrollTrigger: { trigger: '.about-stage', start: 'top bottom', end: 'bottom top', scrub: true } }
      )
    },
    { scope: root }
  )

  const statement =
    'We are a small, senior team of designers and engineers who believe brands should behave, not just look good. Motion is our native language.'

  return (
    <section className="about" id="about" ref={root}>
      <div className="about-glow" aria-hidden />
      <div className="container about-stage">
        <div className="about-word" aria-hidden>
          {studio.name.toUpperCase()}
        </div>
        <img className="about-portrait" src={portrait} alt="Portrait in neon light" loading="lazy" />

        <div className="about-copy">
          <Label>About us</Label>
          <p className="statement">
            {statement.split(' ').map((w, i) => (
              <span className="sw" key={i}>
                {w}{' '}
              </span>
            ))}
          </p>
          <div className="hero-ctas about-ctas">
            <a href="#contact" className="btn btn-light" onClick={(e) => (e.preventDefault(), scrollToTarget('#contact'))}>
              Start a Project <Arrow />
            </a>
            <a href="#work" className="btn btn-ghost" onClick={(e) => (e.preventDefault(), scrollToTarget('#work'))}>
              View Our Work
            </a>
          </div>
        </div>

        <aside className="about-side">
          <div className="about-card">
            <div className="about-thumb">
              <span>Xeres Technologies</span>
            </div>
            <div>
              <h3>Recognition</h3>
              <p className="muted">We build visual systems that make brands clear and memorable.</p>
            </div>
          </div>

          <FadeUp className="stats">
            {stats.map((s) => (
              <div className="stat" key={s.label}>
                <div className="stat-value">
                  <span className="stat-num" data-value={s.value}>0</span>
                  <span className="accent">{s.suffix}</span>
                </div>
                <p className="mono muted">{s.label}</p>
              </div>
            ))}
          </FadeUp>
        </aside>
      </div>

      <div className="toolbox">
        <div className="container">
          <p className="mono muted">Everyday toolbox</p>
        </div>
        <Marquee speed={28} className="marquee-sm">
          {toolbox.map((t) => (
            <span className="tool" key={t}>
              {t} <em>✦</em>
            </span>
          ))}
        </Marquee>
      </div>
    </section>
  )
}
