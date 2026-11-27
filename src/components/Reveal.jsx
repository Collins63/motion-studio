import { Fragment, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { useGSAP } from '@gsap/react'

gsap.registerPlugin(ScrollTrigger)

/** Splits text into words and slides each up from a mask when scrolled into view. */
export function SplitHeading({ as: Tag = 'h2', text, className = '', delay = 0, immediate = false, play = true }) {
  const ref = useRef()
  useGSAP(
    () => {
      if (!play) return
      const words = ref.current.querySelectorAll('.w > span')
      gsap.fromTo(
        words,
        { yPercent: 110, rotate: 4 },
        {
          yPercent: 0,
          rotate: 0,
          duration: 1.1,
          ease: 'expo.out',
          stagger: 0.06,
          delay,
          scrollTrigger: immediate ? undefined : { trigger: ref.current, start: 'top 85%' },
        }
      )
    },
    { scope: ref, dependencies: [play] }
  )
  return (
    <Tag ref={ref} className={`split ${className}`} aria-label={text}>
      {text.split(' ').map((w, i) => (
        <Fragment key={i}>
          <span className="w" aria-hidden>
            <span>{w}</span>
          </span>{' '}
        </Fragment>
      ))}
    </Tag>
  )
}

/** Generic fade-up on scroll for any children. */
export function FadeUp({ children, className = '', y = 40, stagger = 0.08, selector = ':scope > *' }) {
  const ref = useRef()
  useGSAP(
    () => {
      gsap.from(ref.current.querySelectorAll(selector), {
        y,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger,
        scrollTrigger: { trigger: ref.current, start: 'top 85%' },
      })
    },
    { scope: ref }
  )
  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  )
}

export const Label = ({ children }) => <p className="label mono">( {children} )</p>
