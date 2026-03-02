import type { Metadata } from 'next'
import PageHeader from '@/components/PageHeader'
import TeamCard from '@/components/TeamCard'
import { getTeamMembers } from '@/lib/cosmic'

export const metadata: Metadata = {
  title: 'Our Team',
  description: 'Meet the passionate people behind our cat shelter mission.',
}

export default async function TeamPage() {
  const team = await getTeamMembers()

  return (
    <div>
      <PageHeader
        title="Our Team"
        subtitle="Meet the passionate, cat-loving people who make our mission possible."
        emoji="👥"
      />

      <section className="py-16">
        <div className="page-container">
          {team.length > 0 ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
              {team.map((member) => (
                <TeamCard key={member.id} member={member} />
              ))}
            </div>
          ) : (
            <div className="text-center py-20">
              <span className="text-6xl mb-4 block">👥</span>
              <h2 className="text-2xl font-bold text-gray-800 mb-2">Team Coming Soon</h2>
              <p className="text-gray-500">Check back soon to meet our amazing team!</p>
            </div>
          )}
        </div>
      </section>
    </div>
  )
}