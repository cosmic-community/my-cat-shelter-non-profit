export interface CosmicObject {
  id: string
  slug: string
  title: string
  content?: string
  metadata: Record<string, unknown>
  type: string
  created_at: string
  modified_at: string
}

export interface CosmicImage {
  url: string
  imgix_url: string
}

export interface SiteSettings extends CosmicObject {
  type: 'site-settings'
  metadata: {
    organization_name?: string
    tagline?: string
    mission_statement?: string
    vision?: string
    logo?: CosmicImage
    contact_email?: string
    phone?: string
    address?: string
  }
}

export interface Program extends CosmicObject {
  type: 'programs'
  metadata: {
    description?: string
    featured_image?: CosmicImage
    status?: string
    category?: string
  }
}

export interface Event extends CosmicObject {
  type: 'events'
  metadata: {
    description?: string
    event_date?: string
    location?: string
    featured_image?: CosmicImage
    registration_link?: string
  }
}

export interface ImpactStory extends CosmicObject {
  type: 'impact-stories'
  metadata: {
    person_name?: string
    story?: string
    quote?: string
    featured_image?: CosmicImage
    related_program?: Program
  }
}

export interface TeamMember extends CosmicObject {
  type: 'team-members'
  metadata: {
    role?: string
    bio?: string
    headshot?: CosmicImage
    email?: string
  }
}