import { useState } from 'react'
import { AnimatePresence, motion } from 'framer-motion'
import { packages, studio } from '../data'
import { Label, SplitHeading } from './Reveal'

const ease = [0.22, 1, 0.36, 1]

const enquiryHref = (category, tier) =>
  `mailto:${studio.email}?subject=${encodeURIComponent(`Enquiry: ${category} — ${tier}`)}`

export default function Packages() {
  const [active, setActive] = useState(packages[0].id)
  const cat = packages.find((p) => p.id === active)

  return (
    <section className="packages container" id="packages">
      <Label>Packages</Label>
      <SplitHeading text="Pick a starting point." className="h2" />

      <div className="pkg-pills" role="tablist" aria-label="Service packages">
        {packages.map((p) => (
          <button
            key={p.id}
            role="tab"
            id={`pkg-tab-${p.id}`}
            aria-selected={p.id === active}
            aria-controls="pkg-panel"
            className={p.id === active ? 'on' : ''}
            onClick={() => setActive(p.id)}
          >
            {p.id === active && <motion.i layoutId="pkg-pill" className="pkg-pill-bg" transition={{ duration: 0.5, ease }} />}
            <span>{p.label}</span>
          </button>
        ))}
      </div>

      <div id="pkg-panel" role="tabpanel" aria-labelledby={`pkg-tab-${cat.id}`}>
        <AnimatePresence mode="wait">
          <motion.div
            key={cat.id}
            initial={{ opacity: 0, y: 24 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.45, ease }}
          >
            <p className="pkg-intro">{cat.intro}</p>
            <div className="pkg-grid">
              {cat.tiers.map((t, k) => (
                <motion.article
                  key={t.name}
                  className={`pkg-card ${t.featured ? 'is-featured' : ''}`}
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.55, ease, delay: 0.08 + k * 0.08 }}
                >
                  <div className="pkg-top">
                    <h3 className="pkg-name">{t.name}</h3>
                    {t.featured && <span className="pkg-badge mono">Popular</span>}
                  </div>

                  {t.price != null ? (
                    <p className="pkg-price">
                      <span className="pkg-cur">$</span>
                      {t.price.toLocaleString()}
                      <span className="pkg-period mono">{t.period}</span>
                    </p>
                  ) : (
                    <p className="pkg-quote mono">Custom quote</p>
                  )}

                  <p className="pkg-desc">{t.desc}</p>

                  <ul className="pkg-features">
                    {t.features.map((f) => (
                      <li key={f}>{f}</li>
                    ))}
                  </ul>

                  <a
                    href={enquiryHref(cat.label, t.name)}
                    className={`btn ${t.featured ? 'btn-accent' : 'btn-ghost'} pkg-btn`}
                    data-cursor="Enquire"
                  >
                    {t.price != null ? 'Get started' : 'Get enquiry'} <span aria-hidden>→</span>
                  </a>
                </motion.article>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
