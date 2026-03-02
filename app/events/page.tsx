import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import EventCard from '@/components/EventCard'
import { getEvents } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Events',
  description: 'Join us at our upcoming events and help make a difference for cats in need.',
}

export default async function EventsPage() {
  const events = await getEvents()

  return (
    <div>
      <PageHeader
        title="Upcoming Events"
        subtitle="Join us at our events and help make a difference for cats in need."
        emoji="📅"
      />

      <section className="py-16">
        <div className="page-container">
          {events.length > 0 ? (
            <div className="max-w-3xl mx-auto space-y-6">
              {events.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">📅</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">No Events Scheduled</h2>
              <p className="text-gray-500">Check back soon for our upcoming events!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}