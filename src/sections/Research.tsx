import { useState } from 'react'
import { ConferenceCarousel } from '../components/ConferenceCarousel'
import { Modal } from '../components/Modal'
import { Reveal } from '../components/Reveal'
import { RevealText } from '../components/RevealText'
import { conferences, papers, patents } from '../data/credentials'
import type { Conference } from '../data/types'
import { asset } from '../utils/asset'

function ConferenceCard({
  conference,
  onOpen,
  paused,
  onPhotoOpen,
}: {
  conference: Conference
  onOpen: () => void
  paused: boolean
  onPhotoOpen: (index: number) => void
}) {
  return (
    <article className="card conference-card">
      {conference.gallery ? (
        <ConferenceCarousel photos={conference.gallery} paused={paused} onPhotoOpen={onPhotoOpen} />
      ) : conference.image ? (
        <div className="card-media">
          <img src={asset(conference.image.src)} alt={conference.image.alt} loading="lazy" decoding="async" />
        </div>
      ) : null}
      <div className="card-body">
        <h3 className="card-title">{conference.title}</h3>
        <p className="card-context">{conference.context}</p>
        <p className="card-summary">{conference.summary}</p>
        <div className="card-actions">
          <button className="btn btn-ghost" onClick={onOpen}>
            View details
          </button>
        </div>
      </div>
    </article>
  )
}

export function Research() {
  const [openId, setOpenId] = useState<string | null>(null)
  const [photoIndex, setPhotoIndex] = useState<number | null>(null)
  const [zoomed, setZoomed] = useState(false)
  const current = conferences.find((conference) => conference.id === openId) ?? null
  const isViewerOpen = current !== null && photoIndex !== null && current.gallery !== undefined
  const activePhoto = isViewerOpen ? current.gallery![photoIndex] : null

  const closeModal = () => {
    if (isViewerOpen) {
      setPhotoIndex(null)
      setZoomed(false)
      return
    }
    setOpenId(null)
  }

  const openConference = (id: string, galleryIndex: number | null = null) => {
    setOpenId(id)
    setPhotoIndex(galleryIndex)
    setZoomed(false)
  }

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

        <div className="research-subsection">
          <Reveal as="h3" className="research-subtitle">
            Patents
          </Reveal>
          <div className="paper-list">
            {patents.map((patent, i) => (
              <Reveal key={patent.applicationNumber} className="paper" delay={i}>
                <span className="pill pill-review">{patent.status}</span>
                <h4 className="paper-title">{patent.title}</h4>
                <p className="paper-venue">Application no. {patent.applicationNumber} · Filed {patent.filedOn}</p>
                <p className="paper-note">Applicant: {patent.applicant}</p>
                <p className="paper-note">Inventors: {patent.inventors}</p>
              </Reveal>
            ))}
          </div>
        </div>

        <div className="research-subsection">
          <Reveal as="h3" className="research-subtitle">
            Conference presentations
          </Reveal>
          <div className="cards conference-cards">
            {conferences.map((conference, i) => (
              <Reveal key={conference.id} delay={i}>
                <ConferenceCard
                  conference={conference}
                  onOpen={() => openConference(conference.id)}
                  paused={openId === conference.id}
                  onPhotoOpen={(index) => openConference(conference.id, index)}
                />
              </Reveal>
            ))}
          </div>
        </div>
      </div>

      <Modal open={current !== null} onClose={closeModal} labelledBy="conference-modal-title">
        {current && isViewerOpen && activePhoto ? (
          <div className="lightbox-view">
            <p className="modal-context">{current.title}</p>
            <h3 className="modal-title" id="conference-modal-title">
              Gallery item {photoIndex + 1} of {current.gallery!.length}
            </h3>
            <div className={zoomed ? 'lightbox-image is-zoomed' : 'lightbox-image'}>
              <img src={asset(activePhoto.src)} alt={activePhoto.alt} />
            </div>
            {activePhoto.caption && <p className="paper-note">{activePhoto.caption}</p>}
            <div className="modal-actions">
              <button className="btn btn-ghost" onClick={() => setPhotoIndex(null)}>
                Close viewer
              </button>
              <button className="btn btn-ghost" onClick={() => setZoomed((value) => !value)}>
                {zoomed ? 'Reset zoom' : 'Zoom image'}
              </button>
              <button
                className="btn btn-ghost"
                onClick={() => {
                  setPhotoIndex((index) => ((index ?? 0) - 1 + current.gallery!.length) % current.gallery!.length)
                  setZoomed(false)
                }}
              >
                Previous
              </button>
              <button
                className="btn btn-primary"
                onClick={() => {
                  setPhotoIndex((index) => ((index ?? 0) + 1) % current.gallery!.length)
                  setZoomed(false)
                }}
              >
                Next
              </button>
            </div>
          </div>
        ) : current ? (
          <>
            <h3 className="modal-title" id="conference-modal-title">
              {current.title}
            </h3>
            <p className="modal-context">{current.context}</p>
            {current.detail.map((paragraph) => (
              <p key={paragraph} className="modal-body">
                {paragraph}
              </p>
            ))}
            {current.gallery && (
              <>
                <h4 className="modal-sub">Conference gallery</h4>
                <ConferenceCarousel
                  photos={current.gallery}
                  paused={isViewerOpen}
                  onPhotoOpen={(index) => {
                    setPhotoIndex(index)
                    setZoomed(false)
                  }}
                />
              </>
            )}
            {current.document && (
              <div className="modal-actions">
                <button
                  className="btn btn-ghost"
                  onClick={() => {
                    const docIndex = current.gallery?.findIndex((photo) => photo.document) ?? -1
                    setPhotoIndex(docIndex >= 0 ? docIndex : 0)
                    setZoomed(false)
                  }}
                >
                  {current.document.label}
                </button>
              </div>
            )}
          </>
        ) : null}
      </Modal>
    </section>
  )
}
