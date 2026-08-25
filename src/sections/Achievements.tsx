import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { achievements } from '../data/credentials'

export function Achievements() {
  return (
    <section className="section" id="achievements">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">06 /</span> Achievements
        </Reveal>
        <h2 className="h2">
          <RevealText split="word">Recognition</RevealText>
        </h2>

        <ol className="timeline">
          {achievements.map((item, i) => (
            <Reveal key={item.title} as="li" className="tl-item" delay={i}>
              <span className="tl-date">{item.date}</span>
              <h3 className="tl-title">{item.title}</h3>
              <p className="tl-org">{item.org}</p>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  )
}
