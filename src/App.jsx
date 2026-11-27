import { useLayoutEffect, useRef, useState } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { getLenis, useSmoothScroll } from './hooks/useSmoothScroll'
import { takePendingTarget, useRoute } from './hooks/useRoute'
import Preloader from './components/Preloader'
import Cursor from './components/Cursor'
import Nav from './components/Nav'
import Hero from './components/Hero'
import Clients from './components/Clients'
import Work from './components/Work'
import Services from './components/Services'
import Packages from './components/Packages'
import About from './components/About'
import Testimonials from './components/Testimonials'
import Awards from './components/Awards'
import Cta from './components/Cta'
import Footer from './components/Footer'
import ProjectPage from './components/ProjectPage'

/** Jump (no smooth scroll) to a y position or element selector. */
function jumpTo(target) {
  const lenis = getLenis()
  if (lenis) lenis.scrollTo(target, { immediate: true, force: true })
  else if (typeof target === 'number') window.scrollTo(0, target)
  else document.querySelector(target)?.scrollIntoView()
}

export default function App() {
  const [ready, setReady] = useState(false)
  useSmoothScroll(ready)
  const route = useRoute()
  const routeKey = route.name === 'project' ? route.slug : 'home'

  // On every route change after the first render: start at the top, or at the requested section.
  const firstRender = useRef(true)
  useLayoutEffect(() => {
    if (firstRender.current) {
      firstRender.current = false
      return
    }
    const target = takePendingTarget()
    jumpTo(0)
    // Let the new page lay out and register its ScrollTriggers before measuring.
    const id = requestAnimationFrame(() => {
      ScrollTrigger.refresh()
      if (target) jumpTo(target)
    })
    return () => cancelAnimationFrame(id)
  }, [routeKey])

  return (
    <>
      {!ready && <Preloader onDone={() => setReady(true)} />}
      <Cursor />
      <div className="grain" aria-hidden />
      <Nav />
      {route.name === 'project' ? (
        <main key={route.slug}>
          <ProjectPage slug={route.slug} />
          <Cta />
        </main>
      ) : (
        <main>
          <Hero ready={ready} />
          <Clients />
          <Work />
          <Services />
          <Packages />
          <About />
          <Testimonials />
          <Cta />
        </main>
      )}
      <Footer />
    </>
  )
}
