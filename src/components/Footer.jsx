import { useEffect, useState } from 'react'
import { studio } from '../data'
import { goToSection } from '../hooks/useRoute'

function useClock() {
  const fmt = () =>
    new Date().toLocaleTimeString('en-GB', { timeZone: 'Africa/Harare', hour: '2-digit', minute: '2-digit', second: '2-digit' })
  const [t, setT] = useState(fmt)
  useEffect(() => {
    const id = setInterval(() => setT(fmt()), 1000)
    return () => clearInterval(id)
  }, [])
  return t
}

export default function Footer() {
  const time = useClock()
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div>
          <p className="mono muted">Location</p>
          <p>{studio.location}</p>
          <p className="mono muted">Local time — {time}</p>
        </div>
        <div>
          <p className="mono muted">Contact</p>
          <a className="link-underline" href={`mailto:${studio.email}`}>{studio.email}</a>
        </div>
        <div>
          <p className="mono muted">Index</p>
          {['Work', 'Services', 'About'].map((l) => (
            <a key={l} href={`#${l.toLowerCase()}`} onClick={(e) => (e.preventDefault(), goToSection(`#${l.toLowerCase()}`))}>
              {l}
            </a>
          ))}
        </div>
        <div>
          <p className="mono muted">Social</p>
          {['Instagram', 'LinkedIn', 'Behance', 'Dribbble'].map((s) => (
            <a key={s} href="#" onClick={(e) => e.preventDefault()}>{s}</a>
          ))}
        </div>
      </div>
      <div className="footer-word" aria-hidden>{studio.name}</div>
      <div className="container footer-bottom mono muted">
        <span>© {new Date().getFullYear()} {studio.name} Studio</span>
        <span>Terms &amp; Policies</span>
        <button className="mono" onClick={() => goToSection('#top')}>Back to top ↑</button>
      </div>
    </footer>
  )
}
