import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import StoryCard from '@/components/StoryCard'
import { getImpactStories } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Impact Stories',
  description: 'Heartwarming stories of rescue, recovery, and new beginnings.',
}

export default async function ImpactStoriesPage() {
  const stories = await getImpactStories()

  return (
    <div>
      <PageHeader
        title="Impact Stories"
        subtitle="Heartwarming tales of rescue, recovery, and new beginnings for our feline friends."
        emoji="💛"
      />

      <section className="py-16">
        <div className="page-container">
          {stories.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {stories.map((story) => (
                <StoryCard key={story.id} story={story} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">💛</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">No Stories Yet</h2>
              <p className="text-gray-500">Check back soon for heartwarming impact stories!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}