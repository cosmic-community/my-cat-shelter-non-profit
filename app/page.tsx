import Link from 'next/link'
import HeroSection from '@/components/HeroSection'
import ProgramCard from '@/components/ProgramCard'
import EventCard from '@/components/EventCard'
import StoryCard from '@/components/StoryCard'
import TeamCard from '@/components/TeamCard'
import {
  getSiteSettings,
  getPrograms,
  getEvents,
  getImpactStories,
  getTeamMembers,
} from '@/lib/cosmic'

export default async function HomePage() {
  const [settings, programs, events, stories, team] = await Promise.all([
    getSiteSettings(),
    getPrograms(),
    getEvents(),
    getImpactStories(),
    getTeamMembers(),
  ])

  const featuredPrograms = programs.slice(0, 3)
  const upcomingEvents = events.slice(0, 3)
  const featuredStories = stories.slice(0, 3)
  const featuredTeam = team.slice(0, 4)
  const vision = settings?.metadata?.vision

  return (
    <div>
      {/* Hero */}
      <HeroSection settings={settings} />

      {/* Vision */}
      {vision && (
        <section className="py-16 md:py-20 bg-white">
          <div className="page-container">
            <div className="max-w-3xl mx-auto text-center">
              <span className="text-4xl mb-4 block">✨</span>
              <h2 className="text-sm font-semibold uppercase tracking-wider text-primary-500 mb-4">Our Vision</h2>
              <p className="text-xl md:text-2xl text-gray-700 leading-relaxed font-light italic">
                &ldquo;{vision}&rdquo;
              </p>
            </div>
          </div>
        </section>
      )}

      {/* Programs */}
      {featuredPrograms.length > 0 && (
        <section className="py-16 md:py-20 bg-shelter-cream">
          <div className="page-container">
            <div className="text-center mb-12">
              <span className="text-4xl mb-3 block">📋</span>
              <h2 className="text-3xl md:text-4xl font-bold text-shelter-dark mb-3">Our Programs</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Discover how we help cats find their way to loving homes
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredPrograms.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
            {programs.length > 3 && (
              <div className="text-center mt-10">
                <Link
                  href="/programs"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-colors border border-primary-200"
                >
                  View All Programs
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Events */}
      {upcomingEvents.length > 0 && (
        <section className="py-16 md:py-20 bg-white">
          <div className="page-container">
            <div className="text-center mb-12">
              <span className="text-4xl mb-3 block">📅</span>
              <h2 className="text-3xl md:text-4xl font-bold text-shelter-dark mb-3">Upcoming Events</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Join us at our upcoming events and help make a difference
              </p>
            </div>
            <div className="max-w-3xl mx-auto space-y-6">
              {upcomingEvents.map((event) => (
                <EventCard key={event.id} event={event} />
              ))}
            </div>
            {events.length > 3 && (
              <div className="text-center mt-10">
                <Link
                  href="/events"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-colors border border-primary-200"
                >
                  View All Events
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Impact Stories */}
      {featuredStories.length > 0 && (
        <section className="py-16 md:py-20 bg-gradient-to-br from-primary-50 to-warm-50">
          <div className="page-container">
            <div className="text-center mb-12">
              <span className="text-4xl mb-3 block">💛</span>
              <h2 className="text-3xl md:text-4xl font-bold text-shelter-dark mb-3">Impact Stories</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                Heartwarming tales of rescue, recovery, and new beginnings
              </p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredStories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
            {stories.length > 3 && (
              <div className="text-center mt-10">
                <Link
                  href="/impact-stories"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-colors border border-primary-200"
                >
                  Read More Stories
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* Team */}
      {featuredTeam.length > 0 && (
        <section className="py-16 md:py-20 bg-white">
          <div className="page-container">
            <div className="text-center mb-12">
              <span className="text-4xl mb-3 block">👥</span>
              <h2 className="text-3xl md:text-4xl font-bold text-shelter-dark mb-3">Meet Our Team</h2>
              <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                The passionate people behind our mission
              </p>
            </div>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-8">
              {featuredTeam.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
            {team.length > 4 && (
              <div className="text-center mt-10">
                <Link
                  href="/team"
                  className="inline-flex items-center gap-2 px-6 py-3 bg-white text-primary-600 font-semibold rounded-full hover:bg-primary-50 transition-colors border border-primary-200"
                >
                  Meet the Full Team
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                  </svg>
                </Link>
              </div>
            )}
          </div>
        </section>
      )}

      {/* CTA */}
      <section className="py-16 md:py-20 bg-shelter-dark text-white">
        <div className="page-container text-center">
          <span className="text-5xl mb-6 block">🐱</span>
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Ready to Make a Difference?</h2>
          <p className="text-gray-300 text-lg max-w-2xl mx-auto mb-8">
            Whether you want to adopt, volunteer, or donate, there are many ways to help our furry friends.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link
              href="/programs"
              className="px-8 py-4 bg-primary-500 text-white text-lg font-semibold rounded-full hover:bg-primary-600 transition-colors shadow-lg"
            >
              Explore Programs
            </Link>
            <Link
              href="/events"
              className="px-8 py-4 bg-white/10 text-white text-lg font-semibold rounded-full hover:bg-white/20 transition-colors border border-white/20"
            >
              Join an Event
            </Link>
          </div>
        </div>
      </section>
    </div>
  )
}