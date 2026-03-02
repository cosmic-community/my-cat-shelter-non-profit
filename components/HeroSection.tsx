import Link from 'next/link'
import type { SiteSettings } from '@/types'

interface HeroSectionProps {
  settings: SiteSettings | null
}

export default function HeroSection({ settings }: HeroSectionProps) {
  const orgName = settings?.metadata?.organization_name || 'My Cat Shelter Non-Profit'
  const tagline = settings?.metadata?.tagline || 'Every cat deserves a loving home'
  const mission = settings?.metadata?.mission_statement || 'We rescue, rehabilitate, and rehome cats in need, providing them with love and care until they find their forever families.'

  return (
    <section className="relative overflow-hidden bg-gradient-to-br from-primary-50 via-shelter-cream to-warm-50">
      <div className="page-container py-20 md:py-28 lg:py-32 relative z-10">
        <div className="max-w-4xl mx-auto text-center">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 bg-white rounded-full shadow-md shadow-primary-500/10 mb-8">
            <span className="text-xl">🐱</span>
            <span className="text-sm font-semibold text-primary-700">{orgName}</span>
          </div>

          {/* Heading */}
          <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-shelter-dark leading-tight mb-6">
            {tagline}
          </h1>

          {/* Mission Statement */}
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto mb-10 leading-relaxed">
            {mission}
          </p>

          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/programs"
              className="px-8 py-4 bg-primary-500 text-white text-lg font-semibold rounded-full hover:bg-primary-600 transition-all duration-200 shadow-lg shadow-primary-500/25 hover:shadow-xl hover:shadow-primary-500/30 hover:-translate-y-0.5"
            >
              View Our Programs
            </Link>
            <Link
              href="/impact-stories"
              className="px-8 py-4 bg-white text-shelter-dark text-lg font-semibold rounded-full hover:bg-gray-50 transition-all duration-200 shadow-md hover:shadow-lg border border-gray-200"
            >
              Read Our Stories
            </Link>
          </div>
        </div>
      </div>

      {/* Decorative Elements */}
      <div className="absolute top-10 left-10 w-20 h-20 bg-primary-200/30 rounded-full blur-xl" />
      <div className="absolute bottom-20 right-20 w-32 h-32 bg-warm-200/30 rounded-full blur-xl" />
      <div className="absolute top-1/2 left-1/4 w-16 h-16 bg-primary-300/20 rounded-full blur-lg" />
    </section>
  )
}