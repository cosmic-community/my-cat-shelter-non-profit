// app/programs/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getProgramBySlug, getMetafieldValue } from '@/lib/cosmic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const program = await getProgramBySlug(slug)
  if (!program) return { title: 'Program Not Found' }
  return {
    title: program.title,
    description: program.metadata?.description || '',
  }
}

export default async function ProgramDetailPage({ params }: PageProps) {
  const { slug } = await params
  const program = await getProgramBySlug(slug)

  if (!program) {
    notFound()
  }

  const imageUrl = program.metadata?.featured_image?.imgix_url
  const status = getMetafieldValue(program.metadata?.status)
  const category = getMetafieldValue(program.metadata?.category)

  return (
    <div>
      {/* Hero Image */}
      {imageUrl && (
        <div className="w-full h-64 md:h-96 overflow-hidden bg-primary-50">
          <img
            src={`${imageUrl}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={program.title}
            width={1600}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="page-container py-12 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/programs" className="text-primary-500 hover:text-primary-600 text-sm font-medium transition-colors">
            ← Back to Programs
          </Link>
        </nav>

        <div className="max-w-3xl">
          {/* Meta */}
          <div className="flex flex-wrap items-center gap-3 mb-4">
            {category && (
              <span className="px-3 py-1 bg-primary-100 text-primary-700 text-xs font-semibold rounded-full uppercase tracking-wide">
                {category}
              </span>
            )}
            {status && (
              <span className="px-3 py-1 bg-green-100 text-green-700 text-xs font-semibold rounded-full">
                {status}
              </span>
            )}
          </div>

          {/* Title */}
          <h1 className="text-4xl md:text-5xl font-bold text-shelter-dark mb-6">
            {program.title}
          </h1>

          {/* Description */}
          {program.metadata?.description && (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>{program.metadata.description}</p>
            </div>
          )}

          {/* Content */}
          {program.content && (
            <div
              className="mt-8 prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: program.content }}
            />
          )}
        </div>
      </div>
    </div>
  )
}