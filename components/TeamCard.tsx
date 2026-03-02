import type { TeamMember } from '@/types'

interface TeamCardProps {
  member: TeamMember
}

export default function TeamCard({ member }: TeamCardProps) {
  const headshotUrl = member.metadata?.headshot?.imgix_url
  const role = member.metadata?.role
  const bio = member.metadata?.bio
  const email = member.metadata?.email

  return (
    <div className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1 text-center">
      {/* Headshot */}
      <div className="pt-8 px-8">
        <div className="w-32 h-32 mx-auto rounded-full overflow-hidden bg-primary-50 ring-4 ring-primary-100 group-hover:ring-primary-200 transition-all">
          {headshotUrl ? (
            <img
              src={`${headshotUrl}?w=256&h=256&fit=crop&auto=format,compress`}
              alt={member.title}
              width={128}
              height={128}
              className="w-full h-full object-cover"
            />
          ) : (
            <div className="w-full h-full flex items-center justify-center text-5xl bg-gradient-to-br from-primary-100 to-warm-100">
              😺
            </div>
          )}
        </div>
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-shelter-dark mb-1 group-hover:text-primary-600 transition-colors">
          {member.title}
        </h3>
        {role && (
          <p className="text-sm font-semibold text-primary-500 mb-3">{role}</p>
        )}
        {bio && (
          <p className="text-gray-600 text-sm leading-relaxed line-clamp-3 mb-4">
            {bio}
          </p>
        )}
        {email && (
          <a
            href={`mailto:${email}`}
            className="inline-flex items-center gap-1.5 text-sm text-gray-500 hover:text-primary-600 transition-colors"
          >
            <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
            </svg>
            {email}
          </a>
        )}
      </div>
    </div>
  )
}