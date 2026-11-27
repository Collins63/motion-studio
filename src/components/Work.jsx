import { useEffect, useRef, useState } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'
import { projects } from '../data'
import { Label, SplitHeading } from './Reveal'
import { Arrow } from './Hero'
import { navigate, projectHref } from '../hooks/useRoute'

gsap.registerPlugin(ScrollTrigger)

export default function Work() {
  const root = useRef()
  // `hovered` follows the pointer; `pinned` is the column the user clicked/tapped.
  const [hovered, setHovered] = useState(null)
  const [pinned, setPinned] = useState(null)
  const active = hovered ?? pinned
  const lastPointer = useRef('mouse')

  // On small screens the active row grows taller, so re-measure scroll triggers once it settles.
  useEffect(() => {
    if (window.innerWidth >= 900) return
    const t = setTimeout(() => ScrollTrigger.refresh(), 650)
    return () => clearTimeout(t)
  }, [active])

  useGSAP(
    () => {
      gsap.from('.proj', {
        y: 60,
        opacity: 0,
        duration: 1.1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.proj-grid', start: 'top 80%' },
      })
    },
    { scope: root }
  )

  return (
    <section className="work" id="work" ref={root}>
      <div className="container work-head">
        <div>
          <Label>Featured work</Label>
          <SplitHeading text="Good things in motion." className="h2" />
        </div>
        <a href="#work" className="link-underline mono" onClick={(e) => e.preventDefault()}>
          See all work <Arrow />
        </a>
      </div>

      <div className="container">
        <div className="proj-grid" onPointerLeave={() => setHovered(null)}>
          {projects.map((p, i) => (
            <a
              key={p.slug}
              href={projectHref(p.slug)}
              className={`proj ${active === i ? 'is-active' : ''}`}
              aria-label={`${p.title}, ${p.tags[0]}, ${p.year} — view project`}
              data-cursor="Open"
              onPointerDown={(e) => (lastPointer.current = e.pointerType)}
              onPointerEnter={(e) => e.pointerType === 'mouse' && setHovered(i)}
              onClick={(e) => {
                e.preventDefault()
                // Touch: first tap expands the column, second tap opens the project.
                if (lastPointer.current === 'touch' && active !== i) {
                  setPinned(i)
                  return
                }
                navigate(projectHref(p.slug))
              }}
              onFocus={() => setHovered(i)}
              onBlur={() => setHovered(null)}
            >
              <div className="proj-media" aria-hidden="true">
                {p.image ? (
                  <img src={p.image} alt="" loading="lazy" draggable="false" />
                ) : (
                  <div className="proj-fallback" style={{ '--h1': p.hue[0], '--h2': p.hue[1] }} />
                )}
              </div>

              <span className="proj-num" aria-hidden="true">{i + 1}</span>

              <div className="proj-info">
                <div>
                  <h3>{p.title}</h3>
                  <span>{p.tags.join(' · ')} — {p.year}</span>
                </div>
                <span className="proj-arrow" aria-hidden="true">
                  <svg width="26" height="26" viewBox="0 0 14 14" fill="none">
                    <path d="M1 13L13 1M13 1H3M13 1V11" stroke="currentColor" strokeWidth="1" />
                  </svg>
                </span>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  )
}
