import { useState } from 'react'
import { Gallery } from '../components/Gallery'
import { Masonry } from '../components/Masonry'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { projects } from '../data/projects'
import type { Project } from '../data/types'
import { asset } from '../utils/asset'

function GithubIcon() {
  return (
    <svg viewBox="0 0 24 24" width="15" height="15" fill="currentColor" aria-hidden="true">
      <path d="M12 .5a12 12 0 0 0-3.8 23.4c.6.1.8-.3.8-.6v-2c-3.3.7-4-1.6-4-1.6-.6-1.4-1.4-1.8-1.4-1.8-1.1-.7 0-.7 0-.7 1.2.1 1.9 1.3 1.9 1.3 1.1 1.9 2.9 1.3 3.6 1 .1-.8.4-1.3.8-1.6-2.7-.3-5.5-1.3-5.5-5.9 0-1.3.5-2.4 1.2-3.2-.1-.3-.5-1.5.1-3.2 0 0 1-.3 3.3 1.2a11.5 11.5 0 0 1 6 0C17.3 4.7 18.3 5 18.3 5c.6 1.7.2 2.9.1 3.2.8.8 1.2 1.9 1.2 3.2 0 4.6-2.8 5.6-5.5 5.9.4.4.8 1.1.8 2.2v3.3c0 .3.2.7.8.6A12 12 0 0 0 12 .5Z" />
    </svg>
  )
}

function ProjectCard({ project, onOpen }: { project: Project; onOpen: () => void }) {
  return (
    <article className="card project-card">
      {project.image && (
        <div className="card-media">
          <img
            src={asset(project.image.src)}
            alt={project.image.alt}
            loading="lazy"
            decoding="async"
          />
        </div>
      )}

      <div className="card-body">
        {project.award && <span className="pill pill-award">{project.award}</span>}
        <h3 className="card-title">{project.title}</h3>
        {project.context && <p className="card-context">{project.context}</p>}
        <p className="card-summary">{project.summary}</p>

        <ul className="tags">
          {project.tech.slice(0, 5).map((t) => (
            <li key={t} className="tag">
              {t}
            </li>
          ))}
        </ul>

        <div className="card-actions">
          <button className="btn btn-ghost" onClick={onOpen}>
            View details
          </button>
          {project.github && (
            <a
              className="icon-link"
              href={project.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${project.title} on GitHub`}
            >
              <GithubIcon />
            </a>
          )}
        </div>
      </div>
    </article>
  )
}

export function Projects() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [documentViewer, setDocumentViewer] = useState(false)
  const [zoomed, setZoomed] = useState(false)
  const current = projects.find((p) => p.id === openId) ?? null

  const closeModal = () => {
    if (documentViewer) {
      setDocumentViewer(false)
      setZoomed(false)
      return
    }
    setOpenId(null)
  }

  const openProject = (id: string) => {
    setOpenId(id)
    setDocumentViewer(false)
    setZoomed(false)
  }

  return (
    <section className="section" id="projects">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">03 /</span> Work
        </Reveal>
        <h2 className="h2">
          <RevealText split="word">Projects</RevealText>
        </h2>

        <Masonry
          items={projects}
          keyOf={(p) => p.id}
          render={(project) => (
            <Reveal>
              <ProjectCard project={project} onOpen={() => openProject(project.id)} />
            </Reveal>
          )}
        />
      </div>

      <Modal
        open={current !== null}
        onClose={closeModal}
        labelledBy="project-modal-title"
      >
        {current && documentViewer && current.document ? (
          <div className="lightbox-view">
            <p className="modal-context">{current.title}</p>
            <h3 className="modal-title" id="project-modal-title">
              Q-Hack India 2026 certificate
            </h3>
            <div className={zoomed ? 'lightbox-image is-zoomed' : 'lightbox-image'}>
              <img src={asset(current.document.preview)} alt={current.document.alt} />
            </div>
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setDocumentViewer(false)}>
                Back to project
              </button>
              <button className="btn btn-primary" onClick={() => setZoomed((value) => !value)}>
                {zoomed ? 'Reset zoom' : 'Zoom certificate'}
              </button>
            </div>
          </div>
        ) : current && (
          <>
            {current.award && (
              <span className="pill pill-award">
                {current.award}
                {current.context ? `, ${current.context}` : ''}
              </span>
            )}
            <h3 className="modal-title" id="project-modal-title">
              {current.title}
            </h3>
            {current.fullTitle && <p className="modal-fulltitle">{current.fullTitle}</p>}
            {!current.award && current.context && (
              <p className="modal-context">{current.context}</p>
            )}

            {current.image && (
              <div className="modal-media">
                <img
                  src={asset(current.image.src)}
                  alt={current.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}

            <p className="modal-body">{current.detail}</p>

            {current.gallery && (
              <>
                <h4 className="modal-sub">Photos</h4>
                <Gallery photos={current.gallery} />
              </>
            )}

            <h4 className="modal-sub">Built with</h4>
            <ul className="tags">
              {current.tech.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>

            {current.document && (
              <>
                <h4 className="modal-sub">Certificate</h4>
                <button
                  className="certificate-preview"
                  onClick={() => {
                    setDocumentViewer(true)
                    setZoomed(false)
                  }}
                  aria-label={`Open ${current.document.label}`}
                >
                  <img src={asset(current.document.preview)} alt={current.document.alt} loading="lazy" decoding="async" />
                  <span>Click to inspect certificate</span>
                </button>
                <div className="modal-actions">
                  <button
                    className="btn btn-ghost"
                    onClick={() => {
                      setDocumentViewer(true)
                      setZoomed(false)
                    }}
                  >
                    {current.document.label}
                  </button>
                </div>
              </>
            )}

            {(current.github || current.demo) && (
              <div className="modal-actions">
                {current.github && (
                  <a
                    className="btn btn-primary"
                    href={current.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <GithubIcon />
                    View repository
                  </a>
                )}
                {current.demo && (
                  <a
                    className="btn btn-ghost"
                    href={current.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Live demo
                  </a>
                )}
              </div>
            )}
          </>
        )}
      </Modal>
    </section>
  )
}
