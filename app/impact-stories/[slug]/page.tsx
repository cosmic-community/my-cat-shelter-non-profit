// app/impact-stories/[slug]/page.tsx
import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getImpactStoryBySlug } from '@/lib/cosmic'

interface PageProps {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params
  const story = await getImpactStoryBySlug(slug)
  if (!story) return { title: 'Story Not Found' }
  return {
    title: story.title,
    description: story.metadata?.quote || story.metadata?.story?.slice(0, 160) || '',
  }
}

export default async function ImpactStoryDetailPage({ params }: PageProps) {
  const { slug } = await params
  const story = await getImpactStoryBySlug(slug)

  if (!story) {
    notFound()
  }

  const imageUrl = story.metadata?.featured_image?.imgix_url
  const personName = story.metadata?.person_name
  const quote = story.metadata?.quote
  const storyText = story.metadata?.story
  const relatedProgram = story.metadata?.related_program

  return (
    <div>
      {/* Hero Image */}
      {imageUrl && (
        <div className="w-full h-64 md:h-96 overflow-hidden bg-primary-50">
          <img
            src={`${imageUrl}?w=1600&h=800&fit=crop&auto=format,compress`}
            alt={story.title}
            width={1600}
            height={800}
            className="w-full h-full object-cover"
          />
        </div>
      )}

      <div className="page-container py-12 md:py-16">
        {/* Breadcrumb */}
        <nav className="mb-8">
          <Link href="/impact-stories" className="text-primary-500 hover:text-primary-600 text-sm font-medium transition-colors">
            ← Back to Stories
          </Link>
        </nav>

        <div className="max-w-3xl">
          {/* Title & Person */}
          <h1 className="text-4xl md:text-5xl font-bold text-shelter-dark mb-3">
            {story.title}
          </h1>
          {personName && (
            <p className="text-lg text-primary-500 font-semibold mb-6">{personName}</p>
          )}

          {/* Related Program Badge */}
          {relatedProgram && (
            <Link
              href={`/programs/${relatedProgram.slug}`}
              className="inline-flex items-center gap-2 px-4 py-2 bg-primary-50 text-primary-700 text-sm font-semibold rounded-full hover:bg-primary-100 transition-colors mb-8"
            >
              <span>📋</span>
              {relatedProgram.title}
            </Link>
          )}

          {/* Quote */}
          {quote && (
            <blockquote className="my-8 border-l-4 border-primary-400 pl-6 py-4 bg-primary-50/50 rounded-r-xl">
              <p className="text-xl md:text-2xl text-gray-700 italic leading-relaxed">
                &ldquo;{quote}&rdquo;
              </p>
              {personName && (
                <footer className="mt-3 text-sm font-semibold text-primary-600">
                  — {personName}
                </footer>
              )}
            </blockquote>
          )}

          {/* Story */}
          {storyText && (
            <div className="prose prose-lg max-w-none text-gray-700 leading-relaxed">
              <p>{storyText}</p>
            </div>
          )}

          {/* Content */}
          {story.content && (
            <div
              className="mt-8 prose prose-lg max-w-none text-gray-700 leading-relaxed"
              dangerouslySetInnerHTML={{ __html: story.content }}
            />
          )}
        </div>
      </div>
    </div>
  )
}