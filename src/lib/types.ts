export type Template = 'landing' | 'linktree'

// ── Landing Template ────────────────────────────────────────────

export interface LandingMeta {
  title: string
  description: string
}

export interface LandingNavbar {
  brand: string
}

export interface LandingHero {
  headline: string
  subheadline: string
  ctaText: string
  whatsapp: string
}

export interface LandingDifferential {
  icon: string
  title: string
  value: string
  unit: string
}

export interface LandingAbout {
  title: string
  text: string
}

export interface LandingService {
  title: string
  description: string
}

export interface LandingTestimonial {
  name: string
  text: string
  rating: number
  role?: string
}

export interface LandingFaq {
  question: string
  answer: string
}

export interface LandingLocation {
  address: string
  mapUrl: string
}

export interface LandingContact {
  phone: string
  email?: string
  whatsapp: string
  hours: string
}

export interface LandingCopy {
  meta: LandingMeta
  navbar: LandingNavbar
  hero: LandingHero
  differentials: LandingDifferential[]
  about: LandingAbout
  services: LandingService[]
  testimonials: LandingTestimonial[]
  faq: LandingFaq[]
  location: LandingLocation
  contact: LandingContact
}

export interface LandingImages {
  hero?: string
  about?: string
}

// ── Linktree Template ───────────────────────────────────────────

export interface LinktreeLink {
  title: string
  url: string
  icon?: string
}

export interface LinktreeCopy {
  name: string
  bio: string
  primaryColor: string
  bgColor: string
  links: LinktreeLink[]
}

export interface LinktreeImages {
  avatar?: string
}

// ── Page record ─────────────────────────────────────────────────

export interface Page {
  id: string
  slug: string
  template: Template
  published: boolean
  copy: LandingCopy | LinktreeCopy
  images: LandingImages | LinktreeImages
  theme: string | null
  created_at: string
  updated_at: string
}

export interface PageInsert {
  slug: string
  template: Template
  published?: boolean
  copy: LandingCopy | LinktreeCopy
  images?: LandingImages | LinktreeImages
  theme?: string | null
}

export interface PageUpdate extends Partial<PageInsert> {}
