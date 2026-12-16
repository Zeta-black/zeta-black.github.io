/** Shared shapes for everything in this folder. */

export type Photo = {
  src: string
  alt: string
  caption?: string
  /** true for certificates and documents, which look better contained than cropped */
  document?: boolean
}

export type Project = {
  id: string
  title: string
  /** the official long title, when the short one is what fits on a card */
  fullTitle?: string
  /** one line, shown on the card */
  summary: string
  /** a few sentences, shown in the modal */
  detail: string
  tech: string[]
  /** shown as a green pill on the card and in the modal */
  award?: string
  /** event and date, sits under the award pill */
  context?: string
  image?: Photo
  gallery?: Photo[]
  /** only ever a repository that actually exists */
  github?: string
  demo?: string
  document?: DocumentLink
}

export type Experience = {
  id: string
  company: string
  role: string
  period: string
  /** one line on the card */
  summary: string
  /** paragraphs in the modal */
  detail: string[]
  tech: string[]
  website?: string
  github?: string
  image?: Photo
}

export type Tech = {
  name: string
  /** file in public/images/tech. Required: no tile ships without a symbol. */
  icon: string
  /**
   * The brand colour, or a fitting one for the drawn symbols. Icons sit in a
   * neutral grey at rest and take this colour when the tile is engaged, so the
   * grid stays calm until you actually reach for something.
   */
  tint: string
  /** category line above the title in the hover panel */
  context: string
  /** what I actually did with it, shown in the hover panel */
  note: string
}

export type SkillGroup = {
  title: string
  items: Tech[]
}

export type Achievement = {
  date: string
  title: string
  org: string
}

export type Certification = {
  id: string
  title: string
  issuer: string
  date: string
  note?: string
  image?: Photo
}

export type Paper = {
  title: string
  venue: string
  status: string
  note?: string
}

export type DocumentLink = {
  src: string
  /** Rendered from the supplied document so it can be inspected in-site. */
  preview: string
  alt: string
  label: string
}

export type Patent = {
  title: string
  applicationNumber: string
  filedOn: string
  applicant: string
  inventors: string
  status: string
}

export type Conference = {
  id: string
  title: string
  context: string
  summary: string
  detail: string[]
  image?: Photo
  gallery?: Photo[]
  document?: DocumentLink
}
