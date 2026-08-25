import { profile } from '../data/profile'

export function Footer() {
  return (
    <footer className="footer">
      <div className="container footer-inner">
        <p className="footer-copy">
          {profile.name}
          <span className="footer-sep">·</span>
          Bengaluru
        </p>
        <nav className="footer-links" aria-label="Footer">
          <a href={profile.links.github} target="_blank" rel="noopener noreferrer">
            GitHub
          </a>
          <a href={profile.links.linkedin} target="_blank" rel="noopener noreferrer">
            LinkedIn
          </a>
          <a href={profile.links.email}>{profile.links.emailLabel}</a>
          <a href="#top">Back to top</a>
        </nav>
      </div>
    </footer>
  )
}
