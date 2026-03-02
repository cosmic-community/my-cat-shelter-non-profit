interface PageHeaderProps {
  title: string
  subtitle?: string
  emoji?: string
}

export default function PageHeader({ title, subtitle, emoji }: PageHeaderProps) {
  return (
    <div className="bg-gradient-to-br from-primary-50 via-shelter-cream to-warm-50 py-16 md:py-20">
      <div className="page-container text-center">
        {emoji && (
          <span className="text-5xl mb-4 block">{emoji}</span>
        )}
        <h1 className="text-4xl md:text-5xl font-bold text-shelter-dark mb-4">
          {title}
        </h1>
        {subtitle && (
          <p className="text-lg md:text-xl text-gray-600 max-w-2xl mx-auto">
            {subtitle}
          </p>
        )}
      </div>
    </div>
  )
}