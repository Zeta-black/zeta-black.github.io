import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { papers } from '../data/credentials'

export function Research() {
  return (
    <section className="section" id="research">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">05 /</span> Research
        </Reveal>
        <h2 className="h2">
          <RevealText split="word">Papers</RevealText>
        </h2>
        <Reveal as="p" className="lead">
          Out of the aquaculture work at the ECE department. Submitted, not published.
        </Reveal>

        <div className="paper-list">
          {papers.map((paper, i) => (
            <Reveal key={paper.title} className="paper" delay={i}>
              <span className="pill pill-review">{paper.status}</span>
              <h3 className="paper-title">{paper.title}</h3>
              <p className="paper-venue">Submitted to {paper.venue}</p>
              {paper.note && <p className="paper-note">{paper.note}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}
