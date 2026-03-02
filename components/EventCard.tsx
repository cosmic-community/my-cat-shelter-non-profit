import Link from 'next/link'
import type { Event } from '@/types'

interface EventCardProps {
  event: Event
}

function formatDate(dateStr?: string): { day: string; month: string; full: string } {
  if (!dateStr) return { day: '--', month: '---', full: 'Date TBD' }
  const date = new Date(dateStr)
  return {
    day: date.getDate().toString(),
    month: date.toLocaleDateString('en-US', { month: 'short' }),
    full: date.toLocaleDateString('en-US', {
      weekday: 'long',
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    }),
  }
}

export default function EventCard({ event }: EventCardProps) {
  const imageUrl = event.metadata?.featured_image?.imgix_url
  const date = formatDate(event.metadata?.event_date)

  return (
    <Link
      href={`/events/${event.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1 flex flex-col sm:flex-row"
    >
      {/* Date Badge */}
      <div className="sm:w-28 flex sm:flex-col items-center justify-center bg-primary-500 text-white p-4 sm:p-6 gap-2 sm:gap-0 flex-shrink-0">
        <span className="text-sm font-medium uppercase">{date.month}</span>
        <span className="text-3xl sm:text-4xl font-bold">{date.day}</span>
      </div>

      {/* Image - hidden on mobile for cleaner layout */}
      {imageUrl && (
        <div className="hidden md:block w-40 overflow-hidden flex-shrink-0">
          <img
            src={`${imageUrl}?w=320&h=320&fit=crop&auto=format,compress`}
            alt={event.title}
            width={160}
            height={160}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        </div>
      )}

      {/* Content */}
      <div className="p-6 flex-1 min-w-0">
        <h3 className="text-xl font-bold text-shelter-dark mb-2 group-hover:text-primary-600 transition-colors">
          {event.title}
        </h3>
        <p className="text-sm text-gray-500 mb-2">{date.full}</p>
        {event.metadata?.location && (
          <div className="flex items-center gap-1.5 text-sm text-gray-500 mb-3">
            <svg className="w-4 h-4 text-primary-500 flex-shrink-0" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span className="truncate">{event.metadata.location}</span>
          </div>
        )}
        {event.metadata?.description && (
          <p className="text-gray-600 text-sm line-clamp-2 leading-relaxed">
            {event.metadata.description}
          </p>
        )}
      </div>
    </Link>
  )
}