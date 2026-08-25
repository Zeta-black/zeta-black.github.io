import { useState } from 'react'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { certifications } from '../data/credentials'
import { asset } from '../utils/asset'

export function Certificates() {
  const [openId, setOpenId] = useState<string | null>(null)
  const current = certifications.find((c) => c.id === openId) ?? null

  return (
    <section className="section" id="certificates">
      <div className="container">
        <Reveal as="p" className="eyebrow">
          <span className="eyebrow-n">07 /</span> Certifications
        </Reveal>
        <h2 className="h2">
          <RevealText split="word">Credentials</RevealText>
        </h2>

        <div className="cards cards-narrow">
          {certifications.map((cert, i) => (
            <Reveal key={cert.id} delay={i}>
              <article className="card cert-card">
                <div className="card-body">
                  <h3 className="card-title">{cert.title}</h3>
                  <p className="card-context">{cert.issuer}</p>
                  <p className="card-summary">
                    {cert.date}
                    {cert.note ? `. ${cert.note}` : ''}
                  </p>
                  <div className="card-actions">
                    <button className="btn btn-ghost" onClick={() => setOpenId(cert.id)}>
                      View certificate
                    </button>
                  </div>
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </div>

      <Modal open={current !== null} onClose={() => setOpenId(null)} labelledBy="cert-modal-title">
        {current && (
          <>
            <h3 className="modal-title" id="cert-modal-title">
              {current.title}
            </h3>
            <p className="modal-context">
              {current.issuer}
              <span className="modal-context-sep">·</span>
              {current.date}
            </p>
            {current.image && (
              <div className="modal-media is-document">
                <img
                  src={asset(current.image.src)}
                  alt={current.image.alt}
                  loading="lazy"
                  decoding="async"
                />
              </div>
            )}
            {current.note && <p className="modal-body">{current.note}</p>}
          </>
        )}
      </Modal>
    </section>
  )
}
