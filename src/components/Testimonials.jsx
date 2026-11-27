import { testimonials } from '../data'
import { Label, SplitHeading } from './Reveal'
import { Marquee } from './Clients'

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <Label>Testimonials</Label>
        <SplitHeading text="Don't take our word for it*" className="h2" />
        <p className="footnote serif">*Take theirs.</p>
      </div>
      <Marquee speed={60}>
        {testimonials.map((t) => (
          <figure className="quote" key={t.name}>
            <blockquote>“{t.quote}”</blockquote>
            <figcaption>
              <span className="avatar">{t.name[0]}</span>
              <span>
                <strong>{t.name}</strong>
                <br />
                <span className="mono muted">{t.role}</span>
              </span>
            </figcaption>
          </figure>
        ))}
      </Marquee>
    </section>
  )
}
