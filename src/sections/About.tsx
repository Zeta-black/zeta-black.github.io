import { Reveal } from '../components/Reveal'
import { profile } from '../data/profile'
import { asset } from '../utils/asset'

export function About() {
  return (
    <section className="section" id="about">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">01 /</span> About
        </Reveal>

        <div className="about-grid">
          <Reveal className="avatar-wrap">
            <div className="avatar">
              <img
                src={asset(profile.photo.src)}
                alt={profile.photo.alt}
                width={750}
                height={750}
                decoding="async"
              />
            </div>
            <span className="avatar-ring" aria-hidden="true" />
            <span className="avatar-ring avatar-ring-2" aria-hidden="true" />
          </Reveal>

          <Reveal className="about-bio" delay={1}>
            {profile.about.map((para, i) => (
              <p key={i} className={i === profile.about.length - 1 ? 'is-muted' : undefined}>
                {para}
              </p>
            ))}

            <div className="social-row">
              <a
                className="social"
                href={profile.links.github}
                target="_blank"
                rel="noopener noreferrer"
              >
                GitHub
              </a>
              <a
                className="social"
                href={profile.links.linkedin}
                target="_blank"
                rel="noopener noreferrer"
              >
                LinkedIn
              </a>
              <a className="social" href={profile.links.email}>
                Email
              </a>
              <a
                className="social is-primary"
                href={asset(profile.resume.path)}
                download={profile.resume.filename}
              >
                Download resume
              </a>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  )
}
