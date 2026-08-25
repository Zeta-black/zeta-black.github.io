import type { Photo } from '../data/types'
import { asset } from '../utils/asset'

/** Horizontal strip of photos used inside modals. Scrolls and snaps on narrow screens. */
export function Gallery({ photos }: { photos: Photo[] }) {
  return (
    <div className="gallery">
      {photos.map((photo) => (
        <figure key={photo.src} className={photo.document ? 'shot is-document' : 'shot'}>
          <img src={asset(photo.src)} alt={photo.alt} loading="lazy" decoding="async" />
          {photo.caption && <figcaption>{photo.caption}</figcaption>}
        </figure>
      ))}
    </div>
  )
}
