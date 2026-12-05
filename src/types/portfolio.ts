export interface Project {
  id: string
  title: string
  category: string
  description: string
  longDescription?: string
  image: string
  imageWidth: number
  imageHeight: number
  imageAlt: string
  logo?: string
  logoAlt?: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
  highlights?: string[]
  featured?: boolean
}

export interface SelectedWorkIndexItem {
  number: string
  title: string
  category: string
  href: string
}

export interface ServiceItem {
  number: string
  title: string
  description: string
}

export interface ToolTile {
  monogram: string
  name: string
  description: string
}

export interface VibeIndexItem {
  number: string
  name: string
  role: string
}

export interface VibeStep {
  number: string
  title: string
  description: string
}

export interface SocialLink {
  name: string
  url: string
  ariaLabel: string
  icon: 'github' | 'linkedin'
}

export interface NavLinkItem {
  name: string
  href: string
}

export interface FeaturedCaseStudy {
  label: string
  title: string
  problem: string
  solution: string
  result: string
  technologies: string[]
  liveUrl: string
  githubUrl: string
}

export interface PersonalInfo {
  name: string
  initials: string
  availability: string
  aboutBio: string
  aboutExtendedBio: string[]
  email: string
  whatsappNumber: string
  location: string
}
