// app/events/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getEventBySlug } from '@/lib/cosmic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const event = await getEventBySlug(slug)
  if (!event) return { title: 'Event Not Found' }
  return {
    title: event.title,
    description: event.metadata?.description || '',
  }
}

function formatFullDate(dateStr?: string): string {
  if (!dateStr) return 'Date TBD'
  return new Date(dateStr).toLocaleDateString('en-US', {
    weekday: 'long',
    year: 'numeric',
    month: 'long',
    day: 'numeric',
  })
}

export default async function EventDetailPage({ params }: PageProps) {
  const { slug } = await params
  const event = await getEventBySlug(slug)

  if (!event) {
    notFound()
  }

  const imageUrl = event.metadata?.featured_image?.imgix_url
  const eventDate = formatFullDate(event.metadata?.event_date)

  return (
    <div>
      {/* Hero Image */}
      {imageUrl && (
        <div className="w-full h-64 md:h-96 overflow-hidden bg-primary-50">
          <img
            src={`${imageUrl}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={event.title}
            width={1600}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="page-container py-12 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/events" className="text-primary-500 hover:text-primary-600 text-sm font-medium transition-colors">
            ← Back to Events
          </Link>
        </nav>

        <div className="max-w-3xl">
          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-shelter-dark mb-6">
            {event.title}
          </h1>

          {/* Event Details */}
          <div className="bg-primary-50 rounded-2xl p-6 mb-8 space-y-4">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                </svg>
              </div>
              <div>
                <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Date</p>
                <p className="text-lg font-semibold text-shelter-dark">{eventDate}</p>
              </div>
            </div>

            {event.metadata?.location && (
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 bg-primary-500 rounded-full flex items-center justify-center text-white flex-shrink-0">
                  <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
                  </svg>
                </div>
                <div>
                  <p className="text-xs text-gray-500 font-medium uppercase tracking-wide">Location</p>
                  <p className="text-lg font-semibold text-shelter-dark">{event.metadata.location}</p>
                </div>
              </div>
            )}

            {event.metadata?.registration_link && (
              <a
                href={event.metadata.registration_link}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-3 bg-primary-500 text-white font-semibold rounded-full hover:bg-primary-600 transition-colors mt-2"
              >
                Register Now
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14" />
                </svg>
              </a>
            )}
          </div>

          {/* Description */}
          {event.metadata?.description && (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>{event.metadata.description}</p>
            </div>
          )}

          {/* Content */}
          {event.content && (
            <div
              className="mt-8 prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: event.content }}
            />
          )}
        </div>
      </div>
    </div>
  )
}