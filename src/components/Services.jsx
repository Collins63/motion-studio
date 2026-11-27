import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { services } from '../data'
import { Label, SplitHeading } from './Reveal'

const ease = [0.22, 1, 0.36, 1]

export default function Services() {
  const [i, setI] = useState(0)
  const [dir, setDir] = useState(1)
  const go = (n) => {
    setDir(n > i || (i === services.length - 1 && n === 0) ? 1 : -1)
    setI((n + services.length) % services.length)
  }
  const s = services[i]

  return (
    <section className="services container" id="services">
      <Label>Services & expertise</Label>
      <SplitHeading text="Software for what’s next." className="h2" />

      <div className="svc">
        <div className="svc-tabs" role="tablist">
          {services.map((x, n) => (
            <button key={x.title} role="tab" aria-selected={n === i} className={n === i ? 'on' : ''} onClick={() => go(n)}>
              <span className="mono">0{n + 1}</span> {x.title}
              {n === i && <motion.i layoutId="svc-bar" className="svc-bar" transition={{ duration: 0.5, ease }} />}
            </button>
          ))}
        </div>

        <div className="svc-panel">
          <AnimatePresence mode="wait" custom={dir}>
            <motion.div
              key={s.title}
              custom={dir}
              initial={{ opacity: 0, x: 60 * dir, filter: 'blur(6px)' }}
              animate={{ opacity: 1, x: 0, filter: 'blur(0px)' }}
              exit={{ opacity: 0, x: -60 * dir, filter: 'blur(6px)' }}
              transition={{ duration: 0.55, ease }}
            >
              <h3 className="svc-title">{s.title}</h3>
              <p className="svc-blurb">{s.blurb}</p>
              <ul className="tags tags-lg">
                {s.tags.map((t, k) => (
                  <motion.li key={t} initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.15 + k * 0.04 }}>
                    {t}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          </AnimatePresence>

          <div className="svc-nav">
            <button aria-label="Previous service" onClick={() => go(i - 1)}>←</button>
            <span className="mono">
              {String(i + 1).padStart(2, '0')} / {String(services.length).padStart(2, '0')}
            </span>
            <button aria-label="Next service" onClick={() => go(i + 1)}>→</button>
            <a href="#contact" className="link-underline mono">Learn more</a>
          </div>
        </div>
      </div>
    </section>
  )
}
