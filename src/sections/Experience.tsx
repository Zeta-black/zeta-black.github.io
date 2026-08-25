import { useState } from 'react'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { experience } from '../data/experience'
import { asset } from '../utils/asset'

export function Experience() {
  const [openId, setOpenId] = useState<string | null>(null)
  const current = experience.find((e) => e.id === openId) ?? null

  return (
    <section className="section" id="experience">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">04 /</span> Experience
        </Reveal>
        <h2 className="h2">
          <RevealText split="word">Where I work</RevealText>
        </h2>

        <div className="exp-list">
          {experience.map((item, i) => (
            <Reveal key={item.id} delay={i}>
              <button
                className="exp-card"
                onClick={() => setOpenId(item.id)}
                aria-label={`${item.role} at ${item.company}, view details`}
              >
                <div className="exp-head">
                  <h3 className="exp-company">{item.company}</h3>
                  <span className="exp-period">{item.period}</span>
                </div>
                <p className="exp-role">{item.role}</p>
                <p className="exp-summary">{item.summary}</p>
                <ul className="tags">
                  {item.tech.slice(0, 6).map((t) => (
                    <li key={t} className="tag">
                      {t}
                    </li>
                  ))}
                </ul>
                <span className="exp-more">View details</span>
              </button>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={current !== null} onClose={() => setOpenId(null)} labelledBy="exp-modal-title">
        {current && (
          <>
            <h3 className="modal-title" id="exp-modal-title">
              {current.company}
            </h3>
            <p className="modal-context">
              {current.role}
              <span className="modal-context-sep">·</span>
              {current.period}
            </p>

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

            {current.detail.map((para, i) => (
              <p key={i} className="modal-body">
                {para}
              </p>
            ))}

            <h4 className="modal-sub">Built with</h4>
            <ul className="tags">
              {current.tech.map((t) => (
                <li key={t} className="tag">
                  {t}
                </li>
              ))}
            </ul>

            {(current.website || current.github) && (
              <div className="modal-actions">
                {current.website && (
                  <a
                    className="btn btn-primary"
                    href={current.website}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    Visit website
                    <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                      <path
                        d="M7 17 17 7M9 7h8v8"
                        fill="none"
                        stroke="currentColor"
                        strokeWidth="2"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </a>
                )}
                {current.github && (
                  <a
                    className="btn btn-ghost"
                    href={current.github}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    View repository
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
