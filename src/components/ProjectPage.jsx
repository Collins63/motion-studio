import { useEffect } from 'react'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { motion } from 'framer-motion'
import { projects, studio } from '../data'
import { navigate, projectHref } from '../hooks/useRoute'
import { FadeUp, Label, SplitHeading } from './Reveal'
import Magnetic from './Magnetic'
import { Arrow } from './Hero'

const ease = [0.22, 1, 0.36, 1]

const enquiryHref = (project, tier) =>
  `mailto:${studio.email}?subject=${encodeURIComponent(`Enquiry: ${project}${tier ? ` — ${tier}` : ''}`)}`

const formatPrice = (n) => (n === 0 ? 'Free' : `$${n.toLocaleString()}`)

export default function ProjectPage({ slug }) {
  const index = projects.findIndex((p) => p.slug === slug)
  const p = projects[index]

  useEffect(() => {
    document.title = p ? `${p.title} — ${studio.name}` : `Not found — ${studio.name}`
    return () => {
      document.title = studio.name
    }
  }, [p])

  const back = (e) => {
    e.preventDefault()
    navigate('', '#work')
  }

  if (!p) {
    return (
      <section className="project container project-missing">
        <Label>404</Label>
        <h1 className="h2">Project not found.</h1>
        <a href="#work" className="link-underline mono" onClick={back}>← Back to all work</a>
      </section>
    )
  }

  const next = projects[(index + 1) % projects.length]
  const go = (e, href) => {
    e.preventDefault()
    navigate(href)
  }

  return (
    <article className="project" key={p.slug}>
      {/* Hero */}
      <header className="container project-hero">
        <a href="#work" className="link-underline mono project-back" onClick={back}>← All work</a>
        <Label>{p.tags.join(' · ')} — {p.year}</Label>
        <SplitHeading as="h1" text={p.title} className="project-title" immediate />
        <motion.p
          className="project-tagline"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.3 }}
        >
          {p.tagline}
        </motion.p>
        <motion.div
          className="project-links"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease, delay: 0.45 }}
        >
          {p.links.map((l) =>
            l.href ? (
              <a key={l.label} href={l.href} target="_blank" rel="noreferrer" className="btn btn-ghost">
                {l.label} <Arrow />
              </a>
            ) : (
              <span key={l.label} className="btn btn-ghost is-disabled" aria-disabled="true" title="Link coming soon">
                {l.label} <span className="mono">Soon</span>
              </span>
            )
          )}
          <Magnetic>
            <a href={enquiryHref(p.title)} className="btn btn-accent" data-cursor="Say hi">
              Enquire about {p.title}
            </a>
          </Magnetic>
        </motion.div>
      </header>

      <motion.div
        className="container project-cover"
        initial={{ opacity: 0, y: 60, clipPath: 'inset(12% 6% 0 6% round 24px)' }}
        animate={{ opacity: 1, y: 0, clipPath: 'inset(0% 0% 0 0% round 24px)' }}
        transition={{ duration: 1.2, ease, delay: 0.2 }}
      >
        {p.image ? (
          <img src={p.image} alt={`${p.title} preview`} onLoad={() => ScrollTrigger.refresh()} />
        ) : (
          <div className="proj-fallback" style={{ '--h1': p.hue[0], '--h2': p.hue[1] }} />
        )}
      </motion.div>

      {/* Overview */}
      <section className="container project-section project-overview">
        <div>
          <Label>Overview</Label>
          <p className="project-lead">{p.overview}</p>
        </div>
        <FadeUp className="project-meta">
          <div>
            <p className="mono muted">Client</p>
            <p>{p.meta.client}</p>
          </div>
          <div>
            <p className="mono muted">Our role</p>
            <p>{p.meta.role}</p>
          </div>
          <div>
            <p className="mono muted">Year</p>
            <p>{p.year}</p>
          </div>
          <div>
            <p className="mono muted">Built with</p>
            <ul className="tags">
              {p.meta.stack.map((t) => (
                <li key={t}>{t}</li>
              ))}
            </ul>
          </div>
        </FadeUp>
      </section>

      {/* Features */}
      <section className="container project-section">
        <Label>Features</Label>
        <SplitHeading text="What it does." className="h2" />
        <FadeUp className="feature-grid">
          {p.features.map((f, i) => (
            <div key={f.title} className="feature">
              <span className="mono accent">{String(i + 1).padStart(2, '0')}</span>
              <h3>{f.title}</h3>
              <p>{f.desc}</p>
            </div>
          ))}
        </FadeUp>
      </section>

      {/* Pricing */}
      <section className="container project-section">
        <Label>Pricing</Label>
        <SplitHeading text="Simple, clear pricing." className="h2" />
        <FadeUp className={`pkg-grid project-pricing cols-${p.pricing.length}`}>
          {p.pricing.map((t) => (
            <div key={t.name} className={`pkg-card ${t.featured ? 'is-featured' : ''}`}>
              <div className="pkg-top">
                <h3 className="pkg-name">{t.name}</h3>
                {t.featured && <span className="pkg-badge mono">Popular</span>}
              </div>
              {t.price != null ? (
                <p className="pkg-price">
                  {formatPrice(t.price)}
                  {t.period && <span className="pkg-period mono">{t.period}</span>}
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
                href={enquiryHref(p.title, t.name)}
                className={`btn ${t.featured ? 'btn-accent' : 'btn-ghost'} pkg-btn`}
                data-cursor="Enquire"
              >
                {t.price != null ? 'Get started' : 'Get enquiry'} <span aria-hidden>→</span>
              </a>
            </div>
          ))}
        </FadeUp>
        <p className="mono muted project-note">Prices in USD. Need something different? <a className="link-underline" href={enquiryHref(p.title, 'Custom')}>Ask for a custom quote</a></p>
      </section>

      {/* Next project */}
      <a href={projectHref(next.slug)} className="project-next" onClick={(e) => go(e, projectHref(next.slug))} data-cursor="Next">
        <div className="container">
          <p className="mono muted">Next project</p>
          <p className="project-next-title">
            {next.title} <Arrow />
          </p>
        </div>
      </a>
    </article>
  )
}
