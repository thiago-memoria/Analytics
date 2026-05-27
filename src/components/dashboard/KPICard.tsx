import { LucideIcon } from 'lucide-react'
import { cn } from '@/lib/utils'

interface KPICardProps {
  icon: LucideIcon
  label: string
  value: string
  secondary?: string
  secondaryColor?: 'success' | 'error' | 'muted'
  critical?: boolean
}

export function KPICard({
  icon: Icon,
  label,
  value,
  secondary,
  secondaryColor = 'muted',
  critical,
}: KPICardProps) {
  return (
    <div
      className={cn(
        'rounded-xl p-4 border shadow-[0_1px_3px_rgba(0,0,0,0.08)] flex flex-col justify-between gap-3',
        critical
          ? 'bg-error-container/10 border-error/30'
          : 'bg-surface-container-lowest border-outline-variant'
      )}
    >
      <div
        className={cn(
          'flex items-center gap-2',
          critical ? 'text-error' : 'text-on-surface-variant'
        )}
      >
        <Icon size={16} strokeWidth={1.5} />
        <span className="text-xs font-medium">{label}</span>
      </div>
      <div className="flex items-baseline gap-2">
        <span className={cn('text-3xl font-bold', critical ? 'text-error' : 'text-on-surface')}>
          {value}
        </span>
        {secondary && (
          <span
            className={cn('text-sm font-medium', {
              'text-secondary': secondaryColor === 'success',
              'text-error': secondaryColor === 'error',
              'text-on-surface-variant': secondaryColor === 'muted',
            })}
          >
            {secondary}
          </span>
        )}
      </div>
    </div>
  )
}
