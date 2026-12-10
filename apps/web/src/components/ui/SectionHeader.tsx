import { cn } from '@/lib/utils'

interface SectionHeaderProps {
  label?: string
  title: string
  subtitle?: string
  align?: 'left' | 'center'
  className?: string
  titleClassName?: string
}

export function SectionHeader({
  title,
  subtitle,
  align = 'center',
  className,
  titleClassName,
}: SectionHeaderProps) {
  return (
    <div className={cn('max-w-2xl', align === 'center' && 'mx-auto text-center', className)}>
      <h2 className={cn('font-display font-bold text-display-md text-warm-900 text-balance', titleClassName)}>
        {title}
      </h2>
      {subtitle && (
        <p className="mt-4 text-lg text-warm-600 leading-relaxed text-pretty">
          {subtitle}
        </p>
      )}
    </div>
  )
}
