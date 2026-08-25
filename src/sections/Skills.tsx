import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { TechGrid } from '../components/TechGrid'
import { skills } from '../data/skills'

export function Skills() {
  return (
    <section className="section" id="skills">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">02 /</span> Skills
        </Reveal>
        <h2 className="h2">
          <RevealText split="word">Tools and technologies</RevealText>
        </h2>
        <Reveal as="p" className="lead">
          Hover or tap anything here and it will tell you where I have actually used it.
        </Reveal>

        {skills.map((group, i) => (
          <Reveal key={group.title} className="skill-group" delay={i}>
            <h3 className="skill-group-title">{group.title}</h3>
            <TechGrid items={group.items} />
          </Reveal>
        ))}
      </div>
    </section>
  )
}
