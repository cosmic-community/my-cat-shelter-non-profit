import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import ProgramCard from '@/components/ProgramCard'
import { getPrograms } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Programs',
  description: 'Explore our cat shelter programs and learn how you can help.',
}

export default async function ProgramsPage() {
  const programs = await getPrograms()

  return (
    <div>
      <PageHeader
        title="Our Programs"
        subtitle="Discover the many ways we help cats in need find their way to loving homes."
        emoji="📋"
      />

      <section className="py-16">
        <div className="page-container">
          {programs.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {programs.map((program) => (
                <ProgramCard key={program.id} program={program} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">🐱</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">No Programs Yet</h2>
              <p className="text-gray-500">Check back soon for our upcoming programs!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}