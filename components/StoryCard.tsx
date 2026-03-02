import Link from 'next/link'
import type { ImpactStory } from '@/types'

interface StoryCardProps {
  story: ImpactStory
}

export default function StoryCard({ story }: StoryCardProps) {
  const imageUrl = story.metadata?.featured_image?.imgix_url
  const personName = story.metadata?.person_name
  const quote = story.metadata?.quote
  const relatedProgram = story.metadata?.related_program

  return (
    <Link
      href={`/impact-stories/${story.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="aspect-[4/3] overflow-hidden bg-primary-50 relative">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=800&h=600&fit=crop&auto=format,compress`}
            alt={story.title}
            width={400}
            height={300}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl bg-gradient-to-br from-primary-100 to-warm-100">
            💛
          </div>
        )}
        {relatedProgram && (
          <span className="absolute top-3 left-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-primary-700">
            {relatedProgram.title}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        <h3 className="text-xl font-bold text-shelter-dark mb-1 group-hover:text-primary-600 transition-colors">
          {story.title}
        </h3>
        {personName && (
          <p className="text-sm text-primary-500 font-medium mb-3">{personName}</p>
        )}
        {quote && (
          <blockquote className="text-gray-600 text-sm italic leading-relaxed border-l-3 border-primary-300 pl-4 line-clamp-3">
            &ldquo;{quote}&rdquo;
          </blockquote>
        )}
        <div className="mt-4 flex items-center text-primary-500 text-sm font-semibold">
          Read Full Story
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  )
}