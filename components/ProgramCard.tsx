import Link from 'next/link'
import { getMetafieldValue } from '@/lib/cosmic'
import type { Program } from '@/types'

interface ProgramCardProps {
  program: Program
}

export default function ProgramCard({ program }: ProgramCardProps) {
  const imageUrl = program.metadata?.featured_image?.imgix_url
  const status = getMetafieldValue(program.metadata?.status)
  const category = getMetafieldValue(program.metadata?.category)

  return (
    <Link
      href={`/programs/${program.slug}`}
      className="group bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 border border-gray-100 hover:border-primary-200 hover:-translate-y-1"
    >
      {/* Image */}
      <div className="aspect-[16/10] overflow-hidden bg-primary-50 relative">
        {imageUrl ? (
          <img
            src={`${imageUrl}?w=800&h=500&fit=crop&auto=format,compress`}
            alt={program.title}
            width={400}
            height={250}
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-6xl">
            🐱
          </div>
        )}
        {/* Status Badge */}
        {status && (
          <span className="absolute top-3 right-3 px-3 py-1 bg-white/90 backdrop-blur-sm text-xs font-semibold rounded-full text-primary-700">
            {status}
          </span>
        )}
      </div>

      {/* Content */}
      <div className="p-6">
        {category && (
          <span className="text-xs font-semibold uppercase tracking-wider text-primary-500 mb-2 block">
            {category}
          </span>
        )}
        <h3 className="text-xl font-bold text-shelter-dark mb-2 group-hover:text-primary-600 transition-colors">
          {program.title}
        </h3>
        {program.metadata?.description && (
          <p className="text-gray-600 text-sm line-clamp-3 leading-relaxed">
            {program.metadata.description}
          </p>
        )}
        <div className="mt-4 flex items-center text-primary-500 text-sm font-semibold">
          Learn More
          <svg className="w-4 h-4 ml-1 group-hover:translate-x-1 transition-transform" fill="none" stroke="currentColor" viewBox="0 0 24 24">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
          </svg>
        </div>
      </div>
    </Link>
  )
}