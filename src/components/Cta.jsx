import { lazy, Suspense, useEffect, useRef, useState } from 'react'
import { Label, SplitHeading } from './Reveal'
import Magnetic from './Magnetic'
import { studio } from '../data'

const CtaScene = lazy(() => import('../three/CtaScene'))

export default function Cta() {
  const ref = useRef()
  const [visible, setVisible] = useState(false)

  // Only mount the (heavier) transmission scene once the section is near the viewport.
  useEffect(() => {
    const io = new IntersectionObserver(([e]) => e.isIntersecting && setVisible(true), { rootMargin: '400px' })
    io.observe(ref.current)
    return () => io.disconnect()
  }, [])

  return (
    <section className="cta" id="contact" ref={ref}>
      {visible && (
        <Suspense fallback={null}>
          <CtaScene />
        </Suspense>
      )}
      <div className="cta-copy container">
        <Label>Seriously</Label>
        <SplitHeading text="LET'S MAKE IT MOVE." className="cta-title" />
        <div className="hero-ctas">
          <Magnetic>
            <a href={`mailto:${studio.email}`} className="btn btn-accent btn-xl" data-cursor="Say hi">
              Reach out
            </a>
          </Magnetic>
          <a href={`mailto:${studio.email}`} className="link-underline mono">{studio.email}</a>
        </div>
      </div>
    </section>
  )
}
