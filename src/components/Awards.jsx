import { awards } from '../data'
import { FadeUp, Label, SplitHeading } from './Reveal'

export default function Awards() {
  return (
    <section className="awards container">
      <Label>Awards & recognitions</Label>
      <SplitHeading text="We don't chase awards.*" className="h2" />
      <p className="footnote serif">*They find us.</p>

      <FadeUp className="award-list" stagger={0.06}>
        {awards.map((a) => (
          <div className="award-row" key={a.project + a.award} data-cursor="★">
            <span className="mono">{a.year}</span>
            <span className="award-project">{a.project}</span>
            <span>{a.award}</span>
            <span className="mono muted">{a.org}</span>
          </div>
        ))}
      </FadeUp>
    </section>
  )
}
